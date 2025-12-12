import React, { useState } from "react";
import {
  Home,
  Map,
  Users,
  Building2,
  BarChart3,
  AlertTriangle,
  LogOut,
  ClipboardList,
  Layers,
  ShieldCheck,
  ClipboardCheck,
  Wallet,
  Folder,
  Activity,
  ShieldAlert,
  Menu,
  ChevronDown,
  ChevronRight,
  FileCheck,
  UserCog
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import "../styles/sidebar.css";

import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider
} from "./ui/tooltip";

export default function Sidebar({
  role = "admin",
  isOpen,
  collapsed,
  onClose,
  onToggleCollapse
}) {
  const location = useLocation();
  const isActive = (path) => location.pathname.startsWith(path);

  const [openCuadrillas, setOpenCuadrillas] = useState(false);
  const [openEvidencias, setOpenEvidencias] = useState(false);

  return (
    <TooltipProvider delayDuration={100}>
      <div
        className={`sidebar shadow-xl ${isOpen ? "open" : ""} ${
          collapsed ? "collapsed" : ""
        }`}
        style={{ width: collapsed ? "70px" : "240px" }}
      >
        {/* HEADER */}
        <div className="sidebar-header d-flex align-items-center justify-content-between px-2 pb-2">
          {!collapsed && <h4 className="text-white fw-bold m-0">RISKTEC</h4>}

          <button
            className="d-none d-md-flex btn-close-sidebar"
            onClick={onToggleCollapse}
          >
            <Menu size={22} color="white" />
          </button>

          <button className="d-md-none btn-close-sidebar" onClick={onClose}>
            <Menu size={22} color="white" />
          </button>
        </div>

        {/* LINKS */}
        <ul className="nav flex-column mt-3">

          {/* Dashboard */}
          <SidebarItem
            collapsed={collapsed}
            to="/admin/home"
            label="Dashboard"
            icon={<Home size={20} />}
            active={isActive("/admin/home")}
          />

          {/* Usuarios */}
          <SidebarItem
            collapsed={collapsed}
            to="/admin/users"
            label="Usuarios"
            icon={<Users size={20} />}
            active={isActive("/admin/users")}
          />

          {/* ========================
              CUADRILLAS DROPDOWN PREMIUM
          ======================== */}
          <Dropdown
            title="Cuadrillas"
            icon={<Users size={20} />}
            open={openCuadrillas}
            setOpen={setOpenCuadrillas}
            collapsed={collapsed}
          >
            <DropdownLink
              collapsed={collapsed}
              to="/admin/cuadrillas"
              label="Lista de cuadrillas"
              icon={<Users size={16} />}
              active={isActive("/admin/cuadrillas")}
            />
            <DropdownLink
              collapsed={collapsed}
              to="/admin/cuadrillas/nueva"
              label="Nueva cuadrilla"
              icon={<UserCog size={16} />}
              active={isActive("/admin/cuadrillas/nueva")}
            />

            {/* EDITAR CUADRILLA */}
            <DropdownLink
              collapsed={collapsed}
              to="/admin/cuadrillas/:id/editar"
              label="Editar cuadrilla"
              icon={<ClipboardCheck size={16} />}
              active={isActive("/admin/cuadrillas/") && location.pathname.includes("editar")}
            />

            <DropdownLink
              collapsed={collapsed}
              to="/admin/cuadrillas/historial"
              label="Historial"
              icon={<ClipboardList size={16} />}
              active={isActive("/admin/cuadrillas/historial")}
            />
          </Dropdown>

          {/* ========================
              EVIDENCIAS DROPDOWN PREMIUM
          ======================== */}
          <Dropdown
            title="Evidencias"
            icon={<FileCheck size={20} />}
            open={openEvidencias}
            setOpen={setOpenEvidencias}
            collapsed={collapsed}
          >
            <DropdownLink
              collapsed={collapsed}
              to="/admin/evidencias"
              label="Todas"
              icon={<FileCheck size={16} />}
              active={isActive("/admin/evidencias")}
            />
            <DropdownLink
              collapsed={collapsed}
              to="/admin/evidencias/pendientes"
              label="Pendientes"
              icon={<AlertTriangle size={16} />}
              active={isActive("/admin/evidencias/pendientes")}
            />
            <DropdownLink
              collapsed={collapsed}
              to="/admin/evidencias/validadas"
              label="Validadas"
              icon={<ShieldCheck size={16} />}
              active={isActive("/admin/evidencias/validadas")}
            />
            <DropdownLink
              collapsed={collapsed}
              to="/admin/evidencias/auditoria"
              label="Auditoría"
              icon={<BarChart3 size={16} />}
              active={isActive("/admin/evidencias/auditoria")}
            />
          </Dropdown>

          {/* OTROS MÓDULOS */}
          <SidebarItem collapsed={collapsed} to="/admin/buildings" label="Edificios" icon={<Building2 size={20} />} active={isActive("/admin/buildings")} />
          <SidebarItem collapsed={collapsed} to="/admin/incidentes" label="Incidentes" icon={<Activity size={20} />} active={isActive("/admin/incidentes")} />
          <SidebarItem collapsed={collapsed} to="/admin/riesgos" label="Riesgos" icon={<ShieldAlert size={20} />} active={isActive("/admin/riesgos")} />
          <SidebarItem collapsed={collapsed} to="/admin/infraestructura" label="Infraestructura" icon={<Map size={20} />} active={isActive("/admin/infraestructura")} />
          <SidebarItem collapsed={collapsed} to="/admin/capas" label="Capas GIS" icon={<Layers size={20} />} active={isActive("/admin/capas")} />
          <SidebarItem collapsed={collapsed} to="/admin/cumplimiento" label="Cumplimiento" icon={<ShieldCheck size={20} />} active={isActive("/admin/cumplimiento")} />
          <SidebarItem collapsed={collapsed} to="/admin/acciones" label="Planes de Acción" icon={<ClipboardCheck size={20} />} active={isActive("/admin/acciones")} />
          <SidebarItem collapsed={collapsed} to="/admin/costos" label="Costos & ROI" icon={<Wallet size={20} />} active={isActive("/admin/costos")} />
          <SidebarItem collapsed={collapsed} to="/admin/bitacoras" label="Bitácoras" icon={<ClipboardList size={20} />} active={isActive("/admin/bitacoras")} />
          <SidebarItem collapsed={collapsed} to="/admin/documentos" label="Documentos" icon={<Folder size={20} />} active={isActive("/admin/documentos")} />
          <SidebarItem collapsed={collapsed} to="/admin/audits" label="Auditorías" icon={<AlertTriangle size={20} />} active={isActive("/admin/audits")} />
          <SidebarItem collapsed={collapsed} to="/admin/stats" label="Estadísticas" icon={<BarChart3 size={20} />} active={isActive("/admin/stats")} />
        </ul>

        {/* FOOTER */}
        <div className="mt-auto sidebar-footer">
          <Link to="/logout" className="nav-link text-danger d-flex align-items-center gap-2">
            <LogOut size={20} />
            {!collapsed && <span>Salir</span>}
          </Link>
        </div>
      </div>
    </TooltipProvider>
  );
}

