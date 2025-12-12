import React, { useState } from "react";
import {
  ArrowLeft,
  Image as ImageIcon,
  MapPin,
  User,
  Calendar,
  Download,
  CheckCircle2,
  XCircle,
  FileText,
  Send,
  AlertTriangle,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

export default function AdminEvidenciaDetalle() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [estado, setEstado] = useState("Pendiente");
  const [comentario, setComentario] = useState("");

  // Datos simulados
  const evidencia = {
    id: id || "EV-2025-001",
    reporteId: "REP-104",
    titulo: "Fotografía fuga en baño — Edificio B",
    url: "https://via.placeholder.com/1000x550?text=Evidencia+RiskTEC",
    edificio: "Edificio B",
    zona: "Baño 2° piso",
    tipoRiesgo: "Hídrico / Resbalón",
    capturadaPor: "Carlos López",
    fecha: "15 Enero 2025 · 10:42 AM",
    notas:
      "Fuga evidente en tubería del lavamanos. Acumulación de agua en el piso. Requiere revisión estructural.",
  };

  const badgeClass =
    estado === "Validada"
      ? "bg-green-100 text-green-700"
      : estado === "Rechazada"
      ? "bg-red-100 text-red-700"
      : "bg-yellow-100 text-yellow-700";

  const handleValidar = () => {
    setEstado("Validada");
    toast.success("Evidencia marcada como VALIDADA");
  };

  const handleRechazar = () => {
    setEstado("Rechazada");
    toast.error("Evidencia marcada como RECHAZADA");
  };

  const handleDescargar = () => {
    toast.info("Descargando archivo…");
  };

  const handleComentario = () => {
    if (!comentario.trim()) return;
    toast.success("Comentario agregado al historial");
    setComentario("");
  };

  return (
    <div className="p-5">

      {/* ========= ENCABEZADO & BREADCRUMBS ========= */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate("/admin/evidencias")}
          className="p-2 rounded-lg hover:bg-slate-100"
        >
          <ArrowLeft size={22} className="text-slate-700" />
        </button>

        <div>
          <p className="text-xs text-slate-500">
            Admin / Evidencias / Detalle
          </p>
          <h2 className="text-2xl font-bold text-slate-900">
            Detalle de evidencia
          </h2>
        </div>
      </div>

      {/* ========= LAYOUT PRINCIPAL ========= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ========== COLUMNA IZQUIERDA (IMAGEN) ========== */}
        <div className="xl:col-span-2 bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">

          {/* HEADER */}
          <div className="flex items-center justify-between p-5 border-b bg-white">
            <div>
              <p className="text-xs uppercase text-gray-400">Evidencia</p>
              <h3 className="text-lg font-semibold text-slate-900">
                {evidencia.titulo}
              </h3>
            </div>

            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${badgeClass}`}
            >
              {estado}
            </span>
          </div>

          {/* IMAGEN */}
          <div className="bg-slate-100 flex items-center justify-center">
            <img
              src={evidencia.url}
              alt="evidencia"
              className="w-full max-h-[550px] object-cover"
            />
          </div>

          {/* BOTONES */}
          <div className="flex flex-wrap gap-3 p-5 border-t bg-slate-50">

            <button
              onClick={handleDescargar}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-700 hover:bg-slate-100"
            >
              <Download size={16} />
              Descargar evidencia
            </button>

            <button
              onClick={handleValidar}
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700"
            >
              <CheckCircle2 size={16} />
              Validar
            </button>

            <button
              onClick={handleRechazar}
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700"
            >
              <XCircle size={16} />
              Rechazar
            </button>

          </div>
        </div>

        {/* ========== COLUMNA DERECHA (INFO + COMENTARIOS) ========== */}
        <div className="space-y-6">

          {/* === METAINFORMACIÓN === */}
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
            <h3 className="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <ImageIcon size={18} />
              Información general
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
                value={`${evidencia.edificio} — ${evidencia.zona}`}
                extra={
                  <p className="text-xs text-red-600 mt-1">
                    Riesgo detectado: {evidencia.tipoRiesgo}
                  </p>
                }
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
                  Notas de la cuadrilla
                </p>
                <p className="leading-relaxed text-slate-700">
                  {evidencia.notas}
                </p>
              </div>
            </div>
          </div>

          {/* === COMENTARIOS === */}
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">

            <h3 className="text-base font-semibold text-slate-900 mb-3">
              Comentarios internos
            </h3>

            <textarea
              className="w-full border rounded-xl p-3 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
              rows={3}
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Agrega una nota interna para el historial…"
            />

            <div className="flex justify-end mt-3">
              <button
                onClick={handleComentario}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800"
              >
                <Send size={16} />
                Guardar comentario
              </button>
            </div>

            {/* Comentarios previos */}
            <div className="mt-5 space-y-2">
              <p className="text-xs uppercase text-gray-400">Historial reciente</p>

              <HistoryItem
                autor="Supervisor"
                texto="Solicitar validar presión en tubería principal."
              />
              <HistoryItem
                autor="Jefe de Cuadrilla B"
                texto="Se reemplazó tramo dañado. Falta inspección estructural."
              />
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

/* ========= COMPONENTES REUTILIZABLES ========= */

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

function HistoryItem({ autor, texto }) {
  return (
    <div className="text-xs bg-slate-50 border rounded-lg px-3 py-2">
      <strong className="text-slate-800">{autor}: </strong> {texto}
    </div>
  );
}
