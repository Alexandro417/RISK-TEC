import React, { useState } from "react";
import { Plus, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import CuadrillaCard from "../../components/CuadrillaCard.jsx";
import AssignReportModal from "../../components/AssignReportModal.jsx";

export default function CuadrillasPage() {
  const [filterType, setFilterType] = useState("Todas");
  const [filterStatus, setFilterStatus] = useState("Todas");
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedCuadrilla, setSelectedCuadrilla] = useState(null);

  const cuadrillas = [
    {
      id: 1,
      name: "Cuadrilla Eléctrica",
      type: "Electricidad",
      supervisor: "Juan Pérez",
      members: 3,
      status: "Activa",
      assignedReports: 4,
      zone: "Edificio A, B",
    },
    {
      id: 2,
      name: "Cuadrilla Plomería",
      type: "Plomería",
      supervisor: "María López",
      members: 2,
      status: "Activa",
      assignedReports: 2,
      zone: "Edificio C",
    },
    {
      id: 3,
      name: "Mantenimiento General",
      type: "Mantenimiento general",
      supervisor: "Carlos Ruiz",
      members: 5,
      status: "Inactiva",
      assignedReports: 0,
      zone: "Campus norte",
    },
  ];

  const filtered = cuadrillas.filter((c) => {
    let ok = true;
    if (filterType !== "Todas" && c.type !== filterType) ok = false;
    if (filterStatus !== "Todas" && c.status !== filterStatus) ok = false;
    return ok;
  });

  const handleOpenAssign = (cuadrilla) => {
    setSelectedCuadrilla(cuadrilla);
    setAssignModalOpen(true);
  };

  return (
    <div className="p-1">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Cuadrillas</h2>
          <p className="text-sm text-gray-500">
            Gestión de equipos de mantenimiento y atención de incidentes.
          </p>
        </div>

        <Link
          to="/admin/cuadrillas/nueva"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
        >
          <Plus size={16} />
          Nueva cuadrilla
        </Link>
      </div>

      {/* Filtros */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4 flex flex-col md:flex-row gap-3 md:items-center">
        <div className="flex items-center gap-2 text-sm text-slate-700 font-semibold mb-1 md:mb-0">
          <Filter size={16} />
          Filtros
        </div>

        <div className="flex flex-wrap gap-3 text-sm w-full md:w-auto">
          <select
            className="p-2 border rounded-lg bg-white text-sm"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="Todas">Todos los tipos</option>
            <option value="Mantenimiento general">Mantenimiento general</option>
            <option value="Electricidad">Electricidad</option>
            <option value="Plomería">Plomería</option>
          </select>

          <select
            className="p-2 border rounded-lg bg-white text-sm"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="Todas">Todos los estados</option>
            <option value="Activa">Activa</option>
            <option value="Inactiva">Inactiva</option>
          </select>
        </div>
      </div>

      {/* Lista */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <CuadrillaCard
            key={c.id}
            cuadrilla={c}
            onAssignClick={handleOpenAssign}
          />
        ))}
        {filtered.length === 0 && (
          <div className="text-sm text-gray-500">
            No hay cuadrillas que coincidan con los filtros.
          </div>
        )}
      </div>

      {/* Modal asignar */}
      <AssignReportModal
        open={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        cuadrilla={selectedCuadrilla}
      />
    </div>
  );
}
