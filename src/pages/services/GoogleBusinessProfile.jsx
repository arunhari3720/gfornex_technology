import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Collapse, ConfigProvider, theme } from "antd";
import {
  ArrowRightOutlined,
  EnvironmentFilled,
  ShopOutlined,
  ClockCircleOutlined,
  CheckOutlined,
  ToolOutlined,
  CoffeeOutlined,
  CameraOutlined,
  MessageOutlined,
  LineChartOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

const pageUrl = "https://gfornex.com/services/google-business-profile";
const seoTitle =
  "Google Business Profile Optimization in Madurai | Gfornex Technologies";
const seoDescription =
  "Gfornex Technologies helps Madurai businesses manage Google Business Profiles, review local listings, update services and track customer actions.";
function useSeo() {
  useEffect(() => {
    const previous = document.title;
    document.title = seoTitle;
    const restore = [];
    function set(selector, tag, attrs, key, value) {
      let el = document.head.querySelector(selector);
      const created = !el;
      if (!el) {
        el = document.createElement(tag);
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
        document.head.append(el);
      }
      const old = el.getAttribute(key);
      el.setAttribute(key, value);
      restore.push(() => {
        if (created) el.remove();
        else if (old === null) el.removeAttribute(key);
        else el.setAttribute(key, old);
      });
    }
    set(
      'meta[name="description"]',
      "meta",
      { name: "description" },
      "content",
      seoDescription,
    );
    set('link[rel="canonical"]', "link", { rel: "canonical" }, "href", pageUrl);
    Object.entries({
      "og:title": seoTitle,
      "og:description": seoDescription,
      "og:url": pageUrl,
    }).forEach(([key, val]) =>
      set(
        'meta[property="' + key + '"]',
        "meta",
        { property: key },
        "content",
        val,
      ),
    );
    const script = document.createElement("script");
    script.id = "gfornex-gbp-service-schema";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: "Google Business Profile Optimization",
          serviceType: "Local SEO and Google Business Profile management",
          url: pageUrl,
          description: seoDescription,
          provider: {
            "@type": "Organization",
            name: "Gfornex Technologies",
            url: "https://gfornex.com/",
          },
          areaServed: { "@type": "City", name: "Madurai" },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://gfornex.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Services",
              item: "https://gfornex.com/services",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Google Business Profile Optimization",
              item: pageUrl,
            },
          ],
        },
      ],
    });
    document.head.append(script);
    return () => {
      script.remove();
      restore.reverse().forEach((fn) => fn());
      document.title = previous;
    };
  }, []);
}

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-10 lg:px-16";
const heading =
  "text-[clamp(2.1rem,4vw,3.85rem)] font-extrabold leading-[1.07] tracking-[-0.055em]";
const body = "text-base leading-[1.8] text-slate-600 sm:text-lg";
const blue = "text-[#397ee9]";
function Label({ children }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.2em] text-[#275db9]">
      <span className="h-px w-9 shrink-0 bg-current" />
      {children}
    </div>
  );
}
function Contact({ children }) {
  return (
    <Link
      to="/contact"
      className="group inline-flex items-center justify-center gap-5 rounded-full border border-[#0b1224] bg-[#0b1224] px-6 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0b1224] active:scale-95"
    >
      {children}
      <ArrowRightOutlined className="-rotate-45 transition-transform group-hover:rotate-0" />
    </Link>
  );
}

