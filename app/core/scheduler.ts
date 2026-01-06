import { createSupervisor } from "../utils/supervisor";
import { DayState, SchedulerInput, SchedulerOutput } from "../utils/types";
import { validateInput } from "../utils/validators";
import { forceReturnS2, forceBajadaS2 } from "./adjustments";
import { getS1BajadaDay, getS1State } from "./s1";
import { calcularDiaEntradaS3, getS3State } from "./s3";

/**
 * Genera el cronograma completo de los 3 supervisores
 */
export function generateSchedule(input: SchedulerInput): SchedulerOutput {
  validateInput(input);

  const { workDays, totalRestDays, inductionDays, totalDrillingDays } = input;

  const S1 = createSupervisor("S1");
  const S2 = createSupervisor("S2");
  const S3 = createSupervisor("S3");

  const drillingPerDay: number[] = [];

  let dia = 0;
  let totalDrilled = 0;
  let cycleIndex = 0;

  let diaEntradaS3Actual = calcularDiaEntradaS3(
    getS1BajadaDay(cycleIndex, workDays, totalRestDays),
    inductionDays
  );

  while (totalDrilled < totalDrillingDays) {
    // --- S1 ---
    const s1State = getS1State(dia, workDays, totalRestDays, inductionDays);
    S1.timeline.push(s1State);

    // --- S3 ---
    let s3State: DayState = "-";
    if (dia === diaEntradaS3Actual) {
      S3.active = true;
      s3State = "S";
    } else if (S3.active) {
      const fromEntry = dia - diaEntradaS3Actual;
      s3State = getS3State(fromEntry, inductionDays);
    }
    S3.timeline.push(s3State);

    // --- S2 (por ahora neutro, luego se ajusta) ---
    let s2State: DayState = s1State === "P" ? "P" : "D";

    // --- Ajustes ---
    const estados = [s1State, s2State, s3State];
    const pCount = estados.filter((e) => e === "P").length;

    if (pCount === 3) {
      s2State = forceBajadaS2();
    }

    if (pCount === 1 && S3.active) {
      s2State = forceReturnS2(S2);
    }

    S2.timeline.push(s2State);

    drillingPerDay.push(
      [s1State, s2State, s3State].filter((e) => e === "P").length
    );

    totalDrilled += drillingPerDay[dia];
    dia++;

    // Avanzar ciclo de S1
    if (dia === getS1BajadaDay(cycleIndex + 1, workDays, totalRestDays)) {
      cycleIndex++;
      diaEntradaS3Actual = calcularDiaEntradaS3(
        getS1BajadaDay(cycleIndex, workDays, totalRestDays),
        inductionDays
      );
    }
  }

  return {
    schedule: {
      S1: S1.timeline,
      S2: S2.timeline,
      S3: S3.timeline,
    },
    drillingPerDay,
    errors: [],
  };
}
