import { useRef, useState } from "react";
import { FileText, ArrowUp, FileUp } from "lucide-react";
import Button from "../common/Button";
import { validateFile } from "../../utils/fileHelpers";

export default function DropZone({ onFile, disabled, uploading }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  const handle = (file) => {
    const problem = validateFile(file);
    if (problem) return setError(problem);
    setError("");
    onFile(file);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    handle(e.dataTransfer.files[0]);
  };

  return (
    <div
      onClick={() => !disabled && inputRef.current.click()}
      onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={`border-2 border-dashed rounded-3xl py-14 px-6 flex flex-col items-center text-center transition ${
        disabled ? "opacity-60 cursor-not-allowed border-slate-300 bg-slate-50"
        : dragging ? "border-blue-500 bg-blue-50 cursor-pointer"
        : "border-slate-300 bg-slate-50/70 hover:border-blue-400 cursor-pointer"
      }`}
    >
      <div className="relative mb-5">
        <div className="w-20 h-24 bg-white rounded-xl shadow-lg flex items-start justify-center pt-4">
          <span className="bg-rose-600 text-white text-[10px] font-bold px-3 py-1 rounded">PDF</span>
        </div>
        <div className="absolute -bottom-2 -right-3 bg-blue-600 text-white w-9 h-9 rounded-full flex items-center justify-center border-4 border-white">
          <ArrowUp size={16} />
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-900">Click to choose a file or drag &amp; drop</h3>
      <p className="text-sm text-slate-500 mt-2 max-w-sm">
        Supports PDF, DOCX, PPTX, XLSX, TXT, Images &amp; ZIP documents up to <b>10 MB</b>.
      </p>

      <Button className="mt-6 px-7 py-3" disabled={disabled || uploading}>
        <FileUp size={16} /> {uploading ? "Uploading..." : "Choose File"}
      </Button>

      {error && <p className="text-sm text-rose-600 mt-4 font-medium">{error}</p>}

      <input
        ref={inputRef}
        type="file"
        hidden
        accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.png,.jpg,.jpeg,.gif,.webp,.zip"
        onChange={(e) => { handle(e.target.files[0]); e.target.value = ""; }}
      />
    </div>
  );
}