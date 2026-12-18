import { NavLink } from "react-router-dom";
import { GraduationCap, Home, FolderOpen, User } from "lucide-react";
import ProfileDropdown from "./ProfileDropdown";
import useStudent from "../../hooks/useStudent";

export default function Header() {
  const { uploads } = useStudent();

  const navItems = [
    { to: "/", label: "Dashboard", icon: Home, end: true },
    { to: "/uploads", label: "My Uploads", icon: FolderOpen, badge: uploads.length },
    { to: "/profile", label: "Profile", icon: User },
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2.5 rounded-xl">
            <GraduationCap size={22} />
          </div>
          <span className="text-xl font-bold text-slate-900">
            Mahi <span className="text-blue-600">Data Center</span>
          </span>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-8 h-full">
          {navItems.map(({ to, label, icon: Icon, end, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-2 h-full border-b-[3px] text-sm font-medium transition ${
                  isActive
                    ? "border-blue-600 text-slate-900 font-semibold"
                    : "border-transparent text-slate-500 hover:text-slate-900"
                }`
              }
            >
              <Icon size={16} />
              {label}
              {badge > 0 && (
                <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full">
                  {badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <span className="hidden sm:flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Cloudflare R2 Synced
          </span>
          <ProfileDropdown />
        </div>
      </div>
    </header>
  );
}