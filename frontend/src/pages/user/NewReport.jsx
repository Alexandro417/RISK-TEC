import React, { useState } from "react";

export default function NewReport() {
  const [imagePreview, setImagePreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  return (
    <div className="px-4 py-6 md:px-8 md:py-10 flex justify-center">
      <div className="w-full max-w-3xl">

        <h1 className="text-2xl font-bold text-slate-900 mb-6">
          Nuevo Reporte
        </h1>

        <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6">

          {/* FECHA */}
          <p className="text-sm text-slate-500 mb-6">
            Fecha: <span className="font-semibold">{new Date().toLocaleDateString()}</span>
          </p>

          {/* GRID responsive en 1 columna móvil y 2 en tablets */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Título */}
            <div className="col-span-1 md:col-span-2">
              <label className="font-semibold text-slate-700">Título *</label>
              <input
                type="text"
                className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
                placeholder="Ej. Extintor fuera de servicio"
              />
            </div>

            {/* Tipo de riesgo */}
            <div>
              <label className="font-semibold text-slate-700">Tipo de riesgo *</label>
              <select className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none">
                <option value="">Selecciona un tipo</option>
                <option>Incendio</option>
                <option>Fuga</option>
                <option>Eléctrico</option>
                <option>Infraestructura</option>
              </select>
            </div>

            {/* Prioridad */}
            <div>
              <label className="font-semibold text-slate-700">Prioridad</label>
              <select className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none">
                <option>Baja</option>
                <option>Media</option>
                <option>Alta</option>
                <option>Crítica</option>
              </select>
            </div>

            {/* Edificio */}
            <div>
              <label className="font-semibold text-slate-700">Edificio</label>
              <select className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none">
                <option value="">Selecciona uno</option>
                <option>Edificio A</option>
                <option>Edificio B</option>
                <option>Edificio C</option>
              </select>
            </div>

            {/* Ubicación exacta */}
            <div>
              <label className="font-semibold text-slate-700">Ubicación exacta</label>
              <input
                type="text"
                className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
                placeholder="Ej. 2do piso, laboratorio 2A"
              />
            </div>
          </div>

          {/* DESCRIPCIÓN (columna completa siempre) */}
          <div className="mt-6">
            <label className="font-semibold text-slate-700">Descripción *</label>
            <textarea
              className="w-full p-3 border rounded-xl mt-1 h-28 focus:ring-2 focus:ring-slate-900 outline-none"
              placeholder="Describe el incidente..."
            />
          </div>

          {/* IMAGEN */}
          <div className="mt-6">
            <label className="font-semibold text-slate-700">Evidencia fotográfica</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="block w-full p-2 border rounded-xl mt-2 cursor-pointer bg-slate-50"
            />

            {/* Vista previa */}
            {imagePreview && (
              <div className="mt-4 flex justify-center">
                <img
                  src={imagePreview}
                  className="w-56 h-56 md:w-64 md:h-64 object-cover rounded-xl border shadow-sm"
                  alt="Preview"
                />
              </div>
            )}
          </div>

          {/* BOTÓN */}
          <button
            className="w-full mt-8 bg-slate-900 text-white py-3 rounded-xl text-lg font-semibold hover:bg-slate-800 transition"
          >
            Enviar reporte
          </button>

        </div>
      </div>
    </div>
  );
}
