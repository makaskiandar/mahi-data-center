import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, User, FolderOpen, LogOut } from "lucide-react";
import Avatar from "../profile/Avatar";
import useStudent from "../../hooks/useStudent";

export default function ProfileDropdown() {
  const { student, switchStudent } = useStudent();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(!open)} className="flex items-center gap-1 cursor-pointer">
        <Avatar src={student?.photo} size={40} />
        <ChevronDown size={16} className="text-slate-400" />
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-60 bg-white rounded-xl shadow-xl border border-slate-100 p-2">
          <div className="px-3 py-2 border-b border-slate-100 mb-1">
            <p className="font-semibold text-slate-900">{student?.name || "Guest"}</p>
            <p className="text-xs text-slate-500">
              {student ? `${student.rollNo} • ${student.department}` : "No profile yet"}
            </p>
          </div>
          <Link to="/profile" onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-slate-50">
            <User size={16} className="text-blue-600" /> My Profile
          </Link>
          <Link to="/uploads" onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-slate-50">
            <FolderOpen size={16} className="text-blue-600" /> My Uploads
          </Link>
          <button
            onClick={() => { setOpen(false); switchStudent(); }}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-rose-600 rounded-lg hover:bg-rose-50 cursor-pointer">
            <LogOut size={16} /> Switch Student Account
          </button>
        </div>
      )}
    </div>
  );
}