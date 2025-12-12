import { Mail, Edit } from "lucide-react";

export default function UsersPage() {
  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestión de Usuarios</h1>
          <p className="text-slate-600 text-sm">
            Administra roles, accesos y estados de cada usuario.
          </p>
        </div>

        <button className="mt-3 md:mt-0 bg-slate-900 text-white px-4 py-2 rounded-xl flex items-center gap-2 shadow hover:bg-slate-800 transition">
          <span>➕</span> Nuevo usuario
        </button>
      </div>

      {/* FILTROS */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col md:flex-row gap-4">
        <select
          className="border rounded-xl p-3 w-full md:w-1/3 focus:ring-2 focus:ring-slate-900"
        >
          <option>Filtrar por rol</option>
          <option>Administrador</option>
          <option>Usuario</option>
          <option>Supervisor</option>
        </select>

        <select
          className="border rounded-xl p-3 w-full md:w-1/3 focus:ring-2 focus:ring-slate-900"
        >
          <option>Estado</option>
          <option>Activo</option>
          <option>Suspendido</option>
        </select>
      </div>

      {/* TABLA */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="p-4 font-semibold text-left">Nombre</th>
              <th className="p-4 font-semibold text-left">Correo</th>
              <th className="p-4 font-semibold text-left">Rol</th>
              <th className="p-4 font-semibold text-left">Estado</th>
              <th className="p-4 font-semibold text-left">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {[
              { name: "Alex Guillén", email: "alex@risktec.com", role: "Administrador", status: "Activo" },
              { name: "Mariana Torres", email: "mariana@risktec.com", role: "Usuario", status: "Activo" },
              { name: "Juan Pérez", email: "juan@risktec.com", role: "Supervisor", status: "Suspendido" }
            ].map((u, i) => (
              <tr key={i} className="border-b hover:bg-slate-50 transition">
                <td className="p-4">{u.name}</td>
                <td className="p-4 flex items-center gap-2">
                  <Mail size={16} /> {u.email}
                </td>
                <td className="p-4">
                  <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium">
                    {u.role}
                  </span>
                </td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      u.status === "Activo"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
                <td className="p-4">
                  <button className="flex items-center gap-2 bg-slate-900 text-white px-3 py-1 rounded-lg text-sm hover:bg-slate-800 transition">
                    <Edit size={16} /> Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}
