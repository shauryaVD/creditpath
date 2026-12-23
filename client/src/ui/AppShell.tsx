import { Activity, BarChart3, BriefcaseBusiness, Gauge, LogOut, Sparkles, UserRound, WalletCards } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../state/AuthContext";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: Gauge },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/transactions", label: "Transactions", icon: BarChart3 },
  { to: "/recommendations", label: "Recommendations", icon: WalletCards },
  { to: "/business", label: "Business tools", icon: BriefcaseBusiness },
  { to: "/process-intelligence", label: "Process Intel", icon: Activity }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-ink lg:flex">
      <aside className="border-r border-line bg-white lg:fixed lg:inset-y-0 lg:w-64">
        <div className="flex h-16 items-center gap-3 border-b border-line px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Sparkles size={18} />
          </div>
          <div>
            <div className="text-base font-bold">CreditPath</div>
            <div className="text-xs text-muted">Demo banking MVP</div>
          </div>
        </div>
        <nav className="flex gap-2 overflow-x-auto p-3 lg:block lg:space-y-1">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex min-w-fit items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold transition ${
                  isActive ? "bg-brand-50 text-brand-700" : "text-muted hover:bg-slate-50 hover:text-ink"
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="min-h-screen flex-1 lg:pl-64">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-line bg-white/95 px-5 backdrop-blur">
          <div>
            <div className="text-sm font-semibold">Credit card readiness workspace</div>
            <div className="text-xs text-muted">Demo data only. No real approval decisions.</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <div className="text-sm font-semibold">{user?.name}</div>
              <div className="text-xs text-muted">{user?.email}</div>
            </div>
            <button className="btn-secondary px-3" onClick={logout}>
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </header>
        <div className="mx-auto max-w-7xl p-5">{children}</div>
      </main>
    </div>
  );
}
