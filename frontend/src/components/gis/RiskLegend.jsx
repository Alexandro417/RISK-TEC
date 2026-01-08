import React from "react";
import {
  Building2,
  AlertTriangle,
  FileCheck,
  Route,
  ShieldCheck,
  Layers
} from "lucide-react";

/**
 * 🧩 Panel de control de capas GIS
 *
 * Props:
 * - layers: estado actual de capas
 * - onToggle: función para activar/desactivar capas
 */
export default function LayerTogglePanel({ layers, onToggle }) {
  return (
    <div className="bg-white border rounded-xl shadow-md p-4 w-full max-w-xs">
      
      {/* HEADER */}
      <div className="flex items-center gap-2 mb-4">
        <Layers size={18} className="text-slate-700" />
        <h3 className="text-sm font-semibold text-slate-900">
          Capas del mapa
        </h3>
      </div>

      {/* LISTA DE CAPAS */}
      <div className="space-y-3 text-sm">

        <LayerItem
          label="Edificios"
          icon={<Building2 size={16} />}
          checked={layers.buildings}
          onChange={() => onToggle("buildings")}
        />

        <LayerItem
          label="Riesgos"
          icon={<AlertTriangle size={16} />}
          checked={layers.risks}
          onChange={() => onToggle("risks")}
        />

        <LayerItem
          label="Evidencias"
          icon={<FileCheck size={16} />}
          checked={layers.evidences}
          onChange={() => onToggle("evidences")}
        />

        <LayerItem
          label="Rutas de evacuación"
          icon={<Route size={16} />}
          checked={layers.routes}
          onChange={() => onToggle("routes")}
        />

        <LayerItem
          label="Puntos seguros"
          icon={<ShieldCheck size={16} />}
          checked={layers.safePoints}
          onChange={() => onToggle("safePoints")}
        />

      </div>
    </div>
  );
}

/* =====================================================
   SUBCOMPONENTE
===================================================== */

function LayerItem({ label, icon, checked, onChange }) {
  return (
    <label className="flex items-center justify-between cursor-pointer group">
      <div className="flex items-center gap-2 text-slate-700 group-hover:text-slate-900">
        {icon}
        <span>{label}</span>
      </div>

      {/* SWITCH */}
      <div className="relative inline-flex items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <div
          className={`w-10 h-5 rounded-full transition ${
            checked ? "bg-slate-900" : "bg-slate-300"
          }`}
        />
        <div
          className={`absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition ${
            checked ? "translate-x-5" : ""
          }`}
        />
      </div>
    </label>
  );
}
