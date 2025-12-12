import React, { useState } from "react";
import { Search,  Eye } from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/table.css"; // Opcional si tienes estilos globales

export default function AdminEvidenciasPage() {
  const [estadoFiltro, setEstadoFiltro] = useState("Todos");
  const [query, setQuery] = useState("");

  // Datos simulados
  const evidencias = [
    {
      id: "EV-001",
      reporteId: "R-1023",
      cuadrilla: "Cuadrilla Alfa",
      fecha: "2025-01-12",
      estado: "Pendiente",
      descripcion: "Fuga de agua en baño (Edificio A)"
    },
    {
      id: "EV-002",
      reporteId: "R-1009",
      cuadrilla: "Cuadrilla Beta",
      fecha: "2025-01-13",
      estado: "Validada",
      descripcion: "Revisión de extintores (Edificio D)"
    },
    {
      id: "EV-003",
      reporteId: "R-1017",
      cuadrilla: "Cuadrilla Sigma",
      fecha: "2025-01-14",
      estado: "Rechazada",
      descripcion: "Fotografías borrosas (Edificio B)"
    }
  ];

  const filtered = evidencias.filter(e => {
    const byEstado = estadoFiltro === "Todos" || e.estado === estadoFiltro;
    const byQuery =
      e.descripcion.toLowerCase().includes(query.toLowerCase()) ||
      e.reporteId.toLowerCase().includes(query.toLowerCase());
    return byEstado && byQuery;
  });

  return (
    <div className="p-5">

      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Evidencias reportadas
      </h1>
      <p className="text-sm text-slate-500 mb-6">
        Revisión y validación de evidencias enviadas por cuadrillas.
      </p>

      {/* === FILTROS SUPERIORES === */}
      <div className="bg-white border rounded-xl shadow-sm p-4 mb-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Búsqueda */}
          <div>
            <label className="text-sm text-slate-600 font-medium">
              Buscar evidencia
            </label>
            <div className="flex items-center gap-2 mt-1 p-2 border rounded-xl bg-slate-50">
              <Search size={16} className="text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por reporte, descripción…"
                className="w-full bg-transparent focus:outline-none text-sm"
              />
            </div>
          </div>

          {/* Filtro estado */}
          <div>
            <label className="text-sm text-slate-600 font-medium">
              Estado
            </label>
            <select
              className="mt-1 w-full border p-2 rounded-xl bg-slate-50 text-sm focus:ring-2 focus:ring-slate-800"
              value={estadoFiltro}
              onChange={(e) => setEstadoFiltro(e.target.value)}
            >
              <option>Todos</option>
              <option>Pendiente</option>
              <option>Validada</option>
              <option>Rechazada</option>
            </select>
          </div>

          {/* Filtro cuadrilla */}
          <div>
            <label className="text-sm text-slate-600 font-medium">
              Cuadrilla
            </label>
            <select
              className="mt-1 w-full border p-2 rounded-xl bg-slate-50 text-sm focus:ring-2 focus:ring-slate-800"
            >
              <option>Todas</option>
              <option>Cuadrilla Alfa</option>
              <option>Cuadrilla Beta</option>
              <option>Cuadrilla Sigma</option>
            </select>
          </div>

        </div>
      </div>

      {/* === TABLA DE EVIDENCIAS === */}
      <div className="bg-white border rounded-xl shadow-md p-4 overflow-x-auto">

        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b text-slate-500">
              <th className="py-2">ID</th>
              <th>Reporte</th>
              <th>Cuadrilla</th>
              <th>Descripción</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-8 text-slate-400">
                  No se encontraron evidencias
                </td>
              </tr>
            )}

            {filtered.map((e) => (
              <tr key={e.id} className="border-b hover:bg-slate-50">

                <td className="py-3 font-mono text-slate-600">{e.id}</td>
                <td className="text-slate-700">{e.reporteId}</td>
                <td className="text-slate-700">{e.cuadrilla}</td>
                <td className="text-slate-700">{e.descripcion}</td>
                <td className="text-slate-700">{e.fecha}</td>

                <td>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold
                    ${
                      e.estado === "Pendiente"
                        ? "bg-yellow-100 text-yellow-700"
                        : e.estado === "Validada"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {e.estado}
                  </span>
                </td>

                <td>
                  <Link
                    to={`/admin/evidencias/${e.id}`}
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800"
                  >
                    <Eye size={16} />
                    Ver detalle
                  </Link>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}
