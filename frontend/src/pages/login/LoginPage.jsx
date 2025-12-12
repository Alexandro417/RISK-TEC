import React from "react";
import { Link } from "react-router-dom";
import loginImg from "../../Images/login.png";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* COLUMNA IZQUIERDA */}
      <div className="flex flex-col justify-center w-full md:w-1/2 px-8 md:px-16">

        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-bold text-gray-900">Inicia sesión</h1>
          <p className="text-gray-600 mt-2 text-sm">
            Accede al sistema de gestión de riesgos del campus.
          </p>
        </div>

        {/* CARD FORMULARIO */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 max-w-md w-full mx-auto">

          {/* EMAIL */}
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-slate-800 outline-none"
              placeholder="nombre@correo.com"
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-2">
            <label className="block text-gray-700 font-semibold mb-1">
              Contraseña
            </label>
            <input
              type="password"
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-slate-800 outline-none"
              placeholder="********"
            />
          </div>

          {/* OLVIDAR CONTRASEÑA */}
          <div className="text-right mb-6">
            <button
              type="button"
              className="text-sm text-slate-700 hover:text-black font-medium"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          {/* BTN LOGIN */}
          <button
            type="submit"
            className="w-full bg-slate-900 text-white py-3 rounded-xl text-lg font-semibold hover:bg-slate-800 transition"
          >
            Iniciar sesión
          </button>

          {/* SEPARADOR */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-3 text-gray-500 text-sm">o continúa con</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* BOTÓN GOOGLE */}
          <button
            className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-xl hover:bg-gray-100 transition mb-3"
          >
            {/* SVG Google */}
            <svg width="20" height="20" viewBox="0 0 533.5 544.3">
              <path fill="#4285F4" d="M533.5 278.4c0-17.4-1.4-34.1-4.1-50.1H272v95h147.7..." />
            </svg>
            <span className="font-medium text-gray-700">Continuar con Google</span>
          </button>

          {/* BOTÓN MICROSOFT */}
          <button
            className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            {/* SVG Microsoft */}
            <svg width="20" height="20" viewBox="0 0 23 23">
              <rect width="10" height="10" x="0" y="0" fill="#f25022" />
              <rect width="10" height="10" x="13" y="0" fill="#7fba00" />
              <rect width="10" height="10" x="0" y="13" fill="#00a4ef" />
              <rect width="10" height="10" x="13" y="13" fill="#ffb900" />
            </svg>
            <span className="font-medium text-gray-700">Continuar con Microsoft</span>
          </button>

          {/* FOOTER */}
          <p className="text-center text-gray-600 mt-4">
            ¿Aún no tienes cuenta?{" "}
            <Link
              to="/register"
              className="text-slate-900 font-semibold hover:underline"
            >
              Regístrate
            </Link>
          </p>
        </div>

      </div>

      {/* COLUMNA DERECHA */}
      <div className="hidden md:flex w-1/2 items-center justify-center">
        <img
          src={loginImg}
          alt="login"
          className="w-full h-full object-cover rounded-l-3xl shadow-md"
        />
      </div>

    </div>
  );
}
