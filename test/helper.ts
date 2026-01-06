import { generateSchedule } from "@/app/core/scheduler";

export function runCase(
  workDays: number,
  totalRestDays: number,
  inductionDays: number,
  totalDrillingDays: number
) {
  return generateSchedule({
    workDays,
    totalRestDays,
    inductionDays,
    totalDrillingDays,
  });
}
