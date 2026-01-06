/**
 * Possible states of a supervisor on a given day
 */
export type DayState = "S" | "I" | "P" | "B" | "D" | "-";

/**
 * Identifiers for supervisors
 */
export type SupervisorId = "S1" | "S2" | "S3";

/**
 * Input configuration for the scheduler
 */
export interface SchedulerInput {
  workDays: number; // N
  totalRestDays: number; // M
  inductionDays: number; // I (1–5)
  totalDrillingDays: number; // T
}

/**
 * Final output of the schedule
 */
export interface SchedulerOutput {
  schedule: Record<SupervisorId, DayState[]>;
  drillingPerDay: number[];
  errors: SchedulerError[];
}

/**
 * Error detected during the simulation
 */
export interface SchedulerError {
  day: number;
  type: string;
  detail?: string;
}
