import { X } from "lucide-react";

export default function Modal({ title, subtitle, icon, onClose, children, maxWidth = "max-w-xl" }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className={`bg-white rounded-3xl shadow-2xl w-full ${maxWidth} max-h-[92vh] overflow-y-auto`}>
        <div className="flex items-center justify-between gap-4 px-8 py-6 bg-gradient-to-b from-blue-50 to-white rounded-t-3xl">
          <div className="flex items-center gap-3 min-w-0">
            {icon && <div className="bg-blue-600 text-white p-2.5 rounded-xl shrink-0">{icon}</div>}
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-slate-900 leading-tight truncate">{title}</h2>
              {subtitle && <p className="text-xs font-medium text-blue-600 truncate">{subtitle}</p>}
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-50 cursor-pointer shrink-0"
          >
            <X size={16} />
          </button>
        </div>
        <div className="px-8 pb-8 pt-2">{children}</div>
      </div>
    </div>
  );
}