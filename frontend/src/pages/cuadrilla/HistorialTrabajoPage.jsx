import React from "react";
import { CheckCircle2, Clock3, MapPin } from "lucide-react";

const HISTORIAL = [
  {
    id: "R-0995",
    titulo: "Revisión de extintores",
    edificio: "Edificio D · Nivel 3",
    fecha: "08/12/2025 · 10:15",
    estado: "Completado",
  },
  {
    id: "R-0998",
    titulo: "Prueba de alarmas",
    edificio: "Edificio A · General",
    fecha: "07/12/2025 · 17:40",
    estado: "Completado",
  },
  {
    id: "R-1001",
    titulo: "Señalética de evacuación",
    edificio: "Edificio C · Pasillos",
    fecha: "07/12/2025 · 12:05",
    estado: "Completado",
  },
];

export default function HistorialTrabajoPage() {
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-1">
        Historial de trabajo
      </h1>
      <p className="text-sm text-slate-500 mb-6">
        Registro de los reportes atendidos por la cuadrilla y sus evidencias.
      </p>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 md:p-5">
        <div className="space-y-4">
          {HISTORIAL.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 text-emerald-500">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <span className="font-mono text-slate-400">{item.id}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={14} />
                      {item.edificio}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-800">
                    {item.titulo}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end gap-1">
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock3 size={14} />
                  {item.fecha}
                </span>
                <span className="inline-flex items-center px-3 py-1 text-xs rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                  {item.estado}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
