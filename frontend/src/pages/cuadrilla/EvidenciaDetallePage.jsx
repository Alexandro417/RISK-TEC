import React, { useState } from "react";
import {
  Image as ImageIcon,
  MapPin,
  User,
  Calendar,
  Download,
  FileText,
  Send,
  AlertTriangle,
  ArrowLeft
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function EvidenciaDetallePage() {
  const navigate = useNavigate();
  const [comentario, setComentario] = useState("");

  // Datos simulados — API después
  const evidencia = {
    id: "EV-2025-001",
    reporteId: "REP-104",
    titulo: "Fotografía de fuga en baño (Edificio B)",
    url: "https://via.placeholder.com/900x500?text=Evidencia+RiskTEC",
    edificio: "Edificio B",
    zona: "Baño 2° piso",
    tipoRiesgo: "Hídrico / Resbalón",
    capturadaPor: "Carlos López",
    fecha: "15 Enero 2025 - 10:42 a.m.",
    notas:
      "Se observa acumulación de agua por tubería rota. Fuga evidente cerca del lavamanos. Requiere intervención inmediata.",
  };

  const handleDescargar = () => {
    toast.info("Descargando archivo...");
  };

  const handleAgregarComentario = () => {
    if (!comentario.trim()) return;
    toast.success("Comentario agregado al historial.");
    setComentario("");
  };

  return (
    <div className="p-1">

      {/* Botón regresar */}
      <div className="flex items-center gap-3 mb-4">
        <button
          className="p-2 rounded-lg hover:bg-slate-200 transition"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={22} className="text-slate-700" />
        </button>

        <h2 className="text-2xl font-bold text-slate-900">
          Detalle de evidencia
        </h2>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ====================================
            COLUMNA PRINCIPAL (IMAGEN)
        ===================================== */}
        <div className="xl:col-span-2 bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">

          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b bg-white">
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-400">
                Evidencia
              </p>
              <h3 className="text-lg font-semibold text-slate-900">
                {evidencia.titulo}
              </h3>
            </div>
          </div>

          {/* Imagen */}
          <div className="bg-slate-100 flex items-center justify-center">
            <img
              src={evidencia.url}
              alt="Evidencia"
              className="w-full max-h-[520px] object-cover"
            />
          </div>

          {/* Acciones */}
          <div className="px-6 py-4 flex flex-wrap gap-3 border-t bg-slate-50">
            <button
              onClick={handleDescargar}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-100 transition"
            >
              <Download size={16} />
              Descargar archivo
            </button>
          </div>
        </div>

        {/* ====================================
            COLUMNA DERECHA (INFO + COMENTARIOS)
        ===================================== */}
        <div className="space-y-6">

          {/* Información */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <h3 className="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <ImageIcon size={18} />
              Información de la evidencia
            </h3>

            <div className="space-y-4 text-sm">

              <InfoRow
                icon={<FileText size={16} className="text-slate-500" />}
                label="ID Evidencia"
                value={evidencia.id}
              />

              <InfoRow
                icon={<AlertTriangle size={16} className="text-slate-500" />}
                label="Reporte asociado"
                value={evidencia.reporteId}
              />

              <InfoRow
                icon={<MapPin size={16} className="text-slate-500" />}
                label="Ubicación"
                value={`${evidencia.edificio} – ${evidencia.zona}`}
                extra={<p className="text-xs text-red-600 mt-1">Riesgo: {evidencia.tipoRiesgo}</p>}
              />

              <InfoRow
                icon={<User size={16} className="text-slate-500" />}
                label="Capturada por"
                value={evidencia.capturadaPor}
              />

              <InfoRow
                icon={<Calendar size={16} className="text-slate-500" />}
                label="Fecha y hora"
                value={evidencia.fecha}
              />

              <div>
                <p className="text-gray-500 text-xs uppercase mb-1">
                  Notas descriptivas
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {evidencia.notas}
                </p>
              </div>
            </div>
          </div>

          {/* Comentarios */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <h3 className="text-base font-semibold text-slate-900 mb-3">
              Comentarios internos
            </h3>

            <textarea
              rows={3}
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Agrega una nota interna..."
              className="w-full border rounded-xl p-3 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
            />

            <div className="flex justify-end mt-3">
              <button
                onClick={handleAgregarComentario}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800 transition"
              >
                <Send size={16} />
                Guardar comentario
              </button>
            </div>

            {/* Comentarios previos */}
            <div className="mt-5 space-y-2">
              <p className="text-xs uppercase text-gray-400">Historial</p>

              <HistoryNote
                autor="Supervisor"
                texto="Verificar presión de tubería antes de cierre de reporte."
              />

              <HistoryNote
                autor="Cuadrilla B"
                texto="Se reemplazó tramo dañado; pendiente revisar filtraciones."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* COMPONENTES REUTILIZABLES */
function InfoRow({ icon, label, value, extra }) {
  return (
    <div className="flex items-start gap-2">
      {icon}
      <div>
        <p className="text-gray-500 text-xs uppercase">{label}</p>
        <p className="font-semibold text-slate-900">{value}</p>
        {extra}
      </div>
    </div>
  );
}

function HistoryNote({ autor, texto }) {
  return (
    <div className="text-xs bg-slate-50 border rounded-lg px-3 py-2 leading-relaxed">
      <span className="font-semibold text-slate-800">{autor}:</span> {texto}
    </div>
  );
}
