import { SchedulerInput } from "./types";

/**
 * Validates the scheduler configuration inputs.
 * Ensures the work regime, induction days, and total days are within valid logical ranges.
 * 
 * @param input - The configuration object containing N, M, I, and Total Days.
 * @throws Error if any validation rule is violated.
 */
export function validateInput(input: SchedulerInput): void {
  const { workDays, totalRestDays, inductionDays, totalDrillingDays } = input;

  // Validate Work Days (N)
  if (workDays < 1) {
    throw new Error('Los días de trabajo (N) deben ser al menos 1.');
  }

  // Validate Rest Days (M)
  if (totalRestDays < 1) {
    throw new Error('Los días de descanso (M) deben ser al menos 1 (para la Bajada).');
  }

  // Validate Induction Days (I)
  if (inductionDays < 1 || inductionDays > 5) {
    throw new Error('Los días de inducción deben estar entre 1 y 5.');
  }

  // Validate Consistency: Work Days > Induction Days + Subida(1)
  if (workDays <= inductionDays + 1) {
    throw new Error(`Los días de trabajo (${workDays}) deben ser mayores a la Subida + Inducción (${inductionDays + 1}).`);
  }

  // Validate Total Drilling Days
  if (totalDrillingDays < 10) {
    throw new Error('El total de días a visualizar debe ser al menos 10.');
  }
}
