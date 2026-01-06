import {
  DayState,
  SchedulerInput,
  SchedulerOutput,
  SchedulerError,
} from "../utils/types";
import { generateS1Timeline } from "./s1";
import { LETTER_STATES } from "../constants";
import { validateInput } from "../utils/validators";

// --- Helper Types & Constants ---

type SupervisorState = {
  state: DayState;
  daysInState: number; // Days spent in current state (1-based)
  activeStreak: number;
  hasDoneInduction: boolean;
};

// --- Pure State Logic ---

/**
 * Calculates the next state for a supervisor based on current state and action.
 * Strictly follows the cycle: S -> I -> P -> B -> D.
 *
 * @param current Current supervisor state
 * @param action forced action ('START' | 'DOWN' | 'NONE')
 * @param config constraints (induction days, max work days)
 */
function nextState(
  current: SupervisorState,
  action: "START" | "DOWN" | "NONE",
  inductionDays: number,
  maxWorkDays: number
): SupervisorState {
  const { state, daysInState, activeStreak, hasDoneInduction } = current;
  let nextS = state;
  let nextDays = daysInState + 1;
  let nextStreak = activeStreak;
  let nextInduction = hasDoneInduction;

  // 1. Force Actions
  if (action === "START") {
    // Only valid if currently D or - (or restarting)
    return {
      state: LETTER_STATES.S,
      daysInState: 1,
      activeStreak: 1,
      hasDoneInduction: false,
    };
  }

  if (action === "DOWN") {
    // Force Bajada
    return {
      state: LETTER_STATES.B,
      daysInState: 1,
      activeStreak: 0,
      hasDoneInduction: nextInduction,
    };
  }

  // 2. Natural Transitions
  switch (state) {
    case LETTER_STATES.S:
      nextS = LETTER_STATES.I;
      nextDays = 1;
      nextInduction = false;
      break;

    case LETTER_STATES.I:
      if (daysInState >= inductionDays) {
        nextS = LETTER_STATES.P;
        nextDays = 1;
        nextInduction = true;
      }
      break;

    case LETTER_STATES.P:
      break;

    case LETTER_STATES.B:
      nextS = LETTER_STATES.D;
      nextDays = 1;
      nextStreak = 0;
      break;

    case LETTER_STATES.D:
      // Stays D until START
      break;

    case LETTER_STATES["-"]:
      // Stays - until START
      break;
  }

  // 3. Update Streak
  if (
    [LETTER_STATES.S, LETTER_STATES.I, LETTER_STATES.P].includes(
      nextS as LETTER_STATES
    )
  ) {
    if (state !== nextS && nextS === LETTER_STATES.S) {
      nextStreak = 1; // Reset on new start
    } else {
      nextStreak++;
    }
  } else {
    nextStreak = 0;
  }

  return {
    state: nextS,
    daysInState: nextDays,
    activeStreak: nextStreak,
    hasDoneInduction: nextInduction,
  };
}

