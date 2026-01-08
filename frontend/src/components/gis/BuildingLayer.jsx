import React from "react";
import { Polygon, Tooltip } from "react-leaflet";
import { useNavigate } from "react-router-dom";

/**
 * 🎨 Colores semánticos por nivel de riesgo
 */
const RISK_COLORS = {
  Bajo: "#16a34a",    // verde
  Medio: "#facc15",  // amarillo
  Alto: "#dc2626"    // rojo
};

/**
 * 🧱 BuildingLayer
 * Renderiza los edificios del campus como polígonos GIS
 *
 * Props:
 * - buildings: Array de edificios (PostGIS / API)
 */
export default function BuildingLayer({ buildings = [] }) {
  const navigate = useNavigate();

  return (
    <>
      {buildings.map((building) => {
        const color = RISK_COLORS[building.riesgo] || "#64748b";

        return (
          <Polygon
            key={building.id}
            positions={building.geometry}
            pathOptions={{
              color,
              fillColor: color,
              fillOpacity: 0.6,
              weight: 2
            }}
            eventHandlers={{
              click: () =>
                navigate(`/admin/gis/edificio/${building.id}`),
              mouseover: (e) => {
                e.target.setStyle({
                  weight: 3,
                  fillOpacity: 0.75
                });
              },
              mouseout: (e) => {
                e.target.setStyle({
                  weight: 2,
                  fillOpacity: 0.6
                });
              }
            }}
          >
            <Tooltip sticky direction="top">
              <div className="text-xs space-y-1">
                <p className="font-semibold text-slate-900">
                  {building.nombre}
                </p>

                <p>
                  Riesgo:{" "}
                  <span className="font-medium">
                    {building.riesgo}
                  </span>
                </p>

                <p>
                  Cumplimiento:{" "}
                  <span className="font-medium">
                    {building.cumplimiento}%
                  </span>
                </p>

                <p className="text-slate-500">
                  Click para ver métricas
                </p>
              </div>
            </Tooltip>
          </Polygon>
        );
      })}
    </>
  );
}
