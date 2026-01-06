export default function EmptyResult() {
  return (
    <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
      <div className="mx-auto w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center text-3xl mb-4">
        📊
      </div>
      <h3 className="text-lg font-medium text-gray-900">Listo para calcular</h3>
      <p className="text-gray-500 mt-1 max-w-md mx-auto">
        Configura los parámetros del régimen y presiona &quot;Calcular Cronograma&quot;
        para generar la visualización.
      </p>
    </div>
  );
}
