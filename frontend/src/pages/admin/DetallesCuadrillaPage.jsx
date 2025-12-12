import React from "react";
import {
  ArrowLeft,
  Activity,
  ClipboardList,
  Wallet,
  MapPin,
  Pencil
} from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";

export default function DetalleCuadrillaPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Dummy - luego esto vendrá de API
  const cuadrilla = {
    id,
    name: "Cuadrilla Eléctrica",
    type: "Electricidad",
    supervisor: "Juan Pérez",
    members: 3,
    status: "Activa",
    zone: "Edificio A, B",
    assignedReports: 4,
    completedReports: 20,
    monthCost: 15000,
  };

  return (
    <div className="p-1">

      {/* HEADER superior */}
      <div className="flex items-center justify-between mb-4">

        {/* Volver */}
        <Link
          to="/admin/cuadrillas"
          className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Volver
        </Link>

        {/* ====== BOTÓN EDITAR CUADRILLA ====== */}
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition shadow-md"
          onClick={() => navigate(`/admin/cuadrillas/${id}/editar`)}
        >
          <Pencil size={18} />
          Editar cuadrilla
        </button>
      </div>

      {/* DESCRIPCIÓN PRINCIPAL */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {cuadrilla.name}
          </h2>
          <p className="text-sm text-gray-500">
            Supervisor: {cuadrilla.supervisor} • {cuadrilla.type}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700">
            {cuadrilla.status}
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 inline-flex items-center gap-1">
            <MapPin size={14} />
            {cuadrilla.zone}
          </span>
          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700">
            {cuadrilla.members} integrantes
          </span>
        </div>
      </div>

      {/* TARJETAS DE ESTADÍSTICAS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <Activity size={20} />
          </div>
          <div>
            <div className="text-xs text-gray-500">Reportes asignados</div>
            <div className="text-xl font-bold text-slate-900">
              {cuadrilla.assignedReports}
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <ClipboardList size={20} />
          </div>
          <div>
            <div className="text-xs text-gray-500">Reportes cerrados</div>
            <div className="text-xl font-bold text-slate-900">
              {cuadrilla.completedReports}
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
            <Wallet size={20} />
          </div>
          <div>
            <div className="text-xs text-gray-500">Costo mensual</div>
            <div className="text-xl font-bold text-slate-900">
              ${cuadrilla.monthCost.toLocaleString("es-MX")}
            </div>
          </div>
        </div>
      </div>

      {/* TIMELINE DE REPORTES */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">
          Últimos reportes atendidos
        </h3>

        <div className="space-y-4 text-sm">
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2" />
            <div>
              <div className="font-semibold text-slate-800">
                REP-2025-00123 – Falla en luminarias pasillo A
              </div>
              <div className="text-gray-500">
                Cerrado • 12/11/2025 • Reemplazo de balastro y luminarias.
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2" />
            <div>
              <div className="font-semibold text-slate-800">
                REP-2025-00108 – Tablero eléctrico laboratorio
              </div>
              <div className="text-gray-500">
                Cerrado • 09/11/2025 • Ajuste de breakers y pruebas de carga.
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-amber-500 mt-2" />
            <div>
              <div className="font-semibold text-slate-800">
                REP-2025-00130 – Verificación toma corriente Auditorio
              </div>
              <div className="text-gray-500">
                En proceso • 13/11/2025 • Esperando autorización corte energía.
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
