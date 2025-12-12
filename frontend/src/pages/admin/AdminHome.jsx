import React from "react";
import {
  AlertTriangle,
  ShieldCheck,
  ClipboardList,
  Activity,
  MapPin,
  FileWarning,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

// shadcn/ui
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
// si agregas el componente de progreso más adelante:
// import { Progress } from "@/components/ui/progress";

export default function AdminHome() {
  // Datos de ejemplo (luego se conectan al backend)
  const kpis = [
    {
      label: "Riesgos activos",
      value: 12,
      trend: "+3",
      trendLabel: "vs. mes anterior",
      icon: <AlertTriangle className="h-5 w-5 text-brand-red" />,
      chip: "Críticos: 4",
      chipColor: "bg-red-100 text-red-700",
    },
    {
      label: "Incidentes este mes",
      value: 5,
      trend: "-2",
      trendLabel: "vs. mes anterior",
      icon: <Activity className="h-5 w-5 text-brand-yellow" />,
      chip: "Investigando: 2",
      chipColor: "bg-yellow-100 text-yellow-800",
    },
    {
      label: "Auditorías abiertas",
      value: 3,
      trend: "+1",
      trendLabel: "programadas",
      icon: <ClipboardList className="h-5 w-5 text-brand" />,
      chip: "Próxima: 12/12",
      chipColor: "bg-blue-100 text-blue-800",
    },
    {
      label: "Cumplimiento normativo",
      value: "87%",
      trend: "+4%",
      trendLabel: "últimos 30 días",
      icon: <ShieldCheck className="h-5 w-5 text-brand-green" />,
      chip: "Meta: 95%",
      chipColor: "bg-emerald-100 text-emerald-800",
    },
  ];

  const alertasCriticas = [
    {
      titulo: "Salida de emergencia bloqueada",
      ubicacion: "Edificio A · Planta baja",
      tipo: "Seguridad",
      prioridad: "Alta",
    },
    {
      titulo: "Extintores vencidos",
      ubicacion: "Laboratorio de Química",
      tipo: "Contra incendio",
      prioridad: "Crítica",
    },
    {
      titulo: "Ruta de evacuación sin iluminación",
      ubicacion: "Edificio C · Escalera norte",
      tipo: "Evacuación",
      prioridad: "Media",
    },
  ];

  const proximasAuditorias = [
    {
      norma: "NOM-002-STPS",
      fecha: "12 Dic 2025",
      edificio: "Edificio B",
      estado: "Programada",
    },
    {
      norma: "Protección Civil",
      fecha: "20 Dic 2025",
      edificio: "Campus completo",
      estado: "En planeación",
    },
  ];

  const planesAccion = [
    {
      accion: "Reubicar extintores y actualizar señalética",
      responsable: "Mantenimiento",
      fecha: "10 Dic 2025",
      avance: "60%",
    },
    {
      accion: "Liberar y señalizar salidas de emergencia",
      responsable: "Servicios Generales",
      fecha: "08 Dic 2025",
      avance: "30%",
    },
  ];

  return (
    <div className="min-h-screen bg-bgSoft px-4 py-6 md:px-8">
      {/* Header */}
      <header className="mb-6 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-textStrong">
            Panel de operaciones RISKTEC
          </h1>
          <p className="text-sm text-textSoft">
            Visión general del estado de riesgos, incidentes y cumplimiento del campus.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            Exportar reporte
          </Button>
          <Button size="sm" className="bg-brand text-white hover:bg-brand-light">
            Nuevo incidente
          </Button>
        </div>
      </header>

      {/* KPIs */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {kpis.map((kpi, idx) => (
          <Card key={idx} className="border border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-textSoft">
                {kpi.label}
              </CardTitle>
              <div className="p-2 rounded-full bg-slate-50">{kpi.icon}</div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-textStrong">{kpi.value}</div>
              <p className="text-xs text-textSoft">
                {kpi.trend} <span className="text-slate-400">{kpi.trendLabel}</span>
              </p>
              <span
                className={
                  "inline-flex mt-3 rounded-full px-2.5 py-0.5 text-xs font-medium " +
                  kpi.chipColor
                }
              >
                {kpi.chip}
              </span>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Zona media: riesgos por edificio + alertas críticas */}
      <section className="grid gap-4 lg:grid-cols-3 mb-6">
        {/* Riesgos por edificio (resumen operativo) */}
        <Card className="lg:col-span-2 border border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold text-textStrong">
              Riesgos por edificio
            </CardTitle>
            <Badge variant="outline" className="text-xs">
              Vista operativa
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-500 border-b">
                    <th className="py-2">Edificio</th>
                    <th className="py-2">Riesgos activos</th>
                    <th className="py-2">Incidentes recientes</th>
                    <th className="py-2">Nivel</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { edificio: "Edificio A", riesgos: 5, inc: 2, nivel: "Alto" },
                    { edificio: "Edificio B", riesgos: 3, inc: 1, nivel: "Medio" },
                    { edificio: "Edificio C", riesgos: 1, inc: 0, nivel: "Bajo" },
                  ].map((row, i) => (
                    <tr key={i} className="border-b last:border-0">
                      <td className="py-2 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-brand-light" />
                        {row.edificio}
                      </td>
                      <td className="py-2">{row.riesgos}</td>
                      <td className="py-2">{row.inc}</td>
                      <td className="py-2">
                        <span
                          className={
                            "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium " +
                            (row.nivel === "Alto"
                              ? "bg-red-100 text-red-700"
                              : row.nivel === "Medio"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-emerald-100 text-emerald-800")
                          }
                        >
                          {row.nivel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Alertas críticas */}
        <Card className="border border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold text-textStrong">
              Alertas críticas
            </CardTitle>
            <Badge className="bg-red-100 text-red-700 border-red-200 text-xs">
              {alertasCriticas.length} activas
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {alertasCriticas.map((a, i) => (
              <div
                key={i}
                className="rounded-lg border border-red-100 bg-red-50 p-3 flex flex-col gap-1"
              >
                <div className="flex items-center gap-2">
                  <FileWarning className="h-4 w-4 text-red-600" />
                  <p className="text-sm font-semibold text-red-800">
                    {a.titulo}
                  </p>
                </div>
                <p className="text-xs text-red-700 flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {a.ubicacion}
                </p>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-[11px] text-red-700">{a.tipo}</span>
                  <span className="text-[11px] font-semibold bg-red-600 text-white px-2 py-0.5 rounded-full">
                    {a.prioridad}
                  </span>
                </div>
              </div>
            ))}
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-between text-xs mt-2"
            >
              Ver todas las alertas
              <ChevronRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Zona baja: próximas auditorías y planes de acción */}
      <section className="grid gap-4 lg:grid-cols-2">
        {/* Próximas auditorías */}
        <Card className="border border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold text-textStrong">
              Próximas auditorías
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {proximasAuditorias.map((a, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between border-b last:border-0 py-2"
                >
                  <div>
                    <p className="text-sm font-semibold text-textStrong">
                      {a.norma}
                    </p>
                    <p className="text-xs text-textSoft">
                      {a.edificio} · {a.fecha}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {a.estado}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Plan de acción */}
        <Card className="border border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold text-textStrong">
              Planes de acción (CAPA)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {planesAccion.map((p, i) => (
                <div
                  key={i}
                  className="border-b last:border-0 py-2 flex flex-col gap-1"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-green" />
                    <p className="text-sm font-semibold text-textStrong">
                      {p.accion}
                    </p>
                  </div>
                  <p className="text-xs text-textSoft">
                    Responsable: <span className="font-medium">{p.responsable}</span>
                  </p>
                  <p className="text-xs text-textSoft">
                    Fecha objetivo: {p.fecha} · Avance:{" "}
                    <span className="font-medium">{p.avance}</span>
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
