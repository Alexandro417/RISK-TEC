import React, { useState } from "react";

import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Separator } from "../../components/ui/separator";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "../../components/ui/select";

import { ShieldCheck, ClipboardList, } from "lucide-react";

export default function CumplimientoPage() {
  const [open, setOpen] = useState(false);
  const [selectedNorma, setSelectedNorma] = useState(null);

  // Datos de normas y cumplimiento
  const normas = [
    {
      id: 1,
      nombre: "NOM-002-STPS (Prevención de incendios)",
      cumplimiento: 0.78,
      estado: "En riesgo",
      checklist: [
        "Extintores vigentes",
        "Rutas de evacuación libres",
        "Sistema contra incendios funcional",
        "Señalización adecuada",
      ],
    },
    {
      id: 2,
      nombre: "Protección Civil Estatal",
      cumplimiento: 0.92,
      estado: "Cumplido",
      checklist: [
        "Plan de emergencia actualizado",
        "Simulacros realizados",
        "Dictamen estructural vigente",
        "Capacitación del personal",
      ],
    },
    {
      id: 3,
      nombre: "NOM-017-STPS (Equipo de protección personal)",
      cumplimiento: 0.61,
      estado: "No cumple",
      checklist: [
        "Inventario de EPP",
        "Capacitación de uso EPP",
        "Reposición de equipo dañada",
      ],
    },
  ];

  const abrirNorma = (n) => {
    setSelectedNorma(n);
    setOpen(true);
  };

  return (
    <div className="p-6">

      {/* TITULO */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-green-600" />
          Cumplimiento Normativo
        </h1>

        <Button className="bg-black text-white hover:bg-neutral-800">
          Descargar reporte general
        </Button>
      </div>

      {/* FILTROS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Filtrar por estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="cumplido">Cumplido</SelectItem>
            <SelectItem value="riesgo">En riesgo</SelectItem>
            <SelectItem value="nocumple">No cumple</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Tipo de norma" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="stps">NOM STPS</SelectItem>
            <SelectItem value="pcivil">Protección Civil</SelectItem>
            <SelectItem value="internas">Internas</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Año" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2025">2025</SelectItem>
            <SelectItem value="2024">2024</SelectItem>
            <SelectItem value="2023">2023</SelectItem>
          </SelectContent>
        </Select>

      </div>

      <Separator className="my-4" />

      {/* GRID DE NORMAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {normas.map((n) => (
          <Card
            key={n.id}
            className="p-5 border border-slate-200 hover:shadow-md transition cursor-pointer"
            onClick={() => abrirNorma(n)}
          >
            <h2 className="text-lg font-semibold text-slate-800 mb-2">
              {n.nombre}
            </h2>

            {/* BARRA DE CUMPLIMIENTO */}
            <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden mb-3">
              <div
                className={
                  "h-3 " +
                  (n.estado === "Cumplido"
                    ? "bg-green-600"
                    : n.estado === "En riesgo"
                    ? "bg-yellow-500"
                    : "bg-red-600")
                }
                style={{ width: `${n.cumplimiento * 100}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">
                {Math.round(n.cumplimiento * 100)}% cumplimiento
              </span>

              <Badge
                className={
                  n.estado === "Cumplido"
                    ? "bg-green-100 text-green-700"
                    : n.estado === "En riesgo"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }
              >
                {n.estado}
              </Badge>
            </div>

          </Card>
        ))}

      </div>

      {/* MODAL DETALLE NORMA */}
      {selectedNorma && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{selectedNorma.nombre}</DialogTitle>
            </DialogHeader>

            <p className="text-sm text-slate-600">Checklist de cumplimiento:</p>

            <div className="mt-4 space-y-2">
              {selectedNorma.checklist.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <ClipboardList className="h-4 w-4 text-slate-600" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <Button className="w-full bg-black text-white hover:bg-neutral-800">
              Ver evidencias
            </Button>
          </DialogContent>
        </Dialog>
      )}

    </div>
  );
}
