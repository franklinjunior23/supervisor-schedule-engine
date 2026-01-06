import { describe, it, expect } from "vitest";
import { runCase } from "../helper";
import { LETTER_STATES } from "../../app/constants";

// ---------------------------------------------------------
// CASO 1: 14x7, 5 Días de Inducción
// ---------------------------------------------------------
describe("Caso 1: Régimen 14x7 (5 días de inducción)", () => {
  const N = 14;
  const days = 40;
  // Usamos el helper runCase
  const { schedule, drillingPerDay } = runCase(N, 7, 5, days);
  const s3Entry = schedule.S3.findIndex(s => s !== LETTER_STATES["-"]);

  it("1. Siempre debe haber EXACTAMENTE 2 supervisores perforando", () => {
    if (s3Entry !== -1) {
      for (let i = s3Entry; i < days; i++) {
        // Verificar cuenta es 2
        expect(drillingPerDay[i]).toBe(2);
      }
    }
  });

  it("2. NUNCA deben estar 3 supervisores perforando al mismo tiempo", () => {
    for (let i = 0; i < days; i++) {
      // Verificar no es 3
      expect(drillingPerDay[i]).not.toBe(3);
    }
  });

  it("3. NUNCA debe haber solo 1 supervisor perforando (una vez que S3 entró)", () => {
    if (s3Entry !== -1) {
      for (let i = s3Entry; i < days; i++) {
        // Verificar no es 1
        expect(drillingPerDay[i]).not.toBe(1);
      }
    }
  });

  it("4. El Supervisor 1 (S1) SIEMPRE cumple el régimen completo sin modificaciones", () => {
    // S1 debe ser P en dia N
    expect(schedule.S1[N]).toBe(LETTER_STATES.P);
    // S1 debe ser B en dia N+1
    expect(schedule.S1[N+1]).toBe(LETTER_STATES.B);
  });

  it("5. Los Supervisores 2 y 3 (S2, S3) se ajustan para cumplir las reglas", () => {
    const diaBajada = N + 1;
    // S1 baja, otros cubren
    expect(schedule.S1[diaBajada]).toBe(LETTER_STATES.B);
    expect(schedule.S2[diaBajada]).toBe(LETTER_STATES.P);
    expect(schedule.S3[diaBajada]).toBe(LETTER_STATES.P);
  });
});

// ---------------------------------------------------------
// CASO 2: 21x7, 3 Días de Inducción
// ---------------------------------------------------------
describe("Caso 2: Régimen 21x7 (3 días de inducción)", () => {
  const N = 21;
  const days = 50;
  const { schedule, drillingPerDay } = runCase(N, 7, 3, days);
  const s3Entry = schedule.S3.findIndex(s => s !== LETTER_STATES["-"]);

  it("1. Siempre debe haber EXACTAMENTE 2 supervisores perforando", () => {
    if (s3Entry !== -1) {
      for (let i = s3Entry; i < days; i++) {
        expect(drillingPerDay[i]).toBe(2);
      }
    }
  });

  it("2. NUNCA deben estar 3 supervisores perforando al mismo tiempo", () => {
    for (let i = 0; i < days; i++) {
      expect(drillingPerDay[i]).not.toBe(3);
    }
  });

  it("3. NUNCA debe haber solo 1 supervisor perforando (una vez que S3 entró)", () => {
    if (s3Entry !== -1) {
      for (let i = s3Entry; i < days; i++) {
        expect(drillingPerDay[i]).not.toBe(1);
      }
    }
  });

  it("4. El Supervisor 1 (S1) SIEMPRE cumple el régimen completo sin modificaciones", () => {
    expect(schedule.S1[N]).toBe(LETTER_STATES.P);
    expect(schedule.S1[N+1]).toBe(LETTER_STATES.B);
  });

  it("5. Los Supervisores 2 y 3 (S2, S3) se ajustan para cumplir las reglas", () => {
    const diaBajada = N + 1;
    expect(schedule.S1[diaBajada]).toBe(LETTER_STATES.B);
    expect(schedule.S2[diaBajada]).toBe(LETTER_STATES.P);
    expect(schedule.S3[diaBajada]).toBe(LETTER_STATES.P);
  });
});

