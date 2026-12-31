// import { useCallback, useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, useReducedMotion } from "motion/react";
// import {
//   ArrowUpRight,
//   LoaderCircle,
//   AlertCircle,
//   Inbox,
//   ChevronLeft,
//   ChevronRight,
//   CheckCircle2,
// } from "lucide-react";

// const base =
//   String(
//     import.meta.env.VITE_API_URL ||
//       import.meta.env.VITE_API_BASE_URL ||
//       "http://localhost:5000",
//   )
//     .trim()
//     .replace(/\/+$/, "")
//     .replace(/\/api$/i, "") + "/api";
// const site = String(
//   import.meta.env.VITE_PUBLIC_SITE_URL || "https://gfornex.com",
// ).replace(/\/+$/, "");
// export const idOf = (item) => item?._id || item?.id || "";
// export const pretty = (v) =>
//   String(v || "—")
//     .replaceAll("-", " ")
//     .replaceAll("_", " ")
//     .replace(/\b\w/g, (c) => c.toUpperCase());
// export const dateText = (v) => {
//   if (!v) return "";
//   const d = new Date(v);
//   return Number.isNaN(d.getTime())
//     ? ""
//     : new Intl.DateTimeFormat("en-IN", {
//         day: "numeric",
//         month: "short",
//         year: "numeric",
//         timeZone: "Asia/Kolkata",
//       }).format(d);
// };
// export const canonical = (path) => site + path;
// export const inputClass =
//   "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm text-brand-950 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15";
// export const buttonClass =
//   "inline-flex items-center justify-center gap-3 rounded-full bg-brand-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-50";
// export const proseClass =
//   "space-y-5 break-words text-base leading-8 text-slate-600 [&_h1]:font-heading [&_h1]:text-3xl [&_h1]:font-extrabold [&_h1]:text-brand-950 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brand-950 [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-brand-950 [&_strong]:text-brand-950 [&_a]:font-semibold [&_a]:text-brand-600 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:border-brand-300 [&_blockquote]:pl-5 [&_img]:max-w-full [&_img]:rounded-2xl [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-brand-950 [&_pre]:p-5 [&_pre]:text-sm [&_pre]:text-white [&_table]:block [&_table]:overflow-x-auto [&_td]:border [&_td]:border-brand-100 [&_td]:p-2 [&_th]:border [&_th]:border-brand-100 [&_th]:p-2";
// export const withQuery = (path, params) => {
//   const q = new URLSearchParams();
//   Object.entries(params || {}).forEach(([k, v]) => {
//     if (v !== undefined && v !== null && v !== "") q.set(k, String(v));
//   });
//   return path + (q.size ? "?" + q : "");
// };
// export async function publicAPI(path, { method = "GET", body, signal } = {}) {
//   let response;
//   const form = body instanceof FormData;
//   try {
//     response = await fetch(base + path, {
//       method,
//       signal,
//       headers:
//         body && !form
//           ? { "Content-Type": "application/json", Accept: "application/json" }
//           : { Accept: "application/json" },
//       body: body === undefined ? undefined : form ? body : JSON.stringify(body),
//     });
//   } catch (error) {
//     if (error.name === "AbortError") throw error;
//     throw new Error(
//       "Unable to connect right now. Please try again in a moment.",
//     );
//   }
//   const data = await response.json().catch(() => null);
//   if (!response.ok || !data || data.success === false)
//     throw Object.assign(
//       new Error(data?.message || "Unable to load this information."),
//       { status: response.status },
//     );
//   return data;
// }
// export function usePublicQuery(path) {
//   const [state, setState] = useState({ data: null, error: "", loading: true }),
//     [version, setVersion] = useState(0),
//     reload = useCallback(() => setVersion((v) => v + 1), []);
//   useEffect(() => {
//     const controller = new AbortController();
//     let active = true;
//     setState({ data: null, error: "", loading: true });
//     publicAPI(path, { signal: controller.signal })
//       .then((data) => {
//         if (active) setState({ data, error: "", loading: false });
//       })
//       .catch((err) => {
//         if (active && err.name !== "AbortError")
//           setState({ data: null, error: err.message, loading: false });
//       });
//     return () => {
//       active = false;
//       controller.abort();
//     };
//   }, [path, version]);
//   return { ...state, reload };
// }
// export function Reveal({ children, className = "", delay = 0 }) {
//   const reduce = useReducedMotion();
//   return (
//     <motion.div
//       className={className}
//       initial={reduce ? false : { opacity: 0, y: 18 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.12 }}
//       transition={{
//         duration: reduce ? 0 : 0.65,
//         delay: reduce ? 0 : delay,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//     >
//       {children}
//     </motion.div>
//   );
// }
// export function Eyebrow({ children, dark = false }) {
//   return (
//     <p
//       className={
//         "flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.25em] " +
//         (dark ? "text-brand-300" : "text-brand-600")
//       }
//     >
//       <span className="h-px w-8 bg-current" />
//       {children}
//     </p>
//   );
// }
// export function Field({ label, required, hint, children }) {
//   return (
//     <label className="flex min-w-0 flex-col gap-2">
//       <span className="text-sm font-semibold text-brand-950">
//         {label}
//         {required && <span className="text-brand-500"> *</span>}
//       </span>
//       {children}
//       {hint && (
//         <small className="text-xs leading-5 text-slate-500">{hint}</small>
//       )}
//     </label>
//   );
// }
// export function Loading() {
//   return (
//     <div
//       className="flex min-h-44 items-center justify-center gap-3 text-sm text-slate-500"
//       role="status"
//     >
//       <LoaderCircle size={23} className="animate-spin text-brand-500" />
//       Loading…
//     </div>
//   );
// }
// export function Feedback({ error, notice }) {
//   return (
//     <>
//       {error && (
//         <div
//           role="alert"
//           className="my-4 flex items-start gap-2 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-800"
//         >
//           <AlertCircle size={18} className="shrink-0" />
//           {error}
//         </div>
//       )}
//       {notice && (
//         <div
//           role="status"
//           className="my-4 flex items-start gap-2 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-800"
//         >
//           <CheckCircle2 size={18} className="shrink-0" />
//           {notice}
//         </div>
//       )}
//     </>
//   );
// }
// export function Empty({ title, description, reload, icon: Icon = Inbox }) {
//   return (
//     <div className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-brand-100 bg-white p-8 text-center">
//       <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
//         <Icon size={26} />
//       </span>
//       <h3 className="font-heading text-xl font-bold text-brand-950">{title}</h3>
//       {description && (
//         <p className="max-w-sm text-sm leading-6 text-slate-500">
//           {description}
//         </p>
//       )}
//       {reload && (
//         <button type="button" className={buttonClass} onClick={reload}>
//           Try again
//         </button>
//       )}
//     </div>
//   );
// }
// export function Pagination({
//   page,
//   setPage,
//   total = 0,
//   totalPages = 0,
//   limit = 9,
// }) {
//   const count = Math.max(1, totalPages || Math.ceil(total / limit));
//   if (total <= limit && page === 1) return null;
//   return (
//     <div className="mt-8 flex items-center justify-between gap-3 text-sm text-slate-500">
//       <span>{total} results</span>
//       <div className="flex items-center gap-3">
//         <button
//           type="button"
//           disabled={page <= 1}
//           className="grid h-10 w-10 place-items-center rounded-full border border-brand-100 bg-white text-brand-700 disabled:opacity-40"
//           aria-label="Previous page"
//           onClick={() => setPage(page - 1)}
//         >
//           <ChevronLeft size={19} />
//         </button>
//         <span>
//           Page {page} of {count}
//         </span>
//         <button
//           type="button"
//           disabled={page >= count}
//           className="grid h-10 w-10 place-items-center rounded-full border border-brand-100 bg-white text-brand-700 disabled:opacity-40"
//           aria-label="Next page"
//           onClick={() => setPage(page + 1)}
//         >
//           <ChevronRight size={19} />
//         </button>
//       </div>
//     </div>
//   );
// }
// export function usePageMeta({ title, description, url, image }) {
//   useEffect(() => {
//     const oldTitle = document.title;
//     document.title = title + " | Gfornex Technologies";
//     const undo = [];
//     function assign(tag, selector, key, value) {
//       if (!value) return;
//       let el = document.head.querySelector(selector),
//         existed = Boolean(el);
//       if (!el) {
//         el = document.createElement(tag);
//         if (selector.includes('name="')) el.name = selector.split('"')[1];
//         else if (selector.includes('property="'))
//           el.setAttribute("property", selector.split('"')[1]);
//         else el.rel = "canonical";
//         document.head.append(el);
//       }
//       const old = el.getAttribute(key);
//       el.setAttribute(key, value);
//       undo.push(() => {
//         if (!existed) el.remove();
//         else if (old === null) el.removeAttribute(key);
//         else el.setAttribute(key, old);
//       });
//     }
//     assign("meta", 'meta[name="description"]', "content", description);
//     assign("link", 'link[rel="canonical"]', "href", url);
//     assign("meta", 'meta[property="og:title"]', "content", title);
//     assign("meta", 'meta[property="og:description"]', "content", description);
//     assign("meta", 'meta[property="og:url"]', "content", url);
//     assign("meta", 'meta[property="og:image"]', "content", image);
//     return () => {
//       document.title = oldTitle;
//       undo.reverse().forEach((fn) => fn());
//     };
//   }, [title, description, url, image]);
// }
// export function ReadLink({ to, children = "View details" }) {
//   return (
//     <Link
//       to={to}
//       className="group inline-flex items-center gap-2 text-sm font-bold text-brand-600"
//     >
//       {children}
//       <ArrowUpRight
//         size={17}
//         className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//       />
//     </Link>
//   );
// }
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  LoaderCircle,
  AlertCircle,
  Inbox,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

