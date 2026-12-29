import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Collapse, ConfigProvider, theme } from "antd";
import {
  ArrowRightOutlined,
  ArrowDownOutlined,
  SearchOutlined,
  GlobalOutlined,
  EditOutlined,
  AuditOutlined,
  EnvironmentOutlined,
  LineChartOutlined,
  LinkOutlined,
  CheckOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

const pageUrl = "https://gfornex.com/services/seo";
const seoTitle = "SEO Services in Madurai | Gfornex Technologies";
const seoDescription =
  "Explore SEO services in Madurai from Gfornex Technologies, including technical audits, on-page SEO, local search and performance reporting.";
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
    script.id = "gfornex-seo-service-schema";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: "SEO Services",
          serviceType: "Search engine optimization",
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
              name: "SEO Services",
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
const items = [
  [
    AuditOutlined,
    "Technical SEO",
    "Can search engines reach your important pages?",
    "We check crawl access, indexing signals, sitemaps, canonical URLs and redirects. Each issue comes with an affected URL and a recommended fix.",
    "Prioritized technical audit",
  ],
  [
    EditOutlined,
    "On-page SEO",
    "Does the page answer the search?",
    "We match customer questions to pages, then refine titles, headings, copy and internal links. For a shop, this might mean separating a product category from a delivery guide.",
    "Keyword map and page edits",
  ],
  [
    EnvironmentOutlined,
    "Local SEO",
    "Can nearby customers find the right details?",
    "We review your service locations, business details and contact paths. For eligible businesses, we also check Google Business Profile categories, hours and website links.",
    "Local visibility checklist",
  ],
  [
    LineChartOutlined,
    "Reporting",
    "Which searches lead to enquiries?",
    "We review search queries, clicks and landing pages alongside the enquiry events available in your analytics. We use the findings to choose the next set of changes.",
    "Performance review and next steps",
  ],
];
const questions = [
  [
    "How much do SEO services in Madurai cost?",
    "The scope depends on your site size, competition, technical issues and the content required. Share your website and the services you want to promote so we can prepare an estimate.",
  ],
  [
    "Can you improve an existing website?",
    "Yes. We start by checking the pages you already have, including pages that bring in traffic. We can work with your developer or scope the implementation separately.",
  ],
  [
    "When should I expect results?",
    "A technical fix can be verified after deployment. Changes in search visibility may take weeks or months. We compare results against a baseline and account for seasonal demand.",
  ],
  [
    "Do you guarantee a first-place ranking?",
    "No. Search results vary by location, query and competition. We agree on the work, how progress will be measured and what you will receive.",
  ],
  [
    "What access do you need?",
    "We can start with a public website review. For deeper analysis, we may request limited access to Search Console and analytics through your account’s user permissions.",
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
function Reveal({ children, delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.52, delay }}
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  );
}
const example = {
  title: "Custom Birthday Cakes in Madurai | Blue Oven",
  description:
    "Choose your flavour, size and delivery area. Explore birthday cakes made to order in Madurai and send an enquiry for your date.",
};
function SearchLab() {
  const [draft, setDraft] = useState(example);
  const [edit, setEdit] = useState(false);
  const reduced = useReducedMotion();
  const [compact, setCompact] = useState(false);
  return (
    <section
      aria-label="Search result simulator"
      className="relative isolate min-w-0 overflow-hidden rounded-[30px] border border-blue-100 bg-[#edf4ff] px-4 py-7 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(#92b5e9_1px,transparent_1px)] [background-size:17px_17px]"
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-bold">Search preview</h2>
        <div className="flex rounded-full border border-blue-100 bg-white p-1">
          {["Desktop", "Mobile"].map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setCompact(Boolean(i))}
              aria-pressed={compact === Boolean(i)}
              className={
                "rounded-full px-3 py-2 text-xs font-semibold " +
                (compact === Boolean(i)
                  ? "bg-[#0b1224] text-white"
                  : "text-slate-600")
              }
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="relative my-7 flex min-h-[265px] items-center justify-center">
        <motion.div
          aria-hidden="true"
          initial={reduced ? false : { rotate: 0 }}
          animate={{ rotate: compact ? 3 : -4 }}
          className="absolute inset-x-4 inset-y-5 rounded-3xl bg-[#397ee9]"
        />
        <motion.div
          layout={!reduced}
          transition={{ duration: 0.34 }}
          className={
            "relative w-full rounded-3xl border border-blue-100 bg-white p-5 shadow-xl shadow-blue-950/10 " +
            (compact ? "max-w-[278px]" : "max-w-full")
          }
        >
          <div className="flex items-center gap-3 rounded-full bg-slate-50 px-4 py-3 text-xs text-slate-600">
            <SearchOutlined className="text-base text-blue-600" />
            birthday cakes in Madurai
          </div>
          <div className="mb-3 mt-5 flex items-center gap-3 text-xs">
            <GlobalOutlined className="rounded-full bg-blue-50 p-2 text-lg text-blue-700" />
            <div>
              Blue Oven
              <div className="text-[11px] text-slate-500">
                blueoven.example / cakes
              </div>
            </div>
          </div>
          <div className="text-xl font-medium leading-tight tracking-tight text-[#2257b9] [overflow-wrap:anywhere]">
            {draft.title.trim() || "Your page title"}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere]">
            {draft.description.trim() || "Your page description"}
          </p>
        </motion.div>
      </div>
      <button
        type="button"
        aria-expanded={edit}
        onClick={() => setEdit(!edit)}
        className="flex w-full items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#174a99]"
      >
        <span>{edit ? "Close editor" : "Edit this example"}</span>
        <EditOutlined />
      </button>
      <AnimatePresence initial={false}>
        {edit && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-3 grid gap-3 rounded-xl bg-white p-4">
              {["title", "description"].map((key) => (
                <label key={key} className="grid gap-1 text-xs font-semibold">
                  {key === "title" ? "Page title" : "Meta description"}
                  <textarea
                    rows={key === "title" ? 2 : 4}
                    value={draft[key]}
                    onChange={(e) =>
                      setDraft({ ...draft, [key]: e.target.value })
                    }
                    className="w-full resize-y rounded-lg border border-slate-300 p-2 text-base font-normal leading-snug text-slate-700"
                  />
                  <span className="text-right font-normal text-slate-500">
                    {draft[key].length} characters
                  </span>
                </label>
              ))}
              <button
                type="button"
                onClick={() => setDraft(example)}
                className="justify-self-start text-sm font-semibold text-blue-700"
              >
                <ReloadOutlined /> Reset example
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="mt-3 text-xs leading-relaxed text-slate-600">
        Fictional example. Edits stay in this preview. Actual search results can
        differ.
      </p>
    </section>
  );
}

function Process() {
  const region = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: region,
    offset: ["start 70%", "end 55%"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section className="bg-[#0b1224] py-16 text-white lg:py-24">
      <div className={shell + " grid items-start gap-12 lg:grid-cols-2"}>
        <div className="lg:sticky lg:top-28">
          <h2 className={heading}>
            A closer look at
            <br />
            <span className="text-[#8cbaff]">your website.</span>
          </h2>
          <p className="my-5 max-w-md leading-7 text-slate-300">
            An example of how we would investigate a service page that gets
            impressions but few enquiries.
          </p>
          <div
            aria-hidden="true"
            className="relative max-w-md overflow-hidden rounded-2xl border border-blue-300/20 bg-[#12264b] p-6"
          >
            <div className="flex items-center gap-3 text-xs text-blue-200">
              <LinkOutlined /> example.com / services / repairs
            </div>
            <div className="my-5 h-px bg-blue-300/20" />
            <div className="grid gap-4">
              {[
                "Search query",
                "Page title",
                "Service details",
                "Contact link",
              ].map((line, i) => (
                <div key={line} className="flex items-center gap-3 text-xs">
                  <span className="w-24 shrink-0">{line}</span>
                  <span
                    className="h-2 rounded-full bg-blue-300/30"
                    style={{ width: [42, 55, 36, 24][i] + "%" }}
                  />
                </div>
              ))}
            </div>
            {!reduced && (
              <motion.div
                style={{ height: y }}
                className="pointer-events-none absolute inset-x-0 top-0 border-b-2 border-[#83d5ff] bg-gradient-to-t from-blue-400/20 to-transparent shadow-[0_2px_15px_#397ee9]"
              />
            )}
          </div>
        </div>
        <div ref={region}>
          {[
            [
              "Read the search queries",
              "If people search for same-day repairs, check whether the page clearly states when repairs are available.",
            ],
            [
              "Check the search listing",
              "Compare the title and description with the service shown on the page. Mention the location and turnaround only when accurate.",
            ],
            [
              "Follow the customer’s path",
              "On a phone, check whether a visitor can find the service area, understand the next step and reach the contact form.",
            ],
            [
              "Measure what changed",
              "After the update, compare relevant clicks and completed enquiries with a similar period. Look for other changes that could explain the result.",
            ],
          ].map(([name, text], i) => (
            <Reveal key={name}>
              <article className="border-t border-white/20 py-8 lg:py-12">
                <div className="mb-4 font-mono text-sm text-blue-300">
                  0{i + 1}
                </div>
                <h3 className="text-2xl font-bold tracking-tight">{name}</h3>
                <p className="mt-3 leading-7 text-slate-300">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function SEO() {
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
      <div className="bg-white text-[#0b1224] [color-scheme:light] [&_button:focus-visible]:outline-blue-600 [&_a:focus-visible]:outline-blue-600">
        <div className={shell + " pb-16 pt-7 lg:pb-24"}>
          <nav
            aria-label="Breadcrumb"
            className="mb-12 flex flex-wrap gap-3 text-xs text-slate-500"
          >
            <Link to="/">Home</Link>/<Link to="/services">Services</Link>/
            <span aria-current="page">SEO</span>
          </nav>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr]">
            <div className="min-w-0 lg:pt-8">
              <Label>Gfornex Technologies</Label>
              <h1 className="text-[clamp(2.65rem,6.2vw,6.3rem)] font-extrabold leading-[1.02] tracking-[-.065em]">
                {["SEO services", "in Madurai."].map((line, i) => (
                  <span
                    key={line}
                    className={"block pb-[.1em] " + (i ? blue : "")}
                  >
                    {line.split(" ").map((word, j) => (
                      <React.Fragment key={word}>
                        <motion.span
                          className="inline-block"
                          initial={
                            reduced
                              ? false
                              : { opacity: 0, y: 14, filter: "blur(6px)" }
                          }
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          transition={{
                            duration: 0.45,
                            delay: i * 0.16 + j * 0.08,
                          }}
                        >
                          {word}
                        </motion.span>{" "}
                      </React.Fragment>
                    ))}
                  </span>
                ))}
              </h1>
              <p className={body + " my-7 max-w-lg"}>
                Help customers find your business when they search for what you
                offer. We review your website, improve key pages and track the
                searches that bring people to you.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Contact>Request an SEO review</Contact>
                <a
                  href="#seo-services"
                  className="inline-flex items-center gap-2 text-sm font-bold hover:text-blue-700"
                >
                  Our services <ArrowDownOutlined />
                </a>
              </div>
            </div>
            <SearchLab />
          </div>
        </div>
        <section
          id="seo-services"
          className="scroll-mt-24 bg-[#f5f8fd] py-16 lg:py-24"
        >
          <div className={shell}>
            <Label>What we work on</Label>
            <h2 className={heading}>
              Four questions behind
              <br />
              <span className={blue}>an SEO review.</span>
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {items.map(([Icon, name, question, answer, result], i) => (
                <Reveal key={name} delay={(i % 2) * 0.08}>
                  <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-300 sm:p-8">
                    <div className="mb-6 flex items-center gap-3 text-sm font-semibold text-[#245db6]">
                      <Icon className="rounded-xl bg-blue-50 p-3 text-xl" />
                      {name}
                    </div>
                    <h3 className="text-2xl font-bold leading-tight tracking-tight">
                      {question}
                    </h3>
                    <p className="mb-6 mt-3 leading-7 text-slate-600">
                      {answer}
                    </p>
                    <div className="mt-auto flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold">
                      <CheckOutlined className="text-blue-600" />
                      {result}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <Process />
        <section
          className={
            shell +
            " grid items-start gap-10 py-16 lg:grid-cols-[.8fr_1.2fr] lg:py-24"
          }
        >
          <div>
            <Label>SEO FAQs</Label>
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
              ["Web Development", "web-development"],
              ["Google Business Profile", "google-business-profile"],
              ["Digital Marketing", "digital-marketing"],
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
            <RiseCTA />
          </div>
        </section>
      </div>
    </ConfigProvider>
  );
}
function RiseCTA() {
  return (
    <Reveal>
      <h2 className={heading}>
        Which searches matter
        <br />
        <span className={blue}>to your business?</span>
      </h2>
      <p className={body + " mx-auto my-6 max-w-xl"}>
        Share your website and the products or services you want people to find.
        We’ll help you decide where to start.
      </p>
      <Contact>Talk to Gfornex</Contact>
    </Reveal>
  );
}
