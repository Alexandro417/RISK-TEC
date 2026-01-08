import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  AlertTriangle,
  FileCheck,
  ShieldAlert,
  TrendingUp,
  DollarSign,
  Clock,
  MapPin,
  Layers,
  ClipboardList,
} from "lucide-react";

/**
 * PANEL GIS – EDIFICIO
 * Ruta final sugerida:
 * /admin/gis/edificio/:id
 */
export default function BuildingPanelPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  /* =====================================================
     DATOS SIMULADOS (BACKEND / POSTGIS DESPUÉS)
  ===================================================== */
  const edificio = {
    id,
    nombre: "Edificio B – Laboratorios",
    campus: "TecNM Campus Matehuala",
    coordenadas: [23.6514, -100.6436],
    estado: "RIESGO", // OPERATIVO | RIESGO | CRITICO
    cumplimiento: 78,
    reportesActivos: 6,
    riesgosCriticos: 2,
    evidenciasPendientes: 3,
    costoMensual: 45200,
    tiempoPromedioAtencion: "3.4 h",
    incidentesUltimoMes: 9,
  };

  /* =====================================================
     SEMÁNTICA DE ESTADO
  ===================================================== */
  const estadoConfig = {
    OPERATIVO: "bg-green-100 text-green-700",
    RIESGO: "bg-yellow-100 text-yellow-700",
    CRITICO: "bg-red-100 text-red-700",
  };

  /* =====================================================
     UI
  ===================================================== */
  return (
    <div className="p-4 md:p-6 space-y-6">

      {/* ================= HEADER ================= */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg border hover:bg-slate-100 transition"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Building2 size={22} />
              {edificio.nombre}
            </h1>
            <p className="text-sm text-slate-500 flex items-center gap-1">
              <MapPin size={14} />
              {edificio.campus}
            </p>
          </div>
        </div>

        <span
          className={`px-4 py-1.5 rounded-full text-xs font-semibold ${estadoConfig[edificio.estado]}`}
        >
          Estado: {edificio.estado}
        </span>
      </div>

      {/* ================= KPIs PRINCIPALES ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        <KpiCard
          icon={<AlertTriangle className="text-red-500" />}
          label="Reportes activos"
          value={edificio.reportesActivos}
          sub="Requieren atención"
        />

        <KpiCard
          icon={<ShieldAlert className="text-orange-500" />}
          label="Riesgos críticos"
          value={edificio.riesgosCriticos}
          sub="Nivel alto"
        />

        <KpiCard
          icon={<FileCheck className="text-yellow-500" />}
          label="Evidencias pendientes"
          value={edificio.evidenciasPendientes}
          sub="Por validar"
        />

        <KpiCard
          icon={<TrendingUp className="text-green-600" />}
          label="Cumplimiento normativo"
          value={`${edificio.cumplimiento}%`}
          sub="Auditorías"
        />
      </div>

      {/* ================= SECCIONES ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ===== MÉTRICAS DETALLADAS ===== */}
        <div className="xl:col-span-2 bg-white rounded-xl border shadow-sm p-5">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Métricas del edificio
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

            <MetricItem
              icon={<Clock size={16} />}
              label="Tiempo promedio de atención"
              value={edificio.tiempoPromedioAtencion}
            />

            <MetricItem
              icon={<AlertTriangle size={16} />}
              label="Incidentes último mes"
              value={edificio.incidentesUltimoMes}
            />

            <MetricItem
              icon={<DollarSign size={16} />}
              label="Costo mensual estimado"
              value={`$${edificio.costoMensual.toLocaleString()} MXN`}
            />

            <MetricItem
              icon={<ShieldAlert size={16} />}
              label="Nivel de riesgo"
              value={edificio.estado}
            />
          </div>
        </div>

        {/* ===== ACCESOS RÁPIDOS ===== */}
        <div className="bg-white rounded-xl border shadow-sm p-5 space-y-3">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <Layers size={18} />
            Accesos relacionados
          </h2>

          <QuickLink
            label="Ver evidencias del edificio"
            onClick={() => navigate("/admin/evidencias")}
          />

          <QuickLink
            label="Riesgos asociados"
            onClick={() => navigate("/admin/riesgos")}
          />

          <QuickLink
            label="Costos y recursos"
            onClick={() => navigate("/admin/costos")}
          />

          <QuickLink
            label="Bitácora histórica"
            onClick={() => navigate("/admin/bitacoras")}
          />

          <QuickLink
            label="Reportes del edificio"
            onClick={() => navigate("/admin/incidentes")}
            icon={<ClipboardList size={14} />}
          />
        </div>
      </div>
    </div>
  );
}

/* =====================================================
   COMPONENTES REUTILIZABLES
===================================================== */

function KpiCard({ icon, label, value, sub }) {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-4 flex items-center gap-4">
      <div className="p-2 rounded-lg bg-slate-100">{icon}</div>
      <div>
        <p className="text-xs uppercase text-slate-500">{label}</p>
        <p className="text-xl font-bold text-slate-900">{value}</p>
        <p className="text-xs text-slate-400">{sub}</p>
      </div>
    </div>
  );
}

function MetricItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 p-3 border rounded-lg bg-slate-50">
      <div className="text-slate-600">{icon}</div>
      <div>
        <p className="text-xs uppercase text-slate-500">{label}</p>
        <p className="font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function QuickLink({ label, onClick, icon }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-2 text-left px-4 py-2 rounded-lg border hover:bg-slate-100 transition text-sm font-medium text-slate-800"
    >
      {icon}
      {label}
    </button>
  );
}