const base =
  String(
    import.meta.env.VITE_API_URL ||
      import.meta.env.VITE_API_BASE_URL ||
      "http://localhost:5000",
  )
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/api$/i, "") + "/api";
const site = String(
  import.meta.env.VITE_PUBLIC_SITE_URL || "https://gfornex.com",
).replace(/\/+$/, "");
export const idOf = (item) => item?._id || item?.id || "";
export const pretty = (v) =>
  String(v || "—")
    .replaceAll("-", " ")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
export const dateText = (v) => {
  if (!v) return "";
  const d = new Date(v);
  return Number.isNaN(d.getTime())
    ? ""
    : new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      }).format(d);
};
export const canonical = (path) => site + path;
export const inputClass =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm text-brand-950 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15";
export const buttonClass =
  "inline-flex items-center justify-center gap-3 rounded-full bg-brand-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-50";
export const proseClass =
  "space-y-5 break-words text-base leading-8 text-slate-600 [&_h1]:font-heading [&_h1]:text-3xl [&_h1]:font-extrabold [&_h1]:text-brand-950 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brand-950 [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-brand-950 [&_strong]:text-brand-950 [&_a]:font-semibold [&_a]:text-brand-600 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:border-brand-300 [&_blockquote]:pl-5 [&_img]:max-w-full [&_img]:rounded-2xl [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-brand-950 [&_pre]:p-5 [&_pre]:text-sm [&_pre]:text-white [&_table]:block [&_table]:overflow-x-auto [&_td]:border [&_td]:border-brand-100 [&_td]:p-2 [&_th]:border [&_th]:border-brand-100 [&_th]:p-2";
