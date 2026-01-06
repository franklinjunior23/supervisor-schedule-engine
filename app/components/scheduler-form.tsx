import React, { useState } from "react";

export interface SchedulerFormData {
  workDays: number;
  restDays: number;
  inductionDays: number;
  drillingDays: number;
}

interface SchedulerFormProps {
  formData: SchedulerFormData;
  setFormData: (value: React.SetStateAction<SchedulerFormData>) => void;
  isCalculating: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export default function SchedulerForm({
  formData,
  setFormData,
  isCalculating,
  onSubmit,
}: SchedulerFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = (name: string, value: number, currentData: SchedulerFormData) => {
    let error = "";
    
    // Create a temporary data object for cross-field validation
    const data = { ...currentData, [name]: value };

    switch (name) {
      case "workDays":
        if (value < 1) error = "Debe ser al menos 1 día.";
        else if (value <= data.inductionDays + 1) error = `Debe ser > Inducción (${data.inductionDays}) + 1.`;
        break;
      case "restDays":
        if (value < 1) error = "Debe ser al menos 1 día.";
        break;
      case "inductionDays":
        if (value < 1 || value > 5) error = "Debe estar entre 1 y 5.";
        else if (data.workDays <= value + 1) {
            // Also re-validate workDays if induction changes
            setErrors(prev => ({ ...prev, workDays: `Debe ser > Inducción (${value}) + 1.` }));
        }
        break;
      case "drillingDays":
        if (value < 10) error = "Debe ser al menos 10 días.";
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
    return error;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numValue = Number(value);
    
    setFormData((prev) => ({
      ...prev,
      [name]: numValue,
    }));

    validateField(name, numValue, formData);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate all
    const e1 = validateField("workDays", formData.workDays, formData);
    const e2 = validateField("restDays", formData.restDays, formData);
    const e3 = validateField("inductionDays", formData.inductionDays, formData);
    const e4 = validateField("drillingDays", formData.drillingDays, formData);

    if (!e1 && !e2 && !e3 && !e4) {
        onSubmit(e);
    }
  };

  return (
    <section className="w-full mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
        Configuración del Régimen
      </h2>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Días de Trabajo (N)
          </label>
          <input
            type="number"
            name="workDays"
            value={formData.workDays}
            onChange={handleChange}
            min={1}
            disabled={isCalculating}
            className={`w-full px-4 py-2 border rounded-lg outline-none transition disabled:bg-gray-100 ${
              errors.workDays ? "border-red-500 focus:ring-red-200" : "focus:ring-blue-500 focus:border-blue-500"
            }`}
          />
          {errors.workDays && <p className="text-xs text-red-500">{errors.workDays}</p>}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Días de Descanso (M)
          </label>
          <input
            type="number"
            name="restDays"
            value={formData.restDays}
            onChange={handleChange}
            min={1}
            disabled={isCalculating}
            className={`w-full px-4 py-2 border rounded-lg outline-none transition disabled:bg-gray-100 ${
              errors.restDays ? "border-red-500 focus:ring-red-200" : "focus:ring-blue-500 focus:border-blue-500"
            }`}
          />
          {errors.restDays && <p className="text-xs text-red-500">{errors.restDays}</p>}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Días de Inducción
          </label>
          <input
            type="number"
            name="inductionDays"
            value={formData.inductionDays}
            onChange={handleChange}
            min={1}
            max={5}
            disabled={isCalculating}
            className={`w-full px-4 py-2 border rounded-lg outline-none transition disabled:bg-gray-100 ${
              errors.inductionDays ? "border-red-500 focus:ring-red-200" : "focus:ring-blue-500 focus:border-blue-500"
            }`}
          />
          <div className="flex justify-between">
            <p className="text-xs text-gray-500">Mínimo 1, Máximo 5</p>
            {errors.inductionDays && <p className="text-xs text-red-500">{errors.inductionDays}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Total Días a Visualizar
          </label>
          <input
            type="number"
            name="drillingDays"
            value={formData.drillingDays}
            onChange={handleChange}
            min={10}
            disabled={isCalculating}
            className={`w-full px-4 py-2 border rounded-lg outline-none transition disabled:bg-gray-100 ${
              errors.drillingDays ? "border-red-500 focus:ring-red-200" : "focus:ring-blue-500 focus:border-blue-500"
            }`}
          />
          {errors.drillingDays && <p className="text-xs text-red-500">{errors.drillingDays}</p>}
        </div>

        <div className="md:col-span-2 pt-2">
          <button
            type="submit"
            disabled={isCalculating}
            className={`w-full font-bold py-3 px-6 rounded-lg shadow transition transform flex justify-center items-center gap-2 ${
              isCalculating
                ? "bg-gray-400 cursor-not-allowed scale-100"
                : "bg-blue-600 hover:bg-blue-700 text-white hover:scale-[1.01] active:scale-[0.99]"
            }`}
          >
            {isCalculating ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Analizando...
              </>
            ) : (
              "Calcular Cronograma"
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
