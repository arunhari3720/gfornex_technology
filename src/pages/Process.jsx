
import { motion } from "framer-motion";
import {
  Lightbulb,
  Search,
  Target,
  Rocket,
  TrendingUp,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { useEffect } from "react";
import { PageIntro } from "../components/Shared";


const steps = [
  {
    number: "01",
    phase: "DISCOVERY",
    title: "First, we understand your business.",
    description:
      "Every business has a story, a challenge, and an ambition. We start by understanding yours before recommending a single solution.",
    points: [
      "Business goals & challenges",
      "Target audience identification",
      "Ideas and requirements",
    ],
    outcome: "A clear understanding of your business",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Business owners discussing ideas and goals",
  },
  {
    number: "02",
    phase: "RESEARCH & ANALYSIS",
    title: "We look beyond the obvious.",
    description:
      "We explore your market, study your competitors, and understand what your customers actually need.",
    points: [
      "Competitor analysis",
      "Market & industry research",
      "Customer behaviour insights",
    ],
    outcome: "Research-backed growth opportunities",
    icon: Search,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Market research and analytics dashboard",
  },
  {
    number: "03",
    phase: "STRATEGY",
    title: "A strategy built around your ambitions.",
    description:
      "Research becomes direction. We refine your business positioning and develop a practical roadmap.",
    points: [
      "Business growth roadmap",
      "Brand positioning",
      "Digital marketing strategy",
    ],
    outcome: "A focused and actionable growth plan",
    icon: Target,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Team planning business growth strategy",
  },
  {
    number: "04",
    phase: "EXECUTION",
    title: "Ideas become real experiences.",
    description:
      "We bring the strategy to life through purposeful design, technology, and marketing.",
    points: [
      "Website design & development",
      "SEO & digital marketing",
      "Branding & digital experiences",
    ],
    outcome: "A strong digital foundation",
    icon: Rocket,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Developer working on a digital experience",
  },
  {
    number: "05",
    phase: "GROWTH & OPTIMIZATION",
    title: "The launch is just the beginning.",
    description:
      "We continuously optimize your digital presence to generate better opportunities and business growth.",
    points: [
      "Lead generation campaigns",
      "Performance tracking",
      "Conversion optimization",
    ],
    outcome: "Continuous improvement and business growth",
    icon: TrendingUp,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Business growth analytics and performance dashboard",
  },
];


export default function Process() {
  useEffect(() => {
  // Page Title
  document.title =
    "Our Process | Business Strategy & Digital Solutions | Gfornex Technologies";

  // Meta Helper
  const setMeta = (name, content) => {
    let tag = document.querySelector(`meta[name="${name}"]`);

    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", name);
      document.head.appendChild(tag);
    }

    tag.setAttribute("content", content);
  };

  // Open Graph Helper
  const setPropertyMeta = (property, content) => {
    let tag = document.querySelector(
      `meta[property="${property}"]`
    );

    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("property", property);
      document.head.appendChild(tag);
    }

    tag.setAttribute("content", content);
  };

  // Twitter Helper
  const setTwitterMeta = (name, content) => {
    let tag = document.querySelector(`meta[name="${name}"]`);

    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", name);
      document.head.appendChild(tag);
    }

    tag.setAttribute("content", content);
  };

  // Meta Description
  const description =
    "Discover how Gfornex Technologies, a Madurai-based digital solutions company, turns business challenges into growth through research, digital strategy, website development, custom software, SEO and continuous optimization.";

  setMeta("description", description);

  // Meta Keywords (Google does not use this tag for ranking)
  setMeta(
    "keywords",
    "Gfornex Technologies process, website development process, digital strategy Madurai, business strategy, web development company Madurai, SEO strategy Madurai, custom software development, digital transformation, website design process, digital marketing strategy"
  );

  // Robots
  setMeta("robots", "index, follow");

  // Open Graph
  setPropertyMeta(
    "og:title",
    "Our Process | Business Strategy & Digital Solutions | Gfornex Technologies"
  );

  setPropertyMeta("og:description", description);
  setPropertyMeta("og:type", "website");
  setPropertyMeta(
    "og:url",
    "https://gfornex.com/process"
  );

  // Twitter
  setTwitterMeta("twitter:card", "summary_large_image");
  setTwitterMeta(
    "twitter:title",
    "Our Process | Gfornex Technologies"
  );
  setTwitterMeta("twitter:description", description);

  // Canonical URL
  let canonical = document.querySelector(
    'link[rel="canonical"]'
  );

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }

  canonical.setAttribute(
    "href",
    "https://gfornex.com/process"
  );
}, []);

  return (
    <>
      <PageIntro
        eyebrow="Our Approach"
        title="From business challenges to measurable growth."
        description="We understand your business, uncover opportunities, analyze competitors, build tailored strategies, and execute digital solutions that turn ideas into growth."
      />

      <section className="overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">

          {/* Introduction */}
          <div className="mb-20 flex flex-col justify-between gap-7 border-b border-black/10 pb-12 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-[11px] font-semibold tracking-[0.25em] text-blue-600">
                THE JOURNEY
              </span>

              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#17191f] sm:text-5xl lg:text-6xl">
                A thoughtful process.
                <span className="text-[#a5a7ad]">
                  {" "}A stronger business.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#777b84]">
              From understanding your challenges to creating opportunities,
              every step moves your business forward.
            </p>
          </div>

          {/* Horizontal progress */}
          <div className="mb-24 grid grid-cols-5 gap-3">
            {steps.map((step) => (
              <div key={step.number}>
                <div className="h-[3px] bg-[#e9eaed] transition-colors hover:bg-blue-600" />
                <p className="mt-3 text-xs font-semibold text-[#252830]">
                  {step.number}
                </p>
                <p className="mt-1 hidden text-[9px] font-semibold tracking-wider text-[#999] sm:block">
                  {step.phase.split(" ")[0]}
                </p>
              </div>
            ))}
          </div>

          {/* Zig Zag Timeline */}
          <div className="space-y-24 lg:space-y-36">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const reverse = index % 2 !== 0;

              return (
                <motion.article
                  key={step.number}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7 }}
                  className="grid items-center gap-9 lg:grid-cols-2 lg:gap-20"
                >
                  {/* Image */}
                  <div
                    className={`group relative ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-[#f1f2f4]">
                      <img
                        src={step.image}
                        alt={step.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                      <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white">
                        <span className="text-5xl font-semibold tracking-tighter">
                          {step.number}
                        </span>
                        <span className="h-8 w-px bg-white/50" />
                        <span className="text-[10px] font-semibold tracking-[0.2em]">
                          {step.phase}
                        </span>
                      </div>
                    </div>

                    {/* Decorative accent */}
                    <div
                      className={`absolute -z-10 hidden h-40 w-40 rounded-full bg-blue-50 lg:block ${
                        reverse
                          ? "-right-8 -top-8"
                          : "-bottom-8 -left-8"
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <div
                    className={`${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="mb-6 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f3f5f8]">
                        <Icon
                          size={21}
                          strokeWidth={1.5}
                          className="text-blue-600"
                        />
                      </div>

                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.2em] text-blue-600">
                          STEP {step.number}
                        </p>
                        <p className="mt-1 text-[10px] font-medium tracking-[0.15em] text-[#999]">
                          {step.phase}
                        </p>
                      </div>
                    </div>

                    <h3 className="max-w-xl text-3xl font-semibold leading-[1.15] tracking-tight text-[#17191f] sm:text-4xl lg:text-[43px]">
                      {step.title}
                    </h3>

                    <p className="mt-6 max-w-xl text-[15px] leading-8 text-[#777b84]">
                      {step.description}
                    </p>

                    <div className="mt-8 space-y-4">
                      {step.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-center gap-3"
                        >
                          <Check
                            size={16}
                            className="shrink-0 text-blue-600"
                          />
                          <span className="text-sm text-[#454951]">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-9 border-l-2 border-blue-600 bg-[#f8f9fb] px-5 py-5">
                      <span className="text-[9px] font-semibold tracking-[0.2em] text-[#999]">
                        WHAT THIS DELIVERS
                      </span>
                      <p className="mt-2 text-sm font-semibold text-[#22252b]">
                        {step.outcome}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mt-32 overflow-hidden bg-[#12151c] px-7 py-16 sm:px-14 lg:py-24"
          >
            <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/[0.07]" />
            <div className="absolute -right-5 -top-16 h-64 w-64 rounded-full border border-white/[0.07]" />

            <div className="relative z-10 max-w-3xl">
              <span className="text-[10px] font-semibold tracking-[0.25em] text-blue-400">
                YOUR NEXT CHAPTER STARTS HERE
              </span>

              <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Your business has potential.
                <span className="text-white/40">
                  {" "}Let's unlock it.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-white/50">
                Tell us where you are today and where you want to go.
                Together, we'll create a strategy to get you there.
              </p>

              <a
                href="/contact"
                className="mt-9 inline-flex items-center gap-4 bg-white px-7 py-4 text-sm font-semibold text-[#15191f] transition-all duration-300 hover:bg-blue-600 hover:text-white"
              >
                Let's Talk About Your Business
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
}
