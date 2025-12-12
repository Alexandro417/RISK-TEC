import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import CuadrillaForm from "../../components/CuadrillaForm.jsx";

export default function NuevaCuadrillaPage() {
  const [form, setForm] = useState({
    name: "",
    type: "",
    supervisor: "",
    shift: "",
    zone: "",
    members: 1,
    status: "Activa",
    notes: "",
  });

  const handleSubmit = () => {
    // Aquí luego va la llamada al backend
    console.log("Crear cuadrilla", form);
    toast.success("Cuadrilla creada correctamente");
  };

  return (
    <div className="p-1">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Link
            to="/admin/cuadrillas"
            className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft size={16} />
            Volver
          </Link>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-slate-900 mb-1">
        Nueva cuadrilla
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Registra una nueva cuadrilla para asignar tareas y reportes.
      </p>

      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
        <CuadrillaForm
          form={form}
          onChange={setForm}
          onSubmit={handleSubmit}
          submitLabel="Crear cuadrilla"
        />
      </div>
    </div>
  );
}
