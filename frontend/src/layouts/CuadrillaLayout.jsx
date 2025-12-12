import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";

import CuadrillaSidebar from "../components/CuadrillaSidebar.jsx";
import Topbar from "../components/Topbar.jsx";

export default function CuadrillaLayout() {
  const [isOpen, setIsOpen] = useState(false);        // Slide móvil
  const [collapsed, setCollapsed] = useState(false);  // Collapse escritorio
  const [width, setWidth] = useState(window.innerWidth);

  /* ========== HANDLER PARA RESPONSIVE ========== */
  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);

      // Si pasa a móvil, descolapsar sidebar
      if (window.innerWidth < 768) {
        setCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sidebarWidth = width >= 768 ? (collapsed ? 70 : 240) : 0;

  /* ========== TOGGLE LÓGICO DEL SIDEBAR ========== */
  const handleToggleSidebar = () => {
    if (width < 768) {
      setIsOpen(true); // móvil → slide
    } else {
      setCollapsed((prev) => !prev); // desktop → collapse
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* ==========================
          SIDEBAR DE CUADRILLA
         ========================== */}
      <CuadrillaSidebar
        isOpen={isOpen}
        collapsed={collapsed}
        onClose={() => setIsOpen(false)}
        toggleCollapse={handleToggleSidebar}  // 👈 NECESARIO PARA EL BOTÓN INTERNO
      />

      {/* ==========================
          CONTENEDOR PRINCIPAL
         ========================== */}
      <div
        className="flex-1 flex flex-col transition-all duration-300"
        style={{ marginLeft: width >= 768 ? sidebarWidth : 0 }}
      >

        {/* TOPBAR */}
        <Topbar
          user={{
            name: "Cuadrilla Alfa",
            role: "Cuadrilla de mantenimiento",
          }}
        />

        {/* CONTENIDO */}
        <div className="p-4 md:p-6">
          <div className="bg-white rounded-xl shadow-md border border-gray-200">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
