import { describe, it, expect } from "vitest";
import { runCase } from "./helper";

describe("Casos obligatorios", () => {
  it("14x7 - I=5 - T=90", () => {
    const r = runCase(14, 7, 5, 90);
    expect(r.drillingPerDay.reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(
      90
    );
  });

  it("21x7 - I=3 - T=90", () => {
    const r = runCase(21, 7, 3, 90);
    expect(r.drillingPerDay.reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(
      90
    );
  });

  it("10x5 - I=2 - T=90", () => {
    const r = runCase(10, 5, 2, 90);
    expect(r.drillingPerDay.reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(
      90
    );
  });

  it("14x6 - I=4 - T=950", () => {
    const r = runCase(14, 6, 4, 950);
    expect(r.drillingPerDay.reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(
      950
    );
  });
});
