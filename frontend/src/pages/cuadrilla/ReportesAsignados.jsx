import React from "react";
import { useNavigate } from "react-router-dom";
import { Filter } from "lucide-react";
import ReporteCardCuadrilla from "../../components/ReporteCardCuadrilla.jsx";

export default function ReportesAsignados() {
  const navigate = useNavigate();

  // Datos mock – luego los reemplazas por fetch al backend
  const reportes = [
    {
      id: "R-1023",
      codigo: "R-1023",
      titulo: "Fuga de agua en pasillo",
      edificio: "Edificio A",
      ubicacion: "Laboratorios",
      prioridad: "Alta",
      estado: "Pendiente",
      plazo: "Vence en 30 min",
      riesgo: "Resbalones / daños a equipo",
    },
    {
      id: "R-1018",
      codigo: "R-1018",
      titulo: "Salida de emergencia obstruida",
      edificio: "Edificio C",
      ubicacion: "Biblioteca",
      prioridad: "Crítica",
      estado: "En progreso",
      plazo: "Vence en 1 h",
      riesgo: "Evacuación comprometida",
    },
    {
      id: "R-1014",
      codigo: "R-1014",
      titulo: "Fallo en luminaria",
      edificio: "Edificio B",
      ubicacion: "Oficinas",
      prioridad: "Media",
      estado: "Pendiente",
      plazo: "Hoy 17:00",
      riesgo: "Iluminación deficiente",
    },
  ];

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Reportes asignados
          </h1>
          <p className="text-sm text-slate-500">
            Lista de reportes que tiene asignada esta cuadrilla.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 text-slate-700 text-sm hover:bg-slate-50"
        >
          <Filter size={16} />
          Filtros
        </button>
      </div>

      <div className="space-y-3">
        {reportes.map((rep) => (
          <ReporteCardCuadrilla
            key={rep.id}
            reporte={rep}
            onClick={() => navigate(`/cuadrilla/reportes/${rep.id}`)}
          />
        ))}
      </div>
    </div>
  );
}