const examples = [
  {
    name: "Bloom & Stem",
    label: "Florist",
    icon: ShopOutlined,
    x: 48,
    y: 36,
    area: "Anna Nagar",
    hours: "Mon–Sat · 9 am–7 pm",
    services: ["Bouquets", "Wedding flowers", "Delivery"],
    tip: "Show delivery areas and how far ahead customers should order event flowers.",
  },
  {
    name: "Daybreak Coffee",
    label: "Café",
    icon: CoffeeOutlined,
    x: 18,
    y: 58,
    area: "Tallakulam",
    hours: "Daily · 8 am–8 pm",
    services: ["Breakfast", "Takeaway", "Dine-in"],
    tip: "Show your entrance, current menu and special hours so visitors can plan a stop.",
  },
  {
    name: "Wheelhouse Cycles",
    label: "Cycle shop",
    icon: ToolOutlined,
    x: 79,
    y: 54,
    area: "K. K. Nagar",
    hours: "Tue–Sun · 10 am–6 pm",
    services: ["Puncture repair", "Tune-ups", "Accessories"],
    tip: "List the repairs you offer and tell customers whether they need an appointment.",
  },
];
const work = [
  [
    ShopOutlined,
    "Business details",
    "We check how your business name, category, location or service area and contact information appear across your profile and website.",
  ],
  [
    ClockCircleOutlined,
    "Services and hours",
    "We organize your services in plain language and review regular hours, holiday changes and booking links with your team.",
  ],
  [
    CameraOutlined,
    "Photos and updates",
    "We help you choose original photos of your premises, products or work and plan updates around real changes in your business.",
  ],
  [
    MessageOutlined,
    "Customer reviews",
    "We help your team ask customers for honest feedback and write replies that address the experience they describe.",
  ],
  [
    LineChartOutlined,
    "Local performance",
    "We review available profile interactions alongside website enquiries. A call-button tap and a completed sale are tracked separately.",
  ],
];
const checks = [
  "Our business name and category describe what we actually do.",
  "Our address or service area matches where we serve customers.",
  "Our regular hours and special opening times are up to date.",
  "The phone number and website link reach the right team.",
  "The services and photos reflect our current offering.",
  "Someone on our team checks reviews and responds to customers.",
];
const questions = [
  [
    "Can you help with an existing Google Business Profile?",
    "Yes. Share the public profile link so we can review it first. If you want us to make changes, we can agree on the access needed while your business retains ownership.",
  ],
  [
    "Do I need a shopfront in Madurai?",
    "Tell us where and how you meet customers. We’ll review whether a storefront or service-area setup fits your business and check eligibility before recommending a profile.",
  ],
  [
    "Can you guarantee the top spot on Google Maps?",
    "No. We focus on accurate details, relevant services and a clear path for customers to contact you. Search positions can vary across locations and queries.",
  ],
  [
    "Can you help with verification?",
    "We can review the information you provide and help you prepare for the verification steps shown in your account. Google determines the available options and the outcome.",
  ],
  [
    "How much does profile management cost?",
    "A one-time review and ongoing management cover different work. Share the number of locations, your current profile link and what you need help with for a scoped quote.",
  ],
];

