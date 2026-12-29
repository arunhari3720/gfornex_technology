import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Collapse, ConfigProvider, theme } from "antd";
import {
  ArrowRightOutlined,
  SwapOutlined,
  CheckOutlined,
  BgColorsOutlined,
  LayoutOutlined,
  NodeIndexOutlined,
  MobileOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

const pageUrl = "https://gfornex.com/services/ui-ux-design";
const seoTitle = "UI/UX Design Services in Madurai | Gfornex Technologies";
const seoDescription =
  "Gfornex Technologies designs websites and mobile apps in Madurai, from user flows and wireframes to interactive prototypes and reusable design systems.";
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
    script.id = "gfornex-uiux-service-schema";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: "UI/UX Design Services",
          serviceType: "User interface and user experience design",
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
              name: "UI/UX Design Services",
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
const steps = [
  [
    NodeIndexOutlined,
    "Map the journey",
    "We start with one task, like booking a stay. We identify the choices people need to make, where they hesitate and how they can recover from mistakes.",
    "User flows and navigation map",
  ],
  [
    LayoutOutlined,
    "Sketch the screens",
    "We place essential details where people need them. A guest can compare room types, view the total price and check cancellation terms before continuing.",
    "Responsive wireframes",
  ],
  [
    MobileOutlined,
    "Try the prototype",
    "We connect screens so you can test the journey on a phone or laptop. Feedback helps us refine confusing labels, missing states and unnecessary steps.",
    "Clickable prototype and revisions",
  ],
  [
    BgColorsOutlined,
    "Hand over the design",
    "We document spacing, typography, colour and component states so developers can build a consistent experience across devices.",
    "Design files and implementation notes",
  ],
];
const questions = [
  [
    "What does UI/UX design cost in Madurai?",
    "The estimate depends on how many distinct screens, user roles and device layouts you need. Share the main task your customers want to complete and any existing designs for a scoped estimate.",
  ],
  [
    "Can you redesign our existing website or app?",
    "Yes. We can review the current flow, preserve familiar features and prototype changes to the parts customers find confusing.",
  ],
  [
    "Can we test the design before development?",
    "Yes. An interactive prototype lets you step through key tasks and review screens with your team before production development begins.",
  ],
  [
    "What will our developers receive?",
    "We agree on the handover before starting. It can include editable Figma files, reusable components, responsive layouts, assets and notes on interactions.",
  ],
  [
    "Do you offer design without development?",
    "Yes. You can work with us on design alone or ask us to scope the website or mobile app development separately.",
  ],
];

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

function TravelCard({ wire = false }) {
  return (
    <div
      aria-hidden="true"
      className={
        "relative rounded-[22px] border p-3 sm:p-5 " +
        (wire ? "border-slate-300 bg-white" : "border-white bg-white")
      }
    >
      <div className="mb-4 flex items-center justify-between">
        <span
          className={
            "text-lg font-extrabold tracking-[-.06em] " +
            (wire ? "text-slate-400" : "text-[#0b1224]")
          }
        >
          away<span className={wire ? "" : "text-blue-600"}>.</span>
        </span>
        <span className="flex gap-1">
          {[1, 2, 3].map((n) => (
            <i key={n} className="h-1 w-1 rounded-full bg-slate-400" />
          ))}
        </span>
      </div>
      <div
        className={
          "relative h-40 overflow-hidden rounded-2xl sm:h-48 " +
          (wire
            ? "border border-slate-300 bg-slate-100"
            : "bg-gradient-to-b from-[#70acff] via-[#b4d9ff] to-[#fff2cf]")
        }
      >
        {wire ? (
          <div className="absolute inset-0 bg-[linear-gradient(to_top_right,transparent_49.7%,#cbd5e1_50%,transparent_50.3%),linear-gradient(to_bottom_right,transparent_49.7%,#cbd5e1_50%,transparent_50.3%)]" />
        ) : (
          <>
            <div className="absolute right-[17%] top-[13%] h-16 w-16 rounded-full bg-[#ffefba] shadow-[0_0_45px_12px_#fff6c6aa]" />
            <div className="absolute inset-0 bg-[#719be2] [clip-path:polygon(0_63%,25%_28%,42%_57%,58%_37%,72%_65%,100%_40%,100%_100%,0_100%)]" />
            <div className="absolute inset-0 bg-[#305dba] [clip-path:polygon(0_46%,35%_74%,54%_60%,71%_69%,100%_53%,100%_100%,0_100%)]" />
            <div className="absolute inset-0 bg-[#112f6c] [clip-path:polygon(0_69%,23%_80%,50%_89%,65%_76%,100%_65%,100%_100%,0_100%)]" />
            <div className="absolute inset-0 bg-[#bcddff] [clip-path:polygon(31%_74%,63%_74%,43%_80%,75%_88%,58%_100%,24%_100%,60%_89%,37%_80%,51%_76%)]" />
          </>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <div className={wire ? "text-transparent" : ""}>
          <div
            className={
              "text-lg font-bold tracking-tight " +
              (wire ? "rounded bg-slate-200" : "")
            }
          >
            Hill retreat
          </div>
          <div
            className={
              "mt-1 flex items-center gap-1 text-xs " +
              (wire ? "rounded bg-slate-100" : "text-slate-500")
            }
          >
            <EnvironmentOutlined />
            Kodaikanal
          </div>
        </div>
        <div
          className={
            "rounded-full px-3 py-2 text-xs font-bold " +
            (wire ? "bg-slate-200 text-transparent" : "bg-[#164fb8] text-white")
          }
        >
          View stay
        </div>
      </div>
    </div>
  );
}

function Compare() {
  const [split, setSplit] = useState(36);
  return (
    <figure className="m-0 min-w-0 rounded-[30px] border border-blue-100 bg-[#eff5ff] bg-[radial-gradient(#bfd4fa_1px,transparent_1px)] p-4 [background-size:16px_16px] sm:p-8">
      <div className="mx-auto max-w-[426px]">
        <div className="mb-5 flex justify-between text-xs font-semibold text-slate-700">
          <button
            type="button"
            className="rounded-full bg-white px-3 py-2 shadow-sm hover:text-blue-700"
            onClick={() => setSplit(100)}
          >
            Wireframe
          </button>
          <button
            type="button"
            className="rounded-full bg-white px-3 py-2 shadow-sm hover:text-blue-700"
            onClick={() => setSplit(0)}
          >
            Final UI
          </button>
        </div>
        <div className="relative rounded-[22px] shadow-xl shadow-blue-900/15 focus-within:ring-2 focus-within:ring-blue-600 focus-within:ring-offset-4">
          <TravelCard />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}
          >
            <TravelCard wire />
          </div>
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-blue-600"
            style={{ left: split + "%" }}
          >
            <div className="absolute top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-blue-600 text-white shadow-lg">
              <SwapOutlined />
            </div>
          </div>
          <input
            aria-label="Compare wireframe and final UI"
            aria-valuetext={split + " percent wireframe"}
            type="range"
            min="0"
            max="100"
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            className="absolute inset-0 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
          />
        </div>
        <figcaption className="mt-6 text-center text-xs font-medium leading-5 text-slate-600">
          Drag to compare a sample travel card with its wireframe.
        </figcaption>
      </div>
    </figure>
  );
}

function Process() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 65%"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [-12, 8]);
  const rise = useTransform(scrollYProgress, [0, 1], [28, -12]);
  return (
    <section className="bg-[#f4f8ff] py-16 lg:py-24">
      <div
        className={
          shell + " grid items-start gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20"
        }
      >
        <div className="lg:sticky lg:top-28">
          <Label>Our design process</Label>
          <h2 className={heading}>
            One booking.
            <br />
            <span className={blue}>Four design steps.</span>
          </h2>
          <div
            aria-hidden="true"
            className="relative mt-10 hidden h-48 max-w-[390px] lg:block"
          >
            <motion.div
              style={reduce ? {} : { rotate, y: rise }}
              className="absolute inset-6 rounded-3xl bg-blue-200"
            />
            <motion.div
              style={reduce ? {} : { rotate }}
              className="absolute inset-7 rounded-3xl bg-[#397ee9]"
            />
            <div className="absolute inset-x-9 inset-y-10 grid grid-cols-[1fr_auto] items-center gap-2 rounded-2xl bg-white px-5 shadow-lg">
              <div>
                <span className="text-xs text-slate-500">Check-in</span>
                <div className="text-lg font-bold">12 Aug</div>
              </div>
              <div className="rounded-full bg-[#0b1224] p-4 text-white">
                <CheckOutlined />
              </div>
            </div>
          </div>
        </div>
        <div ref={ref}>
          {steps.map(([Icon, title, description, output], i) => (
            <motion.article
              key={title}
              initial={
                reduce ? false : { opacity: 0, y: 36, rotate: i % 2 ? 2 : -2 }
              }
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48 }}
              className="mb-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <Icon className="mb-5 rounded-xl bg-blue-50 p-3 text-2xl text-blue-700" />
              <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
              <p className="my-4 leading-7 text-slate-600">{description}</p>
              <div className="flex items-center gap-2 text-sm font-semibold">
                <CheckOutlined className="text-blue-600" />
                {output}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DesignLab() {
  const [accent, setAccent] = useState("#215dc9");
  const [radius, setRadius] = useState(18);
  const [compact, setCompact] = useState(false);
  const reduced = useReducedMotion();
  return (
    <section className="bg-[#0b1224] py-16 text-white lg:py-24">
      <div className={shell + " grid items-center gap-12 lg:grid-cols-2"}>
        <div>
          <h2 className={heading}>
            Try a design
            <br />
            <span className="text-[#8cbaff]">system in action.</span>
          </h2>
          <p className="mb-8 mt-5 max-w-md leading-7 text-slate-300">
            Change one setting and see how it affects a booking summary. Shared
            styles keep the experience consistent across screens.
          </p>
          <div className="grid max-w-md gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-semibold">Accent colour</span>
              <div className="flex gap-3">
                {[
                  ["Blue", "#215dc9"],
                  ["Indigo", "#5345bf"],
                  ["Teal", "#09665c"],
                ].map(([name, value]) => (
                  <button
                    key={name}
                    aria-label={name}
                    aria-pressed={accent === value}
                    type="button"
                    onClick={() => setAccent(value)}
                    style={{ backgroundColor: value }}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/60"
                  >
                    {accent === value && <CheckOutlined />}
                  </button>
                ))}
              </div>
            </div>
            <label className="grid gap-3 text-sm font-semibold">
              <span className="flex justify-between">
                <span>Corner radius</span>
                <span>{radius}px</span>
              </span>
              <input
                type="range"
                aria-label="Corner radius"
                min={0}
                max={28}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full cursor-pointer accent-blue-400"
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-semibold">Spacing</span>
              <div className="flex rounded-full bg-white/10 p-1">
                {["Roomy", "Compact"].map((name, i) => (
                  <button
                    type="button"
                    key={name}
                    onClick={() => setCompact(!!i)}
                    aria-pressed={compact === !!i}
                    className={
                      "rounded-full px-4 py-2 text-xs font-semibold " +
                      (compact === !!i
                        ? "bg-white text-[#0b1224]"
                        : "text-slate-200")
                    }
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="grid min-h-[350px] place-items-center rounded-3xl bg-[#182c50] p-4 sm:p-9">
          <motion.div
            animate={{ padding: compact ? 16 : 28, borderRadius: radius }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            className="w-full max-w-[375px] bg-white text-[#0b1224] shadow-xl"
          >
            <div
              className="mb-2 text-xs font-bold uppercase tracking-widest"
              style={{ color: accent }}
            >
              Sample booking
            </div>
            <h3 className="text-2xl font-bold tracking-tight">Hill retreat</h3>
            <div
              className={
                "grid grid-cols-2 " + (compact ? "my-3 gap-2" : "my-6 gap-3")
              }
            >
              {[
                ["Check-in", "12 Aug"],
                ["Check-out", "14 Aug"],
              ].map(([name, date]) => (
                <div
                  key={name}
                  className={"bg-slate-100 " + (compact ? "p-2" : "p-3")}
                  style={{ borderRadius: radius }}
                >
                  <div className="text-xs text-slate-500">{name}</div>
                  <strong className="text-sm">{date}</strong>
                </div>
              ))}
            </div>
            <div
              style={{ backgroundColor: accent, borderRadius: radius }}
              className={
                "flex items-center justify-center gap-2 text-sm font-bold text-white " +
                (compact ? "p-2" : "p-4")
              }
            >
              <CheckOutlined /> Stay confirmed
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function UIUXDesign() {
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
            <span aria-current="page">UI/UX Design</span>
          </nav>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="min-w-0">
              <Label>Gfornex Technologies</Label>
              <h1 className="text-[clamp(2.55rem,6vw,6.2rem)] font-extrabold leading-[1.04] tracking-[-.065em]">
                {["UI/UX design", "services", "in Madurai."].map((line, i) => (
                  <span
                    key={line}
                    className={
                      "block overflow-hidden pb-[.1em] " + (i ? blue : "")
                    }
                  >
                    <motion.span
                      className="block"
                      initial={reduced ? false : { y: "110%", skewY: 4 }}
                      animate={{ y: 0, skewY: 0 }}
                      transition={{
                        duration: 0.65,
                        delay: i * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {line}{" "}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <p className={body + " my-7 max-w-lg"}>
                We design websites and mobile apps that help people find a
                product, book a service or complete a task. Try the design tools
                on this page to see how those decisions take shape.
              </p>
              <Contact>Discuss your design</Contact>
            </div>
            <Compare />
          </div>
        </div>
        <Process />
        <DesignLab />
        <section
          className={
            shell +
            " grid items-start gap-10 py-16 lg:grid-cols-[.8fr_1.2fr] lg:py-24"
          }
        >
          <div>
            <Label>UI/UX design FAQs</Label>
            <h2 className={heading}>
              Planning your
              <br />
              design project?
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
              ["Web Development", "web-development"],
              ["Mobile App Development", "mobile-app-development"],
              ["E-commerce Development", "ecommerce-development"],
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
              Which screen needs
              <br />
              <span className={blue}>a second look?</span>
            </h2>
            <p className={body + " mx-auto my-6 max-w-lg"}>
              Share a page, an app idea or a step where customers get stuck.
              We’ll help you plan the next design change.
            </p>
            <Contact>Talk to Gfornex</Contact>
          </div>
        </section>
      </div>
    </ConfigProvider>
  );
}
