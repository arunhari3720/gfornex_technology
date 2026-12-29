import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Collapse, ConfigProvider, theme } from "antd";
import {
  ArrowRightOutlined,
  DesktopOutlined,
  TabletOutlined,
  MobileOutlined,
  CodeOutlined,
  ShopOutlined,
  LayoutOutlined,
  ReloadOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

const pageUrl = "https://gfornex.com/services/web-development";
const seoTitle = "Web Development Company in Madurai | Gfornex Technologies";
const seoDescription =
  "Gfornex Technologies builds responsive websites, online stores and custom web applications in Madurai, with website redesign, testing and SEO setup.";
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
    script.id = "gfornex-web-service-schema";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: "Web Development",
          serviceType: "Website and web application development",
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
              name: "Web Development",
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

const modes = [
  ["Desktop", DesktopOutlined, 490],
  ["Tablet", TabletOutlined, 322],
  ["Mobile", MobileOutlined, 212],
];
const offerings = [
  [
    LayoutOutlined,
    "Business websites",
    "Give visitors a clear path from your services and project examples to an enquiry. We plan the page structure, write interface copy and build responsive layouts.",
    "UI/UX design",
    "ui-ux-design",
  ],
  [
    ShopOutlined,
    "Online stores",
    "Make it easy to browse a catalogue, select a variation and review an order. We plan delivery and payment integrations around your operations.",
    "E-commerce development",
    "ecommerce-development",
  ],
  [
    CodeOutlined,
    "Custom web applications",
    "Turn a booking or approval process into a browser-based tool with role-specific screens, forms and integrations.",
    "Custom software",
    "custom-software",
  ],
  [
    ReloadOutlined,
    "Website redesign",
    "Keep the pages that work, fix confusing navigation and map old URLs to their replacements before launch.",
    "SEO services",
    "seo",
  ],
];
const steps = [
  [
    "Plan the journey",
    "We map your audience, the questions they ask and the action you want them to take.",
    "Page list and project scope",
  ],
  [
    "Prototype the screens",
    "Review the homepage and key journeys at different screen sizes before the build begins.",
    "Responsive design preview",
  ],
  [
    "Build and connect",
    "We develop reusable components, connect forms to the agreed destination and integrate any required APIs.",
    "Working staging website",
  ],
  [
    "Test and launch",
    "We check navigation, forms, mobile layouts and search metadata. After deployment, we verify key pages on your domain.",
    "Launch checklist and handover",
  ],
];
const questions = [
  [
    "How much does website development cost in Madurai?",
    "A brochure website, an online store and a customer portal require different work. Send us your page list and key features so we can estimate design, development and any ongoing costs separately.",
  ],
  [
    "How long will the project take?",
    "We set milestones after reviewing the page count, content readiness and integrations. We’ll identify what we need from you before agreeing on a launch date.",
  ],
  [
    "Can I update products and content myself?",
    "Yes, if you need regular updates we can include a CMS or an admin dashboard. We’ll agree on which sections your team can edit and how publishing should work.",
  ],
  [
    "Can you rebuild a site without changing its domain?",
    "Yes. We can prepare the replacement on a staging site, plan redirects and coordinate the switch on your existing domain. We review DNS and email settings before making changes.",
  ],
  [
    "What SEO work is included?",
    "We can include descriptive page titles, structured headings, internal links and sitemap setup. We’ll list the agreed tasks in your proposal and scope ongoing SEO work separately.",
  ],
];

function Preview() {
  const [mode, setMode] = useState(0);
  const [project, setProject] = useState(0);
  const reduce = useReducedMotion();
  const works = ["Courtyard house", "Garden studio", "Coastal villa"];
  return (
    <section
      aria-label="Responsive website preview"
      className="min-w-0 rounded-[28px] border border-blue-100 bg-[#edf4ff] bg-[radial-gradient(#c3d7f7_1px,transparent_1px)] p-3 [background-size:18px_18px] sm:p-6"
    >
      <div
        role="group"
        aria-label="Preview device"
        className="mx-auto mb-6 flex w-fit max-w-full gap-1 rounded-full border border-blue-100 bg-white p-1"
      >
        {modes.map(([name, Icon], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={mode === i}
            onClick={() => setMode(i)}
            className={
              "flex items-center gap-1.5 rounded-full px-2 py-2.5 text-xs font-semibold transition-colors sm:px-4 " +
              (mode === i
                ? "bg-[#0b1224] text-white"
                : "text-slate-600 hover:bg-blue-50")
            }
          >
            <Icon className="hidden sm:inline-flex" />
            {name}
          </button>
        ))}
      </div>
      <motion.div
        animate={{ maxWidth: modes[mode][2] }}
        initial={false}
        transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-blue-950/15"
      >
        <div className="flex items-center gap-1 border-b border-slate-100 px-3 py-2">
          {[1, 2, 3].map((n) => (
            <span key={n} className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          ))}
          <span className="ml-2 flex-1 rounded bg-slate-100 py-1 text-center text-[10px] text-slate-600">
            atelier.example
          </span>
        </div>
        <div className="flex items-center justify-between p-4 text-xs">
          <strong className="tracking-[.15em]">ATELIER</strong>
          <span className="text-[10px] text-slate-500">Portfolio</span>
        </div>
        <div
          className={
            "grid items-center gap-4 px-4 pb-4 " +
            (mode === 0 ? "grid-cols-[.9fr_1.1fr]" : "")
          }
        >
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-widest text-slate-500">
              Architecture
            </p>
            <p
              className="my-3 font-serif text-[clamp(1rem,4vw,1.65rem)] leading-none tracking-tight [overflow-wrap:anywhere]"
              aria-live="polite"
            >
              {works[project]}
            </p>
            <button
              type="button"
              onClick={() => setProject((project + 1) % works.length)}
              className="inline-flex flex-wrap items-center gap-2 border-b border-current py-1 text-xs font-semibold"
            >
              Next project <ArrowRightOutlined />
            </button>
          </div>
          <motion.div
            key={project}
            initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 0.45 }}
            aria-hidden="true"
            className={
              "relative overflow-hidden rounded-lg " +
              (mode === 0 ? "h-40 sm:h-56" : mode === 1 ? "h-40" : "h-52")
            }
            style={{ background: ["#a1c4e2", "#abbfb2", "#efbca1"][project] }}
          >
            <div className="absolute right-[12%] top-[9%] h-12 w-12 rounded-full bg-[#fff6d9]" />
            <div className="absolute inset-x-0 bottom-0 h-[20%] bg-[#d4c7af]" />
            <div
              className="absolute bottom-[14%] left-[8%] h-[52%] w-[85%] bg-[#fff9e9] shadow-lg"
              style={{ transform: project === 1 ? "scaleX(-1)" : undefined }}
            >
              <div className="absolute inset-y-0 left-0 w-1/3 bg-[#d3bda2] [clip-path:polygon(0_0,100%_27%,100%_100%,0_100%)]" />
              <div className="absolute bottom-0 right-[10%] h-[74%] w-[57%] rounded-t-full bg-gradient-to-br from-[#152f46] to-[#59707e]" />
              <div className="absolute bottom-0 right-[37%] h-[74%] w-0.5 bg-[#c9b595]" />
            </div>
            {project !== 1 && (
              <div className="absolute bottom-[61%] left-[8%] h-[19%] w-[39%] bg-[#fff9e9] shadow-[inset_10px_0_0_#dccbb7]" />
            )}
            <div className="absolute bottom-[12%] left-[4%] h-[42%] w-[14%] rounded-t-full bg-[#29483f]" />
            <div className="absolute bottom-0 right-0 h-[10%] w-3/4 skew-x-[-35deg] bg-[#609db3]" />
          </motion.div>
        </div>
      </motion.div>
      <p className="mt-6 text-center text-xs font-medium leading-5 text-slate-600">
        Sample portfolio · Switch layouts or try “Next project”.
      </p>
    </section>
  );
}

