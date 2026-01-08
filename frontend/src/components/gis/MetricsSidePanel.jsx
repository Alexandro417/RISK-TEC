import React from "react";
import {
  School,
  Building2,
  AlertTriangle,
  ShieldCheck,
  Users,
  TrendingUp
} from "lucide-react";
import BuildingMetricsPanel from "./BuildingMetricsPanel";

/**
 * 📊 Panel lateral inteligente del GIS
 * Decide qué mostrar según el estado del mapa
 */
export default function MetricsSidePanel({
  selectedBuilding,
  campusMetrics,
  onCloseBuilding
}) {
  // =========================
  // SI HAY EDIFICIO SELECCIONADO
  // =========================
  if (selectedBuilding) {
    return (
      <BuildingMetricsPanel
        building={selectedBuilding}
        onClose={onCloseBuilding}
      />
    );
  }

  // =========================
  // VISTA CAMPUS (DEFAULT)
  // =========================
  return (
    <div className="w-full lg:w-[360px] bg-white border-l shadow-xl h-full">

      {/* HEADER */}
      <div className="p-5 border-b">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <School size={20} />
          Campus TecNM Matehuala
        </h2>
        <p className="text-xs text-slate-500">
          Estado general de infraestructura
        </p>
      </div>

      {/* MÉTRICAS GENERALES */}
      <div className="p-5 grid grid-cols-2 gap-4">

        <Metric
          icon={<Building2 className="text-slate-700" />}
          label="Edificios"
          value={campusMetrics.edificios}
        />

        <Metric
          icon={<AlertTriangle className="text-red-500" />}
          label="Riesgos activos"
          value={campusMetrics.riesgos}
        />

        <Metric
          icon={<ShieldCheck className="text-green-600" />}
          label="Cumplimiento"
          value={`${campusMetrics.cumplimiento}%`}
        />

        <Metric
          icon={<Users className="text-blue-600" />}
          label="Cuadrillas activas"
          value={campusMetrics.cuadrillas}
        />
      </div>

      {/* RESUMEN */}
      <div className="px-5 pb-5">
        <div className="bg-slate-50 border rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={16} className="text-slate-600" />
            <p className="text-sm font-semibold text-slate-800">
              Resumen ejecutivo
            </p>
          </div>

          <ul className="text-xs text-slate-600 space-y-1">
            <li>• {campusMetrics.edificiosRiesgo} edificios en riesgo</li>
            <li>• {campusMetrics.evidenciasPendientes} evidencias pendientes</li>
            <li>• {campusMetrics.reportesActivos} reportes activos</li>
          </ul>
        </div>
      </div>

      {/* MENSAJE UX */}
      <div className="mt-auto p-5 border-t text-xs text-slate-500">
        Selecciona un edificio en el mapa para ver su detalle.
      </div>
    </div>
  );
}

/* =========================
   SUBCOMPONENTE MÉTRICA
========================= */

function Metric({ icon, label, value }) {
  return (
    <div className="border rounded-xl p-3 bg-slate-50">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-xs text-slate-500">{label}</span>
      </div>
      <p className="text-xl font-bold text-slate-900 mt-1">
        {value}
      </p>
    </div>
  );
}
