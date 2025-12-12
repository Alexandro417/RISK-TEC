import React from "react";

export default function CambiarPasswordPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Cambiar contraseña</h1>

      <div className="bg-white shadow-sm border border-gray-200 rounded-xl p-6 max-w-xl">

        <div className="space-y-4">

          <div>
            <label className="font-semibold text-slate-700">Contraseña actual</label>
            <input
              type="password"
              className="w-full border rounded-xl p-3 mt-1 focus:ring-2 focus:ring-slate-900"
              placeholder="********"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700">Nueva contraseña</label>
            <input
              type="password"
              className="w-full border rounded-xl p-3 mt-1 focus:ring-2 focus:ring-slate-900"
              placeholder="********"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700">Confirmar contraseña</label>
            <input
              type="password"
              className="w-full border rounded-xl p-3 mt-1 focus:ring-2 focus:ring-slate-900"
              placeholder="********"
            />
          </div>

          <button className="w-full bg-slate-900 text-white py-3 rounded-xl mt-4 font-semibold hover:bg-slate-800">
            Actualizar contraseña
          </button>

        </div>
      </div>
    </div>
  );
}
