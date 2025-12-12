import React from "react";
import {
  LayoutDashboard,
  ClipboardList,
  CheckSquare,
  History,
  UserCircle,
  LogOut,
  Menu
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import "../styles/sidebar.css";

import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "./ui/tooltip";

export default function CuadrillaSidebar({ isOpen, collapsed, onClose, toggleCollapse }) {
  const location = useLocation();
  const isActive = (path) => location.pathname.startsWith(path);

  const links = [
    {
      to: "/cuadrilla/home",
      label: "Panel",
      icon: <LayoutDashboard size={20} />
    },
    {
      to: "/cuadrilla/reportes",
      label: "Reportes asignados",
      icon: <ClipboardList size={20} />
    },
    {
      to: "/cuadrilla/evidencias",
      label: "Evidencias",
      icon: <CheckSquare size={20} />
    },
    {
      to: "/cuadrilla/historial",
      label: "Historial",
      icon: <History size={20} />
    },
    {
      to: "/cuadrilla/perfil",
      label: "Mi perfil",
      icon: <UserCircle size={20} />
    }
  ];

  return (
    <TooltipProvider delayDuration={80}>
      <div
        className={`sidebar shadow-xl ${isOpen ? "open" : ""} ${collapsed ? "collapsed" : ""}`}
        style={{ width: collapsed ? "70px" : "240px" }}
      >
        {/* ===== HEADER ===== */}
        <div className="sidebar-header d-flex align-items-center justify-content-between px-2 pb-2">

          {/* LOGO */}
          {!collapsed && (
            <h4 className="text-white fw-bold m-0">RISKTEC</h4>
          )}

          {/* BOTÓN HAMBURGUESA – SIEMPRE DENTRO DEL SIDEBAR */}
          <button
            className="sidebar-toggle-btn-internal d-flex align-items-center justify-content-center"
            onClick={toggleCollapse}
          >
            <Menu size={20} color="white" />
          </button>

          {/* Botón móvil cerrar */}
          <button className="btn-close-sidebar d-md-none" onClick={onClose}>
            <span className="text-white fs-4">×</span>
          </button>
        </div>

        {/* ===== LINKS ===== */}
        <ul className="nav flex-column mt-3">
          {links.map((link, i) => (
            <li key={i} className="nav-item position-relative">

              {collapsed ? (
                // --- MODO COLAPSADO (icono + tooltip)
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      to={link.to}
                      className={`nav-link link-item d-flex align-items-center justify-content-center ${isActive(link.to) ? "active" : ""}`}
                      onClick={onClose}
                    >
                      {link.icon}
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="right" className="bg-slate-800 text-white">
                    {link.label}
                  </TooltipContent>
                </Tooltip>
              ) : (
                // --- MODO COMPLETO (icono + texto)
                <Link
                  to={link.to}
                  className={`nav-link link-item d-flex align-items-center gap-2 ${isActive(link.to) ? "active" : ""}`}
                  onClick={onClose}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </Link>
              )}

            </li>
          ))}
        </ul>

        {/* ===== FOOTER ===== */}
        <div className="mt-auto sidebar-footer">
          <Link
            to="/logout"
            className="nav-link text-danger d-flex align-items-center gap-2"
          >
            <LogOut size={20} />
            {!collapsed && <span>Salir</span>}
          </Link>
        </div>

      </div>
    </TooltipProvider>
  );
}
