import React, { useRef, useState } from "react";
import { UploadCloud, X } from "lucide-react";

export default function EvidenciaUploader({ onUpload }) {
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);

  const handleSelectFiles = (e) => {
    const selected = Array.from(e.target.files || []);
    const next = [...files, ...selected];
    setFiles(next);
    if (onUpload) {
      onUpload(next);
    }
  };

  const handleRemove = (index) => {
    const next = files.filter((_, i) => i !== index);
    setFiles(next);
    if (onUpload) {
      onUpload(next);
    }
  };

  return (
    <div className="border border-dashed border-slate-300 rounded-xl p-4 bg-slate-50">
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-slate-800">
            Subir evidencias fotográficas
          </h4>
          <p className="text-xs text-slate-500">
            Adjunta fotos del antes / durante / después del trabajo. Se aceptan imágenes JPG o PNG.
          </p>
        </div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
        >
          <UploadCloud size={16} />
          Seleccionar archivos
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleSelectFiles}
          className="hidden"
        />
      </div>

      {files.length > 0 && (
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
          {files.map((file, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-xs bg-white border border-slate-200 rounded-lg px-3 py-2"
            >
              <span className="truncate max-w-[180px]">{file.name}</span>
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="text-slate-400 hover:text-red-500"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
