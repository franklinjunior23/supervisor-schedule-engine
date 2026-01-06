import { DayState } from "../utils/types";

/**
 * Calcula el estado de S1 en un día específico.
 * S1 nunca se ajusta.
 */
export function getS1State(
  day: number,
  diasTrabajo: number,
  diasDescansoTotal: number,
  diasInduccion: number
): DayState {

  const ciclo = diasTrabajo + diasDescansoTotal;
  const diaCiclo = day % ciclo;

  if (diaCiclo === 0) return 'S';
  if (diaCiclo >= 1 && diaCiclo <= diasInduccion) return 'I';
  if (diaCiclo > diasInduccion && diaCiclo <= diasTrabajo) return 'P';
  if (diaCiclo === diasTrabajo + 1) return 'B';
  return 'D';
}

/**
 * Calcula el día de bajada de S1 para un ciclo dado
 */
export function getS1BajadaDay(
  cicloIndex: number,
  diasTrabajo: number,
  diasDescansoTotal: number
): number {
  return cicloIndex * (diasTrabajo + diasDescansoTotal) + 1 + diasTrabajo;
}
