import React from "react";
import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";

/* Centro TecNM */
const CAMPUS_CENTER = [23.6516, -100.6439];
const DEFAULT_ZOOM = 17;

export default function CampusMap({ buildings, onSelectBuilding }) {
  return (
    <MapContainer
      center={CAMPUS_CENTER}
      zoom={DEFAULT_ZOOM}
      className="h-full w-full"
    >
      <TileLayer
        attribution="© OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {buildings.map((b, index) => (
        <Marker
          key={b.id}
          position={[
            23.6516 + index * 0.0001,
            -100.6439 + index * 0.0001
          ]}
          eventHandlers={{
            click: () => onSelectBuilding(b)
          }}
        >
          <Tooltip>
            <div className="text-xs">
              <p className="font-semibold">{b.nombre}</p>
              <p>Riesgo: {b.riesgoNivel}</p>
              <p>Cumplimiento: {b.cumplimiento}%</p>
            </div>
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
