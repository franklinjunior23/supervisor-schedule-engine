export const STATE_COLORS: Record<string, string> = {
  S: "bg-blue-500 text-white", // Subida
  I: "bg-amber-400 text-black", // Induccion
  P: "bg-emerald-500 text-white", // Perforacion
  B: "bg-rose-500 text-white", // Bajada
  D: "bg-slate-300 text-slate-700", // Descanso
  "-": "bg-white text-slate-300",
};

export const STATE_NAMES: Record<string, string> = {
  S: "Subida",
  I: "Inducción",
  P: "Perforación",
  B: "Bajada",
  D: "Descanso",
  "-": "Vacío",
};

export enum LETTER_STATES {
  S = "S",
  I = "I",
  P = "P",
  B = "B",
  D = "D",
  "-" = "-",
};
