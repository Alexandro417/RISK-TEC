import React from "react";
import { AlertTriangle, CheckCircle2, Clock3, MapPin } from "lucide-react";

export default function PanelCuadrilla() {
  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            Panel de cuadrilla
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Vista rápida de los reportes asignados, progreso y próximas tareas.
          </p>
        </div>

        <div className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-full px-3 py-1">
          Turno actual · Campus Principal
        </div>
      </div>

      {/* CARDS RESUMEN */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <SummaryCard
          icon={<AlertTriangle className="text-red-500" size={22} />}
          label="Reportes asignados"
          value="8"
          pill="3 de alta prioridad"
          pillColor="bg-red-50 text-red-600"
        />
        <SummaryCard
          icon={<Clock3 className="text-amber-500" size={22} />}
          label="En progreso"
          value="4"
          pill="2 con plazo hoy"
          pillColor="bg-amber-50 text-amber-600"
        />
        <SummaryCard
          icon={<CheckCircle2 className="text-emerald-500" size={22} />}
          label="Completados hoy"
          value="5"
          pill="Últimas 24 horas"
          pillColor="bg-emerald-50 text-emerald-600"
        />
      </div>

      {/* GRILLA PRINCIPAL */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Próximas tareas */}
        <div className="lg:col-span-2 bg-slate-50 rounded-xl border border-slate-200 p-4 md:p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800">Próximos trabajos</h2>
            <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-500">
              Ordenados por prioridad
            </span>
          </div>

          <div className="space-y-3">
            {[
              {
                id: "R-1023",
                edificio: "Edificio A · Laboratorios",
                riesgo: "Fuga de agua en pasillo",
                prioridad: "Alta",
                hora: "Dentro de 30 min",
              },
              {
                id: "R-1018",
                edificio: "Edificio C · Biblioteca",
                riesgo: "Salida de emergencia obstruida",
                prioridad: "Crítica",
                hora: "Vence en 1 h",
              },
              {
                id: "R-1014",
                edificio: "Edificio B · Oficinas",
                riesgo: "Fallo en luminaria",
                prioridad: "Media",
                hora: "Hoy 17:00",
              },
            ].map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-2 shadow-sm hover:shadow-md hover:-translate-y-[1px] transition"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <span className="font-mono text-slate-400">{item.id}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={14} />
                      {item.edificio}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">
                    {item.riesgo}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <PriorityBadge prioridad={item.prioridad} />
                  <span className="text-xs text-slate-500">{item.hora}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actividad reciente */}
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 md:p-5">
          <h2 className="font-semibold text-slate-800 mb-4">
            Actividad reciente
          </h2>

          <div className="space-y-4 text-sm">
            <TimelineItem
              title="Trabajo finalizado"
              detail="R-1009 · Revisión de extintores · Edificio D"
              time="Hace 12 min"
              color="emerald"
            />
            <TimelineItem
              title="Evidencias enviadas"
              detail="R-1003 · Reparación de luminarias · Edificio B"
              time="Hace 35 min"
              color="blue"
            />
            <TimelineItem
              title="Nuevo reporte asignado"
              detail="R-1023 · Fuga de agua · Edificio A"
              time="Hace 1 h"
              color="amber"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ icon, label, value, pill, pillColor }) {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 md:p-5 flex flex-col gap-3 shadow-sm hover:shadow-md hover:-translate-y-[1px] transition">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-600">{label}</span>
        {icon}
      </div>
      <div className="text-3xl font-semibold text-slate-900">{value}</div>
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${pillColor}`}
      >
        {pill}
      </span>
    </div>
  );
}

function PriorityBadge({ prioridad }) {
  const map = {
    Crítica: "bg-red-50 text-red-600 border-red-200",
    Alta: "bg-amber-50 text-amber-600 border-amber-200",
    Media: "bg-blue-50 text-blue-600 border-blue-200",
    Baja: "bg-slate-50 text-slate-500 border-slate-200",
  };
  return (
    <span
      className={`text-xs font-semibold px-3 py-1 rounded-full border ${map[prioridad] || map.Media}`}
    >
      {prioridad}
    </span>
  );
}

function TimelineItem({ title, detail, time, color }) {
  const dotColor = {
    emerald: "bg-emerald-500",
    blue: "bg-blue-500",
    amber: "bg-amber-500",
  }[color];

  return (
    <div className="flex gap-3">
      <div className="mt-1">
        <span className={`w-2 h-2 rounded-full block ${dotColor}`} />
      </div>
      <div>
        <div className="font-medium text-slate-800">{title}</div>
        <div className="text-slate-500 text-xs mb-1">{detail}</div>
        <div className="text-[11px] text-slate-400 uppercase tracking-wide">
          {time}
        </div>
      </div>
    </div>
  );
}
