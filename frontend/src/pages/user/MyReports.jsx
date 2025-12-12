export default function MyReports() {
  const reports = [
    { id: 1, title: "Fuga de agua", status: "Pendiente" },
    { id: 2, title: "Extintor descargado", status: "Resuelto" },
  ];

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Mis reportes</h1>

      <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">

        <table className="w-full text-left">
          <thead>
            <tr className="text-slate-700 border-b">
              <th className="pb-3">Título</th>
              <th className="pb-3">Estado</th>
              <th className="pb-3">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((r) => (
              <tr key={r.id} className="border-b last:border-none">
                <td className="py-3">{r.title}</td>
                <td className="py-3">
                  <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-sm">
                    {r.status}
                  </span>
                </td>
                <td className="py-3">
                  <button className="text-blue-700 font-semibold hover:underline">
                    Ver detalles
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
