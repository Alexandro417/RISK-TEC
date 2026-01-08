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
 */
export default function LayerTogglePanel({
  layers = {},        // 👈 DEFAULT CRÍTICO
  onToggle = () => {} // 👈 DEFAULT CRÍTICO
}) {
  return (
    <div className="bg-white border rounded-xl shadow-md p-4 w-64">

      {/* HEADER */}
      <div className="flex items-center gap-2 mb-4">
        <Layers size={18} className="text-slate-700" />
        <h3 className="text-sm font-semibold text-slate-900">
          Capas del mapa
        </h3>
      </div>

      <div className="space-y-3 text-sm">

        <LayerItem
          label="Edificios"
          icon={<Building2 size={16} />}
          checked={!!layers.buildings}
          onChange={() => onToggle("buildings")}
        />

        <LayerItem
          label="Riesgos"
          icon={<AlertTriangle size={16} />}
          checked={!!layers.risks}
          onChange={() => onToggle("risks")}
        />

        <LayerItem
          label="Evidencias"
          icon={<FileCheck size={16} />}
          checked={!!layers.evidences}
          onChange={() => onToggle("evidences")}
        />

        <LayerItem
          label="Rutas evacuación"
          icon={<Route size={16} />}
          checked={!!layers.routes}
          onChange={() => onToggle("routes")}
        />

        <LayerItem
          label="Puntos seguros"
          icon={<ShieldCheck size={16} />}
          checked={!!layers.safePoints}
          onChange={() => onToggle("safePoints")}
        />
      </div>
    </div>
  );
}

function LayerItem({ label, icon, checked, onChange }) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <div className="flex items-center gap-2">
        {icon}
        <span>{label}</span>
      </div>

      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
      />
    </label>
  );
}
