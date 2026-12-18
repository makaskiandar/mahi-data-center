import { useNavigate } from "react-router-dom";
import { GraduationCap, RefreshCw, LogOut } from "lucide-react";
import Button from "../Button/Button";
import useAuth from "../../hooks/useAuth";

export default function Header({ onRefresh, refreshing }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 h-[72px] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2.5 rounded-xl">
            <GraduationCap size={22} />
          </div>
          <div className="leading-tight">
            <p className="text-xl font-bold text-slate-900">
              Mahi <span className="text-blue-600">Data Center</span>
            </p>
            <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Teacher Review Portal
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Appwrite Live
          </span>
          <Button variant="ghost" onClick={onRefresh} disabled={refreshing}>
            <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </Button>
          <Button variant="secondary" onClick={handleLogout}>
            <LogOut size={14} /> Log Out
          </Button>
        </div>
      </div>
    </header>
  );
}