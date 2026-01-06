import { SchedulerInput } from "./types";

export function validateInput(input: SchedulerInput): void {
  const { workDays, totalRestDays, inductionDays, totalDrillingDays } = input;

  if (workDays <= inductionDays) {
    throw new Error('Los días de trabajo deben ser mayores que los de inducción');
  }

  if (totalRestDays < 3) {
    throw new Error('Los días de descanso total deben ser al menos 3');
  }

  if (inductionDays < 1 || inductionDays > 5) {
    throw new Error('Los días de inducción deben estar entre 1 y 5');
  }

  if (totalDrillingDays <= 0) {
    throw new Error('El total de días de perforación debe ser mayor que 0');
  }
}