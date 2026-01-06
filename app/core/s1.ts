
import { DayState, SchedulerInput } from "../utils/types";

/**
 * Calculates the fixed state of S1 based on the visual example.
 * 
 * Logic inferred from Visual Table (Regimen 14x7):
 * Day 1..I: I (Induction)
 * Day I+1..N: P (Work)
 * Day N+1: B (Bajada)
 * Day N+2..N+M: D (Descanso)
 * 
 * Note: S1 starts directly with Induction (skipping 'S' or assuming S was Day 0).
 * This aligns with the visual requirement where Day 1 is 'I'.
 */
export function getS1State(
  day: number,
  input: SchedulerInput
): DayState {
  const { workDays, totalRestDays, inductionDays } = input;
  
  // N = workDays.
  // Cycle: N days (Active) + 1 day (B) + (totalRestDays - 1) days (D).
  // Note: Standard 14x7 usually implies 14 work + 7 off.
  // If B is one of the off days, then we have 1 B + 6 D.
  // The visual shows 15 active days? 
  // Let's stick to the explicit counts from the visual:
  // Days 1-5 (5 days) = I.
  // Days 6-14 (9 days) = P.
  // Total 14 days active.
  // Day 15 = B.
  // This implies N=14 matches exactly 14 active days.
  
  const cycleLength = workDays + totalRestDays; 
  const dayInCycle = day % cycleLength;
  const isFirstCycle = day < cycleLength;

  // Active Phase (0 .. workDays)
  // Visual Example shows 15 active days for N=14 (0..14).
  // Day 0=S, 1..5=I, 6..14=P.
  // Day 15=B.
  if (dayInCycle <= workDays) {
      // Always start cycle with S
      if (dayInCycle === 0) return 'S';
      
      if (isFirstCycle) {
          // First cycle: Induction then P
          if (dayInCycle <= inductionDays) return 'I';
          return 'P';
      } else {
          // Subsequent cycles: All P (Induction only once)
          // Day 0 was S. Day 1+ is P.
          return 'P';
      }
  }

  // Bajada (workDays + 1)
  if (dayInCycle === workDays + 1) return 'B';
  
  // Descanso
  return 'D';
}

export function generateS1Timeline(
  totalDays: number,
  input: SchedulerInput
): DayState[] {
  const timeline: DayState[] = [];
  for (let i = 0; i < totalDays; i++) {
    timeline.push(getS1State(i, input));
  }
  return timeline;
}