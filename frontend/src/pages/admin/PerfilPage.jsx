import React, { useState } from "react";
import { toast } from "sonner";
import ProfileAvatarUploader from "../../components/ProfileAvatarUploader.jsx";

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: "Alex Guillén",
    email: "alex@risktec.com",
    role: "Administrador",
  });

  const [avatar, setAvatar] = useState({
    file: null,
    preview: null,
  });

  const handleSave = () => {
    // Aquí luego llamaremos a la API real
    toast.success("Perfil actualizado correctamente");
  };

  return (
    <div className="p-1">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Mi Perfil</h2>

      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">

        {/* === AVATAR + DATOS === */}
        <div className="flex items-center gap-6 mb-8">

          {/* COMPONENTE PROFESIONAL */}
          <ProfileAvatarUploader avatar={avatar} setAvatar={setAvatar} />

          {/* DATOS DEL USUARIO */}
          <div>
            <h3 className="text-xl font-semibold text-slate-800">{user.name}</h3>
            <p className="text-sm text-gray-500">{user.role}</p>
          </div>
        </div>

        {/* FORMULARIO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          <div>
            <label className="font-semibold text-slate-700">Nombre completo</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700">Correo electrónico</label>
            <input
              type="email"
              className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-slate-900 outline-none"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700">Rol del sistema</label>
            <input
              type="text"
              disabled
              className="w-full p-3 bg-gray-100 border rounded-xl mt-1 text-gray-500 cursor-not-allowed"
              value={user.role}
            />
          </div>

        </div>

        {/* BOTÓN GUARDAR */}
        <div className="mt-6">
          <button
            onClick={handleSave}
            className="bg-slate-900 hover:bg-slate-800 transition text-white px-6 py-3 rounded-xl text-lg font-semibold"
          >
            Guardar cambios
          </button>
        </div>

      </div>
    </div>
  );
}
