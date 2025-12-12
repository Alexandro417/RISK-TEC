import React, { useState } from "react";

// shadcn components
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../../components/ui/sheet";
import { Separator } from "../../components/ui/separator";
import { Checkbox } from "../../components/ui/checkbox";

import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import {  Layers, Building2, ShieldCheck } from "lucide-react";

// Fix Leaflet marker path issue in CRA
import L from "leaflet";
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9/dist/images/marker-shadow.png",
});

export default function InfraestructuraPage() {
  // Control de capas visibles
  const [layers, setLayers] = useState({
    edificios: true,
    rutas: true,
    zonas: true,
  });

  // Datos GIS de ejemplo (después vienen desde PostGIS)
  const edificios = [
    { id: 1, nombre: "Edificio A", coords: [22.1501, -100.9805] },
    { id: 2, nombre: "Edificio B", coords: [22.1507, -100.9798] },
    { id: 3, nombre: "Laboratorio 1", coords: [22.1499, -100.9792] },
  ];

  const rutasEvacuacion = [
    [
      [22.1501, -100.9805],
      [22.1504, -100.9801],
      [22.1507, -100.9798],
    ],
  ];

  const zonasSeguras = [
    { id: 1, nombre: "Punto Seguro Norte", coords: [22.1508, -100.9806] },
  ];

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Building2 className="h-6 w-6 text-slate-700" />
          Infraestructura GIS
        </h1>

        <Sheet>
          <SheetTrigger asChild>
            <Button className="bg-black text-white hover:bg-neutral-800 flex items-center gap-2">
              <Layers className="h-4 w-4" />
              Capas
            </Button>
          </SheetTrigger>

          {/* PANEL DE CAPAS */}
          <SheetContent side="right" className="w-80 p-6">
            <SheetHeader>
              <SheetTitle>Capas disponibles</SheetTitle>
            </SheetHeader>

            <Separator className="my-4" />

            <div className="space-y-4">

              {/* Edificios */}
              <label className="flex items-center gap-3 text-sm">
                <Checkbox
                  checked={layers.edificios}
                  onCheckedChange={() =>
                    setLayers({ ...layers, edificios: !layers.edificios })
                  }
                />
                Edificios / Instalaciones
              </label>

              {/* Rutas */}
              <label className="flex items-center gap-3 text-sm">
                <Checkbox
                  checked={layers.rutas}
                  onCheckedChange={() =>
                    setLayers({ ...layers, rutas: !layers.rutas })
                  }
                />
                Rutas de evacuación
              </label>

              {/* Zonas seguras */}
              <label className="flex items-center gap-3 text-sm">
                <Checkbox
                  checked={layers.zonas}
                  onCheckedChange={() =>
                    setLayers({ ...layers, zonas: !layers.zonas })
                  }
                />
                Zonas seguras
              </label>

            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* RESUMEN */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <Card className="p-4 border border-slate-200">
          <h3 className="text-sm text-slate-500">Edificios registrados</h3>
          <p className="text-2xl font-bold text-slate-800">{edificios.length}</p>
        </Card>

        <Card className="p-4 border border-slate-200">
          <h3 className="text-sm text-slate-500">Puntos seguros</h3>
          <p className="text-2xl font-bold text-slate-800">{zonasSeguras.length}</p>
        </Card>

        <Card className="p-4 border border-slate-200">
          <h3 className="text-sm text-slate-500">Rutas evacuación</h3>
          <p className="text-2xl font-bold text-slate-800">{rutasEvacuacion.length}</p>
        </Card>

      </div>

      {/* MAPA */}
      <div className="rounded-xl overflow-hidden border border-slate-300 shadow">
        <MapContainer
          center={[22.1502, -100.9802]}
          zoom={18}
          style={{ height: "500px", width: "100%" }}
        >
          {/* BASEMAP */}
          <TileLayer
            attribution='Mapa © OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* CAPA: Edificios */}
          {layers.edificios &&
            edificios.map((e) => (
              <Marker key={e.id} position={e.coords}>
                <Popup>
                  <strong>{e.nombre}</strong>
                </Popup>
              </Marker>
            ))}

          {/* CAPA: Rutas */}
          {layers.rutas &&
            rutasEvacuacion.map((ruta, index) => (
              <Polyline key={index} positions={ruta} color="blue" weight={4} />
            ))}

          {/* CAPA: Zonas seguras */}
          {layers.zonas &&
            zonasSeguras.map((z) => (
              <Marker key={z.id} position={z.coords}>
                <Popup>
                  <ShieldCheck className="inline h-4 w-4 text-green-600" />
                  {z.nombre}
                </Popup>
              </Marker>
            ))}
        </MapContainer>
      </div>
    </div>
  );
}
