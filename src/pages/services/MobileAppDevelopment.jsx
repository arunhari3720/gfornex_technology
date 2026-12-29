import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Collapse, ConfigProvider, theme } from "antd";
import {
  ArrowRightOutlined,
  ArrowLeftOutlined,
  CheckOutlined,
  CalendarOutlined,
  CodeOutlined,
  ApiOutlined,
  MobileOutlined,
  ExperimentOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  WifiOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

const pageUrl = "https://gfornex.com/services/mobile-app-development";
const seoTitle = "Mobile App Development in Madurai | Gfornex Technologies";
const seoDescription =
  "Plan and build mobile apps with Gfornex Technologies in Madurai. Explore app design, Android development, API integration, testing and release support.";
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
    script.id = "gfornex-mobile-app-service-schema";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: "Mobile App Development",
          serviceType: "Mobile app development",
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
              name: "Mobile App Development",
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

const shell = "mx-auto w-full max-w-[1300px] px-5 sm:px-10 lg:px-14";
const heading =
  "text-[clamp(2.2rem,4.4vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.055em]";
const copy = "text-[17px] leading-[1.8] text-slate-500";
const classes = [
  {
    name: "Morning flow",
    duration: "45 min",
    times: ["7:00 AM", "8:30 AM", "10:00 AM"],
  },
  {
    name: "Core balance",
    duration: "30 min",
    times: ["9:00 AM", "4:00 PM", "6:00 PM"],
  },
  {
    name: "Slow stretch",
    duration: "40 min",
    times: ["5:00 PM", "6:30 PM", "7:30 PM"],
  },
];
const services = [
  [
    MobileOutlined,
    "Mobile UI & UX",
    "We map the steps people take, then turn them into screens you can try before development begins.",
  ],
  [
    CodeOutlined,
    "App development",
    "We build Android and cross-platform features around the devices, connectivity and usage patterns of your audience.",
  ],
  [
    ApiOutlined,
    "Backend & APIs",
    "Connect the app to your booking calendar, product catalogue or internal system through supported APIs.",
  ],
  [
    ExperimentOutlined,
    "Testing & release",
    "Check important flows on agreed devices, handle network errors and prepare the app for submission.",
  ],
];
const chapters = [
  [
    "Booking apps",
    "Reserve a slot",
    "Show available times, prevent conflicting bookings and let customers reschedule without calling your team.",
    CalendarOutlined,
    ["Select a service", "Choose a time", "Review booking"],
  ],
  [
    "Retail apps",
    "Find and reorder",
    "Help returning customers check availability, revisit their favourites and follow the progress of an order.",
    AppstoreOutlined,
    ["Browse the catalogue", "Review basket", "Track delivery"],
  ],
  [
    "Field service apps",
    "Update a job on site",
    "Give field teams a clear task list, directions and a way to record work while they are away from the office.",
    EnvironmentOutlined,
    ["View assignments", "Open job details", "Submit a report"],
  ],
];
const questions = [
  [
    "What does mobile app development cost in Madurai?",
    "The estimate depends on the platforms, screens, integrations and testing you need. Share one key customer journey and any existing systems so we can scope a first release.",
  ],
  [
    "Can we start with a prototype?",
    "Yes. A clickable prototype lets your team test navigation and identify missing steps before committing to development.",
  ],
  [
    "Can the app use my existing website or database?",
    "We review the existing backend, APIs and user permissions. If the required functions are missing, we can scope the additional backend work.",
  ],
  [
    "Can you help publish the app?",
    "Submission preparation and release support can be included in the project. You will need the relevant developer account. Each store makes its own approval decision.",
  ],
  [
    "What happens after launch?",
    "We can plan maintenance, bug fixes and feature updates around your release schedule. Support terms are agreed in the project scope.",
  ],
];

function Label({ children }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.2em] text-[#2a65c1]">
      <span className="h-px w-9 bg-current" />
      {children}
    </div>
  );
}
function Action({ children }) {
  return (
    <Link
      to="/contact"
      className="inline-flex items-center justify-center gap-5 rounded-full border border-[#0b1224] bg-[#0b1224] px-6 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0b1224] active:scale-95"
    >
      {children}
      <ArrowRightOutlined />
    </Link>
  );
}
function Rise({ children, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay, duration: 0.55 }}
    >
      {children}
    </motion.div>
  );
}

