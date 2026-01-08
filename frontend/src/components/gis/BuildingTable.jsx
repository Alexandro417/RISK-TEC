import React, { useState } from "react";
import {
  Building2,
  Eye,
  ArrowUpDown
} from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * 📋 Tabla comparativa de edificios
 * Uso: Dashboard GIS / Subdirección / Recursos
 */
export default function BuildingTable({ buildings }) {
  const navigate = useNavigate();
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");

  /* =========================
     ORDENAMIENTO
  ========================= */
  const sortedBuildings = [...buildings].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
    if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  /* =========================
     UI
  ========================= */
  return (
    <div className="bg-white border rounded-xl shadow-md overflow-hidden">

      {/* HEADER */}
      <div className="px-5 py-4 border-b">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Building2 size={20} />
          Estado de edificios
        </h2>
        <p className="text-xs text-slate-500">
          Comparativo general de infraestructura del campus
        </p>
      </div>

      {/* TABLA */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b">
            <tr className="text-left text-slate-600">
              <Th label="Edificio" onClick={() => handleSort("nombre")} />
              <Th label="Riesgo" onClick={() => handleSort("riesgoNivel")} />
              <Th label="Cumplimiento" onClick={() => handleSort("cumplimiento")} />
              <Th label="Reportes" onClick={() => handleSort("reportes")} />
              <Th label="Costo mensual" onClick={() => handleSort("costo")} />
              <th className="px-4 py-3"></th>
            </tr>
          </thead>

          <tbody>
            {sortedBuildings.map((b) => (
              <tr
                key={b.id}
                className="border-b hover:bg-slate-50 transition"
              >
                <td className="px-4 py-3 font-medium text-slate-900">
                  {b.nombre}
                </td>

                <td className="px-4 py-3">
                  <RiesgoBadge nivel={b.riesgoNivel} />
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`font-semibold ${
                      b.cumplimiento >= 80
                        ? "text-green-600"
                        : b.cumplimiento >= 60
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    {b.cumplimiento}%
                  </span>
                </td>

                <td className="px-4 py-3 text-slate-700">
                  {b.reportes}
                </td>

                <td className="px-4 py-3 text-slate-700">
                    {typeof b.costo === "number" 
                    ? `$${b.costo.toLocaleString()} MXN`
                    : "—"}
                </td>

                <td className="px-4 py-3">
                  <button
                    onClick={() =>
                      navigate(`/admin/gis/edificio/${b.id}`)
                    }
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-xs font-medium"
                  >
                    <Eye size={14} />
                    Ver detalle
                  </button>
                </td>
              </tr>
            ))}

            {sortedBuildings.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-8 text-slate-400"
                >
                  No hay edificios registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* =========================
   SUBCOMPONENTES
========================= */

function Th({ label, onClick }) {
  return (
    <th
      onClick={onClick}
      className="px-4 py-3 cursor-pointer select-none"
    >
      <div className="flex items-center gap-1">
        {label}
        <ArrowUpDown size={12} className="text-slate-400" />
      </div>
    </th>
  );
}

function RiesgoBadge({ nivel }) {
  const map = {
    Bajo: "bg-green-100 text-green-700",
    Medio: "bg-yellow-100 text-yellow-700",
    Alto: "bg-red-100 text-red-700"
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        map[nivel] || "bg-slate-100 text-slate-600"
      }`}
    >
      {nivel}
    </span>
  );
}
