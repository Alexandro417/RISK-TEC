import React, { useRef, useState } from "react";
import { Camera, Trash2 } from "lucide-react";

export default function CuadrillaAvatarUploader({ value, onChange }) {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(value || null);

  const handleChooseFile = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    setPreview(fileUrl);

    if (onChange) onChange(file);
  };

  const handleRemove = () => {
    setPreview(null);
    if (onChange) onChange(null);
  };

  return (
    <div className="flex flex-col items-center text-center">

      {/* AVATAR */}
      <div className="relative w-28 h-28 rounded-full bg-gray-200 border border-gray-300 shadow-sm flex items-center justify-center overflow-hidden">

        {preview ? (
          <img
            src={preview}
            alt="Avatar cuadrilla"
            className="object-cover w-full h-full"
          />
        ) : (
          <Camera size={32} className="text-gray-500" />
        )}

        {/* BOTÓN FLOTANTE PARA CAMBIAR IMAGEN */}
        <button
          onClick={handleChooseFile}
          className="absolute bottom-1 right-1 bg-slate-900 text-white p-2 rounded-full shadow hover:bg-slate-800 transition"
        >
          <Camera size={15} />
        </button>
      </div>

      {/* BOTÓN ELIMINAR */}
      {preview && (
        <button
          onClick={handleRemove}
          className="flex items-center gap-1 mt-3 text-red-600 hover:text-red-800 text-sm transition"
        >
          <Trash2 size={16} />
          Quitar foto
        </button>
      )}

      {/* Input real oculto */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        className="hidden"
        onChange={handleFileChange}
      />

      {/* TEXTO INFORMATIVO */}
      <p className="text-gray-500 text-sm mt-2">
        Subir imagen de la cuadrilla (opcional)
      </p>

    </div>
  );
}