/* ======= COMPONENTES PREMIUM ======= */

function SidebarItem({ to, label, icon, active, collapsed }) {
  return (
    <li className="nav-item position-relative">

      {collapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              to={to}
              className={`nav-link link-item d-flex justify-content-center ${
                active ? "active" : ""
              }`}
            >
              {icon}
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">{label}</TooltipContent>
        </Tooltip>
      ) : (
        <Link
          to={to}
          className={`nav-link link-item d-flex align-items-center gap-2 ${
            active ? "active" : ""
          }`}
        >
          {icon}
          <span>{label}</span>
        </Link>
      )}

    </li>
  );
}

function Dropdown({ title, icon, collapsed, open, setOpen, children }) {
  return (
    <li className="nav-item">

      {/* BOTÓN PRINCIPAL DEL DROPDOWN */}
      {collapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className="nav-link link-item d-flex justify-content-center"
              onClick={() => setOpen(!open)}
              style={{ cursor: "pointer" }}
            >
              {icon}
            </div>
          </TooltipTrigger>
          <TooltipContent side="right">{title}</TooltipContent>
        </Tooltip>
      ) : (
        <div
          className="nav-link link-item d-flex align-items-center justify-content-between"
          onClick={() => setOpen(!open)}
          style={{ cursor: "pointer" }}
        >
          <div className="d-flex align-items-center gap-2">
            {icon}
            <span>{title}</span>
          </div>
          {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </div>
      )}

      {/* SUBMENÚ */}
      {!collapsed && open && (
        <ul className="submenu ms-4 mt-1 animate__animated animate__fadeIn">
          {children}
        </ul>
      )}

    </li>
  );
}

function DropdownLink({ to, label, icon, active, collapsed }) {
  return (
    <li className="mb-1">

      {collapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              to={to}
              className={`nav-link sub-link d-flex justify-content-center ${
                active ? "active" : ""
              }`}
            >
              {icon}
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">{label}</TooltipContent>
        </Tooltip>
      ) : (
        <Link
          to={to}
          className={`nav-link sub-link d-flex align-items-center gap-2 ${
            active ? "active" : ""
          }`}
        >
          {icon}
          <span>{label}</span>
        </Link>
      )}

    </li>
  );
}
