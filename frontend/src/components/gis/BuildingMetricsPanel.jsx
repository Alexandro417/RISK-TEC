import React from "react";
import {
  Building2,
  AlertTriangle,
  FileCheck,
  ShieldAlert,
  TrendingUp,
  DollarSign,
  ClipboardList,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * 🏢 Panel lateral dinámico del edificio seleccionado
 * Se renderiza cuando el usuario hace click en un edificio del mapa
 */
export default function BuildingMetricsPanel({ building, onClose }) {
  const navigate = useNavigate();

  if (!building) return null;

  const estadoColor =
    building.riesgo === "Alto"
      ? "bg-red-100 text-red-700"
      : building.riesgo === "Medio"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-green-100 text-green-700";

  return (
    <div className="w-full lg:w-[380px] bg-white border-l shadow-xl h-full flex flex-col">

      {/* ================= HEADER ================= */}
      <div className="p-5 border-b flex justify-between items-start">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Building2 size={20} />
            {building.nombre}
          </h2>
          <p className="text-xs text-slate-500">
            TecNM Campus Matehuala
          </p>
        </div>

        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600"
        >
          ✕
        </button>
      </div>

      {/* ================= ESTADO ================= */}
      <div className="px-5 pt-4">
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${estadoColor}`}
        >
          Nivel de riesgo: {building.riesgo}
        </span>
      </div>

      {/* ================= KPIs ================= */}
      <div className="grid grid-cols-2 gap-4 px-5 py-4">

        <Kpi
          icon={<AlertTriangle className="text-red-500" />}
          label="Reportes activos"
          value={building.reportes}
        />

        <Kpi
          icon={<FileCheck className="text-yellow-500" />}
          label="Evidencias pendientes"
          value={building.evidencias}
        />

        <Kpi
          icon={<ShieldAlert className="text-orange-500" />}
          label="Riesgos críticos"
          value={building.riesgosCriticos}
        />

        <Kpi
          icon={<TrendingUp className="text-green-600" />}
          label="Cumplimiento"
          value={`${building.cumplimiento}%`}
        />
      </div>

      {/* ================= COSTOS ================= */}
      <div className="px-5 py-4 border-t">
        <div className="flex items-center gap-3">
          <DollarSign className="text-slate-500" />
          <div>
            <p className="text-xs uppercase text-slate-500">
              Costo mensual estimado
            </p>
            <p className="text-lg font-bold text-slate-900">
              ${building.costoMensual.toLocaleString()} MXN
            </p>
          </div>
        </div>
      </div>

      {/* ================= ACCIONES ================= */}
      <div className="px-5 py-4 border-t space-y-2 mt-auto">

        <ActionButton
          icon={<ClipboardList size={16} />}
          label="Ver reportes del edificio"
          onClick={() => navigate("/admin/incidentes")}
        />

        <ActionButton
          icon={<FileCheck size={16} />}
          label="Evidencias asociadas"
          onClick={() => navigate("/admin/evidencias")}
        />

        <ActionButton
          icon={<ShieldAlert size={16} />}
          label="Riesgos y cumplimiento"
          onClick={() => navigate("/admin/riesgos")}
        />

        <ActionButton
          icon={<ArrowRight size={16} />}
          label="Detalle completo del edificio"
          onClick={() =>
            navigate(`/admin/gis/edificio/${building.id}`)
          }
          primary
        />
      </div>
    </div>
  );
}

/* =====================================================
   SUBCOMPONENTES
===================================================== */

function Kpi({ icon, label, value }) {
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

function ActionButton({ icon, label, onClick, primary = false }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition
        ${
          primary
            ? "bg-slate-900 text-white hover:bg-slate-800"
            : "border hover:bg-slate-100 text-slate-800"
        }`}
    >
      {icon}
      {label}
    </button>
  );
}
