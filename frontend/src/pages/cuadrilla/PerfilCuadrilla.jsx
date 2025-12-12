import React from "react";
import {
  User,
  Users,
  Wrench,
  Activity,
  ClipboardList,
} from "lucide-react";


export default function PerfilCuadrilla() {
  const cuadrilla = {
    nombre: "Cuadrilla A – Mantenimiento General",
    tipo: "Mantenimiento General",
    estado: "Activa",
    jefe: "Carlos González",
    miembros: [
      { nombre: "Luis Ortega", rol: "Técnico Eléctrico" },
      { nombre: "María Pérez", rol: "Técnica Hidráulica" },
      { nombre: "Juan Ramírez", rol: "Auxiliar" },
    ],
    especialidades: ["Electricidad", "Hidráulica", "Mecánica ligera"],
    indicadores: {
      atendidos: 42,
      promedio: "1.8 hrs",
      cumplimiento: "94%",
    },
    historial: [
      { id: "REP-201", titulo: "Fuga en edificio C" },
      { id: "REP-198", titulo: "Corto en tablero eléctrico" },
      { id: "REP-192", titulo: "Puerta de laboratorio dañada" },
    ],
  };

  const badgeColor =
    cuadrilla.estado === "Activa"
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700";

  return (
    <div className="p-1">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Perfil de cuadrilla
      </h2>

      {/* CARD PRINCIPAL */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">

        {/* HEADER */}
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 rounded-full bg-slate-900 text-white flex items-center justify-center text-3xl font-bold">
            {cuadrilla.nombre[0]}
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-800">
              {cuadrilla.nombre}
            </h3>
            <p className="text-gray-500">{cuadrilla.tipo}</p>

            <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${badgeColor}`}>
              {cuadrilla.estado}
            </span>
          </div>
        </div>

        {/* INFO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* JEFE */}
          <div className="border rounded-xl p-4 bg-slate-50">
            <h4 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <User size={16} /> Jefe de cuadrilla
            </h4>
            <p className="text-slate-800">{cuadrilla.jefe}</p>
          </div>

          {/* ESPECIALIDADES */}
          <div className="border rounded-xl p-4 bg-slate-50">
            <h4 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <Wrench size={16} /> Especialidades
            </h4>

            <div className="flex flex-wrap gap-2">
              {cuadrilla.especialidades.map((esp, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-slate-200 text-slate-700 text-xs rounded-full"
                >
                  {esp}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* MIEMBROS */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <Users size={16} /> Miembros de cuadrilla
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cuadrilla.miembros.map((m, idx) => (
              <div
                key={idx}
                className="border rounded-xl p-4 bg-white shadow-sm"
              >
                <div className="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-lg mb-3">
                  {m.nombre[0]}
                </div>

                <p className="font-semibold text-slate-800">{m.nombre}</p>
                <p className="text-sm text-gray-500">{m.rol}</p>
              </div>
            ))}
          </div>
        </div>

        {/* INDICADORES */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <Activity size={16} /> Indicadores
          </h4>

          <div className="grid grid-cols-3 text-center">
            <div className="p-3 border rounded-lg">
              <span className="text-2xl font-bold text-slate-900">
                {cuadrilla.indicadores.atendidos}
              </span>
              <p className="text-xs text-gray-500">Atendidos</p>
            </div>

            <div className="p-3 border rounded-lg">
              <span className="text-2xl font-bold text-slate-900">
                {cuadrilla.indicadores.promedio}
              </span>
              <p className="text-xs text-gray-500">Tiempo promedio</p>
            </div>

            <div className="p-3 border rounded-lg">
              <span className="text-2xl font-bold text-green-700">
                {cuadrilla.indicadores.cumplimiento}
              </span>
              <p className="text-xs text-gray-500">% Cumplimiento</p>
            </div>
          </div>
        </div>

        {/* HISTORIAL */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <ClipboardList size={16} /> Últimos reportes atendidos
          </h4>

          <ul className="space-y-2">
            {cuadrilla.historial.map((rep) => (
              <li
                key={rep.id}
                className="border rounded-xl p-3 bg-slate-50 hover:bg-slate-100 transition cursor-pointer"
              >
                <span className="font-semibold text-slate-800">{rep.id}</span>
                <p className="text-sm text-gray-600">{rep.titulo}</p>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
