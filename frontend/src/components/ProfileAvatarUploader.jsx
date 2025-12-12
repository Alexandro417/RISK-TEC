import React, { useRef } from "react";

export default function ProfileAvatarUploader({ avatar, setAvatar }) {
  const fileInput = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Solo se permiten imágenes.");
      return;
    }

    const previewURL = URL.createObjectURL(file);
    setAvatar({ file, preview: previewURL });
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-24 h-24 rounded-full bg-slate-900 text-white flex items-center justify-center text-3xl overflow-hidden shadow-md">
        {avatar?.preview ? (
          <img src={avatar.preview} alt="avatar" className="w-full h-full object-cover" />
        ) : (
          <span>A</span>
        )}
      </div>

      <button
        className="mt-3 px-4 py-2 rounded-lg bg-slate-800 text-white text-sm hover:bg-slate-700 transition"
        onClick={() => fileInput.current.click()}
      >
        Cambiar foto
      </button>

      <input
        type="file"
        ref={fileInput}
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />
    </div>
  );
}