function Phone() {
  const [screen, setScreen] = useState(0);
  const [selected, select] = useState(0);
  const [time, setTime] = useState("");
  const [direction, setDirection] = useState(1);
  const reduce = useReducedMotion();
  const item = classes[selected];
  const focus = useRef(null);
  const interacted = useRef(false);
  function go(next) {
    interacted.current = true;
    setDirection(next > screen ? 1 : -1);
    setScreen(next);
  }
  useEffect(() => {
    if (interacted.current) focus.current?.focus({ preventScroll: true });
  }, [screen]);
  return (
    <div className="relative mx-auto w-full max-w-[288px] rounded-[44px] border-[7px] border-[#0b1224] bg-white p-2 text-[#0b1224] shadow-[0_28px_60px_-20px_#193e83aa] ring-2 ring-slate-400">
      <div
        className="flex items-center justify-between px-4 pt-1 text-[11px] font-bold"
        aria-hidden="true"
      >
        9:41
        <span className="h-5 w-20 rounded-full bg-[#0b1224]" />
        <WifiOutlined />
      </div>
      <div className="min-h-[432px] overflow-hidden px-2 pb-2 pt-5">
        <div className="mb-5 flex items-center justify-between">
          <span className="text-xl font-extrabold tracking-[-.06em]">
            Forma<span className="text-[#397ee9]">.</span>
          </span>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold text-blue-800">
            Studio demo
          </span>
        </div>
        <div className="mb-4 flex gap-1" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={
                "h-1 flex-1 rounded-full " +
                (i <= screen ? "bg-[#397ee9]" : "bg-slate-100")
              }
            />
          ))}
        </div>
        <h2
          ref={focus}
          tabIndex={-1}
          className="mb-4 text-[21px] font-bold leading-tight tracking-tight outline-none"
        >
          {["Choose a class", "Pick a time", "Demo complete"][screen]}
        </h2>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={screen}
            initial={reduce ? false : { x: direction * 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
          >
            {screen === 0 && (
              <>
                <div className="gfma-land relative mb-3 flex h-[106px] items-end overflow-hidden rounded-2xl bg-[#bddaff] p-3">
                  <span className="relative z-10 text-xs font-bold text-white">
                    Tomorrow’s classes
                  </span>
                </div>
                {classes.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => {
                      select(i);
                      setTime("");
                      go(1);
                    }}
                    className="flex w-full items-center justify-between border-b border-slate-100 py-3 text-left text-[13px] font-bold hover:text-blue-700"
                  >
                    <span>
                      {c.name}
                      <small className="block font-normal text-slate-500">
                        {c.duration}
                      </small>
                    </span>
                    <ArrowRightOutlined />
                  </button>
                ))}
              </>
            )}
            {screen === 1 && (
              <>
                <div className="mb-4 rounded-2xl bg-blue-50 p-4 text-sm font-bold">
                  {item.name}
                  <div className="mt-1 text-xs font-normal text-slate-600">
                    Tomorrow · {item.duration}
                  </div>
                </div>
                {item.times.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={time === t}
                    onClick={() => setTime(t)}
                    className={
                      "mb-2 flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-xs font-semibold " +
                      (t === time
                        ? "border-blue-600 bg-blue-50 text-blue-800"
                        : "border-slate-200")
                    }
                  >
                    <ClockCircleOutlined />
                    {t}
                    {t === time && <CheckOutlined className="ml-auto" />}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={!time}
                  onClick={() => go(2)}
                  className="mt-2 w-full rounded-xl bg-[#0b1224] py-3 text-xs font-bold text-white disabled:opacity-40"
                >
                  Confirm demo
                </button>
                <button
                  type="button"
                  onClick={() => go(0)}
                  className="mt-2 w-full py-2 text-xs font-semibold"
                >
                  <ArrowLeftOutlined /> Change class
                </button>
              </>
            )}
            {screen === 2 && (
              <div className="text-center">
                <motion.div
                  initial={reduce ? false : { scale: 0.4 }}
                  animate={{ scale: 1 }}
                  className="mx-auto my-6 grid h-16 w-16 place-items-center rounded-full bg-blue-100 text-3xl text-blue-700"
                >
                  <CheckOutlined />
                </motion.div>
                <strong>{item.name}</strong>
                <p className="mt-2 text-sm text-slate-600">Tomorrow · {time}</p>
                <p className="my-6 text-xs leading-relaxed text-slate-500">
                  This was a preview. No real booking was made.
                </p>
                <button
                  type="button"
                  className="w-full rounded-xl bg-[#0b1224] py-3 text-sm font-bold text-white"
                  onClick={() => {
                    setTime("");
                    go(0);
                  }}
                >
                  Try again
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mx-auto mb-1 h-1 w-20 rounded-full bg-[#0b1224]" />
    </div>
  );
}

function AppShowcase() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const [name, headline, body, Icon, steps] = chapters[index];
  return (
    <section className="bg-[#0b1224] py-16 text-white lg:py-24">
      <div className={shell + " grid items-center gap-12 lg:grid-cols-2"}>
        <div>
          <h2 className={heading}>
            What will your
            <br />
            <span className="text-[#86b6ff]">customers do?</span>
          </h2>
          <div className="my-7 flex flex-wrap gap-2">
            {chapters.map(([label], i) => (
              <button
                type="button"
                key={label}
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
                className={
                  "rounded-full border px-4 py-2 text-sm transition " +
                  (index === i
                    ? "border-white bg-white text-[#0b1224]"
                    : "border-slate-600 hover:border-white")
                }
              >
                {label}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <h3 className="text-2xl font-bold tracking-tight">{headline}</h3>
            <p className="mt-3 max-w-md leading-7 text-slate-300">{body}</p>
          </div>
        </div>
        <div className="relative flex min-h-[336px] items-center justify-center overflow-hidden rounded-[32px] bg-[#112950] px-5 py-10 [perspective:900px]">
          <div className="absolute h-64 w-64 rounded-full border border-blue-300/20 shadow-[0_0_0_50px_#ffffff05,0_0_0_100px_#ffffff04]" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={name}
              className="relative w-full max-w-[320px]"
              initial={reduced ? false : { rotateX: -35, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.25 }}
            >
              <div className="mb-5 flex items-center gap-3 text-lg font-bold">
                <Icon className="text-blue-300" />
                {name}
              </div>
              {steps.map((step, i) => (
                <motion.div
                  key={step}
                  initial={reduced ? false : { x: 60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: reduced ? 0 : i * 0.1 }}
                  className="mb-3 flex items-center gap-3 rounded-2xl bg-white p-4 text-sm font-semibold text-[#0b1224] shadow-lg"
                  style={{ marginLeft: i * 9 }}
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-50 text-blue-700">
                    {i + 1}
                  </span>
                  {step}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default function MobileAppDevelopment() {
  useSeo();
  const hero = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const rotation = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const drift = useTransform(scrollYProgress, [0, 1], [0, -62]);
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
        components: { Collapse: { headerBg: "#f5f8fd", contentBg: "#ffffff" } },
      }}
    >
      <div className="gfma overflow-x-clip bg-white text-[#0b1224]">
        <style>{`
        .gfma button:focus-visible,.gfma a:focus-visible{outline:3px solid #397ee9;outline-offset:3px}
        .gfma-land{background:radial-gradient(circle at 72% 31%,#fff6cd 0 11%,transparent 11.6%),linear-gradient(150deg,#86bafa,#dcecff)}
        .gfma-land:before,.gfma-land:after{content:"";position:absolute;width:125%;height:120%;border-radius:50%;background:#528fe2;left:-42%;top:40%;transform:rotate(13deg)}
        .gfma-land:after{background:linear-gradient(145deg,#0b224f,#2867b9);left:6%;top:50%;transform:rotate(-15deg)}
        @media(prefers-reduced-motion:reduce){.gfma *{transition-duration:0s!important;animation-duration:0s!important}}
      `}</style>
        <div ref={hero} className={shell + " pb-16 pt-7 lg:pb-24"}>
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap gap-3 text-xs text-slate-500"
          >
            <Link to="/">Home</Link>/<Link to="/services">Services</Link>/
            <span aria-current="page">Mobile App Development</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="min-w-0">
              <Label>Gfornex Technologies · Madurai</Label>
              <h1 className={heading + " !text-[clamp(2.35rem,5.6vw,5.5rem)]"}>
                {["Mobile app", "development", "in Madurai."].map((line, i) => (
                  <span
                    key={line}
                    className={
                      "block overflow-hidden pb-[.12em] " +
                      (i ? "text-[#397ee9]" : "")
                    }
                  >
                    <motion.span
                      className="block"
                      initial={reduced ? false : { y: "110%", rotate: 2 }}
                      animate={{ y: 0, rotate: 0 }}
                      transition={{
                        duration: 0.7,
                        delay: i * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {line}{" "}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <p className={copy + " mb-7 mt-6 max-w-lg"}>
                Give customers a faster way to book a service, reorder a
                favourite or track a delivery. Gfornex Technologies designs and
                develops mobile apps around the tasks people come back to.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Action>Discuss your app</Action>
                <a
                  className="text-sm font-semibold hover:text-blue-700"
                  href="#app-services"
                >
                  Explore services ↓
                </a>
              </div>
            </div>
            <div className="relative isolate overflow-hidden rounded-[36px] bg-[#edf4ff] px-3 py-8">
              <motion.div
                aria-hidden="true"
                style={reduced ? {} : { rotate: rotation, y: drift }}
                className="absolute inset-x-[-15%] top-[16%] -z-10 aspect-square rounded-full bg-[conic-gradient(from_210deg,#397ee9,#c1dcff,#edf4ff,#397ee9)]"
              />
              <Phone />
              <p className="mx-auto mt-5 w-fit rounded-full bg-white px-4 py-2 text-center text-xs font-semibold">
                Try the booking flow above
              </p>
            </div>
          </div>
        </div>
        <section
          id="app-services"
          className="scroll-mt-24 bg-[#f5f8fd] py-16 lg:py-24"
        >
          <div className={shell + " grid gap-10 lg:grid-cols-[.85fr_1.15fr]"}>
            <div>
              <div className="lg:sticky lg:top-28">
                <Label>Our mobile app services</Label>
                <h2 className={heading}>
                  From first tap
                  <br />
                  <span className="text-[#397ee9]">to release.</span>
                </h2>
              </div>
            </div>
            <div>
              {services.map(([Icon, label, text], i) => (
                <Rise key={label} delay={i * 0.04}>
                  <article className="flex gap-4 border-t border-slate-200 py-7">
                    <Icon className="mt-1 text-2xl text-[#397ee9]" />
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight">
                        {label}
                      </h3>
                      <p className={copy + " mt-2"}>{text}</p>
                    </div>
                  </article>
                </Rise>
              ))}
            </div>
          </div>
        </section>
        <AppShowcase />
        <section
          className={
            shell + " grid gap-10 py-16 lg:grid-cols-[.85fr_1.15fr] lg:py-24"
          }
        >
          <div>
            <Label>App development FAQs</Label>
            <h2 className={heading}>
              Planning your
              <br />
              first release?
            </h2>
          </div>
          <Collapse
            accordion
            className="self-start"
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
              ["UI/UX Design", "ui-ux-design"],
              ["Custom Software", "custom-software"],
              ["Web Development", "web-development"],
            ].map(([name, slug]) => (
              <Link
                key={slug}
                className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 p-5 text-sm font-semibold transition hover:bg-[#0b1224] hover:text-white"
                to={"/services/" + slug}
              >
                {name}
                <ArrowRightOutlined />
              </Link>
            ))}
          </div>
        </section>
        <section className="bg-blue-50 py-16 text-center lg:py-24">
          <div className={shell}>
            <Rise>
              <h2 className={heading}>
                What should your app
                <br />
                <span className="text-[#397ee9]">do first?</span>
              </h2>
              <p className={copy + " mx-auto my-6 max-w-lg"}>
                Tell us who will use it and the first task they need to
                complete. We’ll help you plan a practical first version.
              </p>
              <Action>Plan your app</Action>
            </Rise>
          </div>
        </section>
      </div>
    </ConfigProvider>
  );
}
