import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Inbox,
  LoaderCircle,
  X,
  ArrowLeft,
} from "lucide-react";

export const idOf = (item) => item?._id || item?.id || "";
export const pretty = (value) =>
  String(value || "—")
    .replaceAll("_", " ")
    .replaceAll("-", " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
export const fmtDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      }).format(date);
};
export function dateInput(value) {
  if (!value || Number.isNaN(new Date(value).getTime())) return "";
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Kolkata",
    })
      .formatToParts(new Date(value))
      .map((x) => [x.type, x.value]),
  );
  return parts.year + "-" + parts.month + "-" + parts.day;
}
export const inputClass =
  "w-full rounded-xl border border-brand-100 bg-white px-3.5 py-3 text-sm text-brand-950 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 disabled:bg-slate-50 disabled:opacity-60";
export const cardClass =
  "rounded-[1.5rem] border border-brand-100/80 bg-white p-5 shadow-sm sm:p-7";
export const tableClass =
  "w-full min-w-[740px] text-left text-sm [&_th]:whitespace-nowrap [&_th]:bg-[#f5f6f8] [&_th]:px-4 [&_th]:py-3 [&_th]:text-xs [&_th]:font-semibold [&_th]:text-slate-500 [&_td]:border-b [&_td]:border-brand-100/60 [&_td]:px-4 [&_td]:py-4 [&_td]:align-middle [&_td]:text-brand-950";
