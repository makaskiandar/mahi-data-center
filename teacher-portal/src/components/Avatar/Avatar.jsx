import { User } from "lucide-react";

export default function Avatar({ src, size = 40 }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full bg-slate-800 border-2 border-white shadow overflow-hidden flex items-center justify-center shrink-0"
    >
      {src ? (
        <img src={src} alt="student" className="w-full h-full object-cover" />
      ) : (
        <User size={size * 0.5} className="text-slate-400" />
      )}
    </div>
  );
}