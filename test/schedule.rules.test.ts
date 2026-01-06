import { describe, it, expect } from "vitest";
import { runCase } from "./helper";

const workDays = 14;
const totalRestDays = 7;
const inductionDays = 5;
const totalDrillingDays = 90;

describe("Reglas fundamentales", () => {
  it("nunca hay 3 supervisores perforando", () => {
    const result = runCase(
      workDays,
      totalRestDays,
      inductionDays,
      totalDrillingDays
    );

    result.drillingPerDay.forEach((p) => {
      expect(p).toBeLessThanOrEqual(2);
    });
  });

  it("nunca hay solo 1 perforando desde que S3 entra", () => {
  const result = runCase(
    workDays,
    totalRestDays,
    inductionDays,
    totalDrillingDays
  );

  let s3Activo = false;

  result.drillingPerDay.forEach((p, dia) => {
    if (result.schedule.S3[dia] === "P") {
      s3Activo = true;
    }

    if (s3Activo) {
      expect(p).toBe(2);
    }
  });
});

});