function BuildStory() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const angle = useTransform(scrollYProgress, [0, 1], [30, 0]);
  const spread = useTransform(scrollYProgress, [0, 1], [85, 0]);
  const topLayer = useTransform(scrollYProgress, [0, 1], [-75, 0]);
  return (
    <section className="bg-[#0b1224] py-16 text-white lg:py-24">
      <div className={shell + " grid items-start gap-12 lg:grid-cols-2"}>
        <div className="lg:sticky lg:top-28">
          <h2 className={heading}>
            How your website
            <br />
            <span className="text-blue-300">comes together.</span>
          </h2>
          <div
            aria-hidden="true"
            className="relative mt-10 hidden h-80 max-w-[420px] [perspective:850px] lg:block"
          >
            <motion.div
              className="absolute inset-x-4 top-20 h-44 [transform-style:preserve-3d]"
              style={reduce ? {} : { rotateX: angle }}
            >
              <motion.div
                style={reduce ? {} : { y: spread }}
                className="absolute inset-0 rounded-2xl border border-blue-300/40 bg-[#18417e] p-5 font-mono text-sm text-blue-100"
              >
                <CodeOutlined /> &nbsp; HTML · CSS · JavaScript
              </motion.div>
              <div className="absolute inset-0 grid grid-cols-2 gap-3 rounded-2xl border border-blue-200/60 bg-[#336bd3] p-5">
                <div className="rounded-lg border border-dashed border-white/70" />
                <div className="rounded-lg border border-dashed border-white/70" />
              </div>
              <motion.div
                style={reduce ? {} : { y: topLayer }}
                className="absolute inset-0 rounded-2xl bg-white p-5 text-[#0b1224] shadow-xl"
              >
                <div className="mb-5 flex items-center justify-between text-xs font-bold">
                  ATELIER <span className="h-2 w-20 rounded-full bg-blue-100" />
                </div>
                <div className="flex items-center justify-between gap-5">
                  <span className="font-serif text-3xl">
                    Courtyard
                    <br />
                    house
                  </span>
                  <span className="h-24 w-1/2 rounded-t-full bg-gradient-to-tr from-[#31577b] to-[#b7d7fc]" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
        <div ref={ref}>
          {steps.map(([name, text, result], i) => (
            <motion.article
              key={name}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="border-t border-white/20 py-8 lg:py-12"
            >
              <p className="mb-4 font-mono text-xs tracking-wider text-blue-300">
                0{i + 1} / 04
              </p>
              <h3 className="text-2xl font-bold tracking-tight">{name}</h3>
              <p className="my-4 leading-7 text-slate-300">{text}</p>
              <div className="flex items-center gap-2 text-sm font-semibold">
                <CheckOutlined className="text-blue-300" />
                {result}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function WebDevelopment() {
  useSeo();
  const reduce = useReducedMotion();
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
            <span aria-current="page">Web Development</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="min-w-0">
              <Label>Gfornex Technologies</Label>
              <h1 className="text-[clamp(2.3rem,5.65vw,5.6rem)] font-extrabold leading-[1.03] tracking-[-.065em]">
                {["Web", "development", "company in Madurai."].map(
                  (line, i) => (
                    <span
                      key={line}
                      className={
                        "block overflow-hidden pb-[.11em] " + (i ? blue : "")
                      }
                    >
                      <motion.span
                        className="block"
                        initial={reduce ? false : { opacity: 0, y: "80%" }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: i * 0.1 }}
                      >
                        {line}{" "}
                      </motion.span>
                    </span>
                  ),
                )}
              </h1>
              <p className={body + " my-7 max-w-lg"}>
                We build business websites, online stores and web applications
                that help customers explore your work, place an order or get in
                touch from any device.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Contact>Discuss your website</Contact>
                <a
                  className="text-sm font-bold hover:text-blue-700"
                  href="#web-services"
                >
                  Explore services ↓
                </a>
              </div>
            </div>
            <Preview />
          </div>
        </div>
        <section
          id="web-services"
          className="scroll-mt-24 bg-[#f4f8ff] py-16 lg:py-24"
        >
          <div className={shell}>
            <Label>Web development services</Label>
            <h2 className={heading}>
              What do you want
              <br />
              <span className={blue}>your site to do?</span>
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {offerings.map(([Icon, name, text, link, slug], i) => (
                <motion.article
                  key={name}
                  initial={reduce ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                  viewport={{ once: true, amount: 0.15 }}
                  className="flex flex-col rounded-3xl border border-blue-100 bg-white p-6 sm:p-8"
                >
                  <Icon className="mb-5 self-start rounded-xl bg-blue-50 p-3 text-2xl text-blue-700" />
                  <h3 className="text-2xl font-bold tracking-tight">{name}</h3>
                  <p className="mb-6 mt-3 leading-7 text-slate-600">{text}</p>
                  <Link
                    className="mt-auto inline-flex items-center gap-2 self-start text-sm font-bold text-blue-700 hover:underline"
                    to={"/services/" + slug}
                  >
                    {link}
                    <ArrowRightOutlined />
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
        <BuildStory />
        <section
          className={
            shell +
            " grid items-start gap-10 py-16 lg:grid-cols-[.8fr_1.2fr] lg:py-24"
          }
        >
          <div>
            <Label>Website FAQs</Label>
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
        <section className="bg-blue-50 py-16 text-center lg:py-24">
          <div className={shell}>
            <h2 className={heading}>
              Planning a new site
              <br />
              <span className={blue}>or a redesign?</span>
            </h2>
            <p className={body + " mx-auto my-6 max-w-lg"}>
              Share your current URL or a short list of what your customers
              need. We’ll help you plan the pages and features for launch.
            </p>
            <Contact>Start a conversation</Contact>
          </div>
        </section>
      </div>
    </ConfigProvider>
  );
}
