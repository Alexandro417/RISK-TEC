import React from "react";
import { ChevronDown } from "lucide-react";
import "../styles/topbar.css";
import { useNavigate } from "react-router-dom";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator
} from "../components/ui/dropdown-menu";

export default function Topbar({ user }) {
  
  const navigate = useNavigate(); // <-- Router Navigation

  return (
    <div className="topbar shadow-sm">

      <div className="topbar-left"></div>

      <div className="topbar-right d-flex align-items-center gap-3">

        <DropdownMenu>
          <DropdownMenuTrigger className="d-flex align-items-center gap-3 cursor-pointer border-0 bg-transparent">

            {/* TEXTO DEL USUARIO */}
            <div className="text-end d-none d-sm-block">
              <div className="fw-semibold">{user?.name || "Usuario"}</div>
              <div className="small text-muted">{user?.role || "Rol"}</div>
            </div>

            {/* AVATAR */}
            <div className="avatar-circle">
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>

            <ChevronDown size={18} className="text-muted" />
          </DropdownMenuTrigger>

          <DropdownMenuContent className="mt-2 me-3">
            
            <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
            <DropdownMenuSeparator />

            {/* === PERFIL === */}
            <DropdownMenuItem
              onClick={() => navigate("/admin/perfil")}
            >
              Perfil
            </DropdownMenuItem>

            {/* === CAMBIAR CONTRASEÑA === */}
            <DropdownMenuItem
              onClick={() => navigate("/admin/change-password")}
            >
              Cambiar contraseña
            </DropdownMenuItem>

          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
