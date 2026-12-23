import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  BriefcaseBusiness,
  UsersRound,
  FileText,
} from "lucide-react";
import { Brand, inputClass, iconBtn } from "./_ui";

export function useMasterMeta(title) {
  useEffect(() => {
    const before = document.title;
    document.title = title + " | Gfornex Technologies";
    let el = document.querySelector('meta[name="robots"]');
    const existed = Boolean(el);
    if (!el) {
      el = document.createElement("meta");
      el.name = "robots";
      document.head.append(el);
    }
    const old = el.getAttribute("content");
    el.content = "noindex,nofollow";
    return () => {
      document.title = before;
      if (!existed) el.remove();
      else if (old === null) el.removeAttribute("content");
      else el.content = old;
    };
  }, [title]);
}
export function PasswordInput({ value, onChange, autoComplete, minLength }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        className={inputClass + " pr-12"}
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder="Enter password"
        required
        minLength={minLength}
        autoComplete={autoComplete}
      />
      <button
        type="button"
        aria-label={show ? "Hide password" : "Show password"}
        className={iconBtn + " absolute right-1.5 top-1.5"}
        onClick={() => setShow(!show)}
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
export function AuthShell({ children, title, subtitle }) {
  useMasterMeta(title);
  return (
    <div className="min-h-screen bg-[#f5f6f8] lg:grid lg:grid-cols-[0.95fr_1.05fr]">
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-brand-950 p-12 text-white lg:flex xl:p-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-28 h-96 w-96 rounded-full border border-brand-400/20"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-48 -left-28 h-[34rem] w-[34rem] rounded-full border border-brand-400/20"
        />
        <div className="relative">
          <Brand light to="/careers" />
        </div>
        <div className="relative max-w-xl">
          <span className="mb-8 grid h-16 w-16 place-items-center rounded-2xl border border-white/20 bg-white/10 text-brand-300">
            <ShieldCheck size={34} strokeWidth={1.5} />
          </span>
          <h1 className="font-heading text-5xl font-extrabold leading-[1.04] tracking-[-0.055em] xl:text-7xl">
            Manage what’s <span className="text-brand-400">next.</span>
          </h1>
          <p className="mt-6 max-w-sm text-sm leading-7 text-brand-100/75">
            One secure workspace for recruitment, candidate applications and
            blog publishing.
          </p>
          <div className="mt-10 space-y-4 text-sm text-brand-100">
            {[
              [BriefcaseBusiness, "Manage career opportunities"],
              [UsersRound, "Review candidate applications"],
              [FileText, "Create and publish blogs"],
            ].map(([Icon, label]) => (
              <p className="flex items-center gap-3" key={label}>
                <Icon size={20} className="text-brand-400" />
                {label}
              </p>
            ))}
          </div>
        </div>
        <span className="relative text-xs text-brand-300">
          Gfornex Technologies · Authorized access
        </span>
      </section>
      <main className="flex min-h-screen flex-col px-5 py-7 sm:px-10 lg:px-16">
        <Link
          to="/careers"
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-brand-600"
        >
          <ArrowLeft size={16} /> Back to website
        </Link>
        <div className="m-auto w-full max-w-md py-10">
          <div className="mb-8 lg:hidden">
            <Brand to="/careers" />
          </div>
          <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-700">
            <LockKeyhole size={24} />
          </span>
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-brand-950">
            {title}
          </h1>
          <p className="mb-7 mt-3 text-sm leading-6 text-slate-500">
            {subtitle}
          </p>
          {children}
        </div>
      </main>
    </div>
  );
}
