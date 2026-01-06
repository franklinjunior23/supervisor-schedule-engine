"use client";

import { useState } from "react";
import { generateSchedule } from "./core/scheduler";
import { DayState, SchedulerOutput } from "./utils/types";
import { STATE_COLORS, STATE_NAMES } from "./constants";
import EmptyResult from "./components/empty-result";
import Glosario from "./components/glosario";
import SchedulerForm, { SchedulerFormData } from "./components/scheduler-form";

export default function Home() {
  const [formData, setFormData] = useState<SchedulerFormData>({
    workDays: 14,
    restDays: 7,
    inductionDays: 5,
    drillingDays: 30,
  });

  const [result, setResult] = useState<SchedulerOutput | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);
    setError(null);
    setResult(null);

    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      const output = generateSchedule({
        workDays: formData.workDays,
        totalRestDays: formData.restDays,
        inductionDays: formData.inductionDays,
        totalDrillingDays: formData.drillingDays,
      });
      setResult(output);
    } catch (err: unknown) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Ocurrió un error inesperado al calcular el cronograma."
      );
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <main className="  p-8 font-sans max-w-4xl mx-auto">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className=" pb-4">
          <h1 className="text-3xl text-center font-bold text-gray-900">
            Algoritmo de Cronograma de Supervisores
          </h1>
        </header>

        {/* Controls & Legend */}
        <div className="grid grid-cols-1 gap-8">
          {/* Inputs */}
          <SchedulerForm
            formData={formData}
            setFormData={setFormData}
            isCalculating={isCalculating}
            onSubmit={handleCalculate}
          />

          {/* Legend */}
          <Glosario />
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r shadow-sm animate-fade-in">
            <div className="flex">
              <div className="shrink-0">
                <svg
                  className="h-5 w-5 text-red-500"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm leading-5 font-medium text-red-800">
                  Error en el cálculo
                </h3>
                <div className="mt-2 text-sm leading-5 text-red-700">
                  <p>{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {result && !isCalculating && (
          <section className="bg-white    border-gray-200 overflow-hidden animate-fade-in-up">
            <div className="p-6 border-b bg-gray-50 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-800">
                Cronograma Generado
              </h2>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-max">
                <div className="flex border-b border-gray-200">
                  <div className="sticky left-0 z-10 w-24 bg-gray-100 border-r px-3 font-bold text-gray-700 shrink-0 grid place-content-center">
                    Día
                  </div>
                  {result.schedule.S1.map((_, i) => (
                    <div
                      key={i}
                      className="w-8 text-center p-1 text-xs font-mono text-black font-semibold border-r last:border-r-0"
                    >
                      {i}
                    </div>
                  ))}
                </div>

                {/* Rows for Supervisors */}
                {(["S1", "S2", "S3"] as const).map((supId) => (
                  <div
                    key={supId}
                    className="flex border-b last:border-b-0 hover:bg-gray-50 transition"
                  >
                    <div className="sticky left-0 z-10 w-24 bg-white border-r p-1 font-bold text-gray-800 flex items-center justify-between shrink-0 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                      {supId}
                    </div>
                    {result.schedule[supId].map((state, i) => (
                      <div
                        key={i}
                        className={`w-8 text-sm flex items-center justify-center font-bold border-r border-gray-100 last:border-r-0 ${STATE_COLORS[state]}`}
                        title={`Día ${i}: ${STATE_NAMES[state]}`}
                      >
                        {state}
                      </div>
                    ))}
                  </div>
                ))}

                {/* Drilling Count Row */}
                <div className="flex bg-gray-100 border-t-2 border-gray-200">
                  <div className="sticky left-0 z-10 w-24 bg-gray-200 border-r p-1 font-bold text-gray-800 flex-shrink-0 text-sm">
                    Total P.
                  </div>
                  {result.drillingPerDay.map((count, i) => {
                    const isInvalid = count !== 2;
                    return (
                      <div
                        key={i}
                        className={`w-8 flex items-center justify-center font-mono font-bold text-sm border-r border-gray-300 last:border-r-0 ${
                          isInvalid
                            ? "bg-red-100 text-red-600"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {count}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Error List Summary */}
            {result.errors.length > 0 && (
              <div className="p-6 bg-red-50 border-t border-red-100">
                <h3 className="text-red-800 font-bold mb-2">
                  Alertas detectadas:
                </h3>
                <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                  {result.errors.map((err, idx) => (
                    <li key={idx}>
                      Día {err.day}: {err.type} ({err.detail})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* Empty State */}
        {!result && !isCalculating && !error && <EmptyResult />}
      </div>
    </main>
  );
}
