import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowLeft,
  MapPin,
  Clock,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

import ConfirmInicioTrabajoModal from "../../components/ConfirmInicioTrabajoModal.jsx";
import CerrarReporteModal from "../../components/CerrarReporteModal.jsx";
import EvidenciaUploader from "../../components/EvidenciaUploader.jsx";

// Datos mock para demo
const MOCK_REPORTES = {
  "R-1023": {
    id: "R-1023",
    codigo: "R-1023",
    titulo: "Fuga de agua en pasillo",
    descripcion:
      "Se detecta fuga constante en tubería de agua potable en el pasillo principal del laboratorio. Hay acumulación de agua en el piso.",
    edificio: "Edificio A",
    ubicacion: "Laboratorios · Pasillo central",
    prioridad: "Alta",
    riesgo: "Resbalones / daños a equipo eléctrico",
    plazo: "Vence en 30 min",
  },
};

export default function ReporteDetalleCuadrilla() {
  const { id } = useParams();
  const navigate = useNavigate();

  const data = MOCK_REPORTES[id] || Object.values(MOCK_REPORTES)[0];

  const [estado, setEstado] = useState("Pendiente"); // Pendiente | En progreso | Cerrado
  const [showInicioModal, setShowInicioModal] = useState(false);
  const [showCerrarModal, setShowCerrarModal] = useState(false);
  const [evidencias, setEvidencias] = useState([]);

  const handleConfirmInicio = () => {
    setEstado("En progreso");
    setShowInicioModal(false);
    toast.success("Trabajo iniciado. El reporte está en progreso.");
  };

  const handleCerrarReporte = (payload) => {
    setEstado("Cerrado");
    setShowCerrarModal(false);
    // Aquí después enviarás payload + evidencias al backend
    toast.success("Reporte cerrado correctamente.");
  };

  return (
    <div className="p-4 md:p-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="p-2 rounded-full hover:bg-slate-100"
            onClick={() => navigate("/cuadrilla/reportes")}
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span className="font-semibold">{data.codigo}</span>
              <span>•</span>
              <span>{estado}</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900">
              {data.titulo}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {estado === "Pendiente" && (
            <button
              onClick={() => setShowInicioModal(true)}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
            >
              Iniciar trabajo
            </button>
          )}

          {estado === "En progreso" && (
            <>
              <button
                type="button"
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm text-slate-700 hover:bg-slate-50"
              >
                Registrar visita
              </button>
              <button
                type="button"
                onClick={() => setShowCerrarModal(true)}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-500 flex items-center gap-2"
              >
                <CheckCircle2 size={16} />
                Cerrar reporte
              </button>
            </>
          )}
        </div>
      </div>

      {/* LAYOUT DOS COLUMNAS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* COLUMNA PRINCIPAL */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-slate-700 mb-2">
              Detalles del reporte
            </h2>

            <p className="text-sm text-slate-600 mb-4">
              {data.descripcion}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-slate-500" />
                <span>
                  <span className="font-semibold">{data.edificio}</span> ·{" "}
                  {data.ubicacion}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Clock size={16} className="text-slate-500" />
                <span>{data.plazo}</span>
              </div>

              <div className="flex items-center gap-2">
                <AlertTriangle size={16} className="text-amber-500" />
                <span>{data.riesgo}</span>
              </div>

              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Prioridad
                </span>
                <div className="mt-1 inline-flex items-center px-2 py-1 rounded-full bg-red-100 text-red-700 text-xs">
                  Alta
                </div>
              </div>
            </div>
          </div>

          {/* EVIDENCIAS INLINE */}
          <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-700">
                Evidencias
              </h2>
              <Link
                to={`/cuadrilla/evidencias?reporte=${data.id}`}
                className="text-xs text-slate-500 hover:text-slate-800"
              >
                Ver todas las evidencias
              </Link>
            </div>

            <EvidenciaUploader onUpload={setEvidencias} />

            {evidencias.length > 0 && (
              <p className="text-xs text-slate-500">
                {evidencias.length} archivo(s) listo(s) para guardar.  
                (En el futuro se enviarán al backend al cerrar el reporte.)
              </p>
            )}
          </div>
        </div>

        {/* COLUMNA DERECHA: TIMELINE SIMPLE */}
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <h2 className="text-sm font-semibold text-slate-700 mb-2">
              Estado del trabajo
            </h2>
            <p className="text-sm text-slate-600 mb-1">
              Estado actual:{" "}
              <span className="font-semibold">{estado}</span>
            </p>
            <p className="text-xs text-slate-500">
              Aquí después podrás mostrar timestamps reales de inicio, pausas y
              cierre del trabajo.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <h2 className="text-sm font-semibold text-slate-700 mb-2">
              Historial reciente
            </h2>
            <ul className="text-xs text-slate-600 space-y-1">
              <li>• Reporte creado por sistema de riesgos.</li>
              <li>• Asignado a Cuadrilla Alfa.</li>
              {estado !== "Pendiente" && <li>• Trabajo iniciado por cuadrilla.</li>}
              {estado === "Cerrado" && <li>• Reporte cerrado y enviado a auditoría.</li>}
            </ul>
          </div>
        </div>
      </div>

      {/* MODALES */}
      <ConfirmInicioTrabajoModal
        open={showInicioModal}
        onConfirm={handleConfirmInicio}
        onCancel={() => setShowInicioModal(false)}
      />

      <CerrarReporteModal
        open={showCerrarModal}
        reporte={data}
        onConfirm={handleCerrarReporte}
        onCancel={() => setShowCerrarModal(false)}
      />
    </div>
  );
}
