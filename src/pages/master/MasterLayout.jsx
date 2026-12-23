import { useState, useEffect } from "react";
import {
  Link,
  NavLink,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  UsersRound,
  FileText,
  UserPlus,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "./_auth";
import { useMasterMeta } from "./_auth-ui";
import { Brand, Button, Loading, Feedback, iconBtn } from "./_ui";
const navigation = [
  { to: "/master", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/master/jobs", label: "Vacancies", icon: BriefcaseBusiness },
  { to: "/master/applications", label: "Applications", icon: UsersRound },
  { to: "/master/blogs", label: "Blog posts", icon: FileText },
  { to: "/master/register", label: "Add master", icon: UserPlus },
];
export function RequireMaster() {
  const auth = useAuth(),
    location = useLocation();
  if (!auth.token)
    return (
      <Navigate
        to="/master/login"
        state={{ from: location.pathname + location.search }}
        replace
      />
    );
  if (!auth.master && auth.loading)
    return (
      <div className="min-h-screen grid place-items-center bg-[#f5f6f8]">
        <Loading label="Verifying session…" />
      </div>
    );
  if (!auth.master)
    return (
      <div className="grid min-h-screen place-items-center bg-[#f5f6f8] p-5">
        <section className="w-full max-w-md rounded-3xl bg-white p-7">
          <Brand />
          <h2 className="mt-5 font-heading text-xl font-bold text-brand-950">
            Couldn’t verify your session
          </h2>
          <Feedback
            error={auth.error || "Please check your backend connection."}
          />
          <div className="flex gap-2">
            <Button onClick={() => auth.checkSession()}>Retry</Button>
            <Button variant="secondary" onClick={auth.clear}>
              Sign in again
            </Button>
          </div>
        </section>
      </div>
    );
  return <Outlet />;
}
export default function MasterLayout() {
  useMasterMeta("Master panel");
  const { master, logout } = useAuth(),
    navigate = useNavigate(),
    { pathname } = useLocation();
  const [open, setOpen] = useState(false),
    [loggingOut, setLoggingOut] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const initial = String(master?.name || "Master")
    .split(/\s+/)
    .slice(0, 2)
    .map((x) => x[0])
    .join("")
    .toUpperCase();
  const current = navigation.find((x) =>
    x.end ? pathname === x.to : pathname.startsWith(x.to),
  );
  async function signOut() {
    setLoggingOut(true);
    let notice = "You are signed out.";
    try {
      await logout();
    } catch {
      notice = "Signed out locally; server logout could not be confirmed.";
    } finally {
      setLoggingOut(false);
      navigate("/master/login", { replace: true, state: { notice } });
    }
  }
  return (
    <div className="min-h-screen bg-[#f5f6f8] text-brand-950">
      {open && (
        <button
          className="fixed inset-0 z-40 bg-brand-950/50 lg:hidden"
          aria-label="Close sidebar"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={
          "fixed inset-y-0 left-0 z-50 flex w-[255px] flex-col border-r border-brand-100 bg-white p-5 shadow-sm transition-transform lg:translate-x-0 " +
          (open ? "translate-x-0" : "-translate-x-full")
        }
      >
        <div className="flex items-center justify-between">
          <Brand />
          <button
            className={iconBtn + " lg:hidden"}
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
          >
            <X size={21} />
          </button>
        </div>
        <div className="mt-9 flex items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50/70 p-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-950 text-white">
            <ShieldCheck size={19} />
          </span>
          <div>
            <strong className="block text-sm">Master panel</strong>
            <small className="text-xs text-slate-500">Administration</small>
          </div>
        </div>
        <nav
          aria-label="Master navigation"
          className="mt-7 min-h-0 flex-1 overflow-y-auto"
        >
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.2em] text-slate-400">
            Workspace
          </p>
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              end={end}
              to={to}
              className={({ isActive }) =>
                "mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition " +
                (isActive
                  ? "bg-brand-950 text-white"
                  : "text-slate-600 hover:bg-brand-50 hover:text-brand-700")
              }
            >
              <Icon size={19} strokeWidth={1.8} />
              {label}
            </NavLink>
          ))}
          <p className="mb-3 mt-8 px-3 text-[10px] font-bold uppercase tracking-[.2em] text-slate-400">
            Website
          </p>
          <Link
            to="/careers"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-brand-50"
          >
            <BriefcaseBusiness size={18} /> View careers{" "}
            <ArrowUpRight size={15} className="ml-auto" />
          </Link>
          <Link
            to="/blog"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-brand-50"
          >
            <FileText size={18} /> View blog{" "}
            <ArrowUpRight size={15} className="ml-auto" />
          </Link>
        </nav>
        <div className="flex items-center gap-3 border-t border-brand-100 pt-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
            {initial}
          </span>
          <div className="min-w-0 flex-1">
            <strong className="block truncate text-sm">{master?.name}</strong>
            <small className="text-xs text-slate-500">Master</small>
          </div>
          <button
            onClick={signOut}
            disabled={loggingOut}
            className={iconBtn}
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut size={19} />
          </button>
        </div>
      </aside>
      <div className="lg:ml-[255px]">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-4 border-b border-brand-100/80 bg-white/95 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              className={iconBtn + " lg:hidden"}
              aria-label="Open navigation"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </button>
            <p className="text-sm text-slate-400">
              Master panel <span className="mx-1">/</span>{" "}
              <strong className="text-brand-950">
                {current?.label || "Workspace"}
              </strong>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium sm:block">
              {master?.name}
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
              {initial}
            </span>
          </div>
        </header>
        <main className="mx-auto max-w-[1500px] p-5 sm:p-8 lg:p-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
