import { Bell, Languages, LogOut, Menu, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/departments", label: "Departments" },
  { to: "/transparency", label: "Transparency" },
  { to: "/faq", label: "FAQ" },
  { to: "/help", label: "Help" }
];

export default function Navbar({ language, setLanguage }: { language: "en" | "hi"; setLanguage: (v: "en" | "hi") => void }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-white/95 backdrop-blur">
      <div className="container-gov flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-lg bg-jade px-2 py-1 text-xs font-bold text-white">JanSetu</div>
          <span className="hidden text-sm font-semibold text-ink md:block">One Citizen. One Platform. Every Grievance. Transparent Action.</span>
        </Link>

        <button className="rounded-lg border border-stone p-2 md:hidden" onClick={() => setOpen((s) => !s)} aria-label="Open menu">
          <Menu size={18} />
        </button>

        <nav className="hidden items-center gap-3 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm ${isActive ? "bg-mist text-jade" : "text-ink hover:bg-mist"}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <label className="flex items-center gap-1 rounded-lg border border-stone px-2 py-1 text-xs">
            <Languages size={14} />
            <select value={language} onChange={(e) => setLanguage(e.target.value as "en" | "hi")} className="bg-transparent text-xs">
              <option value="en">English</option>
              <option value="hi">Hindi</option>
            </select>
          </label>

          {user ? (
            <>
              <Link to="/notifications" className="rounded-lg border border-stone p-2" aria-label="Notifications">
                <Bell size={16} />
              </Link>
              <Link to={user.role === "admin" ? "/admin" : user.role === "authority" ? "/authority" : "/dashboard"} className="rounded-lg bg-ink px-3 py-2 text-xs text-white">
                {user.role.toUpperCase()}
              </Link>
              <button onClick={logout} className="rounded-lg border border-red-200 px-3 py-2 text-xs text-red-700">
                <LogOut size={14} className="mr-1 inline" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-lg border border-stone px-3 py-2 text-xs">Citizen Login</Link>
              <Link to="/authority-login" className="rounded-lg bg-ink px-3 py-2 text-xs text-white">
                <ShieldCheck size={14} className="mr-1 inline" /> Authority
              </Link>
            </>
          )}
        </div>
      </div>

      {open && (
        <div className="container-gov pb-3 md:hidden">
          <div className="grid gap-2 rounded-xl border border-stone bg-white p-3">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className="rounded-lg px-3 py-2 text-sm hover:bg-mist" onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ))}
            <Link to="/login" className="rounded-lg border border-stone px-3 py-2 text-sm" onClick={() => setOpen(false)}>
              Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
