import { DayState, SupervisorId } from "./types";

/**
 * Supervisor entity representing each supervisor's state and timeline
 */
export interface ISupervisor {
  id: SupervisorId;
  timeline: DayState[];
  active: boolean; // Indicates if the supervisor is currently active
  drilledDays: number;
}

/**
 * Crea un supervisor vacío
 */
export function createSupervisor(id: SupervisorId): ISupervisor {
  return {
    id,
    timeline: [],
    active: false,
    drilledDays: 0,
  };
}

/**
 * Gets the last state of a supervisor
 */
export function getLastState(supervisor: ISupervisor): DayState | null {
  if (supervisor.timeline.length === 0) return null;
  return supervisor.timeline[supervisor.timeline.length - 1];
}