export const withQuery = (path, params) => {
  const q = new URLSearchParams();
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") q.set(k, String(v));
  });
  return path + (q.size ? "?" + q : "");
};
export async function publicAPI(path, { method = "GET", body, signal } = {}) {
  let response;
  const form = body instanceof FormData;
  try {
    response = await fetch(base + path, {
      method,
      signal,
      headers:
        body && !form
          ? { "Content-Type": "application/json", Accept: "application/json" }
          : { Accept: "application/json" },
      body: body === undefined ? undefined : form ? body : JSON.stringify(body),
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error(
      "Unable to connect right now. Please try again in a moment.",
    );
  }
  const data = await response.json().catch(() => null);
  if (!response.ok || !data || data.success === false)
    throw Object.assign(
      new Error(data?.message || "Unable to load this information."),
      { status: response.status },
    );
  return data;
}
// Only reuse the public snapshot for the exact query that produced this page.
const snapshot = JSON.parse(document.getElementById("public-data")?.textContent || "null");
function initialQuery(path) {
  return snapshot?.path === path
    ? { data: snapshot.payload, error: "", loading: false }
    : { data: null, error: "", loading: true };
}

export function usePublicQuery(path) {
  const [state, setState] = useState(() => initialQuery(path)),
    [version, setVersion] = useState(0),
    reload = useCallback(() => setVersion((v) => v + 1), []);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setState(initialQuery(path));
    if (snapshot?.path === path && window.__PRERENDER__) return;
    publicAPI(path, { signal: controller.signal })
      .then((data) => {
        if (active) setState({ data, error: "", loading: false });
      })
      .catch((err) => {
        if (snapshot?.path === path && (!err.status || err.status >= 500)) return;
        if (active && err.name !== "AbortError")
          setState({ data: null, error: err.message, loading: false });
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [path, version]);
  return { ...state, reload };
}
export function Reveal({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduce ? 0 : 0.65,
        delay: reduce ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
export function Eyebrow({ children, dark = false }) {
  return (
    <p
      className={
        "flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.25em] " +
        (dark ? "text-brand-300" : "text-brand-600")
      }
    >
      <span className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}
export function Field({ label, required, hint, children }) {
  return (
    <label className="flex min-w-0 flex-col gap-2">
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
export function Loading() {
  return (
    <div
      className="flex min-h-44 items-center justify-center gap-3 text-sm text-slate-500"
      role="status"
    >
      <LoaderCircle size={23} className="animate-spin text-brand-500" />
      Loading…
    </div>
  );
}
export function Feedback({ error, notice }) {
  return (
    <>
      {error && (
        <div
          role="alert"
          className="my-4 flex items-start gap-2 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle size={18} className="shrink-0" />
          {error}
        </div>
      )}
      {notice && (
        <div
          role="status"
          className="my-4 flex items-start gap-2 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <CheckCircle2 size={18} className="shrink-0" />
          {notice}
        </div>
      )}
    </>
  );
}
export function Empty({ title, description, reload, icon: Icon = Inbox }) {
  return (
    <div className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-brand-100 bg-white p-8 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
        <Icon size={26} />
      </span>
      <h3 className="font-heading text-xl font-bold text-brand-950">{title}</h3>
      {description && (
        <p className="max-w-sm text-sm leading-6 text-slate-500">
          {description}
        </p>
      )}
      {reload && (
        <button type="button" className={buttonClass} onClick={reload}>
          Try again
        </button>
      )}
    </div>
  );
}
export function Pagination({
  page,
  setPage,
  total = 0,
  totalPages = 0,
  limit = 9,
}) {
  const count = Math.max(1, totalPages || Math.ceil(total / limit));
  if (total <= limit && page === 1) return null;
  return (
    <div className="mt-8 flex items-center justify-between gap-3 text-sm text-slate-500">
      <span>{total} results</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={page <= 1}
          className="grid h-10 w-10 place-items-center rounded-full border border-brand-100 bg-white text-brand-700 disabled:opacity-40"
          aria-label="Previous page"
          onClick={() => setPage(page - 1)}
        >
          <ChevronLeft size={19} />
        </button>
        <span>
          Page {page} of {count}
        </span>
        <button
          type="button"
          disabled={page >= count}
          className="grid h-10 w-10 place-items-center rounded-full border border-brand-100 bg-white text-brand-700 disabled:opacity-40"
          aria-label="Next page"
          onClick={() => setPage(page + 1)}
        >
          <ChevronRight size={19} />
        </button>
      </div>
    </div>
  );
}
export function usePageMeta({ title, description, url, image }) {
  useEffect(() => {
    const oldTitle = document.title;
    document.title = title + " | Gfornex Technologies";
    const undo = [];
    function assign(tag, selector, key, value) {
      if (!value) return;
      let el = document.head.querySelector(selector),
        existed = Boolean(el);
      if (!el) {
        el = document.createElement(tag);
        if (selector.includes('name="')) el.name = selector.split('"')[1];
        else if (selector.includes('property="'))
          el.setAttribute("property", selector.split('"')[1]);
        else el.rel = "canonical";
        document.head.append(el);
      }
      const old = el.getAttribute(key);
      el.setAttribute(key, value);
      undo.push(() => {
        if (!existed) el.remove();
        else if (old === null) el.removeAttribute(key);
        else el.setAttribute(key, old);
      });
    }
    assign("meta", 'meta[name="description"]', "content", description);
    assign("link", 'link[rel="canonical"]', "href", url);
    assign("meta", 'meta[property="og:title"]', "content", title);
    assign("meta", 'meta[property="og:description"]', "content", description);
    assign("meta", 'meta[property="og:url"]', "content", url);
    assign("meta", 'meta[property="og:image"]', "content", image);
    return () => {
      document.title = oldTitle;
      undo.reverse().forEach((fn) => fn());
    };
  }, [title, description, url, image]);
}
export function ReadLink({ to, children = "View details" }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2 text-sm font-bold text-brand-600"
    >
      {children}
      <ArrowUpRight
        size={17}
        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
