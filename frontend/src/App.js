import { Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

/* Auth */
import LoginPage from "./pages/login/LoginPage.jsx";
import RegisterPage from "./pages/register/RegisterPage.jsx";

/* Cuadrillas (ADMIN) */
import CuadrillasPage from "./pages/admin/CuadrillasPage.jsx";
import NuevaCuadrillaPage from "./pages/admin/NuevaCuadrillaPage.jsx";
import DetalleCuadrillaPage from "./pages/admin/DetallesCuadrillaPage.jsx";
import EditarCuadrillaPage from "./pages/admin/EditarCuadrillaPage.jsx";

/* Cuadrilla Panel */
import CuadrillaLayout from "./layouts/CuadrillaLayout.jsx";
import PanelCuadrilla from "./pages/cuadrilla/PanelCuadrilla.jsx";
import ReportesAsignados from "./pages/cuadrilla/ReportesAsignados.jsx";
import ReporteDetalleCuadrilla from "./pages/cuadrilla/ReporteDetalleCuadrilla.jsx";
import EvidenciasPage from "./pages/cuadrilla/EvidenciasPage.jsx";
import EvidenciaDetallePage from "./pages/cuadrilla/EvidenciaDetallePage.jsx";
import HistorialTrabajoPage from "./pages/cuadrilla/HistorialTrabajoPage.jsx";
import PerfilCuadrilla from "./pages/cuadrilla/PerfilCuadrilla.jsx";

/* Perfil Admin */
import PerfilPage from "./pages/admin/PerfilPage.jsx";
import ChangePasswordPage from "./pages/admin/ChangePasswordPage.jsx";

/* General */
import Dashboard from "./pages/Dashboard.jsx";
import ReportesPage from "./pages/ReportesPage.jsx";

/* Layouts */
import AdminLayout from "./layouts/AdminLayout.jsx";
import UserLayout from "./layouts/UserLayout.jsx";

/* Admin Pages */
import AdminHome from "./pages/admin/AdminHome.jsx";
import UsersPage from "./pages/admin/UsersPage.jsx";
import BuildingsPage from "./pages/admin/BuildingsPage.jsx";
import StatsPage from "./pages/admin/StatsPage.jsx";
import AuditoriasPage from "./pages/admin/AuditoriasPage.jsx";
import RiesgosPage from "./pages/admin/RiesgosPage.jsx";
import IncidentesPage from "./pages/admin/IncidentesPage.jsx";
import InfraestructuraPage from "./pages/admin/InfraestructuraPage.jsx";
import CapasPage from "./pages/admin/CapasPage.jsx";
import CumplimientoPage from "./pages/admin/CumplimientoPage.jsx";
import PlanesAccionPage from "./pages/admin/PlanesAccionPage.jsx";
import CostosPage from "./pages/admin/CostosPage.jsx";
import BitacorasPage from "./pages/admin/BitacorasPage.jsx";
import DocumentosPage from "./pages/admin/DocumentosPage.jsx";

/* Evidence Admin */
import AdminEvidenciaPage from "./pages/admin/AdminEvidenciaPage.jsx";
import AdminEvidenciaDetalle from "./pages/admin/AdminEvidenciaDetalle.jsx";

/* User Pages */
import UserHome from "./pages/user/UserHome.jsx";
import MyReports from "./pages/user/MyReports.jsx";
import NewReport from "./pages/user/NewReport.jsx";
import GuidesPage from "./pages/user/GuidesPage.jsx";
import ProfilePage from "./pages/user/ProfilePage.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  return (
    <>
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* GENERAL */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<ReportesPage />} />

        {/* ==================================================
                      PANEL ADMIN (LAYOUT ADMIN)
           ================================================== */}
        <Route path="/admin" element={<AdminLayout />}>

          {/* INDEX */}
          <Route index element={<AdminHome />} />
          <Route path="home" element={<AdminHome />} />

          {/* CUADRILLAS */}
          <Route path="cuadrillas" element={<CuadrillasPage />} />
          <Route path="cuadrillas/nueva" element={<NuevaCuadrillaPage />} />
          <Route path="cuadrillas/:id" element={<DetalleCuadrillaPage />} />
          <Route path="cuadrillas/:id/editar" element={<EditarCuadrillaPage />} />

          {/* EVIDENCIAS ADMIN */}
          <Route path="evidencias" element={<AdminEvidenciaPage />} />
          <Route path="evidencias/pendientes" element={<AdminEvidenciaPage filter="pendientes" />} />
          <Route path="evidencias/validadas" element={<AdminEvidenciaPage filter="validadas" />} />
          <Route path="evidencias/auditoria" element={<AdminEvidenciaPage filter="auditoria" />} />
          <Route path="evidencias/:id" element={<AdminEvidenciaDetalle />} />

          {/* PERFIL ADMIN */}
          <Route path="perfil" element={<PerfilPage />} />
          <Route path="change-password" element={<ChangePasswordPage />} />

          {/* MÓDULOS ADMIN */}
          <Route path="users" element={<UsersPage />} />
          <Route path="buildings" element={<BuildingsPage />} />
          <Route path="estadisticas" element={<StatsPage />} />
          <Route path="audits" element={<AuditoriasPage />} />
          <Route path="riesgos" element={<RiesgosPage />} />
          <Route path="incidentes" element={<IncidentesPage />} />
          <Route path="infraestructura" element={<InfraestructuraPage />} />
          <Route path="capas" element={<CapasPage />} />
          <Route path="cumplimiento" element={<CumplimientoPage />} />
          <Route path="acciones" element={<PlanesAccionPage />} />
          <Route path="costos" element={<CostosPage />} />
          <Route path="bitacoras" element={<BitacorasPage />} />
          <Route path="documentos" element={<DocumentosPage />} />

        </Route>

        {/* ==================================================
                        PANEL DE USUARIO GENERAL
           ================================================== */}
        <Route path="/user" element={<UserLayout />}>

          <Route index element={<UserHome />} />
          <Route path="mis-reportes" element={<MyReports />} />
          <Route path="nuevo-reporte" element={<NewReport />} />
          <Route path="guias" element={<GuidesPage />} />
          <Route path="perfil" element={<ProfilePage />} />

        </Route>

        {/* ==================================================
                        PANEL CUADRILLA
           ================================================== */}
        <Route path="/cuadrilla" element={<CuadrillaLayout />}>

          <Route index element={<PanelCuadrilla />} />
          <Route path="home" element={<PanelCuadrilla />} />

          {/* REPORTES */}
          <Route path="reportes" element={<ReportesAsignados />} />
          <Route path="reportes/:id" element={<ReporteDetalleCuadrilla />} />

          {/* EVIDENCIAS */}
          <Route path="evidencias" element={<EvidenciasPage />} />
          <Route path="evidencias/:id" element={<EvidenciaDetallePage />} />

          {/* HISTORIAL */}
          <Route path="historial" element={<HistorialTrabajoPage />} />

          {/* PERFIL */}
          <Route path="perfil" element={<PerfilCuadrilla />} />

        </Route>

      </Routes>

      {/* TOAST GLOBAL */}
      <Toaster position="top-right" richColors closeButton />

    </>
  );
}

export default App;
