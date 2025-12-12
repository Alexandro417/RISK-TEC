import React from "react";

export default function ConfirmInicioTrabajoModal({ open, onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl border border-gray-200 w-full max-w-md p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">
          ¿Iniciar trabajo?
        </h3>
        <p className="text-sm text-slate-600 mb-6">
          Esto marcará el reporte como <span className="font-semibold">En progreso</span> 
          y registrará el inicio del trabajo para esta cuadrilla.
        </p>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-gray-300 text-slate-700 text-sm hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
          >
            Iniciar trabajo
          </button>
        </div>
      </div>
    </div>
  );
}
