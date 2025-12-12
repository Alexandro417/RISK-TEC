import React, { useState } from "react";

export default function CerrarReporteModal({ open, onConfirm, onCancel, reporte }) {
  const [resumen, setResumen] = useState("");
  const [materiales, setMateriales] = useState("");
  const [duracion, setDuracion] = useState("");

  const handleConfirm = () => {
    onConfirm({
      resumen,
      materiales,
      duracion,
    });
    setResumen("");
    setMateriales("");
    setDuracion("");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl border border-gray-200 w-full max-w-lg p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-1">
          Cerrar reporte {reporte?.codigo}
        </h3>
        <p className="text-sm text-slate-600 mb-4">
          Registra un breve resumen del trabajo realizado para dejar trazabilidad.
        </p>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
          <div>
            <label className="text-sm font-semibold text-slate-700">
              Resumen del trabajo
            </label>
            <textarea
              className="mt-1 w-full border rounded-xl p-3 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
              rows={3}
              value={resumen}
              onChange={(e) => setResumen(e.target.value)}
              placeholder="Describe brevemente qué se hizo, qué se reparó y observaciones relevantes."
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">
              Materiales utilizados (opcional)
            </label>
            <input
              className="mt-1 w-full border rounded-xl p-3 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
              value={materiales}
              onChange={(e) => setMateriales(e.target.value)}
              placeholder="Ej. 3 focos LED, 10m de cable THW..."
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">
              Duración del trabajo (opcional)
            </label>
            <input
              className="mt-1 w-full border rounded-xl p-3 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
              value={duracion}
              onChange={(e) => setDuracion(e.target.value)}
              placeholder="Ej. 1h 30min"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-gray-300 text-slate-700 text-sm hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-500"
          >
            Cerrar reporte
          </button>
        </div>
      </div>
    </div>
  );
}
