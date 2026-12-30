// import React, { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import { Collapse, ConfigProvider, theme } from "antd";
// import {
//   ArrowRightOutlined,
//   ArrowLeftOutlined,
//   ArrowDownOutlined,
//   SearchOutlined,
//   FundProjectionScreenOutlined,
//   InstagramOutlined,
//   BarChartOutlined,
//   TeamOutlined,
//   ThunderboltOutlined,
//   AimOutlined,
//   MailOutlined,
//   CheckCircleOutlined,
//   GlobalOutlined,
//   LineChartOutlined,
//   MessageOutlined,
//   SendOutlined,
// } from "@ant-design/icons";
// import {
//   motion,
//   AnimatePresence,
//   useScroll,
//   useTransform,
//   useReducedMotion,
//   useMotionValueEvent,
// } from "motion/react";

// const navy = "#0b1224";
// const blue = "#397ee9";
// const title = "Digital Marketing Company in Madurai | Gfornex Technologies";
// const description =
//   "Gfornex Technologies offers digital marketing services in Madurai, including Google Ads, Meta Ads, social media strategy, analytics and campaign optimization.";
// const url = "https://gfornex.com/services/digital-marketing";
// const type = {
//   hero: "text-[clamp(3rem,6.2vw,6.6rem)] font-extrabold leading-[0.98] tracking-[-0.065em] text-[#0b1224]",
//   heading:
//     "text-[clamp(2rem,4.2vw,3.75rem)] font-extrabold leading-[1.07] tracking-[-0.045em]",
//   subheading:
//     "text-[clamp(1.2rem,2.2vw,1.7rem)] font-bold leading-tight tracking-[-0.03em]",
//   paragraph: "text-base leading-[1.75] text-slate-500",
//   kicker: "text-[10px] font-bold tracking-[0.17em] uppercase text-[#397ee9]",
// };

// const channels = [
//   {
//     name: "Google Ads",
//     icon: SearchOutlined,
//     tag: "Search intent",
//     headline: "Be there when customers are looking.",
//     description:
//       "Plan relevant search campaigns around customer intent, location, offer and budget. Build clear landing pages and track meaningful actions.",
//     items: [
//       "Search campaign strategy",
//       "Keyword and location targeting",
//       "Conversion tracking",
//     ],
//     visual: "search",
//     tone: "#e7f0ff",
//   },
//   {
//     name: "Meta Ads",
//     icon: AimOutlined,
//     tag: "Audience discovery",
//     headline: "Introduce your business to the right people.",
//     description:
//       "Create Facebook and Instagram campaigns around your audience, messaging and offer, then review how people respond.",
//     items: [
//       "Audience and creative planning",
//       "Lead and website campaigns",
//       "Campaign performance review",
//     ],
//     visual: "meta",
//     tone: "#eef0fe",
//   },
//   {
//     name: "Social media",
//     icon: InstagramOutlined,
//     tag: "Brand presence",
//     headline: "A consistent presence, with a purpose.",
//     description:
//       "Plan content around the questions, interests and needs of your audience. Build a recognizable visual identity and useful messaging.",
//     items: [
//       "Content planning",
//       "Social media creative direction",
//       "Engagement and audience insights",
//     ],
//     visual: "social",
//     tone: "#eaf3ff",
//   },
//   {
//     name: "Analytics",
//     icon: BarChartOutlined,
//     tag: "Measurement",
//     headline: "Understand what is actually working.",
//     description:
//       "Set up relevant tracking, review traffic and enquiry signals, and use those insights to improve your marketing decisions.",
//     items: ["Google Analytics 4", "Conversion events", "Campaign reporting"],
//     visual: "analytics",
//     tone: "#edf3fa",
//   },
// ];
// const journey = [
//   {
//     name: "Research",
//     text: "Understand your market.",
//     description:
//       "Explore your audience, competitors, offer and customer journey before deciding which channels to prioritize.",
//     icon: TeamOutlined,
//   },
//   {
//     name: "Strategy",
//     text: "Plan around your goals.",
//     description:
//       "Choose appropriate campaign objectives, messaging, budget, channels and measurable actions.",
//     icon: AimOutlined,
//   },
//   {
//     name: "Create",
//     text: "Make the message clear.",
//     description:
//       "Prepare relevant creative, ad copy and landing-page recommendations that match your audience's needs.",
//     icon: FundProjectionScreenOutlined,
//   },
//   {
//     name: "Launch",
//     text: "Reach the right audience.",
//     description:
//       "Configure targeting, tracking and campaigns according to the agreed scope, then monitor their delivery.",
//     icon: SendOutlined,
//   },
//   {
//     name: "Measure",
//     text: "Learn and improve.",
//     description:
//       "Review campaign data, assess enquiry quality and prioritize the next improvements based on observed results.",
//     icon: LineChartOutlined,
//   },
// ];
// const questions = [
//   [
//     "What digital marketing services does Gfornex offer in Madurai?",
//     "We provide digital marketing planning, Google Ads, Meta Ads, social media content strategy, search visibility support and analytics setup. The exact channels and deliverables depend on your business requirements.",
//   ],
//   [
//     "How much does digital marketing cost?",
//     "Costs depend on campaign scope, creative requirements, channels, management needs and advertising budget. We discuss these separately before proposing a plan.",
//   ],
//   [
//     "Can you guarantee leads or sales?",
//     "No. Results depend on your offer, audience, competition, budget, website and sales process. We focus on relevant targeting, useful measurement and continuous improvement.",
//   ],
//   [
//     "Do you manage Google Ads and Instagram Ads?",
//     "Yes. We can assess your existing account or help plan new Search, Facebook and Instagram campaigns, subject to the platforms' policies and agreed scope.",
//   ],
//   [
//     "How do you measure performance?",
//     "We agree on relevant actions such as enquiries, contact clicks or purchases, set up supported tracking and review campaign data to guide improvements.",
//   ],
// ];

// function useMetadata() {
//   useEffect(() => {
//     const previousTitle = document.title;
//     document.title = title;
//     const undo = [];
//     const set = (selector, tag, identifying, attr, value) => {
//       let el = document.head.querySelector(selector);
//       const created = !el;
//       if (!el) {
//         el = document.createElement(tag);
//         Object.entries(identifying).forEach(([k, v]) => el.setAttribute(k, v));
//         document.head.appendChild(el);
//       }
//       const previous = el.getAttribute(attr);
//       el.setAttribute(attr, value);
//       undo.push(() => {
//         if (created) el.remove();
//         else if (previous === null) el.removeAttribute(attr);
//         else el.setAttribute(attr, previous);
//       });
//     };
//     set(
//       'meta[name="description"]',
//       "meta",
//       { name: "description" },
//       "content",
//       description,
//     );
//     set('link[rel="canonical"]', "link", { rel: "canonical" }, "href", url);
//     Object.entries({
//       "og:title": title,
//       "og:description": description,
//       "og:url": url,
//     }).forEach(([key, value]) =>
//       set(
//         'meta[property="' + key + '"]',
//         "meta",
//         { property: key },
//         "content",
//         value,
//       ),
//     );
//     const schema = document.createElement("script");
//     schema.id = "gfornex-digital-marketing-schema";
//     schema.type = "application/ld+json";
//     schema.textContent = JSON.stringify({
//       "@context": "https://schema.org",
//       "@graph": [
//         {
//           "@type": "Service",
//           name: "Digital Marketing",
//           serviceType: "Digital marketing and digital advertising",
//           description: description,
//           url: url,
//           provider: {
//             "@type": "Organization",
//             name: "Gfornex Technologies",
//             url: "https://gfornex.com/",
//           },
//           areaServed: { "@type": "City", name: "Madurai" },
//         },
//         {
//           "@type": "BreadcrumbList",
//           itemListElement: [
//             {
//               "@type": "ListItem",
//               position: 1,
//               name: "Home",
//               item: "https://gfornex.com/",
//             },
//             {
//               "@type": "ListItem",
//               position: 2,
//               name: "Services",
//               item: "https://gfornex.com/services",
//             },
//             {
//               "@type": "ListItem",
//               position: 3,
//               name: "Digital Marketing",
//               item: url,
//             },
//           ],
//         },
//       ],
//     });
//     document.head.appendChild(schema);
//     return () => {
//       schema.remove();
//       undo.reverse().forEach((fn) => fn());
//       document.title = previousTitle;
//     };
//   }, []);
// }

// function useDesktopMotion() {
//   const reduced = useReducedMotion();
//   const [desktop, setDesktop] = useState(false);
//   useEffect(() => {
//     const media = window.matchMedia("(min-width: 1024px)");
//     const update = () => setDesktop(media.matches);
//     update();
//     media.addEventListener("change", update);
//     return () => media.removeEventListener("change", update);
//   }, []);
//   return desktop && !reduced;
// }

// function Reveal({ children, className = "", delay = 0 }) {
//   const reduced = useReducedMotion();
//   return (
//     <motion.div
//       className={className}
//       initial={reduced ? false : { opacity: 0, y: 24 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
//     >
//       {children}
//     </motion.div>
//   );
// }
// function Kicker({ children, light = false }) {
//   return (
//     <div
//       className={"dm-kicker " + type.kicker + (light ? " !text-blue-300" : "")}
//     >
//       <span />
//       {children}
//     </div>
//   );
// }
// function CTA({ children, href = "/contact", light = false }) {
//   return (
//     <Link
//       to={href}
//       className={
//         "dm-btn text-sm font-semibold rounded-full " +
//         (light ? "dm-btn-light" : "dm-btn-dark")
//       }
//     >
//       {children}
//       <ArrowRightOutlined />
//     </Link>
//   );
// }

