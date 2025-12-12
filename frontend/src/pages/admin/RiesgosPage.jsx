import React, { useState } from "react";

// shadcn components
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Separator } from "../../components/ui/separator";

// shadcn inputs
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";

// icons
import { AlertTriangle, ShieldCheck, Flame, Zap, Factory } from "lucide-react";

export default function RiesgosPage() {
  const [open, setOpen] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState(null);

  // Ejemplo de riesgos
  const riesgos = [
    {
      id: 1,
      tipo: "Incendio",
      edificio: "Edificio A",
      nivel: "Crítico",
      estado: "Sin mitigar",
      icon: <Flame className="text-red-600" />,
      descripcion: "Extintores caducados y cableado expuesto.",
    },
    {
      id: 2,
      tipo: "Eléctrico",
      edificio: "Laboratorio 2",
      nivel: "Alto",
      estado: "En proceso",
      icon: <Zap className="text-yellow-600" />,
      descripcion: "Sobrecarga en reguladores y contactos dañados.",
    },
    {
      id: 3,
      tipo: "Químico",
      edificio: "Laboratorio Química",
      nivel: "Medio",
      estado: "Mitigado",
      icon: <Factory className="text-blue-700" />,
      descripcion: "Almacenamiento correcto, ventilación adecuada.",
    },
    {
      id: 4,
      tipo: "Estructural",
      edificio: "Edificio C",
      nivel: "Bajo",
      estado: "Mitigado",
      icon: <ShieldCheck className="text-green-700" />,
      descripcion: "Sin anomalías visibles.",
    },
  ];

  // Función para abrir modal
  const abrirModal = (r) => {
    setSelectedRisk(r);
    setOpen(true);
  };

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <AlertTriangle className="h-6 w-6 text-red-500" />
          Riesgos del Campus
        </h1>

        <Button className="bg-black text-white hover:bg-neutral-800">
          + Nuevo Riesgo
        </Button>
      </div>

      {/* FILTROS */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Filtrar por tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="incendio">Incendio</SelectItem>
            <SelectItem value="electrico">Eléctrico</SelectItem>
            <SelectItem value="quimico">Químico</SelectItem>
            <SelectItem value="estructural">Estructural</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Filtrar por edificio" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">Edificio A</SelectItem>
            <SelectItem value="b">Edificio B</SelectItem>
            <SelectItem value="c">Edificio C</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Nivel de riesgo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bajo">Bajo</SelectItem>
            <SelectItem value="medio">Medio</SelectItem>
            <SelectItem value="alto">Alto</SelectItem>
            <SelectItem value="critico">Crítico</SelectItem>
          </SelectContent>
        </Select>

      </div>

      <Separator className="my-4" />

      {/* GRID DE RIESGOS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {riesgos.map((r) => (
          <Card
            key={r.id}
            className="p-5 hover:shadow-md transition cursor-pointer border border-slate-200"
            onClick={() => abrirModal(r)}
          >
            <div className="flex items-center gap-3">
              {r.icon}
              <div>
                <h2 className="text-lg font-semibold text-slate-800">{r.tipo}</h2>
                <p className="text-sm text-slate-500">{r.edificio}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <Badge
                className={
                  r.nivel === "Crítico"
                    ? "bg-red-100 text-red-700"
                    : r.nivel === "Alto"
                    ? "bg-yellow-100 text-yellow-700"
                    : r.nivel === "Medio"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-green-100 text-green-700"
                }
              >
                {r.nivel}
              </Badge>

              <span className="text-sm font-medium text-slate-600">
                {r.estado}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* MODAL DETALLE */}
      {selectedRisk && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{selectedRisk.tipo}</DialogTitle>
            </DialogHeader>

            <p className="text-sm text-slate-600">{selectedRisk.descripcion}</p>

            <div className="mt-4">
              <p className="text-sm"><strong>Edificio:</strong> {selectedRisk.edificio}</p>
              <p className="text-sm"><strong>Nivel:</strong> {selectedRisk.nivel}</p>
              <p className="text-sm"><strong>Estado:</strong> {selectedRisk.estado}</p>
            </div>

            <Button className="w-full mt-6 bg-black text-white hover:bg-neutral-800">
              Ver mapa del riesgo
            </Button>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
