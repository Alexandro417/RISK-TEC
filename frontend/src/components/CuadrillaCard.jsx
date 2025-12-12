import React from "react";
import { Users, MapPin, Activity } from "lucide-react";
import { Link } from "react-router-dom";

export default function CuadrillaCard({ cuadrilla, onAssignClick }) {
  const statusColor =
    cuadrilla.status === "Activa"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700";

  const typeColor = "bg-slate-100 text-slate-700";

  return (
    <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-4 flex flex-col gap-3 hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center text-lg font-semibold">
            {cuadrilla.name[0]}
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{cuadrilla.name}</h3>
            <p className="text-xs text-gray-500">
              Supervisor: {cuadrilla.supervisor}
            </p>
          </div>
        </div>

        <span className={`text-xs px-3 py-1 rounded-full ${statusColor}`}>
          {cuadrilla.status}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <span className={`px-2 py-1 rounded-full inline-flex items-center gap-1 ${typeColor}`}>
          <Users size={14} />
          {cuadrilla.type}
        </span>
        <span className="px-2 py-1 rounded-full bg-blue-50 text-blue-700 inline-flex items-center gap-1">
          <Activity size={14} />
          {cuadrilla.assignedReports} reportes asignados
        </span>
        <span className="px-2 py-1 rounded-full bg-amber-50 text-amber-700 inline-flex items-center gap-1">
          <MapPin size={14} />
          Zona: {cuadrilla.zone}
        </span>
      </div>

      <div className="mt-2 flex justify-end gap-2">
        <Link
          to={`/admin/cuadrillas/${cuadrilla.id}`}
          className="text-sm px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50"
        >
          Ver detalle
        </Link>
        <button
          onClick={() => onAssignClick(cuadrilla)}
          className="text-sm px-3 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
        >
          Asignar reporte
        </button>
      </div>
    </div>
  );
}
