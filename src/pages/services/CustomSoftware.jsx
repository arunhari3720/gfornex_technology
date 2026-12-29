
import React, {
  useEffect,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import { Collapse, ConfigProvider, theme } from "antd";
import {
  ArrowRightOutlined,
  ArrowDownOutlined,
  AppstoreOutlined,
  ApiOutlined,
  ApartmentOutlined,
  BarChartOutlined,
  CheckCircleOutlined,
  CloudOutlined,
  CodeOutlined,
  DatabaseOutlined,
  LockOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  SettingOutlined,
  BellOutlined,
  SearchOutlined,
  LoadingOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
  useInView,
  useSpring,
  useMotionValue,
} from "motion/react";

const typography = {
  hero: "text-[color:var(--cs-navy)] text-[clamp(2.15rem,5.25vw,5.2rem)] font-extrabold leading-[0.99] tracking-[-0.065em]",
  heading:
    "text-[clamp(2rem,4vw,3.6rem)] font-extrabold leading-[1.08] tracking-[-0.045em]",
  subheading:
    "text-[clamp(1.22rem,2vw,1.7rem)] font-bold leading-tight tracking-[-0.025em]",
  paragraph: "text-base leading-[1.75] text-[color:var(--cs-muted)]",
  kicker: "text-[10px] font-bold tracking-[0.15em] text-[color:var(--cs-accent)]",
};
const canonical = "https://gfornex.com/services/custom-software";
const title = "Custom Software Development Company in Madurai | Gfornex";
const description =
  "Gfornex Technologies develops custom business software in Madurai, including dashboards, workflow automation, API integrations and business management systems.";

function usePageMetadata() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    const undo = [];
    function setAttribute(selector, tag, identifying, attr, value) {
      let el = document.head.querySelector(selector);
      const created = !el;
      if (created) {
        el = document.createElement(tag);
        Object.entries(identifying).forEach(([k, v]) => el.setAttribute(k, v));
        document.head.appendChild(el);
      }
      const previous = el.getAttribute(attr);
      el.setAttribute(attr, value);
      undo.push(() => {
        if (created) el.remove();
        else if (previous === null) el.removeAttribute(attr);
        else el.setAttribute(attr, previous);
      });
    }
    setAttribute(
      'meta[name="description"]',
      "meta",
      { name: "description" },
      "content",
      description,
    );
    setAttribute(
      'link[rel="canonical"]',
      "link",
      { rel: "canonical" },
      "href",
      canonical,
    );
    for (const [key, value] of Object.entries({
      "og:title": title,
      "og:description": description,
      "og:url": canonical,
    })) {
      setAttribute(
        'meta[property="' + key + '"]',
        "meta",
        { property: key },
        "content",
        value,
      );
    }
    const schema = document.createElement("script");
    schema.id = "gfornex-custom-software-schema";
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: "Custom Software Development",
          serviceType: "Custom software development and workflow automation",
          url: canonical,
          description,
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
              name: "Custom Software",
              item: canonical,
            },
          ],
        },
      ],
    });
    document.head.appendChild(schema);
    return () => {
      schema.remove();
      undo.reverse().forEach((fn) => fn());
      document.title = previousTitle;
    };
  }, []);
}

const chapters = [
  {
    name: "Connect",
    heading: "Bring your business into one workspace.",
    body: "Connect operations, customers, orders and information to a purposeful internal system. Give your team a reliable place to find the information they need.",
    points: [
      "Centralized business information",
      "Role-based access and organized records",
      "Clear views of daily operations",
    ],
    icon: DatabaseOutlined,
    mode: "workspace",
  },
  {
    name: "Automate",
    heading: "Let routine work happen in the background.",
    body: "Identify repetitive tasks and replace suitable manual steps with reliable, traceable workflows. Integrate existing services where their APIs allow it.",
    points: [
      "Process and approval workflows",
      "API integrations and notifications",
      "Fewer repetitive steps",
    ],
    icon: ThunderboltOutlined,
    mode: "workflow",
  },
  {
    name: "Understand",
    heading: "Turn information into better decisions.",
    body: "Give the right people a clear picture of what is happening through practical reports, meaningful status views and dashboards tailored to their responsibilities.",
    points: [
      "Operational dashboards and reports",
      "Useful status and activity views",
      "Better visibility across teams",
    ],
    icon: BarChartOutlined,
    mode: "reports",
  },
];

const solutions = [
  {
    title: "Business management systems",
    copy: "Manage records, orders, staff and operations in a workspace designed around your requirements.",
    icon: AppstoreOutlined,
    type: "workspace",
  },
  {
    title: "Workflow automation",
    copy: "Connect approvals, scheduled tasks and notifications to reduce unnecessary manual work.",
    icon: ThunderboltOutlined,
    type: "workflow",
  },
  {
    title: "CRM & internal dashboards",
    copy: "Organize customer information, enquiries and business activity into accessible views.",
    icon: TeamOutlined,
    type: "reports",
  },
  {
    title: "API & system integration",
    copy: "Connect supported services through reliable interfaces and suitable authentication.",
    icon: ApiOutlined,
    type: "integration",
  },
];
const stages = [
  {
    heading: "Discover the workflow",
    description:
      "Map the real business process, users, pain points and existing systems.",
    icon: ApartmentOutlined,
  },
  {
    heading: "Design the solution",
    description:
      "Define modules, permissions, data relationships and an achievable feature scope.",
    icon: CodeOutlined,
  },
  {
    heading: "Build & validate",
    description:
      "Develop incrementally, test key journeys and review with the people who will use the system.",
    icon: SettingOutlined,
  },
  {
    heading: "Launch & improve",
    description:
      "Deploy the agreed solution, document its operation and plan future improvements.",
    icon: CloudOutlined,
  },
];
const faqs = [
  [
    "What is custom software development?",
    "Custom software is designed around a specific business workflow instead of requiring your business to fit a generic product. It can include internal dashboards, customer management systems, approvals, automation and integrations.",
  ],
  [
    "Can you automate my existing business process?",
    "Yes, where the existing tools and workflow support the required automation. We first review the process and available integrations before deciding what can be automated safely.",
  ],
  [
    "How much does custom software development cost in Madurai?",
    "Cost depends on features, user roles, integrations, data migration, complexity and support needs. Gfornex can prepare a scoped proposal after discussing your requirements.",
  ],
  [
    "Can I add new features later?",
    "We plan for maintainability and modular expansion. Additional features can be scoped and added as your requirements evolve.",
  ],
  [
    "Can my existing system be integrated?",
    "We assess your existing software, API documentation, authentication and data requirements before estimating integration work.",
  ],
];

