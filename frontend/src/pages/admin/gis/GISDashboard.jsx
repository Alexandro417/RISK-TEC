import React, { useState } from "react";
import CampusMap from "../../../components/gis/CampusMap";

export default function GisDashboardPage() {
  const [selectedBuilding, setSelectedBuilding] = useState(null);

  const buildings = [
    {
      id: "A",
      nombre: "Edificio A – Administrativo",
      riesgoNivel: "Bajo",
      cumplimiento: 92
    },
    {
      id: "B",
      nombre: "Edificio B – Laboratorios",
      riesgoNivel: "Alto",
      cumplimiento: 78
    },
    {
      id: "C",
      nombre: "Edificio C – Aulas",
      riesgoNivel: "Medio",
      cumplimiento: 85
    }
  ];

  const layers = {
    buildings: true
  };

  return (
    <div className="p-4 h-[600px]">
      <CampusMap
        buildings={buildings}
        layers={layers}
        onSelectBuilding={setSelectedBuilding}
      />
    </div>
  );
}
