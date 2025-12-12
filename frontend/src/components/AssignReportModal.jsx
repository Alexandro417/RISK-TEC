import React, { useState } from "react";

export default function AssignReportModal({ open, onClose, cuadrilla }) {
  const [reportId, setReportId] = useState("");
  const [priority, setPriority] = useState("Media");

  if (!open) return null;

  const handleAssign = () => {
    // Aquí luego iría la llamada al backend
    console.log("Asignando reporte", reportId, "a", cuadrilla?.name, "con prioridad", priority);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[1200]">
      <div className="bg-white rounded-xl shadow-xl border border-gray-200 w-full max-w-md p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-1">
          Asignar reporte
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Cuadrilla: <span className="font-semibold">{cuadrilla?.name}</span>
        </p>

        <div className="mb-3">
          <label className="font-semibold text-slate-700">ID del reporte</label>
          <input
            type="text"
            className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
            placeholder="Ej. REP-2025-00123"
            value={reportId}
            onChange={(e) => setReportId(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="font-semibold text-slate-700">Prioridad</label>
          <select
            className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Alta</option>
            <option>Media</option>
            <option>Baja</option>
          </select>
        </div>

        <div className="flex justify-end gap-2 mt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            onClick={handleAssign}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
          >
            Asignar
          </button>
        </div>
      </div>
    </div>
  );
}
