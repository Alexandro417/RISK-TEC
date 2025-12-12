import React, { useState } from "react";

import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Checkbox } from "../../components/ui/checkbox";

import { ClipboardList, PlusCircle } from "lucide-react";

export default function AuditoriasPage() {

  const [open, setOpen] = useState(false);

  // Datos de ejemplo
  const auditorias = [
    {
      id: 1,
      norma: "NOM-002-STPS",
      edificio: "Edificio B",
      fecha: "12 Dic 2025",
      estado: "Programada",
      cumplimiento: 0.72,
    },
    {
      id: 2,
      norma: "Protección Civil",
      edificio: "Campus completo",
      fecha: "20 Dic 2025",
      estado: "En proceso",
      cumplimiento: 0.51,
    },
    {
      id: 3,
      norma: "NOM-017-STPS",
      edificio: "Edificio A",
      fecha: "03 Ene 2026",
      estado: "Finalizada",
      cumplimiento: 0.93,
    },
  ];

  const checklistEjemplo = [
    "Extintores vigentes",
    "Señalización correcta",
    "Rutas de evacuación libres",
    "Botiquín completo",
    "Iluminación de emergencia funcional",
  ];

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <ClipboardList className="h-6 w-6 text-slate-700" />
          Auditorías Internas
        </h1>

        <Button
          className="bg-black text-white hover:bg-neutral-800 flex items-center gap-2"
        >
          <PlusCircle className="h-4 w-4" />
          Nueva Auditoría
        </Button>
      </div>

      {/* LISTA */}
      <div className="grid gap-4">
        {auditorias.map((a) => (
          <Card key={a.id} className="p-4 border border-slate-200 shadow-sm">
            <div className="flex flex-col md:flex-row md:justify-between">
              
              {/* INFO */}
              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  {a.norma}
                </h2>
                <p className="text-sm text-slate-500">{a.edificio}</p>
                <p className="text-sm text-slate-500">{a.fecha}</p>
              </div>

              {/* ESTADO + CUMPLIMIENTO */}
              <div className="mt-3 md:mt-0 flex flex-col items-start md:items-end gap-2">
                
                <Badge
                  className={
                    "px-2 py-1 text-xs " +
                    (a.estado === "Programada"
                      ? "bg-blue-100 text-blue-800"
                      : a.estado === "En proceso"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-green-100 text-green-700")
                  }
                >
                  {a.estado}
                </Badge>

                {/* Barra simple compat CRA */}
                <div className="w-40 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-2 bg-black"
                    style={{ width: `${a.cumplimiento * 100}%` }}
                  ></div>
                </div>

                <span className="text-xs font-medium text-slate-600">
                  {Math.round(a.cumplimiento * 100)}% cumplimiento
                </span>

                <Button
                  variant="outline"
                  className="text-xs px-3 py-1 mt-1"
                  onClick={() => setOpen(true)}
                >
                  Ver checklist
                </Button>
              </div>

            </div>
          </Card>
        ))}
      </div>

      {/* MODAL DE CHECKLIST */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Checklist de Auditoría</DialogTitle>
          </DialogHeader>

          <div className="space-y-3 mt-4">
            {checklistEjemplo.map((item, index) => (
              <label
                key={index}
                className="flex items-center gap-3 text-sm cursor-pointer"
              >
                <Checkbox />
                {item}
              </label>
            ))}
          </div>

          <Button
            className="w-full mt-6 bg-black text-white hover:bg-neutral-800"
            onClick={() => setOpen(false)}
          >
            Guardar cambios
          </Button>
        </DialogContent>
      </Dialog>

    </div>
  );
}