// function CampaignVisual({ variant = "search" }) {
//   return (
//     <div
//       className="dm-mock"
//       aria-label="Illustrative digital marketing interface, not actual campaign performance"
//     >
//       <header>
//         <span className="dm-mock-mark">
//           <LineChartOutlined />
//         </span>
//         <div>
//           <strong>Campaign workspace</strong>
//           <small>Illustrative preview</small>
//         </div>
//       </header>
//       {variant === "search" && (
//         <div className="dm-mock-content">
//           <div className="dm-search">
//             <SearchOutlined />
//             <span>business services near me</span>
//           </div>
//           <div className="dm-search-result">
//             <small>Sponsored · Example business</small>
//             <strong>Discover the right service for you</strong>
//             <p>
//               Clear messaging, a relevant offer and an easy way to get in touch.
//             </p>
//             <span>
//               Visit website <ArrowRightOutlined />
//             </span>
//           </div>
//           <div className="dm-target">
//             <div>
//               <AimOutlined /> Search intent
//             </div>
//             <div>
//               <GlobalOutlined /> Location
//             </div>
//             <div>
//               <MessageOutlined /> Enquiries
//             </div>
//           </div>
//         </div>
//       )}
//       {variant === "meta" && (
//         <div className="dm-mock-content">
//           <div className="dm-ad">
//             <span>Sponsored · Example creative</span>
//             <div className="dm-ad-art">
//               <div />
//               <div />
//               <div />
//               <strong>Build what's next.</strong>
//             </div>
//             <p>Reach people with a clear, relevant offer.</p>
//             <div className="dm-ad-footer">
//               <span>Campaign creative</span>
//               <span>
//                 Learn more <ArrowRightOutlined />
//               </span>
//             </div>
//           </div>
//         </div>
//       )}
//       {variant === "social" && (
//         <div className="dm-mock-content">
//           <div className="dm-social-header">
//             <span>
//               <InstagramOutlined />
//             </span>
//             <div>
//               <strong>Content plan</strong>
//               <small>Example brand feed</small>
//             </div>
//           </div>
//           <div className="dm-social-grid">
//             {["Discover", "Learn", "Connect", "Explore", "Create", "Grow"].map(
//               (x, i) => (
//                 <div key={x} className={"dm-social-tile dm-tile-" + i}>
//                   <span>{x}</span>
//                   {i % 2 === 0 ? <ArrowRightOutlined /> : <MessageOutlined />}
//                 </div>
//               ),
//             )}
//           </div>
//         </div>
//       )}
//       {variant === "analytics" && (
//         <div className="dm-mock-content">
//           <div className="dm-mock-heading">
//             <strong>Campaign insights</strong>
//             <span>Sample view</span>
//           </div>
//           <div className="dm-chart" aria-hidden="true">
//             {[36, 55, 44, 68, 57, 79, 70, 90, 77, 96].map((height, i) => (
//               <span key={i} style={{ height: height + "%" }} />
//             ))}
//           </div>
//           <div className="dm-mock-list">
//             {["Website visits", "Contact actions", "Campaign enquiries"].map(
//               (item) => (
//                 <div key={item}>
//                   <span>{item}</span>
//                   <ArrowRightOutlined />
//                 </div>
//               ),
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function Hero() {
//   const ref = useRef(null);
//   const reduced = useReducedMotion();
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start start", "end start"],
//   });
//   const float = useTransform(scrollYProgress, [0, 1], [0, -36]);
//   const wave = useTransform(
//     scrollYProgress,
//     [0, 1],
//     ["ellipse(94% 82% at 90% 100%)", "ellipse(115% 115% at 90% 100%)"],
//   );
//   return (
//     <section className="dm-hero" ref={ref}>
//       <div className="dm-shell">
//         <nav className="dm-breadcrumb" aria-label="Breadcrumb">
//           <Link to="/">Home</Link>
//           <span>/</span>
//           <Link to="/services">Services</Link>
//           <span>/</span>
//           <span aria-current="page">Digital Marketing</span>
//         </nav>
//         <Kicker>GFORNEX TECHNOLOGIES · DIGITAL MARKETING</Kicker>
//         <div className="dm-hero-grid">
//           <div>
//             <h1 className={type.hero}>
//               <span className="dm-line">
//                 <motion.span
//                   initial={reduced ? false : { y: "110%" }}
//                   animate={{ y: 0 }}
//                   transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//                 >
//                   Digital marketing
//                 </motion.span>
//               </span>
//               <span className="dm-line text-[#397ee9]">
//                 <motion.span
//                   initial={reduced ? false : { y: "110%" }}
//                   animate={{ y: 0 }}
//                   transition={{
//                     duration: 0.8,
//                     delay: 0.14,
//                     ease: [0.22, 1, 0.36, 1],
//                   }}
//                 >
//                   in Madurai.
//                 </motion.span>
//               </span>
//             </h1>
//             <p className="mt-7 text-[clamp(1.15rem,2vw,1.4rem)] font-semibold leading-relaxed text-[#0b1224]">
//               Be discovered. Be relevant. Be remembered.
//             </p>
//             <p className={"mt-3 max-w-[600px] " + type.paragraph}>
//               Gfornex Technologies helps businesses reach relevant customers
//               through Google Ads, Meta Ads, social media strategy and measurable
//               digital marketing.
//             </p>
//             <div className="dm-actions">
//               <CTA>Discuss your marketing goals</CTA>
//               <a
//                 href="#dm-channels"
//                 className="dm-btn dm-btn-outline rounded-full text-sm font-semibold"
//               >
//                 Explore our services <ArrowDownOutlined />
//               </a>
//             </div>
//           </div>
//           <motion.div
//             className="dm-hero-art"
//             style={reduced ? {} : { y: float }}
//           >
//             <motion.div
//               className="dm-wave"
//               style={reduced ? {} : { clipPath: wave }}
//               aria-hidden="true"
//             />
//             <div className="dm-hero-orbit dm-orbit-a" aria-hidden="true" />
//             <div className="dm-hero-orbit dm-orbit-b" aria-hidden="true" />
//             <div className="dm-hero-panel">
//               <CampaignVisual variant="analytics" />
//             </div>
//             <div className="dm-float dm-float-one">
//               <span>
//                 <SearchOutlined />
//               </span>
//               <div>
//                 <strong>Discover</strong>
//                 <small>Relevant searches</small>
//               </div>
//             </div>
//             <div className="dm-float dm-float-two">
//               <span>
//                 <AimOutlined />
//               </span>
//               <div>
//                 <strong>Connect</strong>
//                 <small>Targeted audiences</small>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//         <div className="dm-hero-foot">
//           <span>Strategy · Creative · Measurement</span>
//           <a href="#dm-journey">
//             Discover our approach <ArrowDownOutlined />
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

// function ChannelSlider() {
//   const [active, setActive] = useState(0);
//   const [direction, setDirection] = useState(1);
//   const reduced = useReducedMotion();
//   const current = channels[active];
//   const go = (index, dir) => {
//     setDirection(dir);
//     setActive((index + channels.length) % channels.length);
//   };
//   return (
//     <section className="dm-shell dm-section" id="dm-channels">
//       <Reveal className="dm-section-head">
//         <Kicker>OUR DIGITAL MARKETING SERVICES</Kicker>
//         <h2 className={type.heading}>
//           The right channel.
//           <br />
//           <span className="text-[#397ee9]">The right message.</span>
//         </h2>
//         <p className={"mt-4 " + type.paragraph}>
//           Explore the channels we use to connect your business with the people
//           it serves.
//         </p>
//       </Reveal>
//       <div className="dm-channel-tabs" aria-label="Marketing channels">
//         {channels.map((c, i) => (
//           <button
//             type="button"
//             key={c.name}
//             aria-pressed={i === active}
//             onClick={() => go(i, i > active ? 1 : -1)}
//           >
//             <c.icon />
//             {c.name}
//           </button>
//         ))}
//       </div>
//       <div
//         className="dm-channel-slider"
//         onKeyDown={(e) => {
//           if (e.key === "ArrowRight") {
//             e.preventDefault();
//             go(active + 1, 1);
//           } else if (e.key === "ArrowLeft") {
//             e.preventDefault();
//             go(active - 1, -1);
//           }
//         }}
//       >
//         <AnimatePresence mode="wait" initial={false}>
//           <motion.article
//             key={current.name}
//             className="dm-channel-card"
//             initial={
//               reduced
//                 ? false
//                 : { opacity: 0, rotateY: direction * 11, x: direction * 24 }
//             }
//             animate={{ opacity: 1, rotateY: 0, x: 0 }}
//             exit={
//               reduced
//                 ? undefined
//                 : { opacity: 0, rotateY: direction * -9, x: direction * -24 }
//             }
//             transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
//           >
//             <div className="dm-channel-copy">
//               <div className="dm-channel-icon">
//                 <current.icon />
//               </div>
//               <Kicker>{current.tag}</Kicker>
//               <h3 className="text-[clamp(1.65rem,3.2vw,2.6rem)] font-bold leading-tight tracking-[-0.04em]">
//                 {current.headline}
//               </h3>
//               <p className={"mt-4 " + type.paragraph}>{current.description}</p>
//               <ul className="dm-checklist">
//                 {current.items.map((item) => (
//                   <li key={item}>
//                     <CheckCircleOutlined />
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//             <div
//               className="dm-channel-visual"
//               style={{ background: current.tone }}
//             >
//               <CampaignVisual variant={current.visual} />
//             </div>
//           </motion.article>
//         </AnimatePresence>
//         <div className="dm-slider-controls">
//           <div className="dm-slider-dots">
//             {channels.map((c, i) => (
//               <button
//                 key={c.name}
//                 type="button"
//                 aria-label={"Show " + c.name}
//                 aria-pressed={i === active}
//                 onClick={() => go(i, i > active ? 1 : -1)}
//                 className={i === active ? "dm-dot-active" : ""}
//               />
//             ))}
//           </div>
//           <div className="dm-slider-actions">
//             <span
//               className="tabular-nums text-xs text-slate-500"
//               aria-live="polite"
//             >
//               {active + 1} / {channels.length}
//             </span>
//             <button
//               type="button"
//               aria-label="Previous marketing channel"
//               onClick={() => go(active - 1, -1)}
//             >
//               <ArrowLeftOutlined />
//             </button>
//             <button
//               type="button"
//               aria-label="Next marketing channel"
//               onClick={() => go(active + 1, 1)}
//             >
//               <ArrowRightOutlined />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// function WorksWheel() {
//   const enabled = useDesktopMotion();
//   const wrapper = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: wrapper,
//     offset: ["start start", "end end"],
//   });
//   const rotation = useTransform(scrollYProgress, [0, 1], [0, 288]);
//   const [active, setActive] = useState(0);
//   useMotionValueEvent(scrollYProgress, "change", (value) => {
//     if (enabled)
//       setActive(
//         Math.min(journey.length - 1, Math.round(value * (journey.length - 1))),
//       );
//   });
//   useEffect(() => {
//     if (!enabled) setActive(0);
//   }, [enabled]);
//   const current = journey[active];
//   const choose = (i) => {
//     setActive(i);
//     if (!enabled || !wrapper.current) return;
//     const rect = wrapper.current.getBoundingClientRect();
//     const y =
//       window.scrollY +
//       rect.top +
//       (wrapper.current.offsetHeight - window.innerHeight) *
//         (i / (journey.length - 1));
//     window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
//   };
//   return (
//     <section id="dm-journey" className="dm-wheel-section">
//       <div className="dm-shell">
//         <Reveal className="dm-section-head">
//           <Kicker light>THE MARKETING JOURNEY</Kicker>
//           <h2 className={type.heading + " text-white"}>
//             Good campaigns are
//             <br />
//             <span className="text-blue-300">built step by step.</span>
//           </h2>
//           <p className="mt-4 max-w-[610px] text-base leading-relaxed text-slate-300">
//             From research to measurement, here's how we approach digital
//             marketing.
//           </p>
//         </Reveal>
//       </div>
//       <div ref={wrapper} className={enabled ? "dm-wheel-scroll" : ""}>
//         {enabled ? (
//           <div className="dm-wheel-sticky">
//             <div className="dm-shell dm-wheel-grid">
//               <div className="dm-wheel-wrap" aria-hidden="true">
//                 <motion.div
//                   className="dm-wheel-ring"
//                   style={{ rotate: rotation }}
//                 >
//                   {journey.map((step, i) => {
//                     const angle = ((-90 - i * 72) * Math.PI) / 180;
//                     return (
//                       <div
//                         key={step.name}
//                         className={
//                           "dm-wheel-node" +
//                           (i === active ? " dm-wheel-active" : "")
//                         }
//                         style={{
//                           left: 50 + 40 * Math.cos(angle) + "%",
//                           top: 50 + 40 * Math.sin(angle) + "%",
//                         }}
//                       >
//                         <step.icon />
//                       </div>
//                     );
//                   })}
//                 </motion.div>
//                 <div className="dm-wheel-core">
//                   <current.icon />
//                   <span>{current.name}</span>
//                 </div>
//               </div>
//               <div className="dm-wheel-content">
//                 <div className="dm-step-buttons">
//                   {journey.map((step, i) => (
//                     <button
//                       key={step.name}
//                       type="button"
//                       onClick={() => choose(i)}
//                       aria-current={i === active ? "step" : undefined}
//                     >
//                       {step.name}
//                     </button>
//                   ))}
//                 </div>
//                 <AnimatePresence mode="wait">
//                   <motion.div
//                     key={current.name}
//                     initial={{ opacity: 0, x: 16 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     exit={{ opacity: 0, x: -12 }}
//                     transition={{ duration: 0.23 }}
//                   >
//                     <span className="text-sm font-semibold text-blue-300">
//                       {current.name}
//                     </span>
//                     <h3 className="mt-3 text-[clamp(2rem,4vw,3.45rem)] font-bold leading-tight tracking-[-0.045em] text-white">
//                       {current.text}
//                     </h3>
//                     <p className="mt-4 text-base leading-[1.8] text-slate-300">
//                       {current.description}
//                     </p>
//                   </motion.div>
//                 </AnimatePresence>
//                 <div className="dm-wheel-progress">
//                   <motion.div style={{ scaleX: scrollYProgress }} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="dm-shell dm-mobile-journey">
//             {journey.map((step) => (
//               <Reveal key={step.name} className="dm-mobile-step">
//                 <step.icon />
//                 <div>
//                   <h3 className="text-xl font-bold text-white">{step.text}</h3>
//                   <p className="mt-2 leading-relaxed text-slate-300">
//                     {step.description}
//                   </p>
//                 </div>
//               </Reveal>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// function ChapterDrift() {
//   const ref = useRef(null);
//   const enabled = useDesktopMotion();
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start end", "end start"],
//   });
//   const yLeft = useTransform(scrollYProgress, [0, 1], [36, -30]);
//   const yRight = useTransform(scrollYProgress, [0, 1], [-24, 40]);
//   return (
//     <section ref={ref} className="dm-shell dm-section dm-drift">
//       <Reveal className="dm-section-head">
//         <Kicker>MARKETING THAT MAKES SENSE</Kicker>
//         <h2 className={type.heading}>
//           More than clicks.
//           <br />
//           <span className="text-[#397ee9]">Better decisions.</span>
//         </h2>
//         <p className={"mt-4 " + type.paragraph}>
//           Focus on the actions that matter to your business, not vanity metrics
//           alone.
//         </p>
//       </Reveal>
//       <div className="dm-drift-grid">
//         <motion.div
//           style={enabled ? { y: yLeft } : undefined}
//           className="dm-drift-col"
//         >
//           <article className="dm-drift-card">
//             <SearchOutlined />
//             <h3 className={type.subheading}>Relevant discovery</h3>
//             <p className={"mt-3 " + type.paragraph}>
//               Match your campaign and content to real customer interests, search
//               intent and service locations.
//             </p>
//             <div className="dm-mini-graphic">
//               <div className="dm-mini-search">
//                 <SearchOutlined /> Your service in Madurai
//               </div>
//               <div>
//                 <span /> Relevant search result
//               </div>
//               <div>
//                 <span /> Useful landing page
//               </div>
//             </div>
//           </article>
//           <article className="dm-drift-card dm-drift-blue">
//             <MessageOutlined />
//             <h3 className={type.subheading + " text-white"}>Clear messaging</h3>
//             <p className="mt-3 text-base leading-relaxed text-blue-100">
//               Make your offer understandable, consistent and easy to act on
//               across the customer's journey.
//             </p>
//           </article>
//         </motion.div>
//         <motion.div
//           style={enabled ? { y: yRight } : undefined}
//           className="dm-drift-col"
//         >
//           <article className="dm-drift-card dm-drift-blue">
//             <AimOutlined />
//             <h3 className={type.subheading + " text-white"}>
//               Purposeful targeting
//             </h3>
//             <p className="mt-3 text-base leading-relaxed text-blue-100">
//               Choose appropriate audiences, channels and campaign objectives
//               instead of treating every visitor the same.
//             </p>
//           </article>
//           <article className="dm-drift-card">
//             <BarChartOutlined />
//             <h3 className={type.subheading}>Measurable outcomes</h3>
//             <p className={"mt-3 " + type.paragraph}>
//               Track relevant customer actions and review performance to help
//               improve the next campaign.
//             </p>
//             <div className="dm-mini-bars" aria-hidden="true">
//               {[38, 55, 45, 74, 64, 85, 76].map((h, i) => (
//                 <span key={i} style={{ height: h + "%" }} />
//               ))}
//             </div>
//             <span className="text-[10px] text-slate-500">
//               Illustrative chart
//             </span>
//           </article>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// function EnvelopeCTA() {
//   const ref = useRef(null);
//   const reduced = useReducedMotion();
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start end", "center center"],
//   });
//   const flap = useTransform(scrollYProgress, [0, 0.7], [0, 178]);
//   const lift = useTransform(scrollYProgress, [0.45, 1], [0, -58]);
//   const ribbon = useTransform(scrollYProgress, [0, 0.33], [1, 0]);
//   return (
//     <section ref={ref} className="dm-envelope-section">
//       <div className="dm-shell dm-envelope-grid">
//         <Reveal>
//           <Kicker>LET'S WORK TOGETHER</Kicker>
//           <h2 className={type.heading}>
//             Ready to reach
//             <br />
//             your next customer?
//           </h2>
//           <p className={"mt-5 " + type.paragraph}>
//             Tell us about your business, audience and marketing goals. We'll
//             help you explore the right next step.
//           </p>
//           <div className="dm-actions">
//             <CTA>Start a conversation</CTA>
//             <a
//               href="tel:+917397052527"
//               className="dm-btn dm-btn-outline rounded-full text-sm font-semibold"
//             >
//               +91 73970 52527
//             </a>
//           </div>
//         </Reveal>
//         <div className="dm-envelope-stage" aria-hidden="true">
//           <div className="dm-envelope">
//             <motion.div
//               className="dm-envelope-letter"
//               style={reduced ? { y: -58 } : { y: lift }}
//             >
//               <span>
//                 <MailOutlined /> GFORNEX TECHNOLOGIES
//               </span>
//               <strong>Let's grow.</strong>
//               <p>Make your business easier to discover.</p>
//             </motion.div>
//             <motion.div
//               className="dm-envelope-flap"
//               style={reduced ? { rotateX: 178 } : { rotateX: flap }}
//             />
//             <div className="dm-envelope-front" />
//             <motion.div
//               className="dm-envelope-ribbon"
//               style={reduced ? { opacity: 0 } : { opacity: ribbon }}
//             >
//               <span />
//               <div>G</div>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default function DigitalMarketing() {
//   useMetadata();
//   return (
//     <ConfigProvider
//       theme={{
//         algorithm: theme.defaultAlgorithm,
//         token: {
//           colorPrimary: blue,
//           colorText: navy,
//           colorTextSecondary: "#64748b",
//           colorBorder: "#dce5ef",
//           borderRadius: 12,
//           fontFamily: "inherit",
//         },
//         components: { Collapse: { headerBg: "#f4f7fc", contentBg: "#fff" } },
//       }}
//     >
//       <div className="dm-page">
//         <style>{styles}</style>
//         <Hero />
//         <ChannelSlider />
//         <WorksWheel />
//         <ChapterDrift />
//         <section className="dm-platforms">
//           <div className="dm-shell">
//             <Reveal>
//               <Kicker>TOOLS WE WORK WITH</Kicker>
//               <h2 className={type.heading}>Connect the right platforms.</h2>
//               <p className={"mt-4 " + type.paragraph}>
//                 Selected based on your campaign scope and business needs.
//               </p>
//             </Reveal>
//             <div className="dm-platform-grid">
//               {[
//                 [SearchOutlined, "Google Ads"],
//                 [AimOutlined, "Meta Ads Manager"],
//                 [InstagramOutlined, "Instagram"],
//                 [BarChartOutlined, "Google Analytics 4"],
//                 [ThunderboltOutlined, "Google Tag Manager"],
//                 [GlobalOutlined, "Google Business Profile"],
//               ].map(([Icon, label]) => (
//                 <Reveal key={label} className="dm-platform">
//                   <Icon />
//                   <span className="text-sm font-semibold">{label}</span>
//                 </Reveal>
//               ))}
//             </div>
//           </div>
//         </section>
//         <section className="dm-shell dm-section dm-faq">
//           <Reveal>
//             <Kicker>QUESTIONS ANSWERED</Kicker>
//             <h2 className={type.heading}>
//               Before we
//               <br />
//               get started.
//             </h2>
//           </Reveal>
//           <Collapse
//             accordion
//             items={questions.map(([q, a], i) => ({
//               key: String(i),
//               label: (
//                 <h3 className="text-[15px] font-semibold leading-snug text-[#0b1224]">
//                   {q}
//                 </h3>
//               ),
//               children: (
//                 <p className="text-sm leading-relaxed text-slate-500">{a}</p>
//               ),
//             }))}
//           />
//         </section>
//         <section className="dm-shell dm-related">
//           <h2 className="text-[clamp(1.65rem,3vw,2.5rem)] font-bold leading-tight tracking-tight">
//             Explore related services.
//           </h2>
//           <div>
//             {[
//               ["SEO Services", "seo"],
//               ["Google Business Profile", "google-business-profile"],
//               ["Web Development", "web-development"],
//             ].map(([name, slug]) => (
//               <Link
//                 key={slug}
//                 to={"/services/" + slug}
//                 className="text-sm font-semibold"
//               >
//                 {name}
//                 <ArrowRightOutlined />
//               </Link>
//             ))}
//           </div>
//         </section>
//         <EnvelopeCTA />
//         <div className="dm-shell dm-disclaimer">
//           Marketing outcomes depend on the offer, market, budget, campaign
//           execution and customer conversion process. Rankings, enquiries and
//           sales are not guaranteed.
//         </div>
//       </div>
//     </ConfigProvider>
//   );
// }

// const styles = `
// .dm-page{--navy:#0b1224;--blue:#397ee9;--line:#dce5ef;--muted:#64748b;background:white;color:var(--navy);overflow-x:clip;font-family:inherit}
// .dm-page *{box-sizing:border-box}:where(.dm-page h1,.dm-page h2,.dm-page h3,.dm-page p){margin:0}.dm-page a{text-decoration:none}.dm-page button:focus-visible,.dm-page a:focus-visible{outline:3px solid #82b3ff;outline-offset:4px}
// .dm-shell{max-width:1260px;margin:auto;padding-inline:40px}.dm-section{padding-block:92px;scroll-margin-top:90px}.dm-section-head{max-width:760px;margin-bottom:38px}.dm-kicker{display:flex;gap:10px;align-items:center;margin-bottom:20px}.dm-kicker>span{height:1px;width:26px;background:currentColor;flex:none}
// .dm-breadcrumb{display:flex;gap:10px;align-items:center;flex-wrap:wrap;color:var(--muted);font-size:12px;padding:24px 0 42px}.dm-breadcrumb a:hover{color:var(--blue)}
// .dm-hero{background:radial-gradient(ellipse at 90% 20%,#f0f6ff,white 62%);border-bottom:1px solid var(--line)}.dm-hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:55px;align-items:center;padding:12px 0 75px}.dm-line{display:block;overflow:hidden;padding:.06em 0 .11em}.dm-line>span{display:block}.dm-hero-grid p{margin-top:18px}
// .dm-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}.dm-btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:13px 21px;min-height:49px;border:1px solid var(--navy);transition:background .2s,color .2s,transform .16s;text-align:center}.dm-btn-dark{background:var(--navy);color:white}.dm-btn-dark:hover{background:white;color:var(--navy)}.dm-btn-outline{color:var(--navy);background:transparent}.dm-btn-outline:hover{background:var(--navy);color:white}.dm-btn-light{background:white;color:var(--navy)}.dm-btn:active{transform:scale(.97)}
// .dm-hero-art{position:relative;min-height:395px;border:1px solid var(--line);border-radius:24px;overflow:hidden;isolation:isolate;background:#e8f1ff;display:flex;align-items:center;justify-content:center;padding:35px}.dm-wave{position:absolute;inset:0;background:linear-gradient(145deg,#8dbaff,#397ee9 72%);clip-path:ellipse(94% 82% at 90% 100%);z-index:-1}.dm-hero-orbit{position:absolute;border-radius:50%;border:1px solid #ffffff70;aspect-ratio:1;pointer-events:none;z-index:-1}.dm-orbit-a{width:85%;top:-8%;left:12%}.dm-orbit-b{width:105%;top:-20%;left:2%}
// .dm-hero-panel{width:100%;max-width:380px;transform:rotate(-5deg);box-shadow:0 20px 50px #0b122438;border-radius:16px}.dm-float{position:absolute;display:flex;gap:9px;align-items:center;background:white;border:1px solid var(--line);border-radius:15px;padding:10px 13px;box-shadow:0 10px 20px #0b12241a}.dm-float>span{width:30px;height:30px;border-radius:9px;background:#e7f0ff;color:var(--blue);display:grid;place-items:center}.dm-float strong,.dm-float small{display:block}.dm-float strong{font-size:12px}.dm-float small{font-size:10px;color:var(--muted)}.dm-float-one{top:15%;left:3%}.dm-float-two{right:3%;bottom:12%}
// .dm-hero-foot{border-top:1px solid var(--line);padding:17px 0 23px;font-size:12px;color:var(--muted);display:flex;justify-content:space-between;gap:20px}.dm-hero-foot a{color:var(--navy);display:flex;align-items:center;gap:8px;font-weight:600}
// .dm-mock{border:1px solid #d4e3f5;border-radius:16px;background:white;color:var(--navy);overflow:hidden;min-width:0;text-align:left}.dm-mock header{display:flex;gap:9px;align-items:center;padding:12px 15px;border-bottom:1px solid #e7edf7}.dm-mock-mark{display:grid;place-items:center;width:28px;height:28px;background:var(--blue);color:white;border-radius:7px}.dm-mock header strong,.dm-mock header small{display:block}.dm-mock header strong{font-size:12px}.dm-mock header small{font-size:9px;letter-spacing:.04em;color:var(--muted)}.dm-mock-content{padding:16px;min-height:195px}.dm-mock-heading{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12px}.dm-mock-heading span{font-size:9px;background:#edf4ff;color:#416494;border-radius:40px;padding:4px 8px}
// .dm-chart{height:125px;display:flex;align-items:flex-end;justify-content:space-around;gap:6px;padding:0 8px;margin:15px 0;background:repeating-linear-gradient(to top,#e9eff9 0,#e9eff9 1px,transparent 1px,transparent 25%);border-bottom:1px solid #c8d8ed}.dm-chart span,.dm-mini-bars span{flex:1;max-width:23px;min-width:0;background:linear-gradient(#8bbaff,#397ee9);border-radius:5px 5px 0 0}.dm-mock-list>div{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--line);font-size:11px}.dm-mock-list>div:last-child{border:0}
// .dm-search{display:flex;align-items:center;gap:7px;border:1px solid #cbd9ee;border-radius:20px;padding:10px;font-size:11px;color:#4e6687}.dm-search-result{margin-top:15px;padding:14px;border:1px solid var(--line);border-radius:10px;display:grid;gap:8px}.dm-search-result small{font-size:10px;color:var(--muted)}.dm-search-result strong{color:#2462c0;font-size:15px}.dm-search-result p,.dm-ad p{font-size:11px;line-height:1.5;color:var(--muted)}.dm-search-result>span{color:var(--blue);font-size:11px}.dm-target{display:flex;flex-wrap:wrap;gap:6px;margin-top:15px}.dm-target>div{display:flex;align-items:center;gap:5px;color:#315e9c;font-size:10px;background:#eef4fd;border-radius:5px;padding:6px}
// .dm-ad{border:1px solid var(--line);border-radius:9px;padding:10px;display:grid;gap:9px}.dm-ad>span{font-size:10px;color:var(--muted)}.dm-ad-art{height:118px;background:var(--navy);color:white;border-radius:8px;position:relative;isolation:isolate;overflow:hidden;display:grid;place-items:center;align-items:end;padding:18px}.dm-ad-art div{position:absolute;width:70px;height:140px;background:linear-gradient(45deg,#397ee9,#a6c8ff);border-radius:50%;transform:rotate(-36deg);z-index:-1;top:-32%;left:9%}.dm-ad-art div:nth-child(2){left:42%;top:-43%}.dm-ad-art div:nth-child(3){left:75%;top:-26%}.dm-ad-art strong{font-size:19px;position:relative}.dm-ad-footer{display:flex;justify-content:space-between;gap:6px;color:var(--blue);font-size:10px}
// .dm-social-header{display:flex;align-items:center;gap:9px;margin-bottom:10px}.dm-social-header>span{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#edf4ff;color:var(--blue)}.dm-social-header strong,.dm-social-header small{display:block;font-size:11px}.dm-social-header small{color:var(--muted);font-size:9px}.dm-social-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}.dm-social-tile{aspect-ratio:1.15;display:flex;flex-direction:column;justify-content:space-between;padding:10px;color:white;font-size:10px;font-weight:700;border-radius:4px;background:linear-gradient(130deg,#397ee9,#102a56)}.dm-tile-1,.dm-tile-4{background:linear-gradient(145deg,#eef4ff,#bfdaff);color:#162c52}.dm-tile-2,.dm-tile-5{background:#0b1224}
// .dm-channel-tabs{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px}.dm-channel-tabs button,.dm-step-buttons button{background:#fff;border:1px solid var(--line);color:var(--muted);border-radius:40px;padding:10px 16px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:13px;font-weight:600;transition:background .2s,color .2s}.dm-channel-tabs button[aria-pressed=true]{background:var(--navy);color:white;border-color:var(--navy)}
// .dm-channel-slider{perspective:1000px}.dm-channel-card{display:grid;grid-template-columns:1fr 1fr;min-height:360px;overflow:hidden;border:1px solid var(--line);border-radius:20px;background:#fff;box-shadow:0 18px 50px #0b122410}.dm-channel-copy{padding:34px;display:flex;flex-direction:column;justify-content:center}.dm-channel-icon{width:45px;height:45px;border-radius:11px;background:#eaf2ff;color:var(--blue);display:grid;place-items:center;font-size:22px;margin-bottom:18px}.dm-channel-copy p{margin-top:14px}.dm-channel-visual{padding:35px;display:grid;place-items:center;min-height:340px}.dm-channel-visual .dm-mock{width:100%;max-width:365px;box-shadow:0 15px 35px #0b12241a}.dm-checklist{margin:20px 0 0;padding:0;list-style:none;display:grid;gap:10px}.dm-checklist li{display:flex;gap:9px;align-items:center;font-size:14px}.dm-checklist li .anticon{color:var(--blue)}
// .dm-slider-controls{display:flex;align-items:center;justify-content:space-between;margin-top:20px}.dm-slider-dots,.dm-slider-actions{display:flex;gap:9px;align-items:center}.dm-slider-dots button{border:0;background:#c7d6ea;width:12px;height:12px;border-radius:20px;cursor:pointer;transition:width .25s;padding:0}.dm-slider-dots .dm-dot-active{background:var(--blue);width:30px}.dm-slider-actions button{display:grid;place-items:center;border:1px solid var(--line);background:white;color:var(--navy);border-radius:50%;height:40px;width:40px;cursor:pointer;transition:background .2s,color .2s,transform .15s}.dm-slider-actions button:hover{background:var(--navy);color:white}.dm-slider-actions button:active{transform:scale(.94)}
// .dm-wheel-section{background:var(--navy);color:white;padding:76px 0 55px;scroll-margin-top:90px}.dm-wheel-section .dm-section-head p{margin-top:16px}.dm-wheel-scroll{height:230vh}.dm-wheel-sticky{position:sticky;top:90px;min-height:calc(100vh - 90px);display:flex;align-items:center;padding:28px 0}.dm-wheel-grid{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:65px;align-items:center}.dm-wheel-wrap{position:relative;max-width:440px;width:100%;aspect-ratio:1;margin:auto;background:radial-gradient(circle,#1c3a69 0,#0b1224 65%);border-radius:50%;display:grid;place-items:center}.dm-wheel-ring{position:absolute;inset:0;display:block;border:1px dashed #49658f;border-radius:50%;will-change:transform}.dm-wheel-ring::before{content:"";position:absolute;inset:10%;border:1px solid #43628b;border-radius:50%}.dm-wheel-node{position:absolute;transform:translate(-50%,-50%);height:56px;width:56px;background:#172b48;border:1px solid #49658f;border-radius:50%;display:grid;place-items:center;color:#b5d2ff;font-size:23px;transition:background .25s,border .25s}.dm-wheel-active{background:var(--blue);border-color:#87bbff;color:white;box-shadow:0 0 30px #397ee970}.dm-wheel-core{position:relative;width:40%;aspect-ratio:1;border:1px solid #49658f;border-radius:50%;background:#12213a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:white}.dm-wheel-core .anticon{font-size:36px;color:#91c4ff}.dm-wheel-core>span:last-child{font-size:13px;font-weight:600}
// .dm-wheel-content{min-width:0}.dm-step-buttons{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:28px}.dm-step-buttons button{color:#bed3f3;background:#14253e;border-color:#3b5477;padding:7px 11px;font-size:11px}.dm-step-buttons button[aria-current=step]{color:white;background:var(--blue);border-color:var(--blue)}.dm-wheel-content h3{margin-top:12px}.dm-wheel-content p{margin-top:16px}.dm-wheel-progress{height:3px;background:#263a57;margin-top:30px;border-radius:20px;overflow:hidden}.dm-wheel-progress>div{height:100%;background:#7cb2ff;transform-origin:left}
// .dm-mobile-journey{display:grid;gap:12px}.dm-mobile-step{display:flex;gap:14px;padding:18px;border:1px solid #314a70;background:#14233b;border-radius:12px}.dm-mobile-step>.anticon{font-size:21px;color:#86b8fa;margin-top:3px;flex:none}
// .dm-drift-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:35px 0 12px}.dm-drift-col{display:grid;gap:18px}.dm-drift-card{background:#f5f8fd;border:1px solid #dce6f3;border-radius:18px;padding:26px;min-height:220px}.dm-drift-card>.anticon{font-size:26px;color:var(--blue);margin-bottom:18px}.dm-drift-card p{margin-top:12px}.dm-drift-blue{background:var(--navy);border-color:#0b1224}.dm-drift-blue>.anticon{color:#92c2ff}.dm-mini-graphic{margin-top:22px;padding:14px;background:white;border:1px solid var(--line);border-radius:10px;display:grid;gap:10px}.dm-mini-graphic>div{display:flex;align-items:center;gap:8px;font-size:11px;color:#586d8b}.dm-mini-graphic>div>span{width:8px;height:8px;display:inline-block;border-radius:50%;background:var(--blue)}.dm-mini-search{border:1px solid var(--line);padding:8px;border-radius:15px}.dm-mini-bars{height:94px;display:flex;align-items:flex-end;justify-content:space-between;gap:10px;border-bottom:1px solid #bdcfe8;margin-top:24px}
// .dm-platforms{padding:65px 0;background:#f4f7fc;border-block:1px solid var(--line)}.dm-platforms p{margin-top:14px}.dm-platform-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:26px}.dm-platform{display:flex;align-items:center;gap:11px;background:white;padding:20px;border:1px solid var(--line);border-radius:10px}.dm-platform>.anticon{color:var(--blue);font-size:22px}
// .dm-faq{display:grid;grid-template-columns:.85fr 1.15fr;gap:50px}.dm-related{padding-bottom:75px}.dm-related>div{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}.dm-related a{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:18px;color:var(--navy);border:1px solid var(--line);border-radius:10px;transition:background .2s,color .2s}.dm-related a:hover{color:white;background:var(--navy)}.dm-related a:active{transform:scale(.98)}
// .dm-envelope-section{border-block:1px solid var(--line);background:linear-gradient(145deg,#f2f7ff,#ffffff);padding:56px 0}.dm-envelope-grid{display:grid;grid-template-columns:1fr 1fr;gap:35px;align-items:center}.dm-envelope-grid p{margin-top:18px}.dm-envelope-stage{height:300px;display:flex;justify-content:center;align-items:end;padding:10px 20px 22px;perspective:900px}.dm-envelope{position:relative;width:100%;max-width:370px;height:170px;border-radius:12px;background:#cbdfff;box-shadow:0 20px 35px #0b122422;transform-style:preserve-3d}.dm-envelope-letter{position:absolute;inset:8px 14px auto;height:155px;border-radius:8px;background:white;border:1px solid #d4e3f6;padding:15px;box-shadow:0 8px 18px #0b122414;z-index:1}.dm-envelope-letter span{font-size:10px;font-weight:700;letter-spacing:.09em;display:flex;align-items:center;gap:6px;color:var(--blue)}.dm-envelope-letter strong{display:block;font-size:29px;font-weight:800;letter-spacing:-.06em;margin-top:15px}.dm-envelope-letter p{font-size:11px;color:var(--muted);margin-top:4px}.dm-envelope-flap{height:100%;position:absolute;inset:0;transform-origin:top center;background:#688ed1;clip-path:polygon(0 0,100% 0,50% 62%);z-index:3;backface-visibility:visible}.dm-envelope-front{position:absolute;inset:0;z-index:2;background:linear-gradient(140deg,#e0edff,#b4cff7);clip-path:polygon(0 0,50% 64%,100% 0,100% 100%,0 100%);border-radius:0 0 12px 12px}.dm-envelope-ribbon{position:absolute;inset:0;z-index:4;display:grid;place-items:center}.dm-envelope-ribbon>span{position:absolute;width:25px;height:100%;background:#397ee9;left:calc(50% - 12.5px)}.dm-envelope-ribbon>div{display:grid;place-items:center;position:relative;background:var(--navy);color:white;width:40px;height:40px;border-radius:50%;font-weight:800;border:2px solid #87baff}
// .dm-disclaimer{font-size:12px;color:var(--muted);padding-top:20px;padding-bottom:30px;line-height:1.7}
// @media(max-width:1023px){.dm-shell{padding-inline:26px}.dm-section{padding-block:60px}.dm-hero-grid,.dm-faq,.dm-envelope-grid{grid-template-columns:1fr;gap:30px}.dm-hero-art{max-width:650px;width:100%;transform:none!important}.dm-hero-grid{padding-bottom:45px}.dm-channel-card{min-height:0}.dm-channel-copy{padding:25px}.dm-channel-visual{padding:20px}.dm-wheel-section{padding:55px 0}.dm-envelope-stage{height:260px}.dm-platform-grid{grid-template-columns:repeat(2,1fr)}}
// @media(max-width:650px){.dm-shell{padding-inline:16px}.dm-breadcrumb{padding-bottom:24px}.dm-section{padding-block:44px}.dm-hero-art{min-height:330px;padding:25px}.dm-hero-foot{flex-direction:column;gap:8px}.dm-actions{gap:8px}.dm-btn{width:100%}.dm-float{padding:7px 8px;gap:5px}.dm-float>span{width:26px;height:26px}.dm-float strong{font-size:10px}.dm-float small{font-size:8px}.dm-float-one{top:9%;left:2%}.dm-float-two{bottom:7%;right:2%}.dm-channel-card,.dm-drift-grid,.dm-platform-grid,.dm-related>div{grid-template-columns:1fr}.dm-channel-visual{min-height:0;padding:17px}.dm-channel-tabs{gap:6px}.dm-channel-tabs button{font-size:11px;padding:8px 10px}.dm-channel-copy{padding:20px}.dm-drift-card{padding:21px;min-height:0}.dm-drift-grid,.dm-drift-col{gap:12px}.dm-platforms{padding:45px 0}.dm-related{padding-bottom:45px}.dm-envelope-stage{height:240px}.dm-envelope{height:150px}.dm-envelope-letter{height:138px}.dm-envelope-letter strong{font-size:23px}}
// @media(prefers-reduced-motion:reduce){.dm-page *{scroll-behavior:auto!important;animation-duration:.001ms!important;transition-duration:.001ms!important}}
// `;
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Collapse, ConfigProvider, theme } from "antd";
import {
  ArrowRightOutlined,
  ArrowLeftOutlined,
  ArrowDownOutlined,
  SearchOutlined,
  FundProjectionScreenOutlined,
  InstagramOutlined,
  BarChartOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  AimOutlined,
  PhoneOutlined,
  CheckCircleOutlined,
  GlobalOutlined,
  LineChartOutlined,
  MessageOutlined,
  SendOutlined,
} from "@ant-design/icons";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
} from "motion/react";

