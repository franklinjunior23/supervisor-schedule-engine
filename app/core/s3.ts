import { DayState } from "../utils/types";

/**
 * Calcula el día exacto en que S3 debe subir
 */
export function calcularDiaEntradaS3(
  diaBajadaS1: number,
  diasInduccion: number
): number {
  return diaBajadaS1 - diasInduccion - 1;
}

/**
 * Calcula el estado de S3 según su secuencia natural
 */
export function getS3State(
  dayFromEntry: number,
  diasInduccion: number
): DayState {
  if (dayFromEntry === 0) return 'S';
  if (dayFromEntry >= 1 && dayFromEntry <= diasInduccion) return 'I';
  return 'P';
}
