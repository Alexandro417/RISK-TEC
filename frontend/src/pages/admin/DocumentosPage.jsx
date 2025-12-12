import React, { useState } from "react";

import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Separator } from "../../components/ui/separator";

import { FileText, Download, Eye, Folder, Tag, CalendarDays } from "lucide-react";

export default function DocumentosPage() {
  const [open, setOpen] = useState(false);
  const [doc, setDoc] = useState(null);

  const documentos = [
    {
      id: 1,
      nombre: "Plan de Emergencia General",
      categoria: "Emergencias",
      fecha: "05 Oct 2025",
      descripcion: "Procedimientos generales ante evacuación, incendio y siniestros.",
      archivo: "plan_emergencia.pdf",
      color: "bg-blue-100 text-blue-700",
    },
    {
      id: 2,
      nombre: "Dictamen Estructural 2025",
      categoria: "Infraestructura",
      fecha: "12 Ago 2025",
      descripcion: "Evaluación estructural anual de edificios principales.",
      archivo: "dictamen_2025.pdf",
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      id: 3,
      nombre: "Manual del Brigadista",
      categoria: "Capacitación",
      fecha: "01 Jul 2025",
      descripcion: "Guía operativa para brigadas internas de emergencia.",
      archivo: "manual_brigadista.pdf",
      color: "bg-orange-100 text-orange-700",
    },
    {
      id: 4,
      nombre: "Layout GIS – Edificio A",
      categoria: "Layout GIS",
      fecha: "18 Nov 2025",
      descripcion: "Plano con zonas seguras y rutas de evacuación.",
      archivo: "layout_edificio_a.pdf",
      color: "bg-purple-100 text-purple-700",
    },
  ];

  const abrir = (d) => {
    setDoc(d);
    setOpen(true);
  };

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Folder className="h-6 w-6 text-indigo-600" />
          Gestión Documental
        </h1>

        <Button className="bg-black text-white hover:bg-neutral-800">
          Subir documento
        </Button>
      </div>

      {/* DOCUMENT LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {documentos.map((d) => (
          <Card
            key={d.id}
            className="p-5 border border-slate-200 hover:shadow-md transition cursor-pointer"
            onClick={() => abrir(d)}
          >
            <div className="flex justify-between">
              <FileText className="h-6 w-6 text-slate-700" />
              <Badge className={d.color}>{d.categoria}</Badge>
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-800">{d.nombre}</h2>

            <p className="mt-2 text-sm text-slate-600">{d.descripcion}</p>

            <div className="flex items-center gap-2 text-sm text-slate-500 mt-4">
              <CalendarDays className="h-4 w-4" /> {d.fecha}
            </div>
          </Card>
        ))}
      </div>

      {/* MODAL DETALLE */}
      {doc && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{doc.nombre}</DialogTitle>
            </DialogHeader>

            <p className="text-sm text-slate-600">{doc.descripcion}</p>

            <div className="flex items-center gap-3 mt-4">
              <Tag className="h-4 w-4 text-slate-500" />
              <span className="text-sm">{doc.categoria}</span>
            </div>

            <div className="flex items-center gap-3 mt-2">
              <CalendarDays className="h-4 w-4 text-slate-500" />
              <span className="text-sm">{doc.fecha}</span>
            </div>

            <Separator className="my-4" />

            <div className="flex gap-3">
              <Button className="bg-black text-white w-full hover:bg-neutral-800 flex items-center gap-2">
                <Eye className="h-4 w-4" /> Ver documento
              </Button>

              <Button className="bg-blue-600 text-white w-full hover:bg-blue-700 flex items-center gap-2">
                <Download className="h-4 w-4" /> Descargar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

    </div>
  );
}
