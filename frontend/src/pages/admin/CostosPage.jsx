import React from "react";

import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Separator } from "../../components/ui/separator";
import { TrendingUp, TrendingDown, Wallet, PiggyBank, BarChart } from "lucide-react";

export default function CostosPage() {

  const metrics = [
    {
      title: "Costo total de incidentes",
      value: "$245,500 MXN",
      desc: "Costos generados en los últimos 12 meses",
      icon: <TrendingDown className="h-6 w-6 text-red-600" />,
    },
    {
      title: "Inversión preventiva",
      value: "$98,000 MXN",
      desc: "Capacitación, señalización, mantenimientos",
      icon: <Wallet className="h-6 w-6 text-blue-600" />,
    },
    {
      title: "Ahorro estimado",
      value: "$147,500 MXN",
      desc: "Ahorro proyectado por mitigación de riesgos",
      icon: <PiggyBank className="h-6 w-6 text-green-600" />,
    },
    {
      title: "ROI Preventivo",
      value: "150%",
      desc: "Retorno generado por inversión en prevención",
      icon: <TrendingUp className="h-6 w-6 text-emerald-600" />,
    },
  ];

  const barras = [
    { label: "Incidentes eléctricos", costo: 45000 },
    { label: "Caídas y tropiezos", costo: 35000 },
    { label: "Fallas de infraestructura", costo: 90000 },
    { label: "Riesgos químicos", costo: 30000 },
    { label: "Otros", costo: 45500 },
  ];

  const costoMax = Math.max(...barras.map((b) => b.costo));

  return (
    <div className="p-6">

      {/* HEADER */}
      <h1 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-2">
        <BarChart className="h-6 w-6 text-blue-700" />
        Análisis de Costos y ROI Preventivo
      </h1>

      {/* CARDS DE MÉTRICAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {metrics.map((m, i) => (
          <Card key={i} className="p-5 border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-700">{m.title}</h2>
              {m.icon}
            </div>
            <p className="text-2xl font-bold mt-3">{m.value}</p>
            <p className="text-sm text-slate-500 mt-1">{m.desc}</p>
          </Card>
        ))}
      </div>

      <Separator className="my-8" />

      {/* COSTOS POR CATEGORÍA */}
      <h2 className="text-xl font-semibold text-slate-800 mb-4">Costos por Categoría</h2>

      <div className="space-y-5">
        {barras.map((b, i) => (
          <div key={i}>
            <div className="flex justify-between mb-1">
              <span className="text-slate-700 font-medium">{b.label}</span>
              <Badge className="bg-blue-100 text-blue-700">${b.costo.toLocaleString()} MXN</Badge>
            </div>

            {/* Barra visual hecha sólo con Tailwind */}
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all"
                style={{ width: `${(b.costo / costoMax) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <Separator className="my-10" />

      {/* RESUMEN FINANCIERO */}
      <Card className="p-6 border border-slate-200 shadow-sm max-w-3xl">
        <h3 className="text-xl font-semibold text-slate-800 mb-3">Resumen Financiero</h3>

        <p className="text-slate-600 mb-3">
          La inversión en prevención ha demostrado reducir significativamente los eventos de riesgo 
          dentro del campus. La relación entre el costo de incidentes y la inversión preventiva demuestra 
          un ROI positivo, reflejando la importancia de fortalecer la gestión de riesgos.
        </p>

        <ul className="list-disc pl-6 text-slate-700 space-y-2">
          <li>Menos incidentes graves registrados en los últimos 6 meses.</li>
          <li>Reducción del 40% en costos por fallas eléctricas gracias a mantenimientos preventivos.</li>
          <li>Inversión en señalización redujo el riesgo de caídas en un 55%.</li>
          <li>Se recomienda aumentar el presupuesto preventivo un 20% para 2026.</li>
        </ul>
      </Card>

    </div>
  );
}
