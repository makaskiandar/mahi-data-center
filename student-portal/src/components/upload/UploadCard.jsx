import { Eye, Pencil, Trash2 } from "lucide-react";
import Button from "../common/Button";
import { formatFileSize, getExtension } from "../../utils/fileHelpers";

export default function UploadCard({ upload, onPreview, onEdit, onDelete }) {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex items-center justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-4 min-w-0">
        <div className="w-14 h-14 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold flex items-center justify-center uppercase shrink-0">
          {getExtension(upload.fileName)}
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-slate-900 truncate">{upload.title}</h3>
          <p className="text-xs text-slate-500 truncate">
            {upload.fileName} • {formatFileSize(upload.size)}
          </p>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              Cloud R2
            </span>
            <span className="text-xs text-slate-400">
              {new Date(upload.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" onClick={onPreview}><Eye size={14} /> Preview</Button>
        <Button variant="outline" onClick={onEdit}><Pencil size={14} /> Edit</Button>
        <button
          onClick={onDelete}
          className="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 hover:bg-rose-100 flex items-center justify-center cursor-pointer"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}