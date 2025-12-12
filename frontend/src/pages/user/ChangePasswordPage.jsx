import React, { useState } from "react";

export default function ChangePasswordPage() {
  const [form, setForm] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  const passwordStrength = () => {
    if (form.newPass.length >= 12) return "Fuerte";
    if (form.newPass.length >= 8) return "Media";
    if (form.newPass.length > 0) return "Débil";
    return "";
  };

  const strengthColor = {
    "Débil": "text-red-500",
    "Media": "text-yellow-500",
    "Fuerte": "text-green-600",
  };

  return (
    <div className="p-1">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Cambiar contraseña
      </h2>

      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">

        <div className="mb-4">
          <label className="font-semibold text-slate-700">Contraseña actual</label>
          <input
            type="password"
            className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
            placeholder="********"
            value={form.current}
            onChange={(e) => setForm({ ...form, current: e.target.value })}
          />
        </div>

        <div className="mb-4">
          <label className="font-semibold text-slate-700">Nueva contraseña</label>
          <input
            type="password"
            className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
            placeholder="********"
            value={form.newPass}
            onChange={(e) => setForm({ ...form, newPass: e.target.value })}
          />

          {passwordStrength() && (
            <p className={`mt-1 text-sm font-semibold ${strengthColor[passwordStrength()]}`}>
              Seguridad: {passwordStrength()}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label className="font-semibold text-slate-700">Confirmar nueva contraseña</label>
          <input
            type="password"
            className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
            placeholder="********"
            value={form.confirm}
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
          />

          {form.confirm && form.confirm !== form.newPass && (
            <p className="mt-1 text-sm text-red-500">Las contraseñas no coinciden</p>
          )}
        </div>

        <button
          className="bg-blue-600 hover:bg-blue-500 transition text-white px-6 py-3 rounded-xl text-lg font-semibold"
        >
          Guardar contraseña
        </button>

      </div>
    </div>
  );
}
