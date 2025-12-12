import React from "react";

export default function CuadrillaForm({ form, onChange, onSubmit, submitLabel = "Guardar" }) {
  const handleChange = (field, value) => {
    onChange({ ...form, [field]: value });
  };

  return (
    <form
      className="grid grid-cols-1 md:grid-cols-2 gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <div>
        <label className="font-semibold text-slate-700">Nombre de cuadrilla</label>
        <input
          type="text"
          className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Ej. Cuadrilla Eléctrica"
        />
      </div>

      <div>
        <label className="font-semibold text-slate-700">Tipo de cuadrilla</label>
        <select
          className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
          value={form.type}
          onChange={(e) => handleChange("type", e.target.value)}
        >
          <option value="">Selecciona una opción</option>
          <option value="Mantenimiento general">Mantenimiento general</option>
          <option value="Electricidad">Electricidad</option>
          <option value="Plomería">Plomería</option>
          <option value="Infraestructura">Infraestructura</option>
          <option value="Materiales y suministros">Materiales y suministros</option>
          <option value="Proveedor externo">Proveedor externo</option>
        </select>
      </div>

      <div>
        <label className="font-semibold text-slate-700">Supervisor responsable</label>
        <input
          type="text"
          className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
          value={form.supervisor}
          onChange={(e) => handleChange("supervisor", e.target.value)}
          placeholder="Nombre del supervisor"
        />
      </div>

      <div>
        <label className="font-semibold text-slate-700">Turno</label>
        <select
          className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
          value={form.shift}
          onChange={(e) => handleChange("shift", e.target.value)}
        >
          <option value="">Selecciona turno</option>
          <option value="Matutino">Matutino</option>
          <option value="Vespertino">Vespertino</option>
          <option value="Nocturno">Nocturno</option>
          <option value="Mixto">Mixto</option>
        </select>
      </div>

      <div>
        <label className="font-semibold text-slate-700">Zona de operación</label>
        <input
          type="text"
          className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
          value={form.zone}
          onChange={(e) => handleChange("zone", e.target.value)}
          placeholder="Ej. Edificio A, B, Campus norte..."
        />
      </div>

      <div>
        <label className="font-semibold text-slate-700">Integrantes</label>
        <input
          type="number"
          min={1}
          className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
          value={form.members}
          onChange={(e) => handleChange("members", e.target.value)}
        />
      </div>

      <div>
        <label className="font-semibold text-slate-700">Estado</label>
        <select
          className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
          value={form.status}
          onChange={(e) => handleChange("status", e.target.value)}
        >
          <option value="Activa">Activa</option>
          <option value="Inactiva">Inactiva</option>
        </select>
      </div>

      <div className="md:col-span-2">
        <label className="font-semibold text-slate-700">Notas internas</label>
        <textarea
          className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none h-24"
          value={form.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
          placeholder="Instrucciones adicionales, alcance, restricciones..."
        />
      </div>

      <div className="md:col-span-2 flex justify-end mt-2">
        <button
          type="submit"
          className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
