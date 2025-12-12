import React, { useState } from "react";

import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Separator } from "../../components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";

import { ClipboardCheck, PlusCircle, User, CalendarDays, ArrowRight } from "lucide-react";

export default function PlanesAccionPage() {
  const [open, setOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Datos de ejemplo (demo)
  const planes = [
    {
      id: 1,
      accion: "Instalar señalización en escaleras",
      tipo: "Correctiva",
      estado: "En proceso",
      responsable: "Ing. López",
      fecha: "20 Dic 2025",
      descripcion: "Derivado del incidente ID-23, se requiere colocar señalética conforme a NOM-003.",
    },
    {
      id: 2,
      accion: "Revisión de instalaciones eléctricas",
      tipo: "Preventiva",
      estado: "Pendiente",
      responsable: "Depto. Mantenimiento",
      fecha: "15 Ene 2026",
      descripcion: "Chequeo general de contactos y reguladores del Edificio C.",
    },
    {
      id: 3,
      accion: "Actualizar plan de emergencia",
      tipo: "Correctiva",
      estado: "Completado",
      responsable: "Protección Civil",
      fecha: "10 Dic 2025",
      descripcion: "Revisión anual del plan de emergencia institucional.",
    },
  ];

  // Abrir modal
  const abrir = (p) => {
    setSelectedPlan(p);
    setOpen(true);
  };

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <ClipboardCheck className="h-6 w-6 text-blue-700" />
          Planes de Acción (CAPA)
        </h1>

        <Button className="flex items-center gap-2 bg-black text-white hover:bg-neutral-800">
          <PlusCircle className="h-4 w-4" /> Nuevo plan
        </Button>
      </div>

      {/* Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pendiente">Pendiente</SelectItem>
            <SelectItem value="proceso">En proceso</SelectItem>
            <SelectItem value="completado">Completado</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Tipo de acción" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="correctiva">Correctiva</SelectItem>
            <SelectItem value="preventiva">Preventiva</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Responsable" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="lopez">Ing. López</SelectItem>
            <SelectItem value="mantenimiento">Mantenimiento</SelectItem>
            <SelectItem value="pcivil">Protección Civil</SelectItem>
          </SelectContent>
        </Select>

      </div>

      <Separator className="my-4" />

      {/* LISTA DE PLANES */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {planes.map((p) => (
          <Card
            key={p.id}
            className="p-5 border border-slate-200 hover:shadow-md transition cursor-pointer"
            onClick={() => abrir(p)}
          >
            <h2 className="text-lg font-semibold text-slate-800">{p.accion}</h2>

            <div className="flex items-center gap-2 mt-2">
              <Badge
                className={
                  p.tipo === "Correctiva"
                    ? "bg-red-100 text-red-700"
                    : "bg-blue-100 text-blue-700"
                }
              >
                {p.tipo}
              </Badge>

              <Badge
                className={
                  p.estado === "Completado"
                    ? "bg-green-100 text-green-700"
                    : p.estado === "En proceso"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-slate-200 text-slate-700"
                }
              >
                {p.estado}
              </Badge>
            </div>

            <div className="mt-4 space-y-1 text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Responsable: {p.responsable}
              </p>

              <p className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                Fecha límite: {p.fecha}
              </p>
            </div>

          </Card>
        ))}
      </div>

      {/* MODAL DETALLE */}
      {selectedPlan && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{selectedPlan.accion}</DialogTitle>
            </DialogHeader>

            <p className="text-sm text-slate-600">{selectedPlan.descripcion}</p>

            <div className="mt-4 space-y-1 text-sm">
              <p>
                <strong>Tipo:</strong> {selectedPlan.tipo}
              </p>
              <p>
                <strong>Estado:</strong> {selectedPlan.estado}
              </p>
              <p>
                <strong>Responsable:</strong> {selectedPlan.responsable}
              </p>
              <p>
                <strong>Fecha límite:</strong> {selectedPlan.fecha}
              </p>
            </div>

            <Separator className="my-4" />

            <Button className="w-full bg-black text-white hover:bg-neutral-800 flex items-center justify-center gap-2">
              Actualizar estado <ArrowRight className="h-4 w-4" />
            </Button>
          </DialogContent>
        </Dialog>
      )}

    </div>
  );
}
