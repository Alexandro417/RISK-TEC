import React, { useState } from "react";

import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Separator } from "../../components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";

import { AlertTriangle, MapPin, ImageIcon, PlusCircle, Clock, CheckCircle2 } from "lucide-react";

export default function IncidentesPage() {
  const [open, setOpen] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);

  // 🔥 Datos de ejemplo (luego se conectan al backend)
  const incidentes = [
    {
      id: 1,
      tipo: "Caída / Lesión",
      prioridad: "Alta",
      estado: "En proceso",
      fecha: "12 Dic 2025",
      lugar: "Edificio A - Escaleras",
      descripcion: "Persona resbaló en las escaleras por falta de señalización.",
    },
    {
      id: 2,
      tipo: "Incendio pequeño",
      prioridad: "Crítica",
      estado: "Abierto",
      fecha: "10 Dic 2025",
      lugar: "Laboratorio 2",
      descripcion: "Fuego controlado en mesa de trabajo. Extintor fue utilizado.",
    },
    {
      id: 3,
      tipo: "Corto circuito",
      prioridad: "Media",
      estado: "Cerrado",
      fecha: "01 Dic 2025",
      lugar: "Edificio C - Aula 22",
      descripcion: "Contacto dañado ocasionó un olor a quemado.",
    },
  ];

  // Modal handler
  const openModal = (i) => {
    setSelectedIncident(i);
    setOpen(true);
  };

  return (
    <div className="p-6">

      {/* HEADER SUPERIOR */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <AlertTriangle className="h-6 w-6 text-red-600" />
          Incidentes & Accidentes
        </h1>

        <Button className="bg-black text-white hover:bg-neutral-800 flex items-center gap-2">
          <PlusCircle className="h-4 w-4" />
          Nuevo incidente
        </Button>
      </div>

      {/* FILTROS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Filtrar por tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="lesion">Lesión</SelectItem>
            <SelectItem value="incendio">Incendio</SelectItem>
            <SelectItem value="electrico">Eléctrico</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Prioridad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="baja">Baja</SelectItem>
            <SelectItem value="media">Media</SelectItem>
            <SelectItem value="alta">Alta</SelectItem>
            <SelectItem value="critica">Crítica</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="abierto">Abierto</SelectItem>
            <SelectItem value="proceso">En proceso</SelectItem>
            <SelectItem value="cerrado">Cerrado</SelectItem>
          </SelectContent>
        </Select>

      </div>

      <Separator className="my-4" />

      {/* GRID DE INCIDENTES */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {incidentes.map((i) => (
          <Card
            key={i.id}
            className="p-5 border border-slate-200 hover:shadow-md transition cursor-pointer"
            onClick={() => openModal(i)}
          >
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="h-6 w-6 text-red-500" />
              <h2 className="text-lg font-semibold text-slate-800">{i.tipo}</h2>
            </div>

            {/* Info */}
            <p className="text-sm text-slate-500 mb-1">
              <MapPin className="inline-block h-4 w-4 mr-1" />
              {i.lugar}
            </p>

            <p className="text-sm text-slate-500 mb-1">
              <Clock className="inline-block h-4 w-4 mr-1" />
              {i.fecha}
            </p>

            {/* Prioridad */}
            <Badge
              className={
                i.prioridad === "Crítica"
                  ? "bg-red-100 text-red-700"
                  : i.prioridad === "Alta"
                  ? "bg-yellow-100 text-yellow-700"
                  : i.prioridad === "Media"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-green-100 text-green-700"
              }
            >
              {i.prioridad}
            </Badge>

            {/* Estado */}
            <div className="mt-3 text-sm font-medium text-slate-700">
              {i.estado === "Cerrado" ? (
                <span className="flex items-center gap-1 text-green-600">
                  <CheckCircle2 className="h-4 w-4" />
                  Cerrado
                </span>
              ) : (
                i.estado
              )}
            </div>

          </Card>
        ))}
      </div>

      {/* MODAL DETALLE */}
      {selectedIncident && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{selectedIncident.tipo}</DialogTitle>
            </DialogHeader>

            {/* Info del incidente */}
            <p className="text-sm text-slate-600">{selectedIncident.descripcion}</p>

            <div className="mt-4 space-y-1">
              <p className="text-sm">
                <strong>Fecha:</strong> {selectedIncident.fecha}
              </p>
              <p className="text-sm">
                <strong>Lugar:</strong> {selectedIncident.lugar}
              </p>
              <p className="text-sm">
                <strong>Prioridad:</strong> {selectedIncident.prioridad}
              </p>
              <p className="text-sm">
                <strong>Estado:</strong> {selectedIncident.estado}
              </p>
            </div>

            <Separator className="my-4" />

            {/* Botones */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

              <Button className="bg-black text-white hover:bg-neutral-800 flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                Ver evidencias
              </Button>

              <Button variant="outline" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Ver en el mapa
              </Button>

            </div>

          </DialogContent>
        </Dialog>
      )}

    </div>
  );
}