export const buttonClasses = {
  primary: "bg-brand-950 text-white hover:bg-brand-700",
  blue: "bg-brand-600 text-white hover:bg-brand-700",
  secondary:
    "border border-brand-100 bg-white text-brand-950 hover:bg-brand-50",
  danger: "bg-red-600 text-white hover:bg-red-700",
  ghost: "text-brand-700 hover:bg-brand-50",
};
const btnBase =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-50";
export function Button({
  children,
  variant = "primary",
  className = "",
  busy = false,
  disabled = false,
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={btnBase + " " + buttonClasses[variant] + " " + className}
      disabled={busy || disabled}
      {...props}
    >
      {busy && <LoaderCircle size={16} className="animate-spin" />}
      {children}
    </button>
  );
}
export function LinkButton({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <Link
      className={btnBase + " " + buttonClasses[variant] + " " + className}
      {...props}
    >
      {children}
    </Link>
  );
}
export function Field({ label, hint, required, children, className = "" }) {
  return (
    <label className={"flex min-w-0 flex-col gap-2 " + className}>
      <span className="text-sm font-semibold text-brand-950">
        {label}
        {required && <span className="text-brand-500"> *</span>}
      </span>
      {children}
      {hint && (
        <small className="text-xs leading-5 text-slate-500">{hint}</small>
      )}
    </label>
  );
}
const stateColors = {
  active: "bg-emerald-50 text-emerald-700",
  published: "bg-emerald-50 text-emerald-700",
  selected: "bg-emerald-50 text-emerald-700",
  sent: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  failed: "bg-rose-50 text-rose-700",
  closed: "bg-slate-100 text-slate-600",
  archived: "bg-slate-100 text-slate-600",
  draft: "bg-slate-100 text-slate-600",
  pending: "bg-amber-50 text-amber-700",
  reviewed: "bg-brand-50 text-brand-700",
  shortlisted: "bg-brand-50 text-brand-700",
  interview: "bg-brand-100 text-brand-800",
};
export function Status({ value }) {
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap " +
        (stateColors[value] || "bg-slate-100 text-slate-600")
      }
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {pretty(value || "unknown")}
    </span>
  );
}
export function Feedback({ error, notice }) {
  return (
    <>
      {error && (
        <div
          className="my-3 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-800"
          role="alert"
        >
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {notice && (
        <div
          className="my-3 flex items-start gap-2 rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-sm text-emerald-800"
          role="status"
        >
          <CheckCircle2 size={18} className="shrink-0" />
          <span>{notice}</span>
        </div>
      )}
    </>
  );
}
export function Loading({ label = "Loading…" }) {
  return (
    <div
      className="flex min-h-36 items-center justify-center gap-2 text-sm font-medium text-slate-500"
      role="status"
    >
      <LoaderCircle className="animate-spin text-brand-500" size={23} />
      {label}
    </div>
  );
}
export function Empty({
  title = "Nothing here yet",
  description,
  action,
  icon: Icon = Inbox,
}) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3 p-6 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
        <Icon size={27} />
      </span>
      <h3 className="font-heading text-lg font-bold text-brand-950">{title}</h3>
      {description && (
        <p className="max-w-sm text-sm text-slate-500">{description}</p>
      )}
      {action}
    </div>
  );
}
export function QueryError({ error, reload }) {
  return error ? (
    <div className="mb-4">
      <Feedback error={error} />
      {reload && (
        <Button variant="secondary" onClick={reload}>
          Try again
        </Button>
      )}
    </div>
  ) : null;
}
export function Pagination({
  page,
  setPage,
  total = 0,
  limit = 10,
  totalPages = 0,
}) {
  const pages = Math.max(totalPages || Math.ceil(total / limit), 1);
  if (total === 0 && page === 1) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500">
      <span>
        {total
          ? (page - 1) * limit +
            1 +
            "–" +
            Math.min(page * limit, total) +
            " of " +
            total
          : "No results"}
      </span>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          disabled={page <= 1}
          aria-label="Previous page"
          onClick={() => setPage(page - 1)}
        >
          <ChevronLeft size={16} />
        </Button>
        <span>
          Page {page} of {pages}
        </span>
        <Button
          variant="secondary"
          disabled={page >= pages}
          aria-label="Next page"
          onClick={() => setPage(page + 1)}
        >
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  );
}
export function PageHeader({ title, description, action, back }) {
  return (
    <div className="mb-7">
      {back && (
        <Link
          to={back}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-brand-600"
        >
          <ArrowLeft size={16} /> Back
        </Link>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
            {title}
          </h1>
          {description && (
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {description}
            </p>
          )}
        </div>
        {action}
      </div>
    </div>
  );
}
export function ConfirmDialog({
  title,
  description,
  confirmLabel = "Confirm",
  busy,
  error,
  onConfirm,
  onClose,
}) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.focus();
    const fn = (e) => {
      if (e.key === "Escape" && !busy) onClose();
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [busy, onClose]);
  return (
    <div
      className="fixed inset-0 z-[200] grid place-items-center bg-brand-950/55 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !busy) onClose();
      }}
    >
      <div
        ref={ref}
        tabIndex={-1}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="w-full max-w-md rounded-[1.75rem] border border-brand-100 bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-red-50 text-red-600">
            <AlertCircle size={23} />
          </span>
          <button
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Close confirmation"
            disabled={busy}
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>
        <h2
          id="confirm-title"
          className="font-heading text-xl font-bold text-brand-950"
        >
          {title}
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
        {error && <Feedback error={error} />}
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" disabled={busy} onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" busy={busy} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
export function Brand({ light = false, to = "/master" }) {
  return (
    <Link
      to={to}
      className={
        "inline-flex items-center gap-3 " +
        (light ? "text-white" : "text-brand-950")
      }
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 font-heading text-2xl font-extrabold text-white">
        G.
      </span>
      <span className="leading-none">
        <strong className="block font-heading text-lg font-extrabold tracking-tight">
          Gfornex
        </strong>
        <small className="text-[9px] font-bold tracking-[0.19em] opacity-70">
          TECHNOLOGIES
        </small>
      </span>
    </Link>
  );
}
export const iconBtn =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-brand-50 hover:text-brand-700 disabled:opacity-40";
export function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.replace(/[^a-zA-Z0-9._-]/g, "-");
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