// ---------------------------------------------------------
// CASO 3: 10x5, 2 Días de Inducción
// ---------------------------------------------------------
describe("Caso 3: Régimen 10x5 (2 días de inducción)", () => {
  const N = 10;
  const days = 30;
  const { schedule, drillingPerDay } = runCase(N, 5, 2, days);
  const s3Entry = schedule.S3.findIndex(s => s !== LETTER_STATES["-"]);

  it("1. Siempre debe haber EXACTAMENTE 2 supervisores perforando", () => {
    if (s3Entry !== -1) {
      for (let i = s3Entry; i < days; i++) {
        expect(drillingPerDay[i]).toBe(2);
      }
    }
  });

  it("2. NUNCA deben estar 3 supervisores perforando al mismo tiempo", () => {
    for (let i = 0; i < days; i++) {
      expect(drillingPerDay[i]).not.toBe(3);
    }
  });

  it("3. NUNCA debe haber solo 1 supervisor perforando (una vez que S3 entró)", () => {
    if (s3Entry !== -1) {
      for (let i = s3Entry; i < days; i++) {
        expect(drillingPerDay[i]).not.toBe(1);
      }
    }
  });

  it("4. El Supervisor 1 (S1) SIEMPRE cumple el régimen completo sin modificaciones", () => {
    expect(schedule.S1[N]).toBe(LETTER_STATES.P);
    expect(schedule.S1[N+1]).toBe(LETTER_STATES.B);
  });

  it("5. Los Supervisores 2 y 3 (S2, S3) se ajustan para cumplir las reglas", () => {
    const diaBajada = N + 1;
    expect(schedule.S1[diaBajada]).toBe(LETTER_STATES.B);
    expect(schedule.S2[diaBajada]).toBe(LETTER_STATES.P);
    expect(schedule.S3[diaBajada]).toBe(LETTER_STATES.P);
  });
});

// ---------------------------------------------------------
// CASO 4: 14x6, 4 Días de Inducción
// ---------------------------------------------------------
describe("Caso 4: Régimen 14x6 (4 días de inducción)", () => {
  const N = 14;
  const days = 40;
  const { schedule, drillingPerDay } = runCase(N, 6, 4, days);
  const s3Entry = schedule.S3.findIndex(s => s !== LETTER_STATES["-"]);

  it("1. Siempre debe haber EXACTAMENTE 2 supervisores perforando", () => {
    if (s3Entry !== -1) {
      for (let i = s3Entry; i < days; i++) {
        expect(drillingPerDay[i]).toBe(2);
      }
    }
  });

  it("2. NUNCA deben estar 3 supervisores perforando al mismo tiempo", () => {
    for (let i = 0; i < days; i++) {
      expect(drillingPerDay[i]).not.toBe(3);
    }
  });

  it("3. NUNCA debe haber solo 1 supervisor perforando (una vez que S3 entró)", () => {
    if (s3Entry !== -1) {
      for (let i = s3Entry; i < days; i++) {
        expect(drillingPerDay[i]).not.toBe(1);
      }
    }
  });

  it("4. El Supervisor 1 (S1) SIEMPRE cumple el régimen completo sin modificaciones", () => {
    expect(schedule.S1[N]).toBe(LETTER_STATES.P);
    expect(schedule.S1[N+1]).toBe(LETTER_STATES.B);
  });

  it("5. Los Supervisores 2 y 3 (S2, S3) se ajustan para cumplir las reglas", () => {
    const diaBajada = N + 1;
    expect(schedule.S1[diaBajada]).toBe(LETTER_STATES.B);
    expect(schedule.S2[diaBajada]).toBe(LETTER_STATES.P);
    expect(schedule.S3[diaBajada]).toBe(LETTER_STATES.P);
  });
});
