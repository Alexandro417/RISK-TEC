export default function GuidesPage() {
  const guides = [
    { id: 1, name: "Protocolo de evacuación", file: "#" },
    { id: 2, name: "Uso correcto de extintores", file: "#" },
    { id: 3, name: "Primeros auxilios básicos", file: "#" },
  ];

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Guías y manuales</h1>

      <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">

        <ul className="space-y-4">
          {guides.map((g) => (
            <li key={g.id} className="flex justify-between items-center border-b pb-3">
              <span className="text-slate-700">{g.name}</span>
              <a
                href={g.file}
                className="font-semibold text-blue-600 hover:underline"
              >
                Descargar
              </a>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}
