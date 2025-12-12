import React, { useState } from "react";

import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Separator } from "../../components/ui/separator";
import { Input } from "../../components/ui/input";

import { Layers, Upload, Eye, EyeOff, Trash2 } from "lucide-react";

export default function CapasPage() {
  const [openUpload, setOpenUpload] = useState(false);

  // Capas temporales (demo)
  const capas = [
    {
      id: 1,
      nombre: "Edificios",
      tipo: "Polígono",
      fecha: "05 Dic 2025",
      estado: "Activa",
    },
    {
      id: 2,
      nombre: "Rutas de evacuación",
      tipo: "Línea",
      fecha: "02 Dic 2025",
      estado: "Activa",
    },
    {
      id: 3,
      nombre: "Extintores",
      tipo: "Punto",
      fecha: "01 Dic 2025",
      estado: "Oculta",
    },
  ];

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Layers className="h-6 w-6 text-slate-700" />
          Gestión de Capas GIS
        </h1>

        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex items-center gap-2"
          >
            Sincronizar con PostGIS
          </Button>

          <Dialog open={openUpload} onOpenChange={setOpenUpload}>
            <DialogTrigger asChild>
              <Button className="bg-black text-white hover:bg-neutral-800 flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Subir capa
              </Button>
            </DialogTrigger>

            {/* MODAL SUBIR CAPA */}
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Subir nueva capa</DialogTitle>
              </DialogHeader>

              <div className="mt-4">
                <label className="text-sm font-medium">Nombre de la capa</label>
                <Input placeholder="Ej: Señalización, Extintores..." className="mt-1" />
              </div>

              <div className="mt-4">
                <label className="text-sm font-medium">Tipo de geometría</label>
                <Select>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="punto">Punto</SelectItem>
                    <SelectItem value="linea">Línea</SelectItem>
                    <SelectItem value="poligono">Polígono</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="mt-4">
                <label className="text-sm font-medium">Archivo (GeoJSON, SHP, GPX)</label>
                <Input type="file" className="mt-1" />
              </div>

              <Button className="w-full mt-6 bg-black text-white hover:bg-neutral-800">
                Subir capa
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* LISTA DE CAPAS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {capas.map((capa) => (
          <Card
            key={capa.id}
            className="p-4 border border-slate-200 hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">

              {/* Información */}
              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  {capa.nombre}
                </h2>
                <p className="text-sm text-slate-500">{capa.tipo}</p>
                <p className="text-sm text-slate-500">{capa.fecha}</p>
              </div>

              {/* Estado */}
              <Badge
                className={
                  capa.estado === "Activa"
                    ? "bg-green-100 text-green-700"
                    : "bg-slate-200 text-slate-700"
                }
              >
                {capa.estado}
              </Badge>
            </div>

            <Separator className="my-3" />

            {/* Acciones */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex items-center gap-2 text-sm"
              >
                {capa.estado === "Activa" ? (
                  <>
                    <EyeOff className="h-4 w-4" /> Ocultar
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" /> Activar
                  </>
                )}
              </Button>

              <Button
                variant="destructive"
                className="flex items-center gap-2 text-sm"
              >
                <Trash2 className="h-4 w-4" /> Eliminar
              </Button>
            </div>
          </Card>
        ))}
      </div>

    </div>
  );
}
