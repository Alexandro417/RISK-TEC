import React, { useState } from "react";

import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Separator } from "../../components/ui/separator";

import { ClipboardList, CheckCircle, AlertTriangle, CalendarDays } from "lucide-react";

export default function BitacorasPage() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  // Datos DEMO
  const bitacoras = [
    {
      id: 1,
      fecha: "02 Dic 2025",
      edificio: "Edificio A",
      responsable: "Ing. Martínez",
      estado: "Completo",
      checklist: [
        { item: "Extintores funcionando", ok: true },
        { item: "Señalización visible", ok: true },
        { item: "Rutas despejadas", ok: true },
        { item: "Instalaciones eléctricas revisadas", ok: false },
      ],
      notas: "Se detectaron contactos sueltos en aulas 102 y 105.",
    },
    {
      id: 2,
      fecha: "01 Dic 2025",
      edificio: "Edificio C",
      responsable: "Protección Civil",
      estado: "Pendiente",
      checklist: [
        { item: "Alarma de emergencia", ok: false },
        { item: "Iluminación adecuada", ok: true },
        { item: "Equipo de primeros auxilios", ok: true },
        { item: "Puertas de emergencia", ok: true },
      ],
      notas: "Falla en panel de alarma nivel 2.",
    },
    {
      id: 3,
      fecha: "29 Nov 2025",
      edificio: "Laboratorios",
      responsable: "Depto. Seguridad",
      estado: "Completo",
      checklist: [
        { item: "Duchas de emergencia", ok: true },
        { item: "Campanas extractoras", ok: true },
        { item: "Extintores químicos", ok: true },
        { item: "Ventilación adecuada", ok: true },
      ],
      notas: "Todo dentro de parámetros.",
    },
  ];

  const abrir = (b) => {
    setSelected(b);
    setOpen(true);
  };

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold flex items-center gap-2 text-slate-800">
          <ClipboardList className="h-6 w-6 text-indigo-600" />
          Bitácoras de Supervisión
        </h1>

        <Button className="bg-black text-white hover:bg-neutral-800">
          Nueva bitácora
        </Button>
      </div>

      {/* LISTA DE BITÁCORAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {bitacoras.map((b) => (
          <Card
            key={b.id}
            className="p-5 border border-slate-200 hover:shadow-md cursor-pointer transition"
            onClick={() => abrir(b)}
          >
            <h2 className="text-lg font-bold text-slate-800">{b.edificio}</h2>

            <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
              <CalendarDays className="h-4 w-4" /> {b.fecha}
            </p>

            <div className="mt-3">
              <Badge
                className={
                  b.estado === "Completo"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }
              >
                {b.estado}
              </Badge>
            </div>

            <p className="text-sm mt-3 text-slate-600">
              Responsable: <strong>{b.responsable}</strong>
            </p>

            <Separator className="my-4" />

            <p className="text-sm text-slate-700">
              {b.checklist.filter((c) => c.ok).length} / {b.checklist.length} puntos completados
            </p>
          </Card>
        ))}
      </div>

      {/* MODAL DETALLE */}
      {selected && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {selected.edificio} — {selected.fecha}
              </DialogTitle>
            </DialogHeader>

            <p className="text-sm text-slate-600 mb-3">
              Responsable: {selected.responsable}
            </p>

            <Separator className="my-4" />

            {/* CHECKLIST */}
            <div className="space-y-3">
              {selected.checklist.map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  {c.ok ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                  )}
                  <span className="text-slate-700">{c.item}</span>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <p className="text-sm text-slate-700">
              <strong>Notas:</strong> {selected.notas}
            </p>
          </DialogContent>
        </Dialog>
      )}

    </div>
  );
}
