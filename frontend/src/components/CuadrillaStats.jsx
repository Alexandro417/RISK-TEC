import React from "react";
import { CheckCircle, Clock, AlertTriangle, Wrench } from "lucide-react";

export default function CuadrillaStats({ stats }) {
  const { completados, enProceso, pendientes, total } = stats;

  const cards = [
    {
      label: "Completados",
      value: completados,
      icon: <CheckCircle size={30} className="text-green-600" />,
      bg: "bg-green-50",
      border: "border-green-200",
    },
    {
      label: "En proceso",
      value: enProceso,
      icon: <Clock size={30} className="text-blue-600" />,
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      label: "Pendientes",
      value: pendientes,
      icon: <AlertTriangle size={30} className="text-amber-600" />,
      bg: "bg-amber-50",
      border: "border-amber-200",
    },
    {
      label: "Total asignados",
      value: total,
      icon: <Wrench size={30} className="text-slate-700" />,
      bg: "bg-slate-100",
      border: "border-slate-300",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {cards.map((c, i) => (
        <div
          key={i}
          className={`${c.bg} ${c.border} border rounded-xl p-4 flex items-center gap-4 shadow-sm`}
        >
          <div className="p-3 bg-white rounded-full shadow">{c.icon}</div>
          <div>
            <h3 className="text-2xl font-bold">{c.value}</h3>
            <p className="text-slate-600">{c.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
