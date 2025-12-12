import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function AdminLayout() {
  const [isOpen, setIsOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const sidebarWidth = collapsed ? 70 : 240;

  // 👤 Simulación de usuario activo
  const user = {
    name: "Alex Guillén",
    role: "Administrador",
  };

  return (
    <div className="min-h-screen bg-gray-100 d-flex">

      <Sidebar
        isOpen={isOpen}
        collapsed={collapsed}
        onClose={() => setIsOpen(false)}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
      />

      <main
        className="flex-1 transition-all"
        style={{
          marginLeft: window.innerWidth >= 768 ? sidebarWidth : 0,
        }}
      >
        {/* NAVBAR SUPERIOR */}
        <Topbar user={user} />

        {/* CONTENIDO */}
        <div className="p-4">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
