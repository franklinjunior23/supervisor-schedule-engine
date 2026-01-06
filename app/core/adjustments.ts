import { ISupervisor } from "../utils/supervisor";
import { DayState } from "../utils/types";

/**
 * Fuerza el retorno de S2 para evitar que solo haya 1 perforando
 */
export function forceReturnS2(supervisor: ISupervisor): DayState {
  const last = supervisor.timeline.at(-1);

  if (last === "D" || last === "B") return "S";
  if (last === "S" || last === "I" || last === "P") return last;

  return "S";
}

/**
 * Fuerza la bajada de S2 cuando hay 3 perforando
 */
export function forceBajadaS2(): DayState {
  return "B";
}
