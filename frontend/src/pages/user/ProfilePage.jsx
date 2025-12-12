import React from "react";

export default function ProfilePage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Mi Perfil</h1>

      <div className="bg-white shadow-sm border border-gray-200 rounded-xl p-6 max-w-xl">

        {/* AVATAR */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center text-2xl font-bold">
            A
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Alex Guillen</h2>
            <p className="text-gray-500">Usuario</p>
          </div>
        </div>

        {/* CAMPOS */}
        <div className="space-y-4">

          <div>
            <label className="font-semibold text-slate-700">Nombre completo</label>
            <input
              type="text"
              className="w-full border rounded-xl p-3 mt-1 focus:ring-2 focus:ring-slate-900"
              defaultValue="Alex Guillen"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700">Correo electrónico</label>
            <input
              type="email"
              className="w-full border rounded-xl p-3 mt-1 focus:ring-2 focus:ring-slate-900"
              defaultValue="alex@correo.com"
            />
          </div>

          <button className="w-full bg-slate-900 text-white py-3 rounded-xl mt-4 font-semibold hover:bg-slate-800">
            Guardar cambios
          </button>

        </div>
      </div>
    </div>
  );
}