function LocalPreview() {
  const [active, setActive] = useState(0);
  const selected = examples[active];
  const reduced = useReducedMotion();
  const scene = useRef(null);
  const { scrollYProgress } = useScroll({
    target: scene,
    offset: ["start end", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  return (
    <section
      ref={scene}
      aria-label="Example business profiles"
      className="min-w-0 overflow-hidden rounded-[28px] border border-blue-100 bg-[#edf4ff] p-3 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-1">
        <h2 className="text-sm font-bold">Explore a local profile</h2>
        <span className="text-xs font-medium text-slate-600">
          Fictional examples
        </span>
      </div>
      <div className="relative h-52 overflow-hidden rounded-2xl bg-[#dfe9f7] sm:h-60">
        <motion.div
          aria-hidden="true"
          style={reduced ? {} : { y: drift }}
          className="absolute -inset-12"
        >
          <div className="absolute left-[15%] top-[17%] h-24 w-40 rotate-12 rounded-3xl bg-[#bedfcf]" />
          <div className="absolute bottom-[12%] right-[14%] h-24 w-32 rotate-12 rounded-2xl bg-[#bedfcf]" />
          <div className="absolute -inset-12 rotate-12 bg-[linear-gradient(white_5px,transparent_5px),linear-gradient(90deg,white_5px,transparent_5px)] bg-[size:76px_52px]" />
          <div className="absolute left-[60%] top-[-55%] h-[220%] w-9 rotate-[34deg] border-x-4 border-white bg-[#a2cffa]" />
          <div className="absolute left-0 top-[43%] h-3 w-full -rotate-12 bg-white" />
        </motion.div>
        {examples.map((p, i) => (
          <motion.button
            key={p.label}
            type="button"
            aria-label={"Preview " + p.label}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            initial={reduced ? false : { opacity: 0, y: -32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: reduced ? 0 : i * 0.12,
              type: "spring",
              damping: 15,
            }}
            className="absolute -ml-6 -mt-6 grid h-12 w-12 place-items-center rounded-full focus-visible:ring-4 focus-visible:ring-blue-900"
            style={{ left: p.x + "%", top: p.y + "%" }}
          >
            {i === active && (
              <span className="absolute inset-0 rounded-full bg-blue-500/20 ring-8 ring-blue-500/10" />
            )}
            <EnvironmentFilled
              aria-hidden="true"
              className={
                "relative drop-shadow-md " +
                (i === active
                  ? "text-[40px] text-[#1959cf]"
                  : "text-[32px] text-[#0b1224]")
              }
            />
          </motion.button>
        ))}
        <div className="absolute inset-x-1 bottom-3 flex justify-center gap-1 sm:gap-2">
          {examples.map((p, i) => (
            <button
              type="button"
              key={p.label}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={
                "rounded-full px-2 py-2 text-xs font-semibold shadow-sm sm:px-4 " +
                (active === i
                  ? "bg-[#0b1224] text-white"
                  : "bg-white text-slate-700 hover:bg-blue-50")
              }
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <div
        aria-live="polite"
        className="mt-3 overflow-hidden rounded-2xl bg-white shadow-sm"
      >
        <motion.div
          key={selected.name}
          initial={reduced ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.28 }}
          className="p-4 sm:p-5"
        >
          <div className="flex items-center gap-3">
            <selected.icon className="rounded-xl bg-blue-50 p-3 text-xl text-blue-700" />
            <div>
              <h3 className="text-lg font-bold leading-tight tracking-tight">
                {selected.name}
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                {selected.area}, Madurai
              </p>
            </div>
          </div>
          <p className="my-4 flex items-center gap-2 text-sm text-slate-600">
            <ClockCircleOutlined />
            {selected.hours}
          </p>
          <div className="flex flex-wrap gap-2">
            {selected.services.map((name) => (
              <span
                key={name}
                className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium"
              >
                {name}
              </span>
            ))}
          </div>
          <p className="mt-4 border-t border-slate-100 pt-3 text-sm leading-6 text-slate-600">
            {selected.tip}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ReviewList() {
  const [done, setDone] = useState([]);
  const reduced = useReducedMotion();
  return (
    <section className="bg-[#0b1224] py-16 text-white lg:py-24">
      <div
        className={
          shell +
          " grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20"
        }
      >
        <div className="lg:sticky lg:top-28">
          <h2 className={heading}>
            Check your
            <br />
            <span className="text-[#93bcff]">business profile.</span>
          </h2>
          <p className="my-6 leading-7 text-slate-300">
            Open your listing and tick each detail you’ve verified. Unchecked
            items give you a place to start.
          </p>
          <div className="flex items-center justify-between gap-3">
            <span role="status" className="text-sm font-semibold tabular-nums">
              {done.length} of {checks.length} checked
            </span>
            <button
              type="button"
              disabled={!done.length}
              className="flex items-center gap-2 rounded-full border border-slate-600 px-4 py-2 text-xs font-semibold hover:border-white disabled:opacity-50"
              onClick={() => setDone([])}
            >
              <ReloadOutlined />
              Reset
            </button>
          </div>
          <div className="my-4 h-2 overflow-hidden rounded-full bg-slate-700">
            <motion.div
              className="h-full origin-left bg-[#70a9ff]"
              initial={false}
              animate={{ scaleX: done.length / checks.length }}
              transition={{ duration: reduced ? 0 : 0.35 }}
            />
          </div>
          <p className="text-sm leading-6 text-slate-400">
            This self-check runs on this page only. It doesn’t access your
            Google account or measure your ranking.
          </p>
        </div>
        <div className="grid gap-3">
          {checks.map((line, i) => (
            <label
              key={line}
              className={
                "flex cursor-pointer items-start gap-4 rounded-2xl border p-5 text-sm leading-6 sm:text-base " +
                (done.includes(i)
                  ? "border-blue-400 bg-[#173463]"
                  : "border-slate-700 bg-[#121f36] hover:border-slate-400")
              }
            >
              <input
                className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-blue-500"
                type="checkbox"
                checked={done.includes(i)}
                onChange={() =>
                  setDone((old) =>
                    old.includes(i) ? old.filter((n) => n !== i) : [...old, i],
                  )
                }
              />
              {line}
            </label>
          ))}
          {done.length === checks.length && (
            <p className="flex items-center gap-2 text-sm text-blue-200">
              <CheckOutlined />
              All six details reviewed. Recheck them when your business changes.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default function GoogleBusinessProfile() {
  useSeo();
  const reduced = useReducedMotion();
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: "#397ee9",
          colorText: "#0b1224",
          colorBorder: "#dce5ef",
          fontFamily: "inherit",
        },
        components: { Collapse: { headerBg: "#f5f8fd", contentBg: "#fff" } },
      }}
    >
      <div className="bg-white text-[#0b1224] [color-scheme:light]">
        <div className={shell + " pb-16 pt-7 lg:pb-24"}>
          <nav
            aria-label="Breadcrumb"
            className="mb-12 flex flex-wrap gap-3 text-xs text-slate-500"
          >
            <Link to="/">Home</Link>/<Link to="/services">Services</Link>/
            <span aria-current="page">Google Business Profile</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_1fr]">
            <div className="min-w-0">
              <Label>Gfornex Technologies · Local SEO</Label>
              <h1 className="text-[clamp(2.25rem,5.1vw,5.1rem)] font-extrabold leading-[1.04] tracking-[-.06em]">
                {[
                  "Google Business",
                  "Profile",
                  "optimization",
                  "in Madurai.",
                ].map((line, i) => (
                  <span
                    key={line}
                    className={
                      "block overflow-hidden pb-[.11em] " + (i >= 2 ? blue : "")
                    }
                  >
                    <motion.span
                      className="block"
                      initial={reduced ? false : { opacity: 0, y: "85%" }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.085 }}
                    >
                      {line}{" "}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <p className={body + " my-7 max-w-lg"}>
                Can nearby customers tell what you offer, when you’re open and
                how to reach you? We help businesses in Madurai keep those
                details clear on Google Search and Maps.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <Contact>Request a profile review</Contact>
                <a
                  href="#gbp-check"
                  className="text-sm font-bold hover:text-blue-700"
                >
                  Try the checklist ↓
                </a>
              </div>
            </div>
            <LocalPreview />
          </div>
        </div>
        <section className="bg-[#f4f8ff] py-16 lg:py-24">
          <div
            className={
              shell +
              " grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16"
            }
          >
            <div className="lg:sticky lg:top-28">
              <Label>Profile management</Label>
              <h2 className={heading}>
                What customers
                <br />
                <span className={blue}>need to know.</span>
              </h2>
              <p className={body + " mt-5"}>
                We start with your existing listing or help you plan a new
                profile if your business is eligible.
              </p>
            </div>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute bottom-8 left-6 top-6 border-l-2 border-dashed border-blue-200"
              />
              {work.map(([Icon, name, text]) => (
                <motion.article
                  key={name}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.45 }}
                  className="relative flex items-start gap-4 pb-9 last:pb-0 sm:gap-6"
                >
                  <Icon className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-white text-xl text-blue-700 shadow-sm" />
                  <div className="pt-2">
                    <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                      {name}
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">{text}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
        <div id="gbp-check" className="scroll-mt-20">
          <ReviewList />
        </div>
        <section
          className={
            shell +
            " grid items-start gap-10 py-16 lg:grid-cols-[.8fr_1.2fr] lg:py-24"
          }
        >
          <div>
            <Label>Google Business Profile FAQs</Label>
            <h2 className={heading}>
              Before we
              <br />
              get started.
            </h2>
          </div>
          <Collapse
            accordion
            items={questions.map(([q, a], i) => ({
              key: String(i),
              label: <h3 className="text-[15px] font-semibold">{q}</h3>,
              children: <p className="text-sm leading-7 text-slate-600">{a}</p>,
            }))}
          />
        </section>
        <section className={shell + " pb-16"}>
          <h2 className="mb-5 text-2xl font-bold tracking-tight">
            Related services
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["SEO Services", "seo"],
              ["Digital Marketing", "digital-marketing"],
              ["Web Development", "web-development"],
            ].map(([name, slug]) => (
              <Link
                key={slug}
                to={"/services/" + slug}
                className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 p-5 text-sm font-semibold transition hover:bg-[#0b1224] hover:text-white"
              >
                {name}
                <ArrowRightOutlined />
              </Link>
            ))}
          </div>
        </section>
        <section className="bg-blue-50 py-16 text-center lg:py-24">
          <div className={shell}>
            <h2 className={heading}>
              How does your business
              <br />
              <span className={blue}>look to a first-time visitor?</span>
            </h2>
            <p className={body + " mx-auto my-6 max-w-lg"}>
              Share your public listing link and the areas you serve. We’ll help
              you identify what to update first.
            </p>
            <Contact>Talk to Gfornex</Contact>
          </div>
        </section>
      </div>
    </ConfigProvider>
  );
}
