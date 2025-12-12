export default function UserHome() {
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Mapa del Campus</h1>

      <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
        <p className="text-slate-600 mb-4">
          Aquí puedes visualizar el mapa interactivo con zonas de riesgo,
          edificios, rutas de evacuación y puntos estratégicos.
        </p>

        <div className="w-full h-96 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500">
          {/* Aquí irá el mapa real de Leaflet */}
          Mapa interactivo
        </div>
      </div>
    </div>
  );
}