// --- Main Scheduler ---
export function generateSchedule(input: SchedulerInput): SchedulerOutput {
  validateInput(input);
  const { workDays, inductionDays, totalDrillingDays } = input;

  // 1. Generate S1 (Fixed Master)
  // We generate extra days for lookahead
  const s1Timeline = generateS1Timeline(totalDrillingDays + 20, input);

  // 2. Initialize S2, S3
  // Requirement: Day 0 -> S S -
  let s2: SupervisorState = {
    state: LETTER_STATES.S,
    daysInState: 1,
    activeStreak: 1,
    hasDoneInduction: false,
  };

  let s3: SupervisorState = {
    state: LETTER_STATES["-"],
    daysInState: 1,
    activeStreak: 0,
    hasDoneInduction: false,
  };

  const schedule: Record<string, DayState[]> = { S1: [], S2: [], S3: [] };
  const drillingPerDay: number[] = [];
  const errors: SchedulerError[] = [];

  // Flag to know when S3 has officially "entered" the rotation
  let s3HasEntered = false;

  for (let day = 0; day < totalDrillingDays; day++) {
    const s1State = s1Timeline[day];

    // --- A. Snapshot Current Day ---
    schedule.S1.push(s1State);
    schedule.S2.push(s2.state);
    schedule.S3.push(s3.state);

    const pCount =
      (s1State === LETTER_STATES.P ? 1 : 0) +
      (s2.state === LETTER_STATES.P ? 1 : 0) +
      (s3.state === LETTER_STATES.P ? 1 : 0);

    drillingPerDay.push(pCount);

    if (s3.state !== LETTER_STATES["-"]) {
      s3HasEntered = true;
    }

    // --- B. Determine Actions for NEXT Day ---

    let s2Action: "START" | "DOWN" | "NONE" = "NONE";
    let s3Action: "START" | "DOWN" | "NONE" = "NONE";

    // 1. Lookahead Analysis
    // Lead time to bring someone from D to P: S(1) + I(N).
    // Total Lead Time = 1 + inductionDays.
    const leadTime = 1 + inductionDays;

    // Generalized Logic:
    // Identify upcoming "Deficit".
    // Deficit = Desired_P (2) - Predicted_S1_P - Predicted_S2_P - Predicted_S3_P.

    // Look ahead 1 day (Tomorrow)
    const nextS1 = s1Timeline[day + 1];
    const s2Pred = nextState(s2, "NONE", inductionDays, workDays).state;
    const s3Pred = nextState(s3, "NONE", inductionDays, workDays).state;

    // Look ahead 'LeadTime' days (for starting someone)
    // We check if we need to start someone NOW to be ready later.
    // Target Day = day + 1 + leadTime.
    const targetDay = day + 1 + leadTime;
    const targetS1 = s1Timeline[targetDay];

    // Prediction of S2/S3 at Target assuming no action
    // This is tricky because they might go DOWN before target.
    // Simplification: Check if anyone is scheduled to be P at Target?

    // --- DECISION LOGIC ---

    // 1. S3 Entry Trigger (One-off or dynamic?)
    // If S3 hasn't entered, and S1 is approaching B.
    if (!s3HasEntered && s3Action === "NONE") {
      // Find next S1 Gap
      // Simple heuristic: If S1 is B in 'leadTime' days.
      if (targetS1 === LETTER_STATES.B || targetS1 === LETTER_STATES.D) {
        s3Action = "START";
      }
    } else {
      // Normal Rotation

      // CHECK STARTING:
      // Do we need more P in 'leadTime' days?
      // S1 state at target?
      const s1ActiveAtTarget =
        targetS1 === LETTER_STATES.P ||
        targetS1 === LETTER_STATES.I ||
        targetS1 === LETTER_STATES.S;
      // If S1 is active, we need 1 more. If not, we need 2.
      const neededAtTarget = s1ActiveAtTarget ? 1 : 2;

      // Who will be P at target?
      // Rough estimate.
      // If S2 is currently P and streak < workDays - leadTime -> Likely P.
      // If S2 is D -> Can be P if started.

      // Simple logic: If we have a gap coming up, start someone who is D.
      // Gap = S1 is B/D.
      // If S1 is going down, start S2 or S3 if they are D.
      if (!s1ActiveAtTarget) {
        // Need 2.
        // If S2 is D, start S2.
        if (s2.state === LETTER_STATES.D && s2Action === "NONE")
          s2Action = "START";
        // If S3 is D, start S3.
        if (s3.state === LETTER_STATES.D && s3Action === "NONE")
          s3Action = "START";
        // If S3 is '-' (initial), start it.
        if (s3.state === LETTER_STATES["-"] && s3Action === "NONE")
          s3Action = "START";
      }

      // CHECK STOPPING (Avoiding 3 P):
      // If tomorrow S1=P, S2=P, S3=P.
      if (
        nextS1 === LETTER_STATES.P &&
        s2Pred === LETTER_STATES.P &&
        s3Pred === LETTER_STATES.P
      ) {
        // Force DOWN the one with highest streak? or S2 priority?
        // S1 never goes down.
        // S2 vs S3.
        if (s2.activeStreak >= s3.activeStreak) {
          s2Action = "DOWN";
        } else {
          s3Action = "DOWN";
        }
      }

      // CHECK EXHAUSTION (Rule 4: Adjust S2/S3)
      // If S2 > workDays, should we drop?
      // ONLY if we don't violate "Never 1 P".
      // If we drop S2, will we have 2 P?
      // Tomorrow: S1, S3.
      // If nextS1=P and s3Pred=P -> We have 2 P. Safe to drop S2.
      if (s2.state === LETTER_STATES.P && s2.activeStreak >= workDays) {
        // Can we drop?
        const pWithoutS2 =
          (nextS1 === LETTER_STATES.P ? 1 : 0) +
          (s3Pred === LETTER_STATES.P ? 1 : 0);
        if (pWithoutS2 >= 2) {
          s2Action = "DOWN";
        } else {
          // Must extend S2.
        }
      }

      if (s3.state === LETTER_STATES.P && s3.activeStreak >= workDays) {
        // Can we drop?
        const pWithoutS3 =
          (nextS1 === LETTER_STATES.P ? 1 : 0) +
          (s2Pred === LETTER_STATES.P ? 1 : 0);
        if (pWithoutS3 >= 2) {
          s3Action = "DOWN";
        } else {
          // Must extend S3.
        }
      }
    }

    s2 = nextState(s2, s2Action, inductionDays, workDays);
    s3 = nextState(s3, s3Action, inductionDays, workDays);
  }

  return { schedule, drillingPerDay, errors };
}
