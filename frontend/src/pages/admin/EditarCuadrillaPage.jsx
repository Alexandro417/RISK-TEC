import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import { ArrowLeft, UserPlus, Trash2, Users, Briefcase } from "lucide-react";
import CuadrillaAvatarUploader from "../../components/CuadrillaAvatarUploader.jsx";

export default function EditarCuadrillaPage() {
  const navigate = useNavigate();
  const { id } = useParams();

// Cargar cuadrilla desde backend (futuro)
useEffect(() => {
  console.log("Editar cuadrilla con ID:", id);
  // fetchCuadrilla(id);
}, [id]);


  // Datos simulados — después se reemplazará con fetch() al backend
  const [cuadrilla, setCuadrilla] = useState({
    nombre: "Cuadrilla Alfa",
    especialidad: "Electricidad",
    integrantes: ["Luis", "Marco", "Daniel"],
    estado: "Activa",
  });

  const [nuevoIntegrante, setNuevoIntegrante] = useState("");

  const handleGuardar = () => {
    toast.success("Cuadrilla actualizada correctamente");
    navigate("/admin/cuadrillas");
  };

  const agregarIntegrante = () => {
    if (!nuevoIntegrante.trim()) return;

    setCuadrilla({
      ...cuadrilla,
      integrantes: [...cuadrilla.integrantes, nuevoIntegrante],
    });

    setNuevoIntegrante("");
    toast.success("Integrante agregado");
  };

  const eliminarIntegrante = (nombre) => {
    setCuadrilla({
      ...cuadrilla,
      integrantes: cuadrilla.integrantes.filter((m) => m !== nombre),
    });

    toast.info("Integrante eliminado");
  };

  return (
    <div className="p-1">

      {/* HEADER */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate("/admin/cuadrillas")}
          className="p-2 rounded-lg bg-slate-200 hover:bg-slate-300 transition"
        >
          <ArrowLeft size={22} />
        </button>
        <h2 className="text-2xl font-bold text-slate-800">
          Editar Cuadrilla
        </h2>
      </div>

      {/* CARD CONTENEDORA */}
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">

        {/* AVATAR */}
        <div className="mb-8">
          <CuadrillaAvatarUploader />
        </div>

        {/* FORMULARIO PRINCIPAL */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Nombre */}
          <div>
            <label className="font-semibold text-slate-700">
              Nombre de la cuadrilla
            </label>
            <input
              type="text"
              value={cuadrilla.nombre}
              onChange={(e) =>
                setCuadrilla({ ...cuadrilla, nombre: e.target.value })
              }
              className="mt-1 w-full p-3 border rounded-xl focus:ring-2 focus:ring-slate-900 outline-none"
            />
          </div>

          {/* Especialidad */}
          <div>
            <label className="font-semibold text-slate-700 flex items-center gap-2">
              <Briefcase size={18} /> Especialidad
            </label>

            <select
              className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
              value={cuadrilla.especialidad}
              onChange={(e) =>
                setCuadrilla({ ...cuadrilla, especialidad: e.target.value })
              }
            >
              <option>Electricidad</option>
              <option>Plomería</option>
              <option>Albañilería</option>
              <option>Pintura</option>
              <option>Mantenimiento general</option>
            </select>
          </div>

          {/* Estado */}
          <div>
            <label className="font-semibold text-slate-700">Estado</label>

            <select
              className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
              value={cuadrilla.estado}
              onChange={(e) =>
                setCuadrilla({ ...cuadrilla, estado: e.target.value })
              }
            >
              <option>Activa</option>
              <option>Inactiva</option>
            </select>
          </div>

        </div>

        {/* SECCIÓN INTEGRANTES */}
        <div className="mt-10">
          <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2 mb-3">
            <Users size={20} /> Integrantes
          </h3>

          {/* AGREGAR INTEGRANTE */}
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Nuevo integrante"
              className="flex-1 p-3 border rounded-xl focus:ring-2 focus:ring-slate-900 outline-none"
              value={nuevoIntegrante}
              onChange={(e) => setNuevoIntegrante(e.target.value)}
            />
            <button
              onClick={agregarIntegrante}
              className="flex items-center gap-2 bg-slate-900 text-white px-4 rounded-xl hover:bg-slate-800 transition"
            >
              <UserPlus size={18} />
              Agregar
            </button>
          </div>

          {/* LISTA DE INTEGRANTES */}
          <div className="space-y-2">
            {cuadrilla.integrantes.map((int) => (
              <div
                key={int}
                className="p-3 bg-gray-100 rounded-xl flex justify-between items-center border"
              >
                <span className="font-medium">{int}</span>

                <button
                  className="text-red-500 hover:text-red-700 flex items-center gap-1"
                  onClick={() => eliminarIntegrante(int)}
                >
                  <Trash2 size={18} />
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* GUARDAR */}
        <div className="mt-10 flex justify-end">
          <button
            onClick={handleGuardar}
            className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl text-lg font-semibold transition flex items-center gap-2"
          >
            Guardar cambios
          </button>
        </div>
      </div>
    </div>
  );
}
