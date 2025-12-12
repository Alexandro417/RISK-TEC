import React from "react";
import { MapPin, AlertTriangle, Clock } from "lucide-react";

export default function ReporteCardCuadrilla({ reporte, onClick }) {
  const prioridadColor = {
    Alta: "bg-red-100 text-red-700",
    Media: "bg-yellow-100 text-yellow-700",
    Baja: "bg-emerald-100 text-emerald-700",
  }[reporte.prioridad] || "bg-slate-100 text-slate-700";

  const estadoColor = {
    Pendiente: "bg-slate-100 text-slate-700",
    "En progreso": "bg-blue-100 text-blue-700",
    Cerrado: "bg-emerald-100 text-emerald-700",
  }[reporte.estado] || "bg-slate-100 text-slate-700";

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left bg-white border border-gray-200 rounded-xl p-4 md:p-5 hover:border-slate-400 hover:shadow-md transition flex flex-col gap-2"
    >
      <div className="flex justify-between items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">
            {reporte.codigo}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full ${estadoColor}`}>
            {reporte.estado}
          </span>
        </div>

        <span className={`text-xs px-2 py-1 rounded-full ${prioridadColor}`}>
          Prioridad {reporte.prioridad}
        </span>
      </div>

      <h3 className="font-semibold text-slate-900 text-sm md:text-base">
        {reporte.titulo}
      </h3>

      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1">
        <div className="flex items-center gap-1">
          <MapPin size={14} />
          <span>{reporte.edificio} · {reporte.ubicacion}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock size={14} />
          <span>{reporte.plazo}</span>
        </div>
        {reporte.riesgo && (
          <div className="flex items-center gap-1 text-amber-600">
            <AlertTriangle size={14} />
            <span>{reporte.riesgo}</span>
          </div>
        )}
      </div>
    </button>
  );
}
