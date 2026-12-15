import { useLayoutEffect, useRef, useState } from "react";
import {
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import {
  Check,
  Globe2,
  Lock,
  Mail,
  Megaphone,
  MapPin,
  MessageSquare,
  Monitor,
  Navigation,
  Phone,
  Search,
  SearchCheck,
  Server,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";

/* ====================================================================== *
 *  JourneySection
 *  Horizontal connected growth timeline (sticky, scroll-driven) followed by
 *  five alternating editorial stories, each with a large realistic UI mockup.
 *
 *  Notes
 *  - The timeline is `position: sticky`. Any ancestor with `overflow: hidden`
 *    breaks sticky, so on the page's <main> use `overflow-x-clip` instead of
 *    `overflow-hidden`.
 *  - Set `--site-header-height` (e.g. 4.5rem) on :root if your fixed navbar is
 *    taller or shorter than the 5rem fallback used here.
 *  - Mockups are designed at a fixed 560px canvas and scaled to fit their
 *    column, so they look identical on every screen and never overflow.
 * ====================================================================== */

const EASE = [0.22, 1, 0.36, 1];
const INK = "text-[#0b1f44]";
const STICKY_TOP = "top-[var(--site-header-height,5rem)]";

/* ---------------------------------------------------------------------- *
 *  Data (journey keeps its original shape; `points` is additive)
 * ---------------------------------------------------------------------- */

const stages = [
  { name: "Domain", caption: "Your address online", icon: Globe2, section: 0 },
  { name: "Website", caption: "Your digital home", icon: Monitor, section: 1 },
  { name: "SEO + GBP", caption: "Be found on Google", icon: SearchCheck, section: 2 },
  { name: "Ads", caption: "Reach the right people", icon: Megaphone, section: 3 },
  { name: "Enquiries", caption: "Turn interest into leads", icon: MessageSquare, section: 4 },
  { name: "Revenue", caption: "Grow your business", icon: TrendingUp, section: 4 },
];

const journey = [
  {
    step: "01",
    title: "Domain & Digital Foundation",
    label: "THE FOUNDATION",
    description:
      "We help choose a relevant domain, connect reliable hosting and configure DNS, SSL and professional business email. Your brand gets a trusted address on the internet and a technical foundation that every later step builds on.",
    outcome: "A domain, hosting, DNS and business email environment ready for development.",
    points: [
      "Domain selection and registration support",
      "Hosting, DNS and SSL configuration",
      "Professional business email setup",
    ],
    icon: Globe2,
    visual: "domain",
  },
  {
    step: "02",
    title: "Website Development",
    label: "MAKE IT REAL",
    description:
      "We understand your business, plan the pages and user journey, then design and develop a professional website, online store or web application. Responsive layouts, fast performance and a conversion-focused experience help visitors trust you and take action on desktop and mobile.",
    outcome: "A responsive, fast digital product customers can actually use.",
    points: [
      "Responsive design for every screen",
      "Performance-focused development",
      "Conversion-led UX and clear calls to action",
    ],
    icon: Monitor,
    visual: "build",
  },
  {
    step: "03",
    title: "SEO & Google Business Profile",
    label: "SEO + GOOGLE BUSINESS PROFILE",
    description:
      "We set up page titles, descriptions, indexing essentials and Search Console, and improve on-page and local SEO. For eligible local businesses, we optimise the Google Business Profile with accurate details, services, photos and updates.",
    outcome: "A stronger foundation for organic search and local discovery.",
    points: [
      "On-page and technical SEO foundations",
      "Local SEO and Google Business Profile optimisation",
      "Search Console setup and visibility monitoring",
    ],
    icon: SearchCheck,
    visual: "discover",
  },
  {
    step: "04",
    title: "Digital Advertising",
    label: "GOOGLE ADS + META ADS",
    description:
      "We set up and manage campaigns around the right audience, location, keywords and offer. Ads can bring targeted visitors and leads while organic visibility grows over time.",
    outcome: "More relevant traffic and opportunities to generate enquiries.",
    points: [
      "Google Ads and Meta Ads campaigns",
      "Audience, location and keyword targeting",
      "Creatives, tracking and optimisation",
    ],
    icon: Megaphone,
    visual: "campaign",
  },
  {
    step: "05",
    title: "Enquiries & Business Growth",
    label: "MEASURE & IMPROVE",
    description:
      "Visitors can call, message, submit a form or place an order. We help capture and manage those enquiries and connect the journey with tracking and analytics, so you can see what is working and improve how enquiries become customers.",
    outcome: "A measurable path from discovery to enquiry, sale and revenue.",
    points: [
      "Lead capture through forms, calls and messages",
      "Enquiry tracking and conversion optimisation",
      "Analytics to see what drives customers and revenue",
    ],
    icon: TrendingUp,
    visual: "revenue",
  },
];

/* ---------------------------------------------------------------------- *
 *  Motion helpers (all respect prefers-reduced-motion)
 * ---------------------------------------------------------------------- */

function Reveal({ children, className = "", delay = 0, y = 28 }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};
const staticVariants = { hidden: {}, visible: {} };

function Stagger({ children, className = "", stagger = 0.08, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      initial={reduce ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

function Item({ children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} variants={reduce ? staticVariants : itemVariants}>
      {children}
    </motion.div>
  );
}

function DrawPath({ d, stroke, strokeWidth = 2, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={reduce ? false : { pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.3, ease: EASE, delay }}
    />
  );
}

function FadeIn({ children, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.g
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay }}
    >
      {children}
    </motion.g>
  );
}

function GrowBar({ height, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`origin-bottom ${className}`}
      style={{ height }}
      initial={reduce ? false : { scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    />
  );
}

/* ---------------------------------------------------------------------- *
 *  Layout primitives
 * ---------------------------------------------------------------------- */

function JourneyHeading({ eyebrow, title, className = "" }) {
  return (
    <div className={className}>
      <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">
        <span className="h-px w-8 bg-blue-600" />
        {eyebrow}
      </p>
      <h2 className={`text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[4.25rem] ${INK}`}>
        {title}
      </h2>
    </div>
  );
}

/** Scales a fixed-width design canvas to fit its column (never overflows). */
function ScaledCanvas({ width = 560, children }) {
  const outer = useRef(null);
  const inner = useRef(null);
  const [m, setM] = useState({ scale: 1, offset: 0, height: undefined });

  useLayoutEffect(() => {
    const update = () => {
      if (!outer.current || !inner.current) return;
      const available = outer.current.clientWidth;
      const scale = Math.min(1.12, available / width);
      setM({
        scale,
        offset: Math.max(0, (available - width * scale) / 2),
        height: inner.current.offsetHeight * scale,
      });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(outer.current);
    ro.observe(inner.current);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={outer} className="w-full" style={{ height: m.height }}>
      <div
        ref={inner}
        style={{
          width,
          marginLeft: m.offset,
          transform: `scale(${m.scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Win({ url, title, children, className = "" }) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_28px_60px_-28px_rgba(11,31,68,0.35)] ${className}`}
    >
      <div className="flex h-8 items-center gap-1.5 border-b border-slate-100 bg-slate-50/80 px-3">
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        {url && (
          <div className="mx-auto flex h-[18px] w-[56%] items-center justify-center gap-1 rounded bg-white px-2 text-[9px] text-slate-400 ring-1 ring-slate-200">
            <Lock size={8} />
            {url}
          </div>
        )}
        {title && <span className="ml-2 text-[10px] font-medium text-slate-500">{title}</span>}
      </div>
      {children}
    </div>
  );
}

const CARD =
  "rounded-xl border border-slate-200 bg-white shadow-[0_24px_50px_-26px_rgba(11,31,68,0.35)]";

const toPath = (vals, w, h, pad = 4) => {
  const max = Math.max(...vals);
  const min = Math.min(...vals);
  const step = (w - pad * 2) / (vals.length - 1);
  return vals
    .map((v, i) => {
      const x = pad + i * step;
      const y = pad + (1 - (v - min) / (max - min || 1)) * (h - pad * 2);
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
};
const toArea = (vals, w, h, pad = 4) =>
  `${toPath(vals, w, h, pad)} L${w - pad} ${h} L${pad} ${h} Z`;

/* ---------------------------------------------------------------------- *
 *  Stage 01 – Domain, DNS & hosting
 * ---------------------------------------------------------------------- */

function DomainVisual() {
  const results = [
    { d: "yourbrand.com", s: "Available", p: "₹799/yr", ok: true, best: true },
    { d: "yourbrand.in", s: "Available", p: "₹599/yr", ok: true },
    { d: "yourbrand.co.in", s: "Available", p: "₹499/yr", ok: true },
    { d: "yourbrand.net", s: "Taken", p: "—", ok: false },
  ];
  const dns = [
    ["A", "@", "203.0.113.24"],
    ["CNAME", "www", "yourbrand.com"],
    ["MX", "@", "mail.yourbrand.com"],
    ["TXT", "@", "v=spf1 include:_spf…"],
  ];

  return (
    <ScaledCanvas>
      <Stagger className="grid grid-cols-[360px_1fr] gap-3.5" stagger={0.1}>
        <div className="flex flex-col gap-3.5">
          <Item>
            <Win url="registrar.yourbrand.com">
              <div className="p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Domain registration
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <div className={`flex h-9 flex-1 items-center gap-2 rounded-lg border border-blue-500 bg-white px-3 text-[12px] ring-4 ring-blue-500/10 ${INK}`}>
                    <Search size={13} className="text-slate-400" />
                    yourbrand
                  </div>
                  <span className="flex h-9 items-center rounded-lg bg-[#0b1f44] px-4 text-[11px] font-semibold text-white">
                    Search
                  </span>
                </div>
                <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-lg border border-slate-200">
                  {results.map((r) => (
                    <li
                      key={r.d}
                      className={`flex items-center gap-2 px-3 py-2 text-[11px] ${r.best ? "bg-blue-50/60" : ""}`}
                    >
                      <span className={`font-semibold ${INK}`}>{r.d}</span>
                      <span className={`ml-auto font-medium ${r.ok ? "text-emerald-600" : "text-slate-400"}`}>
                        {r.s}
                      </span>
                      <span className="w-14 text-right text-slate-500">{r.p}</span>
                      {r.ok ? (
                        <span className="rounded-md bg-blue-600 px-2 py-1 text-[9px] font-semibold text-white">Add</span>
                      ) : (
                        <span className="w-[34px]" />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Win>
          </Item>

          <Item>
            <Win title="DNS records · yourbrand.com">
              <div className="p-3">
                <div className="grid grid-cols-[50px_38px_1fr_16px] gap-2 px-2 pb-1.5 text-[8px] font-semibold uppercase tracking-wider text-slate-400">
                  <span>Type</span>
                  <span>Name</span>
                  <span>Value</span>
                  <span />
                </div>
                {dns.map(([t, n, v]) => (
                  <div
                    key={t}
                    className="grid grid-cols-[50px_38px_1fr_16px] items-center gap-2 border-t border-slate-100 px-2 py-1.5 font-mono text-[10px] text-slate-600"
                  >
                    <span className="w-fit rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-semibold text-slate-700">{t}</span>
                    <span>{n}</span>
                    <span className="truncate">{v}</span>
                    <Check size={12} className="text-emerald-500" />
                  </div>
                ))}
              </div>
            </Win>
          </Item>
        </div>

        <div className="flex flex-col gap-3.5">
          <Item>
            <div className={`${CARD} p-3.5`}>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
                  <Server size={12} className="text-blue-600" />
                  Hosting
                </span>
                <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Online
                </span>
              </div>
              <p className={`mt-3 text-[22px] font-semibold tracking-tight ${INK}`}>99.98%</p>
              <p className="text-[9px] text-slate-400">Uptime · last 30 days</p>
              <div className="mt-3 space-y-2.5">
                {[
                  ["Storage", 24],
                  ["Bandwidth", 11],
                ].map(([l, v]) => (
                  <div key={l}>
                    <div className="flex justify-between text-[9px] text-slate-500">
                      <span>{l}</span>
                      <span>{v}%</span>
                    </div>
                    <div className="mt-1 h-1 rounded-full bg-slate-100">
                      <div className="h-1 rounded-full bg-blue-600" style={{ width: `${v}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Item>

          <Item>
            <div className={`${CARD} p-3.5`}>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Mail size={14} />
              </span>
              <p className={`mt-2.5 truncate text-[10px] font-semibold ${INK}`}>hello@yourbrand.com</p>
              <p className="mt-0.5 text-[9px] text-slate-400">Business email · 3 mailboxes</p>
            </div>
          </Item>

          <Item className="flex-1">
            <div className={`${CARD} h-full p-3.5`}>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <ShieldCheck size={14} />
              </span>
              <div className="mt-2.5 space-y-1.5 text-[9px] text-slate-500">
                <p className="flex items-center justify-between">
                  SSL certificate <span className="font-semibold text-emerald-600">Active</span>
                </p>
                <p className="flex items-center justify-between">
                  DNS propagation <span className="font-semibold text-emerald-600">100%</span>
                </p>
              </div>
            </div>
          </Item>
        </div>
      </Stagger>
    </ScaledCanvas>
  );
}

/* ---------------------------------------------------------------------- *
 *  Stage 02 – Website, responsive
 * ---------------------------------------------------------------------- */

function PerformanceRing({ score = 98 }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 46 46" className="h-12 w-12 shrink-0">
      <circle cx="23" cy="23" r="18" fill="none" stroke="#e2e8f0" strokeWidth="4" />
      <motion.circle
        cx="23"
        cy="23"
        r="18"
        fill="none"
        stroke="#2563eb"
        strokeWidth="4"
        strokeLinecap="round"
        transform="rotate(-90 23 23)"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: score / 100 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.4 }}
      />
      <text x="23" y="27" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0b1f44">
        {score}
      </text>
    </svg>
  );
}

function WebsiteVisual() {
  return (
    <ScaledCanvas>
      <Stagger className="relative h-[450px]" stagger={0.12}>
        <Item className="absolute left-0 top-0 w-[448px]">
          <Win url="yourbrand.com">
            <div className="bg-[#f8fafc] p-4">
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-black tracking-tight ${INK}`}>
                  YOUR<span className="text-blue-600">BRAND.</span>
                </span>
                <span className="flex gap-3 text-[8px] font-medium text-slate-500">
                  <span>Home</span>
                  <span>Services</span>
                  <span>Work</span>
                  <span>Contact</span>
                </span>
                <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[8px] font-semibold text-white">
                  Get a quote
                </span>
              </div>

              <div className="mt-4 grid grid-cols-[1.1fr_.9fr] items-center gap-4">
                <div>
                  <span className="rounded-full bg-blue-50 px-2 py-1 text-[7px] font-bold uppercase tracking-wider text-blue-600">
                    Trusted local experts
                  </span>
                  <p className={`mt-2.5 text-[22px] font-bold leading-[1.08] tracking-tight ${INK}`}>
                    Grow your business <span className="text-blue-600">online.</span>
                  </p>
                  <p className="mt-2 text-[9px] leading-4 text-slate-500">
                    A fast, modern website that turns visitors into enquiries.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <span className="rounded-md bg-[#0b1f44] px-3 py-1.5 text-[8px] font-semibold text-white">
                      Start a project
                    </span>
                    <span className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-[8px] font-semibold text-slate-600">
                      See our work
                    </span>
                  </div>
                </div>
                <div className="relative h-[124px] overflow-hidden rounded-lg bg-gradient-to-br from-blue-100 via-blue-200 to-indigo-300">
                  <div className="absolute left-3 top-3 h-9 w-9 rounded-lg border border-white/50 bg-white/40" />
                  <div className="absolute bottom-3 right-3 h-16 w-16 rounded-full border-[9px] border-white/40" />
                  <div className="absolute bottom-3 left-3 rounded-md bg-white px-2 py-1 text-[7px] font-semibold text-slate-700 shadow">
                    +42% enquiries
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {["Design", "Development", "Growth"].map((t) => (
                  <div key={t} className="rounded-lg border border-slate-100 bg-white p-2.5">
                    <span className="block h-4 w-4 rounded bg-blue-100" />
                    <p className={`mt-2 text-[8px] font-semibold ${INK}`}>{t}</p>
                    <div className="mt-1.5 h-1 w-full rounded-full bg-slate-100" />
                    <div className="mt-1 h-1 w-2/3 rounded-full bg-slate-100" />
                  </div>
                ))}
              </div>
            </div>
          </Win>
        </Item>

        <Item className="absolute bottom-1 left-6 w-[212px]">
          <div className={`${CARD} flex items-center gap-3 p-3`}>
            <PerformanceRing />
            <div>
              <p className={`text-[10px] font-semibold ${INK}`}>Performance</p>
              <ul className="mt-1 space-y-0.5 text-[9px] text-slate-500">
                {["Fast loading", "Mobile friendly", "Accessible"].map((t) => (
                  <li key={t} className="flex items-center gap-1">
                    <Check size={10} className="text-emerald-500" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Item>

        <Item className="absolute bottom-0 right-0 w-[148px]">
          <div className="rounded-[26px] bg-[#0f172a] p-[5px] shadow-[0_30px_50px_-20px_rgba(11,31,68,0.55)] ring-1 ring-white/10">
            <div className="relative h-[300px] overflow-hidden rounded-[21px] bg-[#f8fafc]">
              <span className="absolute left-1/2 top-1.5 h-[9px] w-[44px] -translate-x-1/2 rounded-full bg-[#0f172a]" />
              <div className="px-3 pt-6">
                <div className="flex items-center justify-between">
                  <span className={`text-[9px] font-black ${INK}`}>
                    YOUR<span className="text-blue-600">BRAND.</span>
                  </span>
                  <span className="flex flex-col gap-[2px]">
                    <i className="block h-[1.5px] w-3 bg-slate-500" />
                    <i className="block h-[1.5px] w-3 bg-slate-500" />
                  </span>
                </div>
                <div className="mt-3 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-700 p-3">
                  <p className="text-[11px] font-bold leading-tight text-white">
                    Grow your
                    <br />
                    business online.
                  </p>
                  <span className="mt-2 block h-1 w-8 rounded-full bg-white/60" />
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {["Design", "Develop", "Launch", "Grow"].map((t) => (
                    <div key={t} className="rounded-md bg-white py-2 text-center text-[7px] font-semibold text-slate-600 shadow-sm">
                      {t}
                    </div>
                  ))}
                </div>
                <div className="mt-2.5 space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-slate-200" />
                  <div className="h-1.5 w-4/5 rounded-full bg-slate-200" />
                </div>
              </div>
              <span className="absolute inset-x-3 bottom-3 rounded-lg bg-blue-600 py-2 text-center text-[9px] font-semibold text-white">
                Get a quote
              </span>
            </div>
          </div>
        </Item>
      </Stagger>
    </ScaledCanvas>
  );
}

/* ---------------------------------------------------------------------- *
 *  Stage 03 – Search results, local listing & visibility dashboard
 * ---------------------------------------------------------------------- */

function SeoVisual() {
  const impressions = [8, 11, 10, 14, 13, 18, 17, 22, 21, 27, 26, 33];
  const W = 176;
  const H = 64;

  return (
    <ScaledCanvas>
      <Stagger className="grid grid-cols-[350px_1fr] items-start gap-3.5" stagger={0.1}>
        <Item>
          <Win url="google.com/search">
            <div className="p-4">
              <div className="flex items-center gap-3">
                <span className="text-[15px] font-semibold tracking-tight">
                  <span className="text-blue-500">G</span>
                  <span className="text-red-500">o</span>
                  <span className="text-amber-400">o</span>
                  <span className="text-blue-500">g</span>
                  <span className="text-emerald-500">l</span>
                  <span className="text-red-500">e</span>
                </span>
                <div className="flex h-8 flex-1 items-center gap-2 rounded-full border border-slate-200 px-3 text-[10px] text-slate-700 shadow-sm">
                  interior designers near me
                  <Search size={12} className="ml-auto text-blue-500" />
                </div>
              </div>
              <div className="mt-3 flex gap-4 border-b border-slate-100 text-[10px] text-slate-500">
                <span className="border-b-2 border-blue-600 pb-1.5 font-semibold text-blue-600">All</span>
                <span className="pb-1.5">Maps</span>
                <span className="pb-1.5">Images</span>
                <span className="pb-1.5">News</span>
              </div>

              <p className="mt-3 text-[9px] font-semibold uppercase tracking-wider text-slate-400">Places</p>
              <div className="mt-2 grid grid-cols-[96px_1fr] gap-3">
                <div
                  className="relative h-[116px] overflow-hidden rounded-lg border border-slate-200 bg-[#e9f0ea]"
                  style={{
                    backgroundImage:
                      "linear-gradient(35deg, transparent 42%, #fff 43%, #fff 47%, transparent 48%), linear-gradient(125deg, transparent 38%, #fff 39%, #fff 43%, transparent 44%), linear-gradient(90deg, transparent 66%, #d3e4d6 67%, #d3e4d6 80%, transparent 81%)",
                  }}
                >
                  <MapPin size={22} className="absolute left-[38px] top-[34px] fill-blue-600 text-white drop-shadow" />
                  <span className="absolute bottom-2 left-2 h-2 w-2 rounded-full bg-slate-400/70" />
                  <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-slate-400/70" />
                </div>
                <ul className="space-y-2">
                  <li className="rounded-lg border-l-2 border-blue-600 bg-blue-50/60 py-1.5 pl-2.5 pr-2">
                    <p className={`text-[10px] font-semibold ${INK}`}>Your Business</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[9px] text-slate-500">
                      <Star size={9} className="fill-amber-400 text-amber-400" />
                      4.8 (126) · Interior designer
                    </p>
                    <p className="text-[9px] text-emerald-600">Open · Closes 7 pm</p>
                  </li>
                  {["Nova Interiors", "Urban Nest Design"].map((n, i) => (
                    <li key={n} className="py-0.5 pl-2.5 text-slate-400">
                      <p className="text-[10px] font-medium text-slate-500">{n}</p>
                      <p className="text-[9px]">{i ? "4.3" : "4.5"} · Interior designer</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3">
                <p className="text-[9px] text-slate-400">yourbrand.com › services</p>
                <p className="mt-0.5 text-[12px] font-medium text-blue-700">
                  Your Brand | Interior Design Services
                </p>
                <p className="mt-1 text-[9px] leading-4 text-slate-500">
                  Residential and commercial interior design. Free consultation, clear pricing and on-time delivery.
                </p>
                <div className="mt-2 flex gap-3 text-[9px] font-medium text-blue-700">
                  <span>Services</span>
                  <span>Portfolio</span>
                  <span>Contact</span>
                </div>
              </div>
            </div>
          </Win>
        </Item>

        <div className="flex flex-col gap-3.5">
          <Item>
            <div className={`${CARD} overflow-hidden`}>
              <div className="grid grid-cols-3 gap-0.5">
                <div className="h-14 bg-gradient-to-br from-amber-100 to-orange-200" />
                <div className="h-14 bg-gradient-to-br from-blue-100 to-cyan-200" />
                <div className="h-14 bg-gradient-to-br from-emerald-100 to-lime-200" />
              </div>
              <div className="p-3">
                <p className={`text-[11px] font-semibold ${INK}`}>Your Business</p>
                <p className="mt-0.5 flex items-center gap-1 text-[9px] text-slate-500">
                  4.8
                  <Star size={9} className="fill-amber-400 text-amber-400" />
                  (126 reviews)
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                  {[
                    [Phone, "Call"],
                    [Navigation, "Directions"],
                    [Monitor, "Website"],
                  ].map(([Icon, label]) => (
                    <span key={label} className="flex flex-col items-center gap-1 rounded-lg border border-blue-100 py-1.5 text-[7px] font-semibold text-blue-700">
                      <Icon size={11} />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Item>

          <Item>
            <div className={`${CARD} p-3`}>
              <div className="flex items-center justify-between">
                <p className={`text-[10px] font-semibold ${INK}`}>Search visibility</p>
                <span className="text-[8px] text-slate-400">28 days</span>
              </div>
              <div className="mt-2 flex items-end gap-4">
                <div>
                  <p className={`text-[17px] font-semibold leading-none tracking-tight ${INK}`}>24.8K</p>
                  <p className="mt-0.5 text-[8px] text-slate-400">Impressions</p>
                </div>
                <div>
                  <p className={`text-[17px] font-semibold leading-none tracking-tight ${INK}`}>1.9K</p>
                  <p className="mt-0.5 text-[8px] text-slate-400">Clicks</p>
                </div>
              </div>
              <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 h-auto w-full">
                <defs>
                  <linearGradient id="seoArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <FadeIn delay={0.5}>
                  <path d={toArea(impressions, W, H)} fill="url(#seoArea)" />
                </FadeIn>
                <DrawPath d={toPath(impressions, W, H)} stroke="#2563eb" />
              </svg>
              <p className="mt-1 flex items-center justify-between text-[8px] text-slate-400">
                <span>Avg. position</span>
                <span className="font-semibold text-emerald-600">4.2 ↑</span>
              </p>
            </div>
          </Item>
        </div>
      </Stagger>
      <p className="mt-3 text-center text-[9px] text-slate-400">Sample data for illustration</p>
    </ScaledCanvas>
  );
}

/* ---------------------------------------------------------------------- *
 *  Stage 04 – Advertising dashboard & creatives
 * ---------------------------------------------------------------------- */

function AdsVisual() {
  const clicks = [30, 34, 31, 40, 44, 41, 52, 58, 55, 66, 70, 68, 82, 90];
  const leads = [6, 7, 6, 9, 10, 9, 13, 14, 14, 17, 18, 18, 22, 25];
  const W = 340;
  const H = 96;
  const kpis = [
    ["Impressions", "128.4K", "+14%"],
    ["Clicks", "6,240", "+22%"],
    ["CTR", "4.86%", "+0.6%"],
    ["Leads", "312", "+31%"],
  ];
  const campaigns = [
    ["Search · Services", "₹42,300", "148", "₹286"],
    ["Meta · Lead form", "₹31,800", "122", "₹261"],
    ["Meta · Awareness", "₹14,200", "42", "₹338"],
  ];

  return (
    <ScaledCanvas>
      <Stagger className="grid grid-cols-[380px_1fr] items-start gap-3.5" stagger={0.1}>
        <Item>
          <Win title="Ads Manager · Lead generation">
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-[12px] font-semibold ${INK}`}>Campaign performance</p>
                  <p className="text-[9px] text-slate-400">Last 14 days</p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[8px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2">
                {kpis.map(([l, v, d]) => (
                  <div key={l} className="rounded-lg border border-slate-100 bg-slate-50/70 p-2">
                    <p className="text-[8px] text-slate-400">{l}</p>
                    <p className={`mt-0.5 text-[13px] font-semibold tracking-tight ${INK}`}>{v}</p>
                    <p className="text-[8px] font-semibold text-emerald-600">{d}</p>
                  </div>
                ))}
              </div>

              <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 h-auto w-full">
                <defs>
                  <linearGradient id="adsArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[0.25, 0.5, 0.75].map((g) => (
                  <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="#eef2f7" />
                ))}
                <FadeIn delay={0.4}>
                  <path d={toArea(clicks, W, H, 6)} fill="url(#adsArea)" />
                </FadeIn>
                <DrawPath d={toPath(clicks, W, H, 6)} stroke="#2563eb" />
                <DrawPath d={toPath(leads, W, H, 6)} stroke="#0b1f44" strokeWidth={1.6} delay={0.2} />
              </svg>
              <div className="mt-1 flex gap-4 text-[8px] text-slate-500">
                <span className="flex items-center gap-1"><i className="h-1.5 w-3 rounded-full bg-blue-600" />Clicks</span>
                <span className="flex items-center gap-1"><i className="h-1.5 w-3 rounded-full bg-[#0b1f44]" />Leads</span>
              </div>

              <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 text-[9px]">
                <div className="grid grid-cols-[1fr_58px_38px_44px] bg-slate-50 px-3 py-1.5 font-semibold uppercase tracking-wider text-slate-400">
                  <span>Campaign</span>
                  <span className="text-right">Spend</span>
                  <span className="text-right">Leads</span>
                  <span className="text-right">CPL</span>
                </div>
                {campaigns.map(([n, s, l, c]) => (
                  <div key={n} className="grid grid-cols-[1fr_58px_38px_44px] items-center border-t border-slate-100 px-3 py-1.5 text-slate-600">
                    <span className={`truncate font-semibold ${INK}`}>{n}</span>
                    <span className="text-right">{s}</span>
                    <span className="text-right">{l}</span>
                    <span className="text-right">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </Win>
        </Item>

        <div className="flex flex-col gap-3.5">
          <Item>
            <div className={`${CARD} p-3`}>
              <p className="text-[8px] font-semibold uppercase tracking-wider text-slate-400">Search ad</p>
              <p className="mt-2 text-[8px] text-slate-500">
                <span className="font-bold text-slate-700">Ad</span> · yourbrand.com
              </p>
              <p className="mt-0.5 text-[11px] font-medium leading-snug text-blue-700">
                Interior Design Services | Free Consultation
              </p>
              <p className="mt-1 text-[8px] leading-3.5 text-slate-500">
                Beautiful spaces, delivered on time. Get a quote today.
              </p>
            </div>
          </Item>
          <Item>
            <div className={`${CARD} overflow-hidden`}>
              <div className="flex items-center gap-2 p-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-[8px] font-bold text-white">YB</span>
                <div>
                  <p className={`text-[9px] font-semibold ${INK}`}>Your Brand</p>
                  <p className="text-[7px] text-slate-400">Sponsored</p>
                </div>
              </div>
              <div className="relative h-[92px] bg-gradient-to-br from-blue-200 via-indigo-200 to-sky-100">
                <div className="absolute bottom-2 left-2 h-10 w-14 rounded-md bg-white/60" />
                <div className="absolute right-3 top-3 h-10 w-10 rounded-full border-[7px] border-white/60" />
              </div>
              <div className="flex items-center justify-between bg-slate-50 p-2.5">
                <p className={`text-[9px] font-semibold leading-tight ${INK}`}>
                  Transform
                  <br />
                  your space
                </p>
                <span className="rounded bg-blue-600 px-2 py-1 text-[8px] font-semibold text-white">Learn more</span>
              </div>
            </div>
          </Item>
        </div>
      </Stagger>
      <p className="mt-3 text-center text-[9px] text-slate-400">Sample data for illustration</p>
    </ScaledCanvas>
  );
}

/* ---------------------------------------------------------------------- *
 *  Stage 05 – Lead management, funnel & growth analytics
 * ---------------------------------------------------------------------- */

const statusTone = {
  New: "bg-blue-50 text-blue-700",
  Contacted: "bg-slate-100 text-slate-600",
  Qualified: "bg-indigo-50 text-indigo-700",
  Won: "bg-emerald-50 text-emerald-700",
};

function EnquiryVisual() {
  const kpis = [
    ["Enquiries", "312", "+24%"],
    ["Conversion rate", "2.5%", "+0.6%"],
    ["Customers won", "54", "+18%"],
    ["Revenue", "₹4.8L", "+38%"],
  ];
  const leads = [
    { n: "Priya Sharma", i: "PS", m: "Looking for a quote for a full home interior.", src: "Google Ads", st: "New", t: "2m" },
    { n: "Arjun Menon", i: "AM", m: "Can we schedule a site visit this week?", src: "Business Profile", st: "Contacted", t: "1h" },
    { n: "Kavya Nair", i: "KN", m: "Interested in the premium package.", src: "Website form", st: "Qualified", t: "3h" },
    { n: "Rahul Verma", i: "RV", m: "Confirmed. Please share the invoice.", src: "WhatsApp", st: "Won", t: "1d" },
  ];
  const funnel = [
    ["Visitors", "12,480", 100],
    ["Enquiries", "312", 64],
    ["Qualified", "148", 42],
    ["Customers", "54", 26],
  ];
  const months = [
    ["Jul", 34],
    ["Aug", 42],
    ["Sep", 53],
    ["Oct", 61],
    ["Nov", 78],
    ["Dec", 96],
  ];
  const trend = months.map(([, v]) => v);

  return (
    <ScaledCanvas>
      <Stagger stagger={0.1}>
        <Item>
          <Win title="Enquiries · Business growth">
            <div className="grid grid-cols-4 divide-x divide-slate-100 border-b border-slate-100">
              {kpis.map(([l, v, d]) => (
                <div key={l} className="px-3.5 py-3">
                  <p className="text-[8px] text-slate-400">{l}</p>
                  <p className={`mt-0.5 text-[17px] font-semibold tracking-tight ${INK}`}>{v}</p>
                  <p className="text-[8px] font-semibold text-emerald-600">{d}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 p-4">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">New enquiries</p>
                <ul className="mt-2 space-y-2">
                  {leads.map((l) => (
                    <li key={l.n} className="rounded-lg border border-slate-200 p-2.5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[8px] font-bold text-blue-700">
                          {l.i}
                        </span>
                        <p className={`flex-1 truncate text-[10px] font-semibold ${INK}`}>{l.n}</p>
                        <span className="text-[8px] text-slate-400">{l.t}</span>
                      </div>
                      <p className="mt-1.5 truncate text-[9px] text-slate-500">{l.m}</p>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="text-[8px] font-medium text-slate-400">{l.src}</span>
                        <span className={`rounded px-1.5 py-0.5 text-[8px] font-semibold ${statusTone[l.st]}`}>{l.st}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">Conversion funnel</p>
                  <div className="mt-2 space-y-2">
                    {funnel.map(([l, v, w], i) => (
                      <div key={l}>
                        <div className="flex justify-between text-[9px]">
                          <span className="text-slate-500">{l}</span>
                          <span className={`font-semibold ${INK}`}>{v}</span>
                        </div>
                        <div className="mt-1 h-2 rounded-full bg-slate-100">
                          <motion.div
                            className="h-2 origin-left rounded-full"
                            style={{
                              width: `${w}%`,
                              backgroundColor: ["#93c5fd", "#60a5fa", "#2563eb", "#0b1f44"][i],
                            }}
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.12 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex-1 rounded-lg border border-slate-200 p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">Revenue growth</p>
                    <span className="text-[8px] font-semibold text-emerald-600">+38%</span>
                  </div>
                  <div className="relative mt-3 flex h-[84px] items-end gap-2">
                    {months.map(([m, v], i) => (
                      <div key={m} className="flex flex-1 flex-col items-center gap-1">
                        <GrowBar
                          height={`${v * 0.72}px`}
                          delay={0.15 + i * 0.07}
                          className={`w-full rounded-t ${i === months.length - 1 ? "bg-blue-600" : "bg-blue-100"}`}
                        />
                        <span className="text-[7px] text-slate-400">{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Win>
        </Item>
      </Stagger>
      <p className="mt-3 text-center text-[9px] text-slate-400">Sample data for illustration</p>
    </ScaledCanvas>
  );
}

/* ---------------------------------------------------------------------- *
 *  JourneyVisual: one rich visual per stage
 * ---------------------------------------------------------------------- */

const visuals = {
  domain: DomainVisual,
  build: WebsiteVisual,
  discover: SeoVisual,
  campaign: AdsVisual,
  revenue: EnquiryVisual,
};

function JourneyVisual({ type }) {
  const Visual = visuals[type] ?? EnquiryVisual;
  return <Visual />;
}

/* ---------------------------------------------------------------------- *
 *  Timelines
 * ---------------------------------------------------------------------- */

function nodeClasses(isActive, reached) {
  if (isActive)
    return "border-blue-600 bg-blue-600 text-white shadow-[0_10px_28px_-8px_rgba(37,99,235,0.6)]";
  if (reached) return "border-blue-600 bg-white text-blue-600";
  return "border-slate-200 bg-white text-slate-400";
}

function TimelineHorizontal({ active, onSelect }) {
  const reduce = useReducedMotion();
  const ring = reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 30 };

  return (
    <LayoutGroup id="journey-timeline">
      <div className="relative">
        <div className="absolute left-[8.333%] right-[8.333%] top-5 h-px bg-slate-200" />
        <motion.div
          className="absolute left-[8.333%] right-[8.333%] top-5 h-px origin-left bg-blue-600"
          initial={false}
          animate={{ scaleX: active / (stages.length - 1) }}
          transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
        />
        <ol className="relative grid grid-cols-6">
          {stages.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === active;
            const reached = i < active;
            return (
              <li key={s.name} className="flex justify-center">
                <button
                  type="button"
                  onClick={() => onSelect(i)}
                  aria-current={isActive ? "step" : undefined}
                  className="group flex flex-col items-center rounded-lg px-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  <span
                    className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-500 ${nodeClasses(isActive, reached)}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="journey-ring"
                        transition={ring}
                        className="absolute -inset-1.5 rounded-full border border-blue-300"
                      />
                    )}
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <span className="mt-3 text-[10px] font-semibold tracking-[0.18em] text-slate-400">
                    0{i + 1}
                  </span>
                  <span
                    className={`mt-0.5 text-xs font-semibold transition-colors duration-500 ${
                      isActive ? INK : reached ? "text-slate-600" : "text-slate-400"
                    }`}
                  >
                    {s.name}
                  </span>
                  <span className="mt-0.5 hidden text-[10px] text-slate-400 lg:block">{s.caption}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </LayoutGroup>
  );
}

function TimelineVertical({ active, onSelect }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [seen, setSeen] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setSeen(Math.min(stages.length - 1, Math.max(0, Math.round(v * (stages.length - 1))))),
  );
  const lit = reduce ? active : Math.max(active, seen);

  return (
    <div ref={ref} className="relative">
      <div className="absolute bottom-5 left-[19px] top-5 w-px bg-slate-200" />
      <motion.div
        className="absolute bottom-5 left-[19px] top-5 w-px origin-top bg-blue-600"
        initial={false}
        animate={{ scaleY: lit / (stages.length - 1) }}
        transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
      />
      <ol className="relative space-y-1">
        {stages.map((s, i) => {
          const Icon = s.icon;
          const isActive = i === lit;
          const reached = i < lit;
          return (
            <li key={s.name}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={isActive ? "step" : undefined}
                className="flex min-h-12 w-full items-center gap-4 rounded-lg py-1.5 text-left focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${nodeClasses(isActive, reached)}`}
                >
                  <Icon size={17} strokeWidth={1.8} />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-slate-400">
                    STAGE 0{i + 1}
                  </span>
                  <span className={`block text-sm font-semibold transition-colors duration-500 ${isActive || reached ? INK : "text-slate-400"}`}>
                    {s.name}
                    <span className="ml-2 text-xs font-normal text-slate-400">{s.caption}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function MobileStageBar({ active }) {
  return (
    <div
      className={`sticky ${STICKY_TOP} z-20 -mx-5 border-b border-slate-200/70 bg-white/90 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 md:hidden`}
    >
      <div className="flex items-center justify-between">
        <p className={`text-xs font-semibold ${INK}`}>{stages[active].name}</p>
        <p className="text-[10px] font-semibold tracking-[0.18em] text-slate-400">
          {String(active + 1).padStart(2, "0")} / 06
        </p>
      </div>
      <div className="mt-2 flex gap-1">
        {stages.map((s, i) => (
          <span
            key={s.name}
            className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-blue-600" : "bg-slate-200"}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- *
 *  Editorial story block
 * ---------------------------------------------------------------------- */

const CENTER_BAND = { margin: "-45% 0px -45% 0px" };

function Story({ item, index, onFocus, onRevenue }) {
  const reduce = useReducedMotion();
  const Icon = item.icon;
  const reverse = index % 2 === 1;
  const isLast = index === journey.length - 1;

  return (
    <motion.article
      id={`journey-stage-${index}`}
      viewport={CENTER_BAND}
      onViewportEnter={() => onFocus(index)}
      className="relative scroll-mt-40 py-14 sm:py-20 lg:py-24"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <Stagger
          className={`lg:col-span-5 ${reverse ? "lg:order-2" : "lg:order-1"}`}
          stagger={0.09}
        >
          <Item>
            <div className="flex items-center gap-4">
              <span className="text-5xl font-semibold tracking-tighter text-slate-200 lg:text-6xl">
                {item.step}
              </span>
              <span className="flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-blue-700">
                <Icon size={13} />
                {item.label}
              </span>
            </div>
          </Item>
          <Item>
            <h3 className={`mt-6 text-3xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-4xl ${INK}`}>
              {item.title}
            </h3>
          </Item>
          <Item>
            <p className="mt-5 text-[15px] leading-7 text-slate-600">{item.description}</p>
          </Item>
          <Item>
            <ul className="mt-6 space-y-3">
              {item.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-blue-200 text-blue-600">
                    <Check size={11} strokeWidth={2.5} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Item>
          <Item>
            <div className="mt-8 border-l-2 border-blue-600 pl-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">What you get</p>
              <p className={`mt-1.5 text-sm leading-6 ${INK}`}>{item.outcome}</p>
            </div>
          </Item>
        </Stagger>

        <Reveal
          y={36}
          className={`min-w-0 lg:col-span-7 ${reverse ? "lg:order-1" : "lg:order-2"}`}
        >
          <motion.div
            initial={reduce ? false : { clipPath: "inset(0 0 14% 0 round 24px)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0 round 24px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE }}
            className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#f4f6fa] p-4 sm:p-7 lg:p-9"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
                backgroundSize: "22px 22px",
                maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
                WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
              }}
            />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/40 blur-3xl" />
            <div className="relative">
              <JourneyVisual type={item.visual} />
            </div>
          </motion.div>
        </Reveal>
      </div>

      {isLast && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
          viewport={CENTER_BAND}
          onViewportEnter={onRevenue.enter}
          onViewportLeave={onRevenue.leave}
        />
      )}
    </motion.article>
  );
}

/* ---------------------------------------------------------------------- *
 *  JourneySection
 * ---------------------------------------------------------------------- */

export default function JourneySection() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  const scrollToStage = (i) => {
    const el = document.getElementById(`journey-stage-${stages[i].section}`);
    el?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: i === stages.length - 1 ? "end" : "center",
    });
  };

  const revenue = {
    enter: () => setActive(stages.length - 1),
    leave: (entry) => {
      // only step back when the viewer scrolled up past the revenue band
      const band = entry?.rootBounds;
      if (!band || entry.boundingClientRect.top >= band.bottom) setActive(stages.length - 2);
    },
  };

  return (
    <section id="growth-journey" className="bg-white px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Introduction */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <Reveal>
            <JourneyHeading eyebrow="The growth journey" title="From Digital Presence to Business Growth." />
          </Reveal>
          <Reveal delay={0.12}>
            <p className="max-w-md text-base leading-8 text-slate-600">
              GFORNEX builds the digital foundation your business stands on, improves how customers find you across search and maps, and creates the opportunities that turn attention into enquiries and revenue.
            </p>
          </Reveal>
        </div>

        {/* Compact vertical timeline (mobile) */}
        <div className="mt-12 md:hidden">
          <TimelineVertical active={active} onSelect={scrollToStage} />
        </div>

        {/* Timeline + stories share one wrapper so the timeline stays pinned */}
        <div className="relative mt-10 md:mt-16">
          <MobileStageBar active={active} />

          <div
            className={`sticky ${STICKY_TOP} z-20 hidden border-b border-slate-200/80 bg-white/90 py-5 backdrop-blur-md md:block`}
          >
            <TimelineHorizontal active={active} onSelect={scrollToStage} />
          </div>

          <div className="divide-y divide-slate-200/80">
            {journey.map((item, index) => (
              <Story
                key={item.step}
                item={item}
                index={index}
                onFocus={setActive}
                onRevenue={revenue}
              />
            ))}
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-[10px] leading-5 text-slate-400">
          SEO visibility and advertising performance vary by industry, competition, location, budget and offer. Revenue depends on enquiries converting into actual customers and orders.
        </p>
      </div>
    </section>
  );
}