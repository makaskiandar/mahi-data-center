import { Eye, Download } from "lucide-react";
import Button from "../Button/Button";
import { formatFileSize, getExtension } from "../../utils/fileHelpers";

export default function FileRow({ upload, onPreview }) {
  return (
    <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4 min-w-0">
        <div className="w-12 h-12 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 text-[11px] font-bold flex items-center justify-center uppercase shrink-0">
          {getExtension(upload.fileName)}
        </div>
        <div className="min-w-0">
          <h4 className="font-bold text-slate-900 truncate">{upload.title}</h4>
          <p className="text-xs text-slate-500 truncate">
            {upload.fileName} • {formatFileSize(upload.size)}
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {new Date(upload.createdAt).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Button variant="outline" onClick={onPreview}>
          <Eye size={14} /> Preview
        </Button>
        <a
          href={upload.downloadUrl}
          className="w-10 h-10 rounded-xl bg-blue-600 text-white hover:bg-blue-700 flex items-center justify-center"
          title="Download"
        >
          <Download size={16} />
        </a>
      </div>
    </div>
  );
}