function useDesktopMotion() {
  const reduced = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop && !reduced;
}

function Reveal({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function MaskLine({ children, delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <span className="cs-mask">
      <motion.span
        initial={reduced ? false : { y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* All names and figures below are made-up sample data for the mock UI. */
const menus = {
  workspace: ["Overview", "Orders", "Customers", "Settings"],
  workflow: ["Workflows", "Approvals", "Activity", "Settings"],
  reports: ["Reports", "Sales", "Customers", "Settings"],
  integration: ["Connections", "API keys", "Logs", "Settings"],
};
const menuIcons = [
  AppstoreOutlined,
  ApartmentOutlined,
  DatabaseOutlined,
  SettingOutlined,
];
const orders = [
  ["AK", "Arun Kumar", "#1042", "₹12,400", "New"],
  ["PS", "Priya S.", "#1041", "₹8,950", "In progress"],
  ["MR", "Mohamed R.", "#1040", "₹21,300", "Complete"],
  ["DV", "Divya V.", "#1039", "₹5,600", "Complete"],
];
const pillClass = {
  New: "",
  "In progress": " cs-warn",
  Complete: " cs-done",
};

function useTick(active, ms) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setTick((t) => t + 1), ms);
    return () => window.clearInterval(id);
  }, [active, ms]);
  return tick;
}

function Head({ small, title, badge }) {
  return (
    <div className="cs-screen-head">
      <div>
        <small>{small}</small>
        <strong>{title}</strong>
      </div>
      <span className="cs-status">{badge}</span>
    </div>
  );
}

function WorkspaceScreen({ tick }) {
  const shift = tick % orders.length;
  const rows = [...orders.slice(shift), ...orders.slice(0, shift)].slice(0, 3);
  return (
    <>
      <Head small="Operations" title="Business overview" badge="Today" />
      <div className="cs-widget-row">
        {[
          [TeamOutlined, "Customers", "248", "+12", [30, 45, 40, 60, 72]],
          [ShoppingCartOutlined, "Orders", "36", "+5", [50, 35, 62, 55, 80]],
          [CheckCircleOutlined, "Tasks", "14", "3 due", [70, 55, 60, 40, 35]],
        ].map(([Icon, label, value, delta, bars]) => (
          <div key={label}>
            <span className="cs-widget-label">
              <Icon /> {label}
            </span>
            <strong>{value}</strong>
            <div className="cs-widget-foot">
              <em>{delta}</em>
              <span className="cs-spark">
                {bars.map((h, i) => (
                  <i key={i} style={{ height: h + "%" }} />
                ))}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="cs-table">
        <div className="cs-table-heading">
          <strong>Recent orders</strong>
          <span>Status</span>
        </div>
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map(([initials, name, id, amount, status]) => (
            <motion.div
              layout
              key={id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
            >
              <span className="cs-person">
                <b>{initials}</b>
                <span>
                  {name}
                  <small>
                    {id} · {amount}
                  </small>
                </span>
              </span>
              <span className={"cs-pill" + pillClass[status]}>{status}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}

function WorkflowScreen({ tick }) {
  const steps = [
    [ThunderboltOutlined, "New enquiry received", "Website form"],
    [TeamOutlined, "Assign to team", "Sales · Priya S."],
    [CheckCircleOutlined, "Review and approve", "Manager"],
    [ApiOutlined, "Notify and update", "Email + CRM"],
  ];
  const current = tick % (steps.length + 1);
  return (
    <>
      <Head
        small="Automation"
        title="Enquiry approval"
        badge={current === steps.length ? "Completed" : "Running"}
      />
      <div className="cs-workflow">
        {steps.map(([Icon, label, meta], i) => {
          const state =
            i < current ? "Done" : i === current ? "Running" : "Queued";
          return (
            <React.Fragment key={label}>
              <div className={"cs-step cs-step-" + state.toLowerCase()}>
                <span className="cs-node">
                  <Icon />
                </span>
                <span>
                  <strong>{label}</strong>
                  <small>{meta}</small>
                </span>
                <span className="cs-step-indicator">
                  {state === "Running" && <LoadingOutlined spin />} {state}
                </span>
              </div>
              {i < steps.length - 1 && (
                <span
                  className={
                    "cs-connector" + (i < current ? " cs-connector-on" : "")
                  }
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
}

function ReportsScreen() {
  const reduced = useReducedMotion();
  const line = "M0 82 L45 66 L90 72 L135 48 L180 55 L225 28 L270 18";
  return (
    <>
      <Head small="Reporting" title="Monthly enquiries" badge="Last 7 months" />
      <div className="cs-metric">
        <strong>184</strong>
        <em>▲ 18% vs last month</em>
      </div>
      <svg className="cs-chart" viewBox="-4 0 278 100" aria-hidden="true">
        {[20, 45, 70, 95].map((y) => (
          <line key={y} x1="0" x2="270" y1={y} y2={y} className="cs-gridline" />
        ))}
        <motion.path
          d={line + " L270 95 L0 95 Z"}
          className="cs-area"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        />
        <motion.path
          d={line}
          className="cs-line"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        <circle cx="270" cy="18" r="3.5" className="cs-dot" />
      </svg>
      <div className="cs-axis" aria-hidden="true">
        {["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div className="cs-table">
        {[
          ["Website", 62],
          ["Phone", 26],
          ["Referral", 12],
        ].map(([label, value]) => (
          <div key={label}>
            <span className="cs-source">{label}</span>
            <span className="cs-bar">
              <motion.i
                initial={reduced ? false : { width: 0 }}
                whileInView={{ width: value + "%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.3 }}
                style={reduced ? { width: value + "%" } : undefined}
              />
            </span>
            <span>{value}%</span>
          </div>
        ))}
      </div>
    </>
  );
}

function IntegrationScreen({ tick }) {
  const services = [
    [DatabaseOutlined, "Business database", "12 ms"],
    [ApiOutlined, "Payment gateway", "148 ms"],
    [CloudOutlined, "Email service", "96 ms"],
  ];
  const logs = [
    "200  GET /api/orders",
    "201  POST /api/enquiry",
    "200  PUT /api/customer/248",
    "200  POST /api/notify",
  ];
  return (
    <>
      <Head
        small="System connections"
        title="Connected services"
        badge="All healthy"
      />
      <div className="cs-services">
        {services.map(([Icon, label, ms]) => (
          <div key={label}>
            <span className="cs-node">
              <Icon />
            </span>
            <span>
              <strong>{label}</strong>
              <small>
                <i className="cs-online" /> Connected · {ms}
              </small>
            </span>
            <span className="cs-switch" />
          </div>
        ))}
      </div>
      <div className="cs-log">
        {[0, 1, 2].map((i) => {
          const n = tick + i;
          return (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {logs[n % logs.length]}
            </motion.div>
          );
        })}
      </div>
    </>
  );
}

const screens = {
  workspace: WorkspaceScreen,
  workflow: WorkflowScreen,
  reports: ReportsScreen,
  integration: IntegrationScreen,
};

function Preview({ mode = "workspace", compact = false }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { amount: 0.3 });
  /* Live updates run only while the mock is on screen. */
  const tick = useTick(inView && !reduced, mode === "workspace" ? 3000 : 1400);
  const Screen = screens[mode];
  return (
    <div
      ref={ref}
      className={"cs-preview " + (compact ? "cs-preview-compact" : "")}
      role="img"
      aria-label="Illustrative software interface with sample data"
    >
      <div className="cs-preview-top" aria-hidden="true">
        <span className="cs-preview-brand">
          <span className="cs-preview-logo">
            <CodeOutlined />
          </span>
          GFORNEX <small>WORKSPACE</small>
        </span>
        <span className="cs-search">
          <SearchOutlined /> Search…
        </span>
        <span className="cs-preview-user">
          <span className="cs-demo-label">Sample data</span>
          <span className="cs-bell">
            <BellOutlined />
          </span>
          <b>GF</b>
        </span>
      </div>
      <div className="cs-preview-body" aria-hidden="true">
        <div className="cs-side">
          {menus[mode].map((x, i) => (
            <div key={x} className={i === 0 ? "cs-side-active" : ""}>
              {React.createElement(menuIcons[i])}
              <span>{x}</span>
              {i === 1 && <em>{mode === "integration" ? 2 : 4}</em>}
            </div>
          ))}
          <div className="cs-side-user">
            <i className="cs-online" />
            <span>Admin</span>
          </div>
        </div>
        <div className="cs-screen">
          <Screen tick={tick} />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.92]);
  const radius = useTransform(scrollYProgress, [0, 0.8], [18, 44]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(mouseX, { stiffness: 140, damping: 18 });
  const rotateX = useSpring(mouseY, { stiffness: 140, damping: 18 });
  const tilt = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - r.left) / r.width - 0.5) * 7);
    mouseY.set(-((e.clientY - r.top) / r.height - 0.5) * 7);
  };
  const untilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };
  const [word, setWord] = useState(0);
  const words = ["workflows", "operations", "ideas"];
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(
      () => setWord((x) => (x + 1) % words.length),
      2600,
    );
    return () => window.clearInterval(timer);
  }, [reduced]);
  return (
    <section ref={ref} className="cs-hero">
      <div className="cs-shell">
        <div className="cs-topbar">
        <nav aria-label="Breadcrumb" className="cs-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/services">Services</Link>
          <span>/</span>
          <span aria-current="page">Custom Software</span>
        </nav>
        </div>
        <div className="cs-hero-grid">
          <div>
            <div className={"cs-kicker " + typography.kicker}>
              <span /> GFORNEX TECHNOLOGIES · MADURAI
            </div>
            <h1 className={typography.hero}>
              <MaskLine>Custom software</MaskLine>
              <MaskLine delay={0.12}>
                <span className="text-[#397ee9]">development</span>
              </MaskLine>
              <MaskLine delay={0.24}>
                <span className="text-[#397ee9]">in Madurai.</span>
              </MaskLine>
            </h1>
            <p className="cs-hero-sub text-[color:var(--cs-navy)] text-[clamp(1.14rem,2vw,1.35rem)] font-semibold leading-relaxed">
              We build business systems that simplify your{" "}
              <span className="cs-roll text-[color:var(--cs-accent)]" aria-hidden="true">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[word]}
                    initial={reduced ? false : { y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduced ? undefined : { y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {words[word]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="sr-only">workflows, operations and ideas</span>.
            </p>
            <p className={"cs-body-copy " + typography.paragraph}>
              Custom software, CRM dashboards, workflow automation and system
              integrations, built around the way your business works.
            </p>
            <div className="cs-actions">
              <Link
                to="/contact"
                className="cs-btn cs-btn-primary text-sm font-semibold rounded-full"
              >
                Discuss your project <ArrowRightOutlined />
              </Link>
              <a
                href="#cs-solutions"
                className="cs-btn cs-btn-outline text-sm font-semibold rounded-full"
              >
                Explore solutions <ArrowDownOutlined />
              </a>
            </div>
          </div>
          <motion.div
            className="cs-hero-visual"
            style={reduced ? {} : { y, scale, borderRadius: radius }}
          >
            <div className="cs-hero-grid-pattern" aria-hidden="true" />
            <div className="cs-visual-top">
              <span>
                <span className="cs-live-dot" /> Business software
              </span>
              <CodeOutlined />
            </div>
            <motion.div
              onPointerMove={tilt}
              onPointerLeave={untilt}
              style={{ rotateX, rotateY, transformPerspective: 900 }}
              initial={reduced ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
            >
              <Preview />
            </motion.div>
            <div className="cs-visual-foot">
              <span>
                <LockOutlined /> Access control
              </span>
              <span>
                <ApiOutlined /> Connected systems
              </span>
              <span>
                <ThunderboltOutlined /> Automation
              </span>
            </div>
          </motion.div>
        </div>
        <div className="cs-hero-bottom">
          <span>Designed for real business workflows.</span>
          <a href="#cs-story">
            Discover our approach <ArrowDownOutlined />
          </a>
        </div>
      </div>
    </section>
  );
}

function Story() {
  const enabled = useDesktopMotion();
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    if (!enabled) {
      setActive(0);
      return;
    }
    let ticking = false;
    const update = () => {
      ticking = false;
      let best = 0,
        distance = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - window.innerHeight / 2);
        if (d < distance) {
          best = i;
          distance = d;
        }
      });
      setActive(best);
    };
    const handler = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, [enabled]);
  return (
    <section id="cs-story" className="cs-story cs-shell">
      <Reveal className="cs-section-head">
        <div className={"cs-kicker " + typography.kicker}>
          <span /> SOFTWARE THAT FITS
        </div>
        <h2 className={typography.heading}>
          From fragmented work
          <br />
          to a connected business.
        </h2>
        <p className={typography.paragraph}>
          Three ways a purpose-built digital system can help your team work more
          effectively.
        </p>
      </Reveal>
      <div className={"cs-story-grid" + (!enabled ? " cs-story-static" : "")}>
        {enabled && (
          <div className="cs-sticky-wrap">
            <div className="cs-sticky">
              <div className="cs-story-tabs">
                {chapters.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-current={active === i ? "step" : undefined}
                    onClick={() =>
                      refs.current[i]?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      })
                    }
                  >
                    {active === i && (
                      <motion.span
                        layoutId="cs-tab-pill"
                        className="cs-tab-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                >
                  <Preview mode={chapters[active].mode} />
                </motion.div>
              </AnimatePresence>
              <div className="cs-story-dots">
                {chapters.map((c, i) => (
                  <span
                    key={c.name}
                    className={active === i ? "cs-current" : ""}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <div>
          {chapters.map((c, i) => (
            <div
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="cs-chapter"
              key={c.name}
            >
              <Reveal>
                <div className="cs-chapter-icon">
                  <c.icon />
                </div>
                <h3 className="text-[clamp(1.65rem,3vw,2.35rem)] font-bold leading-tight tracking-[-0.035em]">
                  {c.heading}
                </h3>
                <p className={typography.paragraph}>{c.body}</p>
                <ul>
                  {c.points.map((p, n) => (
                    <motion.li
                      key={p}
                      initial={{ opacity: 0, x: -14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + n * 0.1 }}
                    >
                      <CheckCircleOutlined />
                      {p}
                    </motion.li>
                  ))}
                </ul>
                {!enabled && (
                  <div className="cs-chapter-preview">
                    <Preview mode={c.mode} />
                  </div>
                )}
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  const enabled = useDesktopMotion();
  const wrapper = useRef(null);
  const viewport = useRef(null);
  const rail = useRef(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({
    target: wrapper,
    offset: ["start start", "end end"],
  });
  const translated = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  useEffect(() => {
    if (!enabled || !rail.current || !viewport.current) {
      setDistance(0);
      return;
    }
    const calc = () =>
      setDistance(
        Math.max(0, rail.current.scrollWidth - viewport.current.clientWidth),
      );
    const ro = new ResizeObserver(calc);
    ro.observe(rail.current);
    ro.observe(viewport.current);
    calc();
    return () => ro.disconnect();
  }, [enabled]);
  return (
    <section id="cs-solutions" className="cs-solutions">
      <div className="cs-shell">
        <Reveal className="cs-section-head">
          <div className={"cs-kicker " + typography.kicker}>
            <span /> WHAT WE BUILD
          </div>
          <h2 className={typography.heading}>
            Solutions for the way
            <br />
            you actually work.
          </h2>
          <p className={typography.paragraph}>
            Explore a few familiar business needs. Your system is scoped around
            your actual operations.
          </p>
        </Reveal>
      </div>
      <div
        ref={wrapper}
        className={"cs-gallery " + (enabled ? "cs-gallery-enabled" : "")}
        style={
          enabled ? { height: "calc(100vh + " + distance + "px)" } : undefined
        }
      >
        <div className="cs-gallery-pinned">
          <div className="cs-shell">
            <div className="cs-gallery-caption">
              <span>Custom software capabilities</span>
              {enabled && (
                <span>
                  Scroll to explore <ArrowDownOutlined />
                </span>
              )}
            </div>
            <div ref={viewport} className="cs-gallery-viewport">
              <motion.div
                ref={rail}
                className="cs-rail"
                style={enabled ? { x: translated } : undefined}
              >
                {solutions.map((item, i) => (
                  <article className="cs-solution-card" key={item.title}>
                    <div className="cs-solution-art">
                      <Preview mode={item.type} compact />
                    </div>
                    <div className="cs-solution-content">
                      <item.icon />
                      <h3 className={typography.subheading}>{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[color:var(--cs-muted)]">
                        {item.copy}
                      </p>
                    </div>
                  </article>
                ))}
              </motion.div>
            </div>
            {enabled && (
              <div className="cs-rail-progress">
                <motion.div style={{ scaleX: scrollYProgress }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const enabled = useDesktopMotion();
  return (
    <section className="cs-process cs-shell">
      <div className="cs-process-grid">
        <div
          className={
            enabled ? "cs-process-intro cs-process-sticky" : "cs-process-intro"
          }
        >
          <Reveal>
            <div className={"cs-kicker " + typography.kicker}>
              <span /> OUR APPROACH
            </div>
            <h2 className={typography.heading}>
              From a problem
              <br />
              to a practical
              <br />
              solution.
            </h2>
            <p className={typography.paragraph}>
              Clear scope. Thoughtful architecture. Reliable delivery.
            </p>
            <Link
              to="/process"
              className="cs-inline-link text-sm font-semibold text-[color:var(--cs-accent)]"
            >
              Explore our process <ArrowRightOutlined />
            </Link>
          </Reveal>
        </div>
        <div className="cs-deck">
          {stages.map((stage, i) => (
            <div
              key={stage.heading}
              className={"cs-deck-card " + (enabled ? "cs-deck-sticky" : "")}
              style={enabled ? { top: 118 + i * 24 } : undefined}
            >
              <Reveal>
                <div className="cs-deck-top">
                  <span>0{i + 1}</span>
                  <stage.icon />
                </div>
                <h3 className={typography.subheading}>{stage.heading}</h3>
                <p className={typography.paragraph}>{stage.description}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Technology() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 1.03]);
  return (
    <section ref={ref} className="cs-tech">
      <div className="cs-shell cs-tech-grid">
        <Reveal>
          <div className={"cs-kicker " + typography.kicker}>
            <span /> BUILT TO EVOLVE
          </div>
          <h2 className={typography.heading + " text-[#0b1224]"}>
            Reliable foundations.
            <br />
            <span className="text-[#397ee9]">Room to grow.</span>
          </h2>
          <p className="text-base leading-relaxed text-slate-600">
            We choose technologies based on integration needs, expected usage,
            maintenance and your business goals.
          </p>
          <div className="cs-tools">
            {[
              "React",
              "Node.js",
              "Express",
              "MongoDB",
              "REST APIs",
              "Cloud services",
            ].map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </Reveal>
        <motion.div
          className="cs-architecture"
          style={reduced ? {} : { scale }}
        >
          <div className="cs-architecture-layer">
            <TeamOutlined />
            <div>
              <strong>Users & interfaces</strong>
              <small>Role-aware access</small>
            </div>
          </div>
          <span className="cs-architecture-line" />
          <div className="cs-architecture-layer cs-architecture-center">
            <CodeOutlined />
            <div>
              <strong>Application logic</strong>
              <small>Workflows & business rules</small>
            </div>
          </div>
          <span className="cs-architecture-line" />
          <div className="cs-architecture-bottom">
            <div className="cs-architecture-layer">
              <DatabaseOutlined />
              <div>
                <strong>Data</strong>
                <small>Structured storage</small>
              </div>
            </div>
            <div className="cs-architecture-layer">
              <ApiOutlined />
              <div>
                <strong>APIs</strong>
                <small>Integrations</small>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="cs-shell cs-closing">
      <Reveal>
        <div className={"cs-kicker " + typography.kicker}>
          <span /> GET STARTED
        </div>
        <h2 className={typography.heading}>Have a process worth improving?</h2>
        <p className={typography.paragraph}>
          Tell us what slows your team down. Let's explore the right software
          solution for your business.
        </p>
        <div className="cs-actions">
          <Link
            to="/contact"
            className="cs-btn cs-btn-primary text-sm font-semibold rounded-full"
          >
            Let's discuss your project <ArrowRightOutlined />
          </Link>
          <a
            className="cs-btn cs-btn-outline text-sm font-semibold rounded-full"
            href="tel:+917397052527"
          >
            +91 73970 52527
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default function CustomSoftware() {
  usePageMetadata();
  const { scrollYProgress } = useScroll();
  return (
    <ConfigProvider
      theme={{
        inherit: false,
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: "#275db9",
          colorBgContainer: "#ffffff",
          colorText: "#0b1224",
          colorTextSecondary: "#64748b",
          colorBorder: "#d8e1ed",
          borderRadius: 12,
          fontFamily: "inherit",
        },
        components: {
          Collapse: {
            headerBg: "#f5f8fc",
            contentBg: "#ffffff",
          },
        },
      }}
    >
      <div className="cs-page">
        <style>{styles}</style>
        <motion.div
          className="cs-progress"
          style={{ scaleX: scrollYProgress }}
          aria-hidden="true"
        />
        <Hero />
        <Story />
        <Solutions />
        <Process />
        <Technology />
        <section className="cs-shell cs-faq">
          <Reveal>
            <div className={"cs-kicker " + typography.kicker}>
              <span /> QUESTIONS ANSWERED
            </div>
            <h2 className={typography.heading}>Before we get started.</h2>
          </Reveal>
          <Collapse
            accordion
            items={faqs.map(([q, a], i) => ({
              key: String(i),
              label: (
                <h3 className="cs-question text-[15px] font-semibold leading-snug text-[color:var(--cs-navy)]">
                  {q}
                </h3>
              ),
              children: (
                <p className="cs-answer text-sm leading-relaxed text-[color:var(--cs-muted)]">
                  {a}
                </p>
              ),
            }))}
          />
        </section>
        <section className="cs-shell cs-related">
          <Reveal>
            <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight tracking-tight">
              Explore related services.
            </h2>
          </Reveal>
          <div>
            {[
              ["Web Development", "web-development"],
              ["Mobile App Development", "mobile-app-development"],
              ["UI/UX Design", "ui-ux-design"],
            ].map(([label, path]) => (
              <Link key={path} to={"/services/" + path}>
                {label}
                <ArrowRightOutlined />
              </Link>
            ))}
          </div>
        </section>
        <Closing />
      </div>
    </ConfigProvider>
  );
}

const styles = `
.cs-page{--cs-navy:#0b1224;--cs-muted:#52657d;--cs-line:#dce5ef;--cs-bg:#f3f7fc;--cs-page-bg:#fff;--cs-surface:#fff;--cs-soft:#f5f8fc;--cs-accent:#245bb5;--cs-accent-soft:#e9f1fc;--cs-ok:#2f6b4f;--cs-ok-soft:#e3f3e9;--cs-warn:#92600a;--cs-warn-soft:#fdf0d5;color:var(--cs-navy);background:var(--cs-page-bg);color-scheme:light;line-height:1.5;overflow-x:clip;font-family:inherit;transition:background-color .35s,color .35s}
.cs-page *{box-sizing:border-box}.cs-page a{text-decoration:none;color:inherit}
.cs-shell{max-width:1260px;padding-left:40px;padding-right:40px;margin:0 auto}
.cs-page h1,.cs-page h2,.cs-page h3,.cs-page p{margin:0}

.cs-page button:focus-visible,.cs-page a:focus-visible{outline:3px solid #4f93e3;outline-offset:4px}
.cs-kicker{display:flex;gap:9px;align-items:center;margin-bottom:18px}
.cs-kicker>span,.cs-live-dot{height:8px;width:8px;border-radius:50%;background:#397ee9;display:inline-block;flex:none}
.cs-breadcrumb{display:flex;flex-wrap:wrap;gap:12px;font-size:12px;color:#64748b;padding:22px 0 42px}.cs-breadcrumb a:hover{color:var(--cs-accent)}
.cs-hero{background:#fff;border-bottom:1px solid var(--cs-line)}
.cs-hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;padding:25px 0 76px;align-items:center}
.cs-mask{display:block;overflow:hidden;padding:.065em 0 .13em}.cs-mask>span{display:block}
.cs-hero-sub{margin-top:22px!important}
.cs-roll{display:inline-grid;vertical-align:bottom;overflow:hidden;min-width:6.6em;line-height:1.4}.cs-roll>span{grid-area:1/1;white-space:nowrap}
.cs-body-copy{margin-top:12px!important;max-width:520px}
.cs-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.cs-btn{display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:50px;padding:12px 20px;border:1px solid var(--cs-navy);transition:background .22s,color .22s,transform .16s}
.cs-page .cs-btn-primary{background:var(--cs-navy);color:var(--cs-page-bg)}.cs-page .cs-btn-primary:hover{background:transparent;color:var(--cs-navy)}.cs-btn-outline{background:transparent;color:var(--cs-navy)}.cs-page .cs-btn-outline:hover{background:var(--cs-navy);color:var(--cs-page-bg)}.cs-btn:active{transform:scale(.97)}
.cs-hero-visual{background:#edf4ff;border:1px solid #d2e1fa;padding:24px;color:var(--cs-navy);position:relative;overflow:hidden;isolation:isolate;box-shadow:0 28px 55px #245bb51c;will-change:transform}
.cs-hero-grid-pattern{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0%,#d5e6ff 0%,transparent 70%),linear-gradient(#397ee914 1px,transparent 1px),linear-gradient(90deg,#397ee914 1px,transparent 1px);background-size:auto,26px 26px,26px 26px;z-index:-1}
.cs-visual-top,.cs-visual-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:#354e76}.cs-visual-top{margin-bottom:20px}.cs-visual-foot{margin-top:22px;flex-wrap:wrap}.cs-visual-foot span{display:flex;align-items:center;gap:6px}.cs-visual-top .cs-live-dot{background:#397ee9}
.cs-preview{background:var(--cs-surface);border-radius:12px;border:1px solid var(--cs-line);color:var(--cs-navy);overflow:hidden;min-width:0;box-shadow:0 12px 32px #06102426;text-align:left}
.cs-preview small{display:block;font-size:8px;color:var(--cs-muted);font-weight:500}
.cs-preview-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;border-bottom:1px solid var(--cs-line);min-height:44px}
.cs-preview-brand{font-size:10px;font-weight:800;display:flex;align-items:center;gap:4px;white-space:nowrap}.cs-preview .cs-preview-brand small{display:inline}
.cs-preview-logo{display:inline-grid;place-items:center;width:23px;height:23px;background:var(--cs-accent);color:#fff;border-radius:6px}
.cs-search{flex:1;max-width:150px;display:flex;gap:6px;align-items:center;font-size:9px;color:var(--cs-muted);background:var(--cs-soft);border:1px solid var(--cs-line);border-radius:7px;padding:4px 8px}
.cs-preview-user{display:flex;align-items:center;gap:8px}.cs-demo-label{font-size:8px;white-space:nowrap;color:var(--cs-muted);border:1px dashed var(--cs-line);border-radius:10px;padding:2px 6px}
.cs-bell{position:relative;font-size:12px}.cs-bell::after{content:"";position:absolute;top:1px;right:-1px;width:5px;height:5px;border-radius:50%;background:#ef5b5b}
.cs-preview-user b,.cs-person b{display:grid;place-items:center;width:23px;height:23px;border-radius:50%;background:var(--cs-accent-soft);color:var(--cs-accent);font-size:8px;flex:none}
.cs-preview-body{display:grid;grid-template-columns:104px minmax(0,1fr);height:318px}
.cs-side{display:flex;flex-direction:column;gap:2px;padding:10px 7px;background:var(--cs-soft);border-right:1px solid var(--cs-line)}
.cs-side>div{padding:7px 6px;display:flex;align-items:center;gap:6px;font-size:9.5px;color:var(--cs-muted);border-radius:6px;white-space:nowrap}
.cs-side .cs-side-active{background:var(--cs-accent-soft);color:var(--cs-accent);font-weight:700}
.cs-side em{margin-left:auto;font-style:normal;font-size:8px;background:var(--cs-accent);color:#fff;border-radius:8px;padding:0 5px}
.cs-side>.cs-side-user{margin-top:auto;border-top:1px solid var(--cs-line);border-radius:0}
.cs-online{display:inline-block;width:6px;height:6px;border-radius:50%;background:#35b777;flex:none}
.cs-screen{padding:12px;min-width:0;overflow:hidden}.cs-screen-head{display:flex;align-items:center;justify-content:space-between;gap:7px;margin-bottom:10px}.cs-screen-head strong{display:block;font-size:14px;line-height:1.3}
.cs-status,.cs-pill{font-size:8.5px;color:var(--cs-accent);background:var(--cs-accent-soft);padding:3px 7px;border-radius:12px;white-space:nowrap}.cs-done{color:var(--cs-ok);background:var(--cs-ok-soft)}.cs-warn{color:var(--cs-warn);background:var(--cs-warn-soft)}
.cs-widget-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.cs-widget-row>div{border:1px solid var(--cs-line);border-radius:8px;padding:7px;min-width:0}
.cs-widget-label{display:block;font-size:8px;color:var(--cs-muted);white-space:nowrap;overflow:hidden}.cs-widget-row strong{display:block;font-size:17px;line-height:1.4}
.cs-widget-foot{display:flex;justify-content:space-between;align-items:flex-end;gap:4px}.cs-widget-foot em{font-style:normal;font-size:8px;color:var(--cs-ok);white-space:nowrap}
.cs-spark{display:flex;align-items:flex-end;gap:2px;height:16px}.cs-spark i{width:3px;background:var(--cs-accent);border-radius:2px;opacity:.75}
.cs-table{position:relative;margin-top:9px;border:1px solid var(--cs-line);border-radius:8px;overflow:hidden;font-size:10px}.cs-table>div{padding:5px 8px;display:flex;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid var(--cs-line)}.cs-table>div:last-child{border:0}.cs-table>.cs-table-heading{background:var(--cs-soft);color:var(--cs-muted)}
.cs-person{display:flex;align-items:center;gap:7px;line-height:1.25;min-width:0}
.cs-workflow{display:grid}.cs-step,.cs-services>div{display:flex;align-items:center;gap:8px;background:var(--cs-soft);padding:6px 8px;border-radius:8px;border:1px solid var(--cs-line);transition:border-color .3s,opacity .3s}
.cs-step-running{border-color:var(--cs-accent);box-shadow:0 0 0 3px var(--cs-accent-soft)}.cs-step-queued{opacity:.55}.cs-step-done .cs-node{background:var(--cs-ok-soft);color:var(--cs-ok)}
.cs-node{display:grid;place-items:center;width:28px;height:28px;background:var(--cs-accent-soft);color:var(--cs-accent);border-radius:7px;flex:none}.cs-workflow strong,.cs-services strong{display:block;font-size:10.5px;line-height:1.3}
.cs-step-indicator{margin-left:auto;font-size:8px;color:var(--cs-muted);white-space:nowrap}.cs-connector{height:9px;border-left:2px solid var(--cs-line);margin-left:21px;transition:border-color .3s}.cs-connector-on{border-color:#35b777}
.cs-metric{display:flex;align-items:baseline;gap:8px}.cs-metric strong{font-size:19px}.cs-metric em{font-style:normal;font-size:9px;color:var(--cs-ok)}
.cs-chart{display:block;width:100%;height:92px}.cs-gridline{stroke:var(--cs-line);stroke-width:1}.cs-line{fill:none;stroke:var(--cs-accent);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.cs-area{fill:var(--cs-accent);fill-opacity:.12}.cs-dot{fill:var(--cs-accent)}
.cs-axis{display:flex;justify-content:space-between;font-size:8px;color:var(--cs-muted)}.cs-source{width:44px}.cs-bar{flex:1;height:5px;background:var(--cs-soft);border-radius:5px;overflow:hidden}.cs-bar i{display:block;height:100%;background:var(--cs-accent)}
.cs-services{display:grid;gap:6px}.cs-services small{display:flex;align-items:center;gap:4px}.cs-switch{margin-left:auto;width:24px;height:13px;border-radius:10px;background:#35b777;position:relative;flex:none}.cs-switch::after{content:"";position:absolute;right:2px;top:2px;width:9px;height:9px;border-radius:50%;background:#fff}
.cs-log{margin-top:8px;background:#edf8f4;color:#185d48;border:1px solid #cde7df;border-radius:8px;padding:7px 9px;font:9px/1.7 ui-monospace,monospace;white-space:pre;overflow:hidden}
.cs-hero-bottom{display:flex;justify-content:space-between;padding:15px 0 22px;border-top:1px solid var(--cs-line);font-size:12px;color:var(--cs-muted);gap:10px}.cs-hero-bottom a{display:flex;gap:10px;align-items:center;color:var(--cs-navy);font-weight:650}
.cs-section-head{padding-top:82px;margin-bottom:36px;max-width:800px}.cs-section-head p{margin-top:16px;max-width:620px}
.cs-story-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:58px}.cs-story-static{grid-template-columns:1fr}.cs-story-static .cs-chapter{min-height:0;max-width:800px;margin:auto;padding:36px 0}.cs-sticky{position:sticky;top:110px;padding:22px;background:linear-gradient(145deg,var(--cs-accent-soft),var(--cs-soft));border:1px solid var(--cs-line);border-radius:18px}.cs-story-tabs{display:flex;gap:8px;margin-bottom:16px}.cs-story-tabs button{position:relative;border:1px solid var(--cs-line);border-radius:20px;background:var(--cs-surface);color:var(--cs-muted);cursor:pointer;padding:8px 14px;font-size:12px;font-weight:600}.cs-story-tabs button[aria-current]{color:var(--cs-page-bg);border-color:var(--cs-navy)}.cs-story-tabs button>span{position:relative}.cs-story-tabs button>.cs-tab-pill{position:absolute;inset:-1px;border-radius:20px;background:var(--cs-navy)}.cs-story-dots{display:flex;justify-content:center;gap:7px;margin:22px 0 0}.cs-story-dots span{width:8px;height:8px;background:var(--cs-line);border-radius:20px;transition:width .2s}.cs-story-dots .cs-current{width:26px;background:var(--cs-accent)}
.cs-chapter{min-height:62vh;display:flex;align-items:center;padding:38px 0;border-top:1px solid var(--cs-line)}.cs-chapter-icon{background:var(--cs-accent-soft);border:1px solid var(--cs-line);color:var(--cs-accent);width:50px;height:50px;display:grid;place-items:center;border-radius:11px;font-size:24px;margin-bottom:22px}.cs-chapter h3{margin-bottom:13px}.cs-chapter ul{list-style:none;padding:0;margin:19px 0 0;display:grid;gap:11px}.cs-chapter li{font-size:14px;display:flex;align-items:center;gap:9px}.cs-chapter li .anticon{color:var(--cs-accent)}.cs-chapter-preview{margin-top:22px}
.cs-solutions{background:var(--cs-bg);margin-top:60px;border-block:1px solid var(--cs-line);padding-bottom:50px;scroll-margin-top:90px}.cs-gallery-pinned{padding:16px 0 30px}.cs-gallery-enabled .cs-gallery-pinned{position:sticky;top:95px}.cs-gallery-caption{display:flex;justify-content:space-between;gap:20px;font-size:12px;color:var(--cs-muted);margin-bottom:18px}.cs-gallery-viewport{overflow:hidden}.cs-rail{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.cs-gallery-enabled .cs-rail{display:flex;width:max-content;will-change:transform}.cs-gallery-enabled .cs-solution-card{width:clamp(340px,43vw,560px);flex:none}.cs-solution-card{background:var(--cs-surface);border:1px solid var(--cs-line);border-radius:16px;overflow:hidden;min-width:0;transition:border-color .25s,transform .25s,box-shadow .25s}.cs-solution-card:hover{border-color:var(--cs-accent);transform:translateY(-6px);box-shadow:0 18px 36px #06102426}.cs-solution-art{background:var(--cs-accent-soft);padding:22px 22px 0;overflow:hidden;height:236px}.cs-solution-art .cs-preview{transition:transform .35s;transform-origin:top center}.cs-solution-card:hover .cs-preview{transform:scale(1.035)}.cs-solution-content{padding:22px}.cs-solution-content>.anticon{color:var(--cs-accent);font-size:24px;margin-bottom:13px}.cs-solution-content p{margin-top:9px}.cs-rail-progress{height:3px;background:var(--cs-line);margin-top:26px;border-radius:8px;overflow:hidden}.cs-rail-progress>div{height:100%;background:var(--cs-navy);transform-origin:left}
.cs-process{padding-top:96px;padding-bottom:90px}.cs-process-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:70px;align-items:start}.cs-process-sticky{position:sticky;top:118px}.cs-process-intro p{margin-top:20px!important}.cs-inline-link{display:inline-flex;align-items:center;gap:12px;color:var(--cs-accent)!important;font-size:14px;font-weight:650;margin-top:24px}.cs-deck{display:grid;gap:20px;padding-bottom:80px}.cs-deck-card{background:var(--cs-surface);border:1px solid var(--cs-line);border-radius:16px;min-height:230px;padding:28px;box-shadow:0 12px 28px #0b122412}.cs-deck-sticky{position:sticky}.cs-deck-card:nth-child(2n){background:var(--cs-soft)}.cs-deck-top{display:flex;align-items:center;justify-content:space-between;font-size:22px;color:var(--cs-accent);margin-bottom:30px}.cs-deck-top>span:first-child{font-size:13px;font-weight:700}.cs-deck-card p{margin-top:10px}
.cs-tech{background:#f4f8ff;color:var(--cs-navy);border-block:1px solid var(--cs-line);padding:90px 0;overflow:hidden}.cs-tech .cs-kicker{color:#245bb5}.cs-tech .cs-kicker>span{background:#245bb5}.cs-tech p{margin-top:17px}.cs-tech-grid{display:grid;grid-template-columns:1fr 1fr;gap:65px;align-items:center}.cs-tools{display:flex;gap:9px;flex-wrap:wrap;margin-top:25px}.cs-tools span{padding:9px 13px;border:1px solid #d4e2f7;border-radius:8px;background:#fff;font-size:13px}.cs-architecture{background:linear-gradient(140deg,#e2edff,#f5f9ff);border:1px solid #c9dcfa;padding:22px;border-radius:16px;display:grid;justify-items:center}.cs-architecture-layer{width:100%;display:flex;gap:12px;align-items:center;border:1px solid #c9dcfa;background:#fff;padding:15px;border-radius:10px}.cs-architecture-layer .anticon{font-size:22px;color:#245bb5;flex:none}.cs-architecture-layer strong,.cs-architecture-layer small{display:block}.cs-architecture-layer strong{font-size:14px}.cs-architecture-layer small{font-size:11px;color:#52657d;margin-top:4px}.cs-architecture-center{background:#dbeaff}.cs-architecture-line{position:relative;height:28px;border-left:1px dashed #397ee9}.cs-architecture-line::after{content:"";position:absolute;left:-4px;top:0;width:7px;height:7px;border-radius:50%;background:#397ee9;animation:cs-flow 1.6s linear infinite}@keyframes cs-flow{from{top:0;opacity:0}20%,80%{opacity:1}to{top:21px;opacity:0}}.cs-architecture-bottom{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cs-faq{padding-top:82px;padding-bottom:56px;display:grid;grid-template-columns:.8fr 1.2fr;gap:50px}
.cs-related{padding-top:25px;padding-bottom:70px}.cs-related>div:last-child{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:25px}.cs-related a{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px;border-radius:10px;border:1px solid var(--cs-line);font-weight:600;font-size:14px;transition:background .2s,color .2s}.cs-related a:hover{background:var(--cs-navy);color:var(--cs-page-bg)}.cs-related a:active{transform:scale(.98)}
.cs-closing{padding-top:55px;padding-bottom:70px;border-top:1px solid var(--cs-line);text-align:center}.cs-closing .cs-kicker,.cs-closing .cs-actions{justify-content:center}.cs-closing p{margin:18px auto 0;max-width:600px}
@media(max-width:1023px){.cs-hero-grid,.cs-story-grid,.cs-process-grid,.cs-tech-grid,.cs-faq{grid-template-columns:1fr;gap:32px}.cs-shell{padding-left:24px;padding-right:24px}.cs-hero-grid{padding-top:12px;padding-bottom:35px}.cs-hero-visual{max-width:650px;transform:none!important}.cs-story-grid .cs-chapter{min-height:0;padding:28px 0}.cs-section-head{padding-top:52px}.cs-process{padding-top:55px;padding-bottom:50px}.cs-deck{padding-bottom:0}.cs-tech{padding:52px 0}.cs-faq{padding-top:52px}.cs-solutions{margin-top:28px}}
@media(max-width:600px){.cs-shell{padding-left:16px;padding-right:16px}.cs-breadcrumb{padding-bottom:24px}.cs-hero-visual{padding:12px;border-radius:16px!important}.cs-preview-body{grid-template-columns:40px minmax(0,1fr)}.cs-search,.cs-demo-label+.cs-bell,.cs-side em{display:none}.cs-side{padding:9px 4px}.cs-side>div{justify-content:center}.cs-side>div span:not(.anticon){display:none}.cs-screen{padding:9px}.cs-preview-top{padding:8px}.cs-preview .cs-preview-brand small{display:none}.cs-visual-foot{font-size:9px}.cs-widget-row>div{padding:6px 4px}.cs-spark{display:none!important}.cs-rail,.cs-related>div:last-child{grid-template-columns:1fr}.cs-solution-art{padding:14px 14px 0;height:224px}.cs-deck-card{min-height:190px;padding:20px}.cs-architecture{padding:12px}.cs-architecture-layer{padding:10px;gap:8px}.cs-architecture-layer strong{font-size:12px}.cs-architecture-layer small{font-size:10px}.cs-architecture-layer .anticon{font-size:17px}.cs-hero-bottom{flex-direction:column;gap:10px}.cs-gallery-caption{margin-bottom:12px}.cs-roll{min-width:5.8em}.cs-btn{width:100%}}
.cs-topbar{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
 .cs-page .cs-kicker>span{width:32px;height:1px;border-radius:0;background:#397ee9}
.cs-page .cs-hero-grid>*,.cs-page .cs-tech-grid>*,.cs-page .cs-story-grid>*,.cs-page .cs-chapter>*,.cs-page .cs-faq>*,.cs-page .cs-process-grid>*{min-width:0}
.cs-page .cs-widget-row>div{background:#f4f8ff;border-color:#dce7f7}
.cs-page .cs-preview .cs-side-active{color:#174b9c}
.cs-page .cs-architecture-layer{box-shadow:0 4px 12px #1c4c8710}
.cs-page .cs-architecture-center{border-color:#98bdf8}
.cs-page .cs-deck-top,.cs-page .cs-chapter-icon{color:#275db9}
.cs-page .cs-progress{background:#397ee9}
@media(max-width:600px){
.cs-page .cs-widget-row strong{font-size:clamp(10px,3vw,14px);overflow-wrap:anywhere}
.cs-page .cs-widget-label{white-space:normal;overflow-wrap:anywhere}
.cs-page .cs-visual-foot{row-gap:8px}
.cs-page .cs-chapter>div{width:100%}
.cs-page .cs-architecture-layer{min-width:0}
.cs-page .cs-architecture-bottom{grid-template-columns:repeat(2,minmax(0,1fr))}
.cs-page .cs-architecture-layer small{overflow-wrap:anywhere}
.cs-page .cs-hero-grid{padding-top:0}
}
.cs-progress{position:fixed;left:0;right:0;top:0;height:3px;background:var(--cs-accent);transform-origin:left;z-index:1100}
@media(prefers-reduced-motion:reduce){.cs-page *{scroll-behavior:auto!important;animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}
`;