const navy = "#0b1224";
const blue = "#397ee9";
const title = "Digital Marketing Company in Madurai | Gfornex Technologies";
const description =
  "Gfornex Technologies offers digital marketing services in Madurai, including Google Ads, Meta Ads, social media strategy, analytics and campaign optimization.";
const url = "https://gfornex.com/services/digital-marketing";
const type = {
  hero: "text-[clamp(3rem,6.2vw,6.6rem)] font-extrabold leading-[0.98] tracking-[-0.065em] text-[#0b1224]",
  heading:
    "text-[clamp(2rem,4.2vw,3.75rem)] font-extrabold leading-[1.07] tracking-[-0.045em]",
  subheading:
    "text-[clamp(1.2rem,2.2vw,1.7rem)] font-bold leading-tight tracking-[-0.03em]",
  paragraph: "text-base leading-[1.75] text-slate-500",
  kicker: "text-[10px] font-bold tracking-[0.17em] uppercase text-[#397ee9]",
};

const channels = [
  {
    name: "Google Ads",
    icon: SearchOutlined,
    tag: "Search intent",
    headline: "Be there when customers are looking.",
    description:
      "Plan relevant search campaigns around customer intent, location, offer and budget. Build clear landing pages and track meaningful actions.",
    items: [
      "Search campaign strategy",
      "Keyword and location targeting",
      "Conversion tracking",
    ],
    visual: "search",
    tone: "#e7f0ff",
  },
  {
    name: "Meta Ads",
    icon: AimOutlined,
    tag: "Audience discovery",
    headline: "Introduce your business to the right people.",
    description:
      "Create Facebook and Instagram campaigns around your audience, messaging and offer, then review how people respond.",
    items: [
      "Audience and creative planning",
      "Lead and website campaigns",
      "Campaign performance review",
    ],
    visual: "meta",
    tone: "#eef0fe",
  },
  {
    name: "Social media",
    icon: InstagramOutlined,
    tag: "Brand presence",
    headline: "A consistent presence, with a purpose.",
    description:
      "Plan content around the questions, interests and needs of your audience. Build a recognizable visual identity and useful messaging.",
    items: [
      "Content planning",
      "Social media creative direction",
      "Engagement and audience insights",
    ],
    visual: "social",
    tone: "#eaf3ff",
  },
  {
    name: "Analytics",
    icon: BarChartOutlined,
    tag: "Measurement",
    headline: "Understand what is actually working.",
    description:
      "Set up relevant tracking, review traffic and enquiry signals, and use those insights to improve your marketing decisions.",
    items: ["Google Analytics 4", "Conversion events", "Campaign reporting"],
    visual: "analytics",
    tone: "#edf3fa",
  },
];
const journey = [
  {
    name: "Research",
    text: "Understand your market.",
    description:
      "Explore your audience, competitors, offer and customer journey before deciding which channels to prioritize.",
    icon: TeamOutlined,
  },
  {
    name: "Strategy",
    text: "Plan around your goals.",
    description:
      "Choose appropriate campaign objectives, messaging, budget, channels and measurable actions.",
    icon: AimOutlined,
  },
  {
    name: "Create",
    text: "Make the message clear.",
    description:
      "Prepare relevant creative, ad copy and landing-page recommendations that match your audience's needs.",
    icon: FundProjectionScreenOutlined,
  },
  {
    name: "Launch",
    text: "Reach the right audience.",
    description:
      "Configure targeting, tracking and campaigns according to the agreed scope, then monitor their delivery.",
    icon: SendOutlined,
  },
  {
    name: "Measure",
    text: "Learn and improve.",
    description:
      "Review campaign data, assess enquiry quality and prioritize the next improvements based on observed results.",
    icon: LineChartOutlined,
  },
];
const questions = [
  [
    "What digital marketing services does Gfornex offer in Madurai?",
    "We provide digital marketing planning, Google Ads, Meta Ads, social media content strategy, search visibility support and analytics setup. The exact channels and deliverables depend on your business requirements.",
  ],
  [
    "How much does digital marketing cost?",
    "Costs depend on campaign scope, creative requirements, channels, management needs and advertising budget. We discuss these separately before proposing a plan.",
  ],
  [
    "Can you guarantee leads or sales?",
    "No. Results depend on your offer, audience, competition, budget, website and sales process. We focus on relevant targeting, useful measurement and continuous improvement.",
  ],
  [
    "Do you manage Google Ads and Instagram Ads?",
    "Yes. We can assess your existing account or help plan new Search, Facebook and Instagram campaigns, subject to the platforms' policies and agreed scope.",
  ],
  [
    "How do you measure performance?",
    "We agree on relevant actions such as enquiries, contact clicks or purchases, set up supported tracking and review campaign data to guide improvements.",
  ],
];

