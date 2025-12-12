import React, { useState } from "react";
import { UploadCloud, Paperclip, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function EvidenciasPage() {
  const [files, setFiles] = useState([]);

  const handleFilesChange = (e) => {
    setFiles(Array.from(e.target.files || []));
  };

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-1">
        Evidencias de trabajo
      </h1>
      <p className="text-sm text-slate-500 mb-6">
        Adjunta fotografías e información de las actividades realizadas por la cuadrilla.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* FORMULARIO */}
        <div className="lg:col-span-2 bg-slate-50 rounded-xl border border-slate-200 p-4 md:p-5">
          <h2 className="font-semibold text-slate-800 mb-4">
            Registrar nuevas evidencias
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Reporte atendido
              </label>
              <select className="w-full p-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-900">
                <option>Selecciona el reporte...</option>
                <option>R-1003 · Luminaria apagada · Edificio B</option>
                <option>R-1011 · Salida bloqueada · Edificio C</option>
                <option>R-1017 · Fuga en lavabo · Edificio A</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Descripción del trabajo realizado
              </label>
              <textarea
                className="w-full h-28 p-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                placeholder="Describe brevemente qué se hizo, qué se reemplazó o reparó..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Materiales utilizados
                </label>
                <textarea
                  className="w-full h-20 p-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                  placeholder="Ej. 2 focos LED, 1 metro de cable, conectores..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Tiempo invertido (horas)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  className="w-full p-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                  placeholder="Ej. 1.5"
                />
              </div>
            </div>

            {/* UPLOAD DE ARCHIVOS */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Fotografías / documentos
              </label>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl px-4 py-6 text-center cursor-pointer hover:border-slate-400 hover:bg-slate-50 transition">
                <UploadCloud className="text-slate-500 mb-2" size={24} />
                <span className="text-sm text-slate-700 font-medium">
                  Haz clic para seleccionar archivos
                </span>
                <span className="text-xs text-slate-500 mt-1">
                  Formatos permitidos: JPG, PNG, PDF (máx. 10 MB)
                </span>
                <input
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleFilesChange}
                />
              </label>

              {files.length > 0 && (
                <div className="mt-3 text-xs text-slate-600">
                  <p className="font-medium mb-1">Archivos seleccionados:</p>
                  <ul className="space-y-1">
                    {files.map((f) => (
                      <li key={f.name} className="flex items-center gap-1">
                        <Paperclip size={12} className="text-slate-400" />
                        <span>{f.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-2">
              <button className="inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-800 transition">
                <CheckCircle2 size={18} />
                Enviar evidencias
              </button>
            </div>
          </div>
        </div>

        {/* HISTORIAL RESUMIDO */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 md:p-5">
          <h2 className="font-semibold text-slate-800 mb-4">
            Últimas evidencias enviadas
          </h2>

          <div className="space-y-3 text-sm">
            <EvidenceItem
              id="R-1003"
              desc="Reemplazo de luminarias en pasillo"
              time="Hace 20 min"
            />
            <EvidenceItem
              id="R-1001"
              desc="Retiro de obstáculos en ruta de evacuación"
              time="Hace 2 h"
            />
            <EvidenceItem
              id="R-0998"
              desc="Revisión de señalética fotoluminiscente"
              time="Ayer · 17:30"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function EvidenceItem({ id, desc, time }) {
  const navigate = useNavigate();

  return (
    <div
      className="border border-slate-200 rounded-xl px-3 py-2.5 flex flex-col gap-1 hover:bg-slate-100 cursor-pointer transition"
      onClick={() => navigate(`/cuadrilla/evidencias/${id}`)}
    >
      <div className="flex justify-between items-center">
        <span className="font-mono text-xs text-slate-400">{id}</span>
        <span className="text-[11px] text-slate-400">{time}</span>
      </div>
      <div className="text-slate-700 text-sm">{desc}</div>

      {/* Link visual */}
      <span className="text-[11px] text-blue-600 hover:underline">
        Ver detalle
      </span>
    </div>
  );
}