function useMetadata() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    const undo = [];
    const set = (selector, tag, identifying, attr, value) => {
      let el = document.head.querySelector(selector);
      const created = !el;
      if (!el) {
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
    };
    set(
      'meta[name="description"]',
      "meta",
      { name: "description" },
      "content",
      description,
    );
    set('link[rel="canonical"]', "link", { rel: "canonical" }, "href", url);
    Object.entries({
      "og:title": title,
      "og:description": description,
      "og:url": url,
    }).forEach(([key, value]) =>
      set(
        'meta[property="' + key + '"]',
        "meta",
        { property: key },
        "content",
        value,
      ),
    );
    const schema = document.createElement("script");
    schema.id = "gfornex-digital-marketing-schema";
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: "Digital Marketing",
          serviceType: "Digital marketing and digital advertising",
          description: description,
          url: url,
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
              name: "Digital Marketing",
              item: url,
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

function useDesktopMotion() {
  const reduced = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return desktop && !reduced;
}

function Reveal({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function Kicker({ children, light = false }) {
  return (
    <div
      className={"dm-kicker " + type.kicker + (light ? " !text-blue-300" : "")}
    >
      <span />
      {children}
    </div>
  );
}
function CTA({ children, href = "/contact", light = false }) {
  return (
    <Link
      to={href}
      className={
        "dm-btn text-sm font-semibold rounded-full " +
        (light ? "dm-btn-light" : "dm-btn-dark")
      }
    >
      {children}
      <ArrowRightOutlined />
    </Link>
  );
}

function CampaignVisual({ variant = "search" }) {
  return (
    <div
      className="dm-mock"
      aria-label="Illustrative digital marketing interface, not actual campaign performance"
    >
      <header>
        <span className="dm-mock-mark">
          <LineChartOutlined />
        </span>
        <div>
          <strong>Campaign workspace</strong>
          <small>Illustrative preview</small>
        </div>
      </header>
      {variant === "search" && (
        <div className="dm-mock-content">
          <div className="dm-search">
            <SearchOutlined />
            <span>business services near me</span>
          </div>
          <div className="dm-search-result">
            <small>Sponsored · Example business</small>
            <strong>Discover the right service for you</strong>
            <p>
              Clear messaging, a relevant offer and an easy way to get in touch.
            </p>
            <span>
              Visit website <ArrowRightOutlined />
            </span>
          </div>
          <div className="dm-target">
            <div>
              <AimOutlined /> Search intent
            </div>
            <div>
              <GlobalOutlined /> Location
            </div>
            <div>
              <MessageOutlined /> Enquiries
            </div>
          </div>
        </div>
      )}
      {variant === "meta" && (
        <div className="dm-mock-content">
          <div className="dm-ad">
            <span>Sponsored · Example creative</span>
            <div className="dm-ad-art">
              <div />
              <div />
              <div />
              <strong>Build what's next.</strong>
            </div>
            <p>Reach people with a clear, relevant offer.</p>
            <div className="dm-ad-footer">
              <span>Campaign creative</span>
              <span>
                Learn more <ArrowRightOutlined />
              </span>
            </div>
          </div>
        </div>
      )}
      {variant === "social" && (
        <div className="dm-mock-content">
          <div className="dm-social-header">
            <span>
              <InstagramOutlined />
            </span>
            <div>
              <strong>Content plan</strong>
              <small>Example brand feed</small>
            </div>
          </div>
          <div className="dm-social-grid">
            {["Discover", "Learn", "Connect", "Explore", "Create", "Grow"].map(
              (x, i) => (
                <div key={x} className={"dm-social-tile dm-tile-" + i}>
                  <span>{x}</span>
                  {i % 2 === 0 ? <ArrowRightOutlined /> : <MessageOutlined />}
                </div>
              ),
            )}
          </div>
        </div>
      )}
      {variant === "analytics" && (
        <div className="dm-mock-content">
          <div className="dm-mock-heading">
            <strong>Campaign insights</strong>
            <span>Sample view</span>
          </div>
          <div className="dm-chart" aria-hidden="true">
            {[36, 55, 44, 68, 57, 79, 70, 90, 77, 96].map((height, i) => (
              <span key={i} style={{ height: height + "%" }} />
            ))}
          </div>
          <div className="dm-mock-list">
            {["Website visits", "Contact actions", "Campaign enquiries"].map(
              (item) => (
                <div key={item}>
                  <span>{item}</span>
                  <ArrowRightOutlined />
                </div>
              ),
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Two consecutive 28-day sample periods, ending on 28 June.
const dmMetrics = [
  ["Visits", "Website visits",
    [142,168,153,194,178,162,131,175,219,193,237,212,224,171,209,236,254,218,266,248,196,238,284,259,313,279,298,338,
     208,235,214,269,243,218,179,228,296,254,325,302,317,245,278,342,361,302,384,356,281,310,396,353,431,394,418,474]],
  ["Clicks", "Ad clicks",
    [64,79,82,97,89,66,58,96,123,91,119,109,117,84,108,126,141,105,130,137,93,118,144,119,158,133,143,162,
     112,108,126,139,112,97,75,106,141,124,169,144,136,101,141,162,158,139,178,185,124,153,201,167,227,176,211,235]],
  ["Enquiries", "Campaign enquiries",
    [3,4,2,5,4,2,3,5,7,4,6,5,6,4,5,8,6,4,7,6,4,7,9,6,8,7,8,10,
     5,7,4,8,6,4,5,7,9,6,11,7,8,6,8,11,9,8,13,9,6,8,12,9,15,10,14,17]],
];
const dmSum = values => values.reduce((sum,n)=>sum+n,0);
const dmDate = day => day<=28 ? (day+3)+" May" : (day-28)+" Jun";

function CampaignReport() {
  const [period,setPeriod] = useState(28);
  const [metric,setMetric] = useState(0);
  const [cursor,setCursor] = useState(null);
  const reduced = useReducedMotion();
  const fillId = "dmFill"+React.useId().replace(/:/g,"");
  const [,label,days] = dmMetrics[metric];
  const series = days.slice(-period);
  const prior = days.slice(-period*2,-period);
  const delta = (dmSum(series)/dmSum(prior)-1)*100;
  const interval = Math.ceil(Math.max(...series,...prior)/4);
  const step = interval>50 ? 25 : interval>10 ? 5 : 1;
  const unit = Math.ceil(interval/step)*step;
  const y = n => 160-n*40/unit;
  const path = values => values.map((v,i)=>(i?"L":"M")+(i*420/(period-1))+" "+y(v)).join(" ");
  const current = cursor ?? period-1;
  const pct = current*100/(period-1);
  const first = 57-period;
  function inspect(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const fraction = Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));
    setCursor(Math.round(fraction*(period-1)));
  }

  return (
    <section className="dm-report" aria-label="Interactive campaign report using sample data">
      <header>
        <span className="dm-report-logo"><LineChartOutlined/></span>
        <div><strong>Campaign overview</strong><small>Sample data · All channels</small></div>
        <div className="dm-period" role="group" aria-label="Report period">
          {[7,28].map(n=>(
            <button key={n} type="button" aria-label={n+" days"} aria-pressed={period===n}
              onClick={()=>{setCursor(null);setPeriod(n);}}>{n}D</button>
          ))}
        </div>
      </header>
      <div className="dm-metric-list" role="group" aria-label="Chart metric">
        {dmMetrics.map(([short,name,data],i)=>(
          <button type="button" key={name} aria-pressed={metric===i}
            onClick={()=>{setMetric(i);setCursor(null);}}>
            <span>{short}</span>
            <strong>{dmSum(data.slice(-period)).toLocaleString("en-IN")}</strong>
          </button>
        ))}
      </div>
      <div className="dm-report-meta" aria-live="polite">
        <strong>{label}</strong>
        <span>{delta>0?"+":""}{delta.toFixed(1)}% vs prior {period} days</span>
      </div>
      <div className="dm-plot">
        {[0,1,2,3,4].map(i=><span className="dm-tick" style={{top:i*25+"%"}} key={i}>{(4-i)*unit}</span>)}
        <svg viewBox="0 0 420 160" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#397ee9" stopOpacity=".24"/>
              <stop offset="1" stopColor="#397ee9" stopOpacity=".015"/>
            </linearGradient>
          </defs>
          {[0,40,80,120,160].map(n=><path d={"M0 "+n+"H420"} key={n} stroke="#dce5ef" vectorEffect="non-scaling-stroke"/>)}
          <path d={path(prior)} fill="none" stroke="#8da1bd" strokeDasharray="4 5" strokeWidth="1.6" vectorEffect="non-scaling-stroke"/>
          <g key={metric+"-"+period}>
            <motion.path d={path(series)+"L420 160H0Z"} fill={"url(#"+fillId+")"}
              initial={reduced?false:{opacity:0}} animate={{opacity:1}} transition={{duration:.42}}/>
            <motion.path d={path(series)} stroke="#397ee9" strokeWidth="2.8" fill="none"
              strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke"
              initial={reduced?false:{pathLength:0}} animate={{pathLength:1}} transition={{duration:.6,ease:"easeOut"}}/>
          </g>
        </svg>
        <div className="dm-probe" role="slider" tabIndex={0}
          aria-label={label+" by date"} aria-valuemin={1} aria-valuemax={period}
          aria-valuenow={current+1} aria-valuetext={dmDate(first+current)+", "+series[current]}
          onPointerDown={inspect} onPointerMove={inspect}
          onPointerLeave={e=>{if(e.pointerType==="mouse")setCursor(null);}}
          onBlur={()=>setCursor(null)} onFocus={()=>setCursor(i=>i??period-1)}
          onKeyDown={e=>{
            const keys={ArrowRight:current+1,ArrowUp:current+1,ArrowLeft:current-1,ArrowDown:current-1,Home:0,End:period-1};
            if(e.key==="Escape"){setCursor(null);return;}
            if(!Object.hasOwn(keys,e.key))return;
            e.preventDefault();
            setCursor(Math.max(0,Math.min(period-1,keys[e.key])));
          }}>
          <span className="dm-hairline" style={{left:pct+"%"}}>
            <i style={{top:y(series[current])/1.6+"%"}}/>
          </span>
          {cursor!==null && <span className="dm-tooltip" style={{left:pct+"%",transform:"translateX(-"+pct+"%)"}}>
            <b>{dmDate(first+current)}</b> · {series[current]}
          </span>}
        </div>
        <div className="dm-dates" aria-hidden="true">
          {(period===7?[0,2,4,6]:[0,9,18,27]).map(i=><span key={i}>{dmDate(first+i)}</span>)}
        </div>
      </div>
      <footer><span>{dmDate(first)} – 28 Jun</span><span>{dmDate(first-period)} – {dmDate(first-1)}</span></footer>
    </section>
  );
}

function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const float = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const wave = useTransform(
    scrollYProgress,
    [0, 1],
    ["ellipse(94% 82% at 90% 100%)", "ellipse(115% 115% at 90% 100%)"],
  );
  return (
    <section className="dm-hero" ref={ref}>
      <div className="dm-shell">
        <nav className="dm-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/services">Services</Link>
          <span>/</span>
          <span aria-current="page">Digital Marketing</span>
        </nav>
        <Kicker>GFORNEX TECHNOLOGIES · DIGITAL MARKETING</Kicker>
        <div className="dm-hero-grid">
          <div>
            <h1 className={type.hero}>
              <span className="dm-line">
                <motion.span
                  initial={reduced ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  Digital marketing
                </motion.span>
              </span>
              <span className="dm-line text-[#397ee9]">
                <motion.span
                  initial={reduced ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  in Madurai.
                </motion.span>
              </span>
            </h1>
            <p className="mt-7 text-[clamp(1.15rem,2vw,1.4rem)] font-semibold leading-relaxed text-[#0b1224]">
              Be discovered. Be relevant. Be remembered.
            </p>
            <p className={"mt-3 max-w-[600px] " + type.paragraph}>
              Gfornex Technologies helps businesses reach relevant customers
              through Google Ads, Meta Ads, social media strategy and measurable
              digital marketing.
            </p>
            <div className="dm-actions">
              <CTA>Discuss your marketing goals</CTA>
              <a
                href="#dm-channels"
                className="dm-btn dm-btn-outline rounded-full text-sm font-semibold"
              >
                Explore our services <ArrowDownOutlined />
              </a>
            </div>
          </div>
          <motion.div
            className="dm-hero-art"
            style={reduced ? {} : { y: float }}
          >
            <motion.div
              className="dm-wave"
              style={reduced ? {} : { clipPath: wave }}
              aria-hidden="true"
            />
            <div className="dm-hero-orbit dm-orbit-a" aria-hidden="true" />
            <div className="dm-hero-orbit dm-orbit-b" aria-hidden="true" />
            <CampaignReport />
          </motion.div>
        </div>
        <div className="dm-hero-foot">
          <span>Strategy · Creative · Measurement</span>
          <a href="#dm-journey">
            Discover our approach <ArrowDownOutlined />
          </a>
        </div>
      </div>
    </section>
  );
}

function ChannelSlider() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();
  const current = channels[active];
  const go = (index, dir) => {
    setDirection(dir);
    setActive((index + channels.length) % channels.length);
  };
  return (
    <section className="dm-shell dm-section" id="dm-channels">
      <Reveal className="dm-section-head">
        <Kicker>OUR DIGITAL MARKETING SERVICES</Kicker>
        <h2 className={type.heading}>
          The right channel.
          <br />
          <span className="text-[#397ee9]">The right message.</span>
        </h2>
        <p className={"mt-4 " + type.paragraph}>
          Explore the channels we use to connect your business with the people
          it serves.
        </p>
      </Reveal>
      <div className="dm-channel-tabs" aria-label="Marketing channels">
        {channels.map((c, i) => (
          <button
            type="button"
            key={c.name}
            aria-pressed={i === active}
            onClick={() => go(i, i > active ? 1 : -1)}
          >
            <c.icon />
            {c.name}
          </button>
        ))}
      </div>
      <div
        className="dm-channel-slider"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(active + 1, 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(active - 1, -1);
          }
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={current.name}
            className="dm-channel-card"
            initial={
              reduced
                ? false
                : { opacity: 0, rotateY: direction * 11, x: direction * 24 }
            }
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            exit={
              reduced
                ? undefined
                : { opacity: 0, rotateY: direction * -9, x: direction * -24 }
            }
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="dm-channel-copy">
              <div className="dm-channel-icon">
                <current.icon />
              </div>
              <Kicker>{current.tag}</Kicker>
              <h3 className="text-[clamp(1.65rem,3.2vw,2.6rem)] font-bold leading-tight tracking-[-0.04em]">
                {current.headline}
              </h3>
              <p className={"mt-4 " + type.paragraph}>{current.description}</p>
              <ul className="dm-checklist">
                {current.items.map((item) => (
                  <li key={item}>
                    <CheckCircleOutlined />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="dm-channel-visual"
              style={{ background: current.tone }}
            >
              <CampaignVisual variant={current.visual} />
            </div>
          </motion.article>
        </AnimatePresence>
        <div className="dm-slider-controls">
          <div className="dm-slider-dots">
            {channels.map((c, i) => (
              <button
                key={c.name}
                type="button"
                aria-label={"Show " + c.name}
                aria-pressed={i === active}
                onClick={() => go(i, i > active ? 1 : -1)}
                className={i === active ? "dm-dot-active" : ""}
              />
            ))}
          </div>
          <div className="dm-slider-actions">
            <span
              className="tabular-nums text-xs text-slate-500"
              aria-live="polite"
            >
              {active + 1} / {channels.length}
            </span>
            <button
              type="button"
              aria-label="Previous marketing channel"
              onClick={() => go(active - 1, -1)}
            >
              <ArrowLeftOutlined />
            </button>
            <button
              type="button"
              aria-label="Next marketing channel"
              onClick={() => go(active + 1, 1)}
            >
              <ArrowRightOutlined />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorksWheel() {
  const enabled = useDesktopMotion();
  const wrapper = useRef(null);
  const { scrollYProgress } = useScroll({
    target: wrapper,
    offset: ["start start", "end end"],
  });
  const rotation = useTransform(scrollYProgress, [0, 1], [0, 288]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (enabled)
      setActive(
        Math.min(journey.length - 1, Math.round(value * (journey.length - 1))),
      );
  });
  useEffect(() => {
    if (!enabled) setActive(0);
  }, [enabled]);
  const current = journey[active];
  const choose = (i) => {
    setActive(i);
    if (!enabled || !wrapper.current) return;
    const rect = wrapper.current.getBoundingClientRect();
    const y =
      window.scrollY +
      rect.top +
      (wrapper.current.offsetHeight - window.innerHeight) *
        (i / (journey.length - 1));
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  };
  return (
    <section id="dm-journey" className="dm-wheel-section">
      <div className="dm-shell">
        <Reveal className="dm-section-head">
          <Kicker light>THE MARKETING JOURNEY</Kicker>
          <h2 className={type.heading + " text-white"}>
            Good campaigns are
            <br />
            <span className="text-blue-300">built step by step.</span>
          </h2>
          <p className="mt-4 max-w-[610px] text-base leading-relaxed text-slate-300">
            From research to measurement, here's how we approach digital
            marketing.
          </p>
        </Reveal>
      </div>
      <div ref={wrapper} className={enabled ? "dm-wheel-scroll" : ""}>
        {enabled ? (
          <div className="dm-wheel-sticky">
            <div className="dm-shell dm-wheel-grid">
              <div className="dm-wheel-wrap" aria-hidden="true">
                <motion.div
                  className="dm-wheel-ring"
                  style={{ rotate: rotation }}
                >
                  {journey.map((step, i) => {
                    const angle = ((-90 - i * 72) * Math.PI) / 180;
                    return (
                      <div
                        key={step.name}
                        className={
                          "dm-wheel-node" +
                          (i === active ? " dm-wheel-active" : "")
                        }
                        style={{
                          left: 50 + 40 * Math.cos(angle) + "%",
                          top: 50 + 40 * Math.sin(angle) + "%",
                        }}
                      >
                        <step.icon />
                      </div>
                    );
                  })}
                </motion.div>
                <div className="dm-wheel-core">
                  <current.icon />
                  <span>{current.name}</span>
                </div>
              </div>
              <div className="dm-wheel-content">
                <div className="dm-step-buttons">
                  {journey.map((step, i) => (
                    <button
                      key={step.name}
                      type="button"
                      onClick={() => choose(i)}
                      aria-current={i === active ? "step" : undefined}
                    >
                      {step.name}
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.name}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.23 }}
                  >
                    <span className="text-sm font-semibold text-blue-300">
                      {current.name}
                    </span>
                    <h3 className="mt-3 text-[clamp(2rem,4vw,3.45rem)] font-bold leading-tight tracking-[-0.045em] text-white">
                      {current.text}
                    </h3>
                    <p className="mt-4 text-base leading-[1.8] text-slate-300">
                      {current.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
                <div className="dm-wheel-progress">
                  <motion.div style={{ scaleX: scrollYProgress }} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="dm-shell dm-mobile-journey">
            {journey.map((step) => (
              <Reveal key={step.name} className="dm-mobile-step">
                <step.icon />
                <div>
                  <h3 className="text-xl font-bold text-white">{step.text}</h3>
                  <p className="mt-2 leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ChapterDrift() {
  const ref = useRef(null);
  const enabled = useDesktopMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yLeft = useTransform(scrollYProgress, [0, 1], [36, -30]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-24, 40]);
  return (
    <section ref={ref} className="dm-shell dm-section dm-drift">
      <Reveal className="dm-section-head">
        <Kicker>MARKETING THAT MAKES SENSE</Kicker>
        <h2 className={type.heading}>
          More than clicks.
          <br />
          <span className="text-[#397ee9]">Better decisions.</span>
        </h2>
        <p className={"mt-4 " + type.paragraph}>
          Focus on the actions that matter to your business, not vanity metrics
          alone.
        </p>
      </Reveal>
      <div className="dm-drift-grid">
        <motion.div
          style={enabled ? { y: yLeft } : undefined}
          className="dm-drift-col"
        >
          <article className="dm-drift-card">
            <SearchOutlined />
            <h3 className={type.subheading}>Relevant discovery</h3>
            <p className={"mt-3 " + type.paragraph}>
              Match your campaign and content to real customer interests, search
              intent and service locations.
            </p>
            <div className="dm-mini-graphic">
              <div className="dm-mini-search">
                <SearchOutlined /> Your service in Madurai
              </div>
              <div>
                <span /> Relevant search result
              </div>
              <div>
                <span /> Useful landing page
              </div>
            </div>
          </article>
          <article className="dm-drift-card dm-drift-blue">
            <MessageOutlined />
            <h3 className={type.subheading + " text-white"}>Clear messaging</h3>
            <p className="mt-3 text-base leading-relaxed text-blue-100">
              Make your offer understandable, consistent and easy to act on
              across the customer's journey.
            </p>
          </article>
        </motion.div>
        <motion.div
          style={enabled ? { y: yRight } : undefined}
          className="dm-drift-col"
        >
          <article className="dm-drift-card dm-drift-blue">
            <AimOutlined />
            <h3 className={type.subheading + " text-white"}>
              Purposeful targeting
            </h3>
            <p className="mt-3 text-base leading-relaxed text-blue-100">
              Choose appropriate audiences, channels and campaign objectives
              instead of treating every visitor the same.
            </p>
          </article>
          <article className="dm-drift-card">
            <BarChartOutlined />
            <h3 className={type.subheading}>Measurable outcomes</h3>
            <p className={"mt-3 " + type.paragraph}>
              Track relevant customer actions and review performance to help
              improve the next campaign.
            </p>
            <div className="dm-mini-bars" aria-hidden="true">
              {[38, 55, 45, 74, 64, 85, 76].map((h, i) => (
                <span key={i} style={{ height: h + "%" }} />
              ))}
            </div>
            <span className="text-[10px] text-slate-500">
              Illustrative chart
            </span>
          </article>
        </motion.div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section className="dm-shell dm-invite" aria-labelledby="dm-invite-heading">
      <div className="dm-invite-inner">
        <Reveal>
          <Kicker light>LET'S WORK TOGETHER</Kicker>
          <h2 id="dm-invite-heading">Ready to reach <span>your next customer?</span></h2>
          <p>Tell us about your business, audience and marketing goals. We'll help you explore the right next step.</p>
          <div className="dm-actions">
            <CTA light>Start a conversation</CTA>
            <a className="dm-call" href="tel:+917397052527">
              <PhoneOutlined /> +91 73970 52527
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function DigitalMarketing() {
  useMetadata();
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: blue,
          colorText: navy,
          colorTextSecondary: "#64748b",
          colorBorder: "#dce5ef",
          borderRadius: 12,
          fontFamily: "inherit",
        },
        components: { Collapse: { headerBg: "#f4f7fc", contentBg: "#fff" } },
      }}
    >
      <div className="dm-page">
        <style>{styles}</style>
        <Hero />
        <ChannelSlider />
        <WorksWheel />
        <ChapterDrift />
        <section className="dm-platforms">
          <div className="dm-shell">
            <Reveal>
              <Kicker>TOOLS WE WORK WITH</Kicker>
              <h2 className={type.heading}>Connect the right platforms.</h2>
              <p className={"mt-4 " + type.paragraph}>
                Selected based on your campaign scope and business needs.
              </p>
            </Reveal>
            <div className="dm-platform-grid">
              {[
                [SearchOutlined, "Google Ads"],
                [AimOutlined, "Meta Ads Manager"],
                [InstagramOutlined, "Instagram"],
                [BarChartOutlined, "Google Analytics 4"],
                [ThunderboltOutlined, "Google Tag Manager"],
                [GlobalOutlined, "Google Business Profile"],
              ].map(([Icon, label]) => (
                <Reveal key={label} className="dm-platform">
                  <Icon />
                  <span className="text-sm font-semibold">{label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="dm-shell dm-section dm-faq">
          <Reveal>
            <Kicker>QUESTIONS ANSWERED</Kicker>
            <h2 className={type.heading}>
              Before we
              <br />
              get started.
            </h2>
          </Reveal>
          <Collapse
            accordion
            items={questions.map(([q, a], i) => ({
              key: String(i),
              label: (
                <h3 className="text-[15px] font-semibold leading-snug text-[#0b1224]">
                  {q}
                </h3>
              ),
              children: (
                <p className="text-sm leading-relaxed text-slate-500">{a}</p>
              ),
            }))}
          />
        </section>
        <section className="dm-shell dm-related">
          <h2 className="text-[clamp(1.65rem,3vw,2.5rem)] font-bold leading-tight tracking-tight">
            Explore related services.
          </h2>
          <div>
            {[
              ["SEO Services", "seo"],
              ["Google Business Profile", "google-business-profile"],
              ["Web Development", "web-development"],
            ].map(([name, slug]) => (
              <Link
                key={slug}
                to={"/services/" + slug}
                className="text-sm font-semibold"
              >
                {name}
                <ArrowRightOutlined />
              </Link>
            ))}
          </div>
        </section>
        <ContactCTA />
        <div className="dm-shell dm-disclaimer">
          Marketing outcomes depend on the offer, market, budget, campaign
          execution and customer conversion process. Rankings, enquiries and
          sales are not guaranteed.
        </div>
      </div>
    </ConfigProvider>
  );
}

const styles = `
.dm-page{--navy:#0b1224;--blue:#397ee9;--line:#dce5ef;--muted:#64748b;background:white;color:var(--navy);overflow-x:clip;font-family:inherit}
.dm-page *{box-sizing:border-box}:where(.dm-page h1,.dm-page h2,.dm-page h3,.dm-page p){margin:0}.dm-page a{text-decoration:none}.dm-page button:focus-visible,.dm-page a:focus-visible{outline:3px solid #82b3ff;outline-offset:4px}
.dm-shell{max-width:1260px;margin:auto;padding-inline:40px}.dm-section{padding-block:92px;scroll-margin-top:90px}.dm-section-head{max-width:760px;margin-bottom:38px}.dm-kicker{display:flex;gap:10px;align-items:center;margin-bottom:20px}.dm-kicker>span{height:1px;width:26px;background:currentColor;flex:none}
.dm-breadcrumb{display:flex;gap:10px;align-items:center;flex-wrap:wrap;color:var(--muted);font-size:12px;padding:24px 0 42px}.dm-breadcrumb a:hover{color:var(--blue)}
.dm-hero{background:radial-gradient(ellipse at 90% 20%,#f0f6ff,white 62%);border-bottom:1px solid var(--line)}.dm-hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:55px;align-items:center;padding:12px 0 75px}.dm-line{display:block;overflow:hidden;padding:.06em 0 .11em}.dm-line>span{display:block}.dm-hero-grid p{margin-top:18px}
.dm-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}.dm-btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:13px 21px;min-height:49px;border:1px solid var(--navy);transition:background .2s,color .2s,transform .16s;text-align:center}.dm-btn-dark{background:var(--navy);color:white}.dm-btn-dark:hover{background:white;color:var(--navy)}.dm-btn-outline{color:var(--navy);background:transparent}.dm-btn-outline:hover{background:var(--navy);color:white}.dm-btn-light{background:white;color:var(--navy)}.dm-btn:active{transform:scale(.97)}
.dm-hero-art{position:relative;border:1px solid var(--line);border-radius:24px;overflow:hidden;isolation:isolate;background:#e8f1ff;display:flex;align-items:center;justify-content:center;padding:18px}.dm-wave{position:absolute;inset:0;background:linear-gradient(145deg,#8dbaff,#397ee9 72%);clip-path:ellipse(94% 82% at 90% 100%);z-index:-1}.dm-hero-orbit{position:absolute;border-radius:50%;border:1px solid #ffffff70;aspect-ratio:1;pointer-events:none;z-index:-1}.dm-orbit-a{width:85%;top:-8%;left:12%}.dm-orbit-b{width:105%;top:-20%;left:2%}
.dm-hero-foot{border-top:1px solid var(--line);padding:17px 0 23px;font-size:12px;color:var(--muted);display:flex;justify-content:space-between;gap:20px}.dm-hero-foot a{color:var(--navy);display:flex;align-items:center;gap:8px;font-weight:600}
.dm-mock{border:1px solid #d4e3f5;border-radius:16px;background:white;color:var(--navy);overflow:hidden;min-width:0;text-align:left}.dm-mock header{display:flex;gap:9px;align-items:center;padding:12px 15px;border-bottom:1px solid #e7edf7}.dm-mock-mark{display:grid;place-items:center;width:28px;height:28px;background:var(--blue);color:white;border-radius:7px}.dm-mock header strong,.dm-mock header small{display:block}.dm-mock header strong{font-size:12px}.dm-mock header small{font-size:9px;letter-spacing:.04em;color:var(--muted)}.dm-mock-content{padding:16px;min-height:195px}.dm-mock-heading{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12px}.dm-mock-heading span{font-size:9px;background:#edf4ff;color:#416494;border-radius:40px;padding:4px 8px}
.dm-chart{height:125px;display:flex;align-items:flex-end;justify-content:space-around;gap:6px;padding:0 8px;margin:15px 0;background:repeating-linear-gradient(to top,#e9eff9 0,#e9eff9 1px,transparent 1px,transparent 25%);border-bottom:1px solid #c8d8ed}.dm-chart span,.dm-mini-bars span{flex:1;max-width:23px;min-width:0;background:linear-gradient(#8bbaff,#397ee9);border-radius:5px 5px 0 0}.dm-mock-list>div{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--line);font-size:11px}.dm-mock-list>div:last-child{border:0}
.dm-search{display:flex;align-items:center;gap:7px;border:1px solid #cbd9ee;border-radius:20px;padding:10px;font-size:11px;color:#4e6687}.dm-search-result{margin-top:15px;padding:14px;border:1px solid var(--line);border-radius:10px;display:grid;gap:8px}.dm-search-result small{font-size:10px;color:var(--muted)}.dm-search-result strong{color:#2462c0;font-size:15px}.dm-search-result p,.dm-ad p{font-size:11px;line-height:1.5;color:var(--muted)}.dm-search-result>span{color:var(--blue);font-size:11px}.dm-target{display:flex;flex-wrap:wrap;gap:6px;margin-top:15px}.dm-target>div{display:flex;align-items:center;gap:5px;color:#315e9c;font-size:10px;background:#eef4fd;border-radius:5px;padding:6px}
.dm-ad{border:1px solid var(--line);border-radius:9px;padding:10px;display:grid;gap:9px}.dm-ad>span{font-size:10px;color:var(--muted)}.dm-ad-art{height:118px;background:var(--navy);color:white;border-radius:8px;position:relative;isolation:isolate;overflow:hidden;display:grid;place-items:center;align-items:end;padding:18px}.dm-ad-art div{position:absolute;width:70px;height:140px;background:linear-gradient(45deg,#397ee9,#a6c8ff);border-radius:50%;transform:rotate(-36deg);z-index:-1;top:-32%;left:9%}.dm-ad-art div:nth-child(2){left:42%;top:-43%}.dm-ad-art div:nth-child(3){left:75%;top:-26%}.dm-ad-art strong{font-size:19px;position:relative}.dm-ad-footer{display:flex;justify-content:space-between;gap:6px;color:var(--blue);font-size:10px}
.dm-social-header{display:flex;align-items:center;gap:9px;margin-bottom:10px}.dm-social-header>span{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#edf4ff;color:var(--blue)}.dm-social-header strong,.dm-social-header small{display:block;font-size:11px}.dm-social-header small{color:var(--muted);font-size:9px}.dm-social-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}.dm-social-tile{aspect-ratio:1.15;display:flex;flex-direction:column;justify-content:space-between;padding:10px;color:white;font-size:10px;font-weight:700;border-radius:4px;background:linear-gradient(130deg,#397ee9,#102a56)}.dm-tile-1,.dm-tile-4{background:linear-gradient(145deg,#eef4ff,#bfdaff);color:#162c52}.dm-tile-2,.dm-tile-5{background:#0b1224}
.dm-channel-tabs{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px}.dm-channel-tabs button,.dm-step-buttons button{background:#fff;border:1px solid var(--line);color:var(--muted);border-radius:40px;padding:10px 16px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:13px;font-weight:600;transition:background .2s,color .2s}.dm-channel-tabs button[aria-pressed=true]{background:var(--navy);color:white;border-color:var(--navy)}
.dm-channel-slider{perspective:1000px}.dm-channel-card{display:grid;grid-template-columns:1fr 1fr;min-height:360px;overflow:hidden;border:1px solid var(--line);border-radius:20px;background:#fff;box-shadow:0 18px 50px #0b122410}.dm-channel-copy{padding:34px;display:flex;flex-direction:column;justify-content:center}.dm-channel-icon{width:45px;height:45px;border-radius:11px;background:#eaf2ff;color:var(--blue);display:grid;place-items:center;font-size:22px;margin-bottom:18px}.dm-channel-copy p{margin-top:14px}.dm-channel-visual{padding:35px;display:grid;place-items:center;min-height:340px}.dm-channel-visual .dm-mock{width:100%;max-width:365px;box-shadow:0 15px 35px #0b12241a}.dm-checklist{margin:20px 0 0;padding:0;list-style:none;display:grid;gap:10px}.dm-checklist li{display:flex;gap:9px;align-items:center;font-size:14px}.dm-checklist li .anticon{color:var(--blue)}
.dm-slider-controls{display:flex;align-items:center;justify-content:space-between;margin-top:20px}.dm-slider-dots,.dm-slider-actions{display:flex;gap:9px;align-items:center}.dm-slider-dots button{border:0;background:#c7d6ea;width:12px;height:12px;border-radius:20px;cursor:pointer;transition:width .25s;padding:0}.dm-slider-dots .dm-dot-active{background:var(--blue);width:30px}.dm-slider-actions button{display:grid;place-items:center;border:1px solid var(--line);background:white;color:var(--navy);border-radius:50%;height:40px;width:40px;cursor:pointer;transition:background .2s,color .2s,transform .15s}.dm-slider-actions button:hover{background:var(--navy);color:white}.dm-slider-actions button:active{transform:scale(.94)}
.dm-wheel-section{background:var(--navy);color:white;padding:76px 0 55px;scroll-margin-top:90px}.dm-wheel-section .dm-section-head p{margin-top:16px}.dm-wheel-scroll{height:230vh}.dm-wheel-sticky{position:sticky;top:90px;min-height:calc(100vh - 90px);display:flex;align-items:center;padding:28px 0}.dm-wheel-grid{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:65px;align-items:center}.dm-wheel-wrap{position:relative;max-width:440px;width:100%;aspect-ratio:1;margin:auto;background:radial-gradient(circle,#1c3a69 0,#0b1224 65%);border-radius:50%;display:grid;place-items:center}.dm-wheel-ring{position:absolute;inset:0;display:block;border:1px dashed #49658f;border-radius:50%;will-change:transform}.dm-wheel-ring::before{content:"";position:absolute;inset:10%;border:1px solid #43628b;border-radius:50%}.dm-wheel-node{position:absolute;transform:translate(-50%,-50%);height:56px;width:56px;background:#172b48;border:1px solid #49658f;border-radius:50%;display:grid;place-items:center;color:#b5d2ff;font-size:23px;transition:background .25s,border .25s}.dm-wheel-active{background:var(--blue);border-color:#87bbff;color:white;box-shadow:0 0 30px #397ee970}.dm-wheel-core{position:relative;width:40%;aspect-ratio:1;border:1px solid #49658f;border-radius:50%;background:#12213a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:white}.dm-wheel-core .anticon{font-size:36px;color:#91c4ff}.dm-wheel-core>span:last-child{font-size:13px;font-weight:600}
.dm-wheel-content{min-width:0}.dm-step-buttons{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:28px}.dm-step-buttons button{color:#bed3f3;background:#14253e;border-color:#3b5477;padding:7px 11px;font-size:11px}.dm-step-buttons button[aria-current=step]{color:white;background:var(--blue);border-color:var(--blue)}.dm-wheel-content h3{margin-top:12px}.dm-wheel-content p{margin-top:16px}.dm-wheel-progress{height:3px;background:#263a57;margin-top:30px;border-radius:20px;overflow:hidden}.dm-wheel-progress>div{height:100%;background:#7cb2ff;transform-origin:left}
.dm-mobile-journey{display:grid;gap:12px}.dm-mobile-step{display:flex;gap:14px;padding:18px;border:1px solid #314a70;background:#14233b;border-radius:12px}.dm-mobile-step>.anticon{font-size:21px;color:#86b8fa;margin-top:3px;flex:none}
.dm-drift-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:35px 0 12px}.dm-drift-col{display:grid;gap:18px}.dm-drift-card{background:#f5f8fd;border:1px solid #dce6f3;border-radius:18px;padding:26px;min-height:220px}.dm-drift-card>.anticon{font-size:26px;color:var(--blue);margin-bottom:18px}.dm-drift-card p{margin-top:12px}.dm-drift-blue{background:var(--navy);border-color:#0b1224}.dm-drift-blue>.anticon{color:#92c2ff}.dm-mini-graphic{margin-top:22px;padding:14px;background:white;border:1px solid var(--line);border-radius:10px;display:grid;gap:10px}.dm-mini-graphic>div{display:flex;align-items:center;gap:8px;font-size:11px;color:#586d8b}.dm-mini-graphic>div>span{width:8px;height:8px;display:inline-block;border-radius:50%;background:var(--blue)}.dm-mini-search{border:1px solid var(--line);padding:8px;border-radius:15px}.dm-mini-bars{height:94px;display:flex;align-items:flex-end;justify-content:space-between;gap:10px;border-bottom:1px solid #bdcfe8;margin-top:24px}
.dm-platforms{padding:65px 0;background:#f4f7fc;border-block:1px solid var(--line)}.dm-platforms p{margin-top:14px}.dm-platform-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:26px}.dm-platform{display:flex;align-items:center;gap:11px;background:white;padding:20px;border:1px solid var(--line);border-radius:10px}.dm-platform>.anticon{color:var(--blue);font-size:22px}
.dm-faq{display:grid;grid-template-columns:.85fr 1.15fr;gap:50px}.dm-related{padding-bottom:75px}.dm-related>div{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}.dm-related a{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:18px;color:var(--navy);border:1px solid var(--line);border-radius:10px;transition:background .2s,color .2s}.dm-related a:hover{color:white;background:var(--navy)}.dm-related a:active{transform:scale(.98)}
.dm-disclaimer{font-size:12px;color:var(--muted);padding-top:20px;padding-bottom:30px;line-height:1.7}
@media(max-width:1023px){.dm-shell{padding-inline:26px}.dm-section{padding-block:60px}.dm-hero-grid,.dm-faq{grid-template-columns:1fr;gap:30px}.dm-hero-art{max-width:650px;width:100%;transform:none!important}.dm-hero-grid{padding-bottom:45px}.dm-channel-card{min-height:0}.dm-channel-copy{padding:25px}.dm-channel-visual{padding:20px}.dm-wheel-section{padding:55px 0}.dm-platform-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:650px){.dm-shell{padding-inline:16px}.dm-breadcrumb{padding-bottom:24px}.dm-section{padding-block:44px}.dm-hero-art{padding:7px}.dm-hero-foot{flex-direction:column;gap:8px}.dm-actions{gap:8px}.dm-btn{width:100%}.dm-channel-card,.dm-drift-grid,.dm-platform-grid,.dm-related>div{grid-template-columns:1fr}.dm-channel-visual{min-height:0;padding:17px}.dm-channel-tabs{gap:6px}.dm-channel-tabs button{font-size:11px;padding:8px 10px}.dm-channel-copy{padding:20px}.dm-drift-card{padding:21px;min-height:0}.dm-drift-grid,.dm-drift-col{gap:12px}.dm-platforms{padding:45px 0}.dm-related{padding-bottom:45px}}
.dm-hero-grid>*{min-width:0}
.dm-hero-art{margin-inline:auto;width:100%}
.dm-report{width:100%;min-width:0;background:white;border-radius:17px;padding:clamp(15px,1.6vw,24px);box-shadow:0 10px 30px #10265d26;font-variant-numeric:tabular-nums;line-height:1.4}
.dm-report header,.dm-report-meta,.dm-report footer,.dm-dates,.dm-report footer span,.dm-period{display:flex;align-items:center}
.dm-report header{gap:10px;font-size:15px;letter-spacing:-.02em}
.dm-report-logo{background:#edf4ff;color:#205dc0;width:36px;height:36px;display:grid;place-items:center;border-radius:11px;font-size:19px}
.dm-report small{display:block;color:#566781;font-size:11px;letter-spacing:0;margin-top:2px}
.dm-period{margin-left:auto;padding:2px;border-radius:12px;background:#eff4fa}
.dm-report button{cursor:pointer;border:none;background:transparent;color:#52637b}
.dm-period button{width:44px;height:44px;border-radius:10px;font-size:12px;font-weight:650;padding:0}
.dm-period button[aria-pressed=true]{color:white;background:var(--navy)}
.dm-metric-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:19px 0;border-bottom:1px solid var(--line)}
.dm-metric-list button{padding:10px 8%;text-align:left;font-size:12px;border-bottom:2px solid transparent;border-radius:9px 9px 0 0}
.dm-metric-list strong{display:block;color:var(--navy);font-size:clamp(21px,2vw,28px);letter-spacing:-.045em}
.dm-metric-list button[aria-pressed=true]{color:#2154ab;border-color:var(--blue);background:#eff6ff}
.dm-metric-list button[aria-pressed=true] strong{color:inherit}
.dm-report-meta,.dm-report footer,.dm-dates{justify-content:space-between;gap:6px;flex-wrap:wrap}
.dm-report-meta{font-size:12px}
.dm-report-meta span{color:#067357;font-weight:600;font-size:11px}
.dm-plot{margin:22px 6px 42px 32px;height:clamp(142px,13vw,188px);position:relative;color:#566781;font-size:11px}
.dm-plot>svg{display:block;width:100%;height:100%;overflow:visible}
.dm-tick{position:absolute;right:calc(100% + 8px);transform:translateY(-50%)}
.dm-probe{position:absolute;inset:0;touch-action:pan-y pinch-zoom;cursor:crosshair;user-select:none}
.dm-probe:focus-visible{outline:2px solid var(--blue);outline-offset:5px}
.dm-hairline{position:absolute;height:100%;pointer-events:none}
.dm-hairline:has(+.dm-tooltip){border-left:1px dashed #7299d8}
.dm-hairline i{position:absolute;width:11px;height:11px;border:2px solid white;background:#397ee9;box-shadow:0 0 0 3px #397ee930;transform:translate(-50%,-50%);border-radius:50%}
.dm-tooltip{position:absolute;background:var(--navy);color:white;border-radius:7px;white-space:nowrap;padding:7px 10px;pointer-events:none;top:68%}
.dm-dates{position:absolute;top:calc(100% + 10px);width:100%}
.dm-report footer{justify-content:center;gap:6px 16px;color:#52637b;font-size:11px;border-top:1px solid var(--line);padding-top:13px}
.dm-report footer span:before{content:"";width:16px;border-top:2px solid var(--blue);margin-right:5px}
.dm-report footer span+span:before{border-top:2px dashed #8da1bd}
.dm-invite-inner{padding:clamp(44px,6vw,84px) 24px;border-radius:24px;text-align:center;color:white;background:radial-gradient(ellipse at 50% 155%,#397ee9,transparent 62%),linear-gradient(115deg,#0b1224,#10274d)}
.dm-invite .dm-kicker,.dm-invite .dm-actions{justify-content:center}
.dm-invite .dm-kicker:after{content:"";width:26px;height:1px;background:currentColor}
.dm-invite h2{font-size:clamp(28px,5.1vw,72px);font-weight:700;line-height:1.1;letter-spacing:-.055em;color:white}
.dm-invite h2 span{display:block;color:#a8cdff}
.dm-invite p{margin:20px auto 0;max-width:490px;color:#d6e3f7;line-height:1.65;font-size:clamp(15px,1.3vw,18px)}
.dm-call{display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:999px;color:white;border:1px solid #ffffff65;font-size:14px;font-weight:600;padding:12px 21px;min-height:49px}
.dm-invite .dm-btn-light{border-color:white}
.dm-invite .dm-btn-light:hover{background:#dbeafe;color:var(--navy)}
.dm-call:hover{background:#ffffff18;color:white}
@media(max-width:650px){
.dm-call{width:100%}
.dm-invite-inner{padding-inline:18px;border-radius:18px}
.dm-report header{font-size:14px;gap:6px}
.dm-report-logo{display:none}
.dm-report-meta,.dm-metric-list button{font-size:11px}
.dm-report footer,.dm-plot{font-size:10px}
.dm-report footer{column-gap:10px}
}
@media(prefers-reduced-motion:reduce){.dm-page *{scroll-behavior:auto!important;animation-duration:.001ms!important;transition-duration:.001ms!important}}
`;
