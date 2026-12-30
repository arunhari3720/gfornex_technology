// import React, { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import { Collapse, ConfigProvider, theme } from "antd";
// import {
//   ArrowRightOutlined,
//   ArrowLeftOutlined,
//   CheckOutlined,
//   CalendarOutlined,
//   CodeOutlined,
//   ApiOutlined,
//   MobileOutlined,
//   ExperimentOutlined,
//   ClockCircleOutlined,
//   EnvironmentOutlined,
//   WifiOutlined,
//   AppstoreOutlined,
// } from "@ant-design/icons";
// import {
//   motion,
//   AnimatePresence,
//   useScroll,
//   useTransform,
//   useReducedMotion,
// } from "motion/react";

// const pageUrl = "https://gfornex.com/services/mobile-app-development";
// const seoTitle = "Mobile App Development in Madurai | Gfornex Technologies";
// const seoDescription =
//   "Plan and build mobile apps with Gfornex Technologies in Madurai. Explore app design, Android development, API integration, testing and release support.";
// function useSeo() {
//   useEffect(() => {
//     const previous = document.title;
//     document.title = seoTitle;
//     const restore = [];
//     function set(selector, tag, attrs, key, value) {
//       let el = document.head.querySelector(selector);
//       const created = !el;
//       if (!el) {
//         el = document.createElement(tag);
//         Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
//         document.head.append(el);
//       }
//       const old = el.getAttribute(key);
//       el.setAttribute(key, value);
//       restore.push(() => {
//         if (created) el.remove();
//         else if (old === null) el.removeAttribute(key);
//         else el.setAttribute(key, old);
//       });
//     }
//     set(
//       'meta[name="description"]',
//       "meta",
//       { name: "description" },
//       "content",
//       seoDescription,
//     );
//     set('link[rel="canonical"]', "link", { rel: "canonical" }, "href", pageUrl);
//     Object.entries({
//       "og:title": seoTitle,
//       "og:description": seoDescription,
//       "og:url": pageUrl,
//     }).forEach(([key, val]) =>
//       set(
//         'meta[property="' + key + '"]',
//         "meta",
//         { property: key },
//         "content",
//         val,
//       ),
//     );
//     const script = document.createElement("script");
//     script.id = "gfornex-mobile-app-service-schema";
//     script.type = "application/ld+json";
//     script.textContent = JSON.stringify({
//       "@context": "https://schema.org",
//       "@graph": [
//         {
//           "@type": "Service",
//           name: "Mobile App Development",
//           serviceType: "Mobile app development",
//           url: pageUrl,
//           description: seoDescription,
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
//               name: "Mobile App Development",
//               item: pageUrl,
//             },
//           ],
//         },
//       ],
//     });
//     document.head.append(script);
//     return () => {
//       script.remove();
//       restore.reverse().forEach((fn) => fn());
//       document.title = previous;
//     };
//   }, []);
// }

// const shell = "mx-auto w-full max-w-[1300px] px-5 sm:px-10 lg:px-14";
// const heading =
//   "text-[clamp(2.2rem,4.4vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.055em]";
// const copy = "text-[17px] leading-[1.8] text-slate-500";
// const classes = [
//   {
//     name: "Morning flow",
//     duration: "45 min",
//     times: ["7:00 AM", "8:30 AM", "10:00 AM"],
//   },
//   {
//     name: "Core balance",
//     duration: "30 min",
//     times: ["9:00 AM", "4:00 PM", "6:00 PM"],
//   },
//   {
//     name: "Slow stretch",
//     duration: "40 min",
//     times: ["5:00 PM", "6:30 PM", "7:30 PM"],
//   },
// ];
// const services = [
//   [
//     MobileOutlined,
//     "Mobile UI & UX",
//     "We map the steps people take, then turn them into screens you can try before development begins.",
//   ],
//   [
//     CodeOutlined,
//     "App development",
//     "We build Android and cross-platform features around the devices, connectivity and usage patterns of your audience.",
//   ],
//   [
//     ApiOutlined,
//     "Backend & APIs",
//     "Connect the app to your booking calendar, product catalogue or internal system through supported APIs.",
//   ],
//   [
//     ExperimentOutlined,
//     "Testing & release",
//     "Check important flows on agreed devices, handle network errors and prepare the app for submission.",
//   ],
// ];
// const chapters = [
//   [
//     "Booking apps",
//     "Reserve a slot",
//     "Show available times, prevent conflicting bookings and let customers reschedule without calling your team.",
//     CalendarOutlined,
//     ["Select a service", "Choose a time", "Review booking"],
//   ],
//   [
//     "Retail apps",
//     "Find and reorder",
//     "Help returning customers check availability, revisit their favourites and follow the progress of an order.",
//     AppstoreOutlined,
//     ["Browse the catalogue", "Review basket", "Track delivery"],
//   ],
//   [
//     "Field service apps",
//     "Update a job on site",
//     "Give field teams a clear task list, directions and a way to record work while they are away from the office.",
//     EnvironmentOutlined,
//     ["View assignments", "Open job details", "Submit a report"],
//   ],
// ];
// const questions = [
//   [
//     "What does mobile app development cost in Madurai?",
//     "The estimate depends on the platforms, screens, integrations and testing you need. Share one key customer journey and any existing systems so we can scope a first release.",
//   ],
//   [
//     "Can we start with a prototype?",
//     "Yes. A clickable prototype lets your team test navigation and identify missing steps before committing to development.",
//   ],
//   [
//     "Can the app use my existing website or database?",
//     "We review the existing backend, APIs and user permissions. If the required functions are missing, we can scope the additional backend work.",
//   ],
//   [
//     "Can you help publish the app?",
//     "Submission preparation and release support can be included in the project. You will need the relevant developer account. Each store makes its own approval decision.",
//   ],
//   [
//     "What happens after launch?",
//     "We can plan maintenance, bug fixes and feature updates around your release schedule. Support terms are agreed in the project scope.",
//   ],
// ];

// function Label({ children }) {
//   return (
//     <div className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.2em] text-[#2a65c1]">
//       <span className="h-px w-9 bg-current" />
//       {children}
//     </div>
//   );
// }
// function Action({ children }) {
//   return (
//     <Link
//       to="/contact"
//       className="inline-flex items-center justify-center gap-5 rounded-full border border-[#0b1224] bg-[#0b1224] px-6 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0b1224] active:scale-95"
//     >
//       {children}
//       <ArrowRightOutlined />
//     </Link>
//   );
// }
// function Rise({ children, delay = 0 }) {
//   const reduce = useReducedMotion();
//   return (
//     <motion.div
//       initial={reduce ? false : { opacity: 0, y: 25 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.12 }}
//       transition={{ delay, duration: 0.55 }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function Phone() {
//   const [screen, setScreen] = useState(0);
//   const [selected, select] = useState(0);
//   const [time, setTime] = useState("");
//   const [direction, setDirection] = useState(1);
//   const reduce = useReducedMotion();
//   const item = classes[selected];
//   const focus = useRef(null);
//   const interacted = useRef(false);
//   function go(next) {
//     interacted.current = true;
//     setDirection(next > screen ? 1 : -1);
//     setScreen(next);
//   }
//   useEffect(() => {
//     if (interacted.current) focus.current?.focus({ preventScroll: true });
//   }, [screen]);
//   return (
//     <div className="relative mx-auto w-full max-w-[288px] rounded-[44px] border-[7px] border-[#0b1224] bg-white p-2 text-[#0b1224] shadow-[0_28px_60px_-20px_#193e83aa] ring-2 ring-slate-400">
//       <div
//         className="flex items-center justify-between px-4 pt-1 text-[11px] font-bold"
//         aria-hidden="true"
//       >
//         9:41
//         <span className="h-5 w-20 rounded-full bg-[#0b1224]" />
//         <WifiOutlined />
//       </div>
//       <div className="min-h-[432px] overflow-hidden px-2 pb-2 pt-5">
//         <div className="mb-5 flex items-center justify-between">
//           <span className="text-xl font-extrabold tracking-[-.06em]">
//             Forma<span className="text-[#397ee9]">.</span>
//           </span>
//           <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold text-blue-800">
//             Studio demo
//           </span>
//         </div>
//         <div className="mb-4 flex gap-1" aria-hidden="true">
//           {[0, 1, 2].map((i) => (
//             <div
//               key={i}
//               className={
//                 "h-1 flex-1 rounded-full " +
//                 (i <= screen ? "bg-[#397ee9]" : "bg-slate-100")
//               }
//             />
//           ))}
//         </div>
//         <h2
//           ref={focus}
//           tabIndex={-1}
//           className="mb-4 text-[21px] font-bold leading-tight tracking-tight outline-none"
//         >
//           {["Choose a class", "Pick a time", "Demo complete"][screen]}
//         </h2>
//         <AnimatePresence mode="wait" initial={false}>
//           <motion.div
//             key={screen}
//             initial={reduce ? false : { x: direction * 50, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: reduce ? 0 : 0.2 }}
//           >
//             {screen === 0 && (
//               <>
//                 <div className="gfma-land relative mb-3 flex h-[106px] items-end overflow-hidden rounded-2xl bg-[#bddaff] p-3">
//                   <span className="relative z-10 text-xs font-bold text-white">
//                     Tomorrow’s classes
//                   </span>
//                 </div>
//                 {classes.map((c, i) => (
//                   <button
//                     key={c.name}
//                     type="button"
//                     onClick={() => {
//                       select(i);
//                       setTime("");
//                       go(1);
//                     }}
//                     className="flex w-full items-center justify-between border-b border-slate-100 py-3 text-left text-[13px] font-bold hover:text-blue-700"
//                   >
//                     <span>
//                       {c.name}
//                       <small className="block font-normal text-slate-500">
//                         {c.duration}
//                       </small>
//                     </span>
//                     <ArrowRightOutlined />
//                   </button>
//                 ))}
//               </>
//             )}
//             {screen === 1 && (
//               <>
//                 <div className="mb-4 rounded-2xl bg-blue-50 p-4 text-sm font-bold">
//                   {item.name}
//                   <div className="mt-1 text-xs font-normal text-slate-600">
//                     Tomorrow · {item.duration}
//                   </div>
//                 </div>
//                 {item.times.map((t) => (
//                   <button
//                     key={t}
//                     type="button"
//                     aria-pressed={time === t}
//                     onClick={() => setTime(t)}
//                     className={
//                       "mb-2 flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-xs font-semibold " +
//                       (t === time
//                         ? "border-blue-600 bg-blue-50 text-blue-800"
//                         : "border-slate-200")
//                     }
//                   >
//                     <ClockCircleOutlined />
//                     {t}
//                     {t === time && <CheckOutlined className="ml-auto" />}
//                   </button>
//                 ))}
//                 <button
//                   type="button"
//                   disabled={!time}
//                   onClick={() => go(2)}
//                   className="mt-2 w-full rounded-xl bg-[#0b1224] py-3 text-xs font-bold text-white disabled:opacity-40"
//                 >
//                   Confirm demo
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => go(0)}
//                   className="mt-2 w-full py-2 text-xs font-semibold"
//                 >
//                   <ArrowLeftOutlined /> Change class
//                 </button>
//               </>
//             )}
//             {screen === 2 && (
//               <div className="text-center">
//                 <motion.div
//                   initial={reduce ? false : { scale: 0.4 }}
//                   animate={{ scale: 1 }}
//                   className="mx-auto my-6 grid h-16 w-16 place-items-center rounded-full bg-blue-100 text-3xl text-blue-700"
//                 >
//                   <CheckOutlined />
//                 </motion.div>
//                 <strong>{item.name}</strong>
//                 <p className="mt-2 text-sm text-slate-600">Tomorrow · {time}</p>
//                 <p className="my-6 text-xs leading-relaxed text-slate-500">
//                   This was a preview. No real booking was made.
//                 </p>
//                 <button
//                   type="button"
//                   className="w-full rounded-xl bg-[#0b1224] py-3 text-sm font-bold text-white"
//                   onClick={() => {
//                     setTime("");
//                     go(0);
//                   }}
//                 >
//                   Try again
//                 </button>
//               </div>
//             )}
//           </motion.div>
//         </AnimatePresence>
//       </div>
//       <div className="mx-auto mb-1 h-1 w-20 rounded-full bg-[#0b1224]" />
//     </div>
//   );
// }

// function AppShowcase() {
//   const [index, setIndex] = useState(0);
//   const reduced = useReducedMotion();
//   const [name, headline, body, Icon, steps] = chapters[index];
//   return (
//     <section className="bg-[#0b1224] py-16 text-white lg:py-24">
//       <div className={shell + " grid items-center gap-12 lg:grid-cols-2"}>
//         <div>
//           <h2 className={heading}>
//             What will your
//             <br />
//             <span className="text-[#86b6ff]">customers do?</span>
//           </h2>
//           <div className="my-7 flex flex-wrap gap-2">
//             {chapters.map(([label], i) => (
//               <button
//                 type="button"
//                 key={label}
//                 aria-pressed={index === i}
//                 onClick={() => setIndex(i)}
//                 className={
//                   "rounded-full border px-4 py-2 text-sm transition " +
//                   (index === i
//                     ? "border-white bg-white text-[#0b1224]"
//                     : "border-slate-600 hover:border-white")
//                 }
//               >
//                 {label}
//               </button>
//             ))}
//           </div>
//           <div aria-live="polite">
//             <h3 className="text-2xl font-bold tracking-tight">{headline}</h3>
//             <p className="mt-3 max-w-md leading-7 text-slate-300">{body}</p>
//           </div>
//         </div>
//         <div className="relative flex min-h-[336px] items-center justify-center overflow-hidden rounded-[32px] bg-[#112950] px-5 py-10 [perspective:900px]">
//           <div className="absolute h-64 w-64 rounded-full border border-blue-300/20 shadow-[0_0_0_50px_#ffffff05,0_0_0_100px_#ffffff04]" />
//           <AnimatePresence mode="wait" initial={false}>
//             <motion.div
//               key={name}
//               className="relative w-full max-w-[320px]"
//               initial={reduced ? false : { rotateX: -35, opacity: 0 }}
//               animate={{ rotateX: 0, opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: reduced ? 0 : 0.25 }}
//             >
//               <div className="mb-5 flex items-center gap-3 text-lg font-bold">
//                 <Icon className="text-blue-300" />
//                 {name}
//               </div>
//               {steps.map((step, i) => (
//                 <motion.div
//                   key={step}
//                   initial={reduced ? false : { x: 60, opacity: 0 }}
//                   animate={{ x: 0, opacity: 1 }}
//                   transition={{ delay: reduced ? 0 : i * 0.1 }}
//                   className="mb-3 flex items-center gap-3 rounded-2xl bg-white p-4 text-sm font-semibold text-[#0b1224] shadow-lg"
//                   style={{ marginLeft: i * 9 }}
//                 >
//                   <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-50 text-blue-700">
//                     {i + 1}
//                   </span>
//                   {step}
//                 </motion.div>
//               ))}
//             </motion.div>
//           </AnimatePresence>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default function MobileAppDevelopment() {
//   useSeo();
//   const hero = useRef(null);
//   const reduced = useReducedMotion();
//   const { scrollYProgress } = useScroll({
//     target: hero,
//     offset: ["start start", "end start"],
//   });
//   const rotation = useTransform(scrollYProgress, [0, 1], [0, 95]);
//   const drift = useTransform(scrollYProgress, [0, 1], [0, -62]);
//   return (
//     <ConfigProvider
//       theme={{
//         algorithm: theme.defaultAlgorithm,
//         token: {
//           colorPrimary: "#397ee9",
//           colorText: "#0b1224",
//           colorBorder: "#dce5ef",
//           fontFamily: "inherit",
//         },
//         components: { Collapse: { headerBg: "#f5f8fd", contentBg: "#ffffff" } },
//       }}
//     >
//       <div className="gfma overflow-x-clip bg-white text-[#0b1224]">
//         <style>{`
//         .gfma button:focus-visible,.gfma a:focus-visible{outline:3px solid #397ee9;outline-offset:3px}
//         .gfma-land{background:radial-gradient(circle at 72% 31%,#fff6cd 0 11%,transparent 11.6%),linear-gradient(150deg,#86bafa,#dcecff)}
//         .gfma-land:before,.gfma-land:after{content:"";position:absolute;width:125%;height:120%;border-radius:50%;background:#528fe2;left:-42%;top:40%;transform:rotate(13deg)}
//         .gfma-land:after{background:linear-gradient(145deg,#0b224f,#2867b9);left:6%;top:50%;transform:rotate(-15deg)}
//         @media(prefers-reduced-motion:reduce){.gfma *{transition-duration:0s!important;animation-duration:0s!important}}
//       `}</style>
//         <div ref={hero} className={shell + " pb-16 pt-7 lg:pb-24"}>
//           <nav
//             aria-label="Breadcrumb"
//             className="mb-10 flex flex-wrap gap-3 text-xs text-slate-500"
//           >
//             <Link to="/">Home</Link>/<Link to="/services">Services</Link>/
//             <span aria-current="page">Mobile App Development</span>
//           </nav>
//           <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
//             <div className="min-w-0">
//               <Label>Gfornex Technologies · Madurai</Label>
//               <h1 className={heading + " !text-[clamp(2.35rem,5.6vw,5.5rem)]"}>
//                 {["Mobile app", "development", "in Madurai."].map((line, i) => (
//                   <span
//                     key={line}
//                     className={
//                       "block overflow-hidden pb-[.12em] " +
//                       (i ? "text-[#397ee9]" : "")
//                     }
//                   >
//                     <motion.span
//                       className="block"
//                       initial={reduced ? false : { y: "110%", rotate: 2 }}
//                       animate={{ y: 0, rotate: 0 }}
//                       transition={{
//                         duration: 0.7,
//                         delay: i * 0.1,
//                         ease: [0.22, 1, 0.36, 1],
//                       }}
//                     >
//                       {line}{" "}
//                     </motion.span>
//                   </span>
//                 ))}
//               </h1>
//               <p className={copy + " mb-7 mt-6 max-w-lg"}>
//                 Give customers a faster way to book a service, reorder a
//                 favourite or track a delivery. Gfornex Technologies designs and
//                 develops mobile apps around the tasks people come back to.
//               </p>
//               <div className="flex flex-wrap items-center gap-6">
//                 <Action>Discuss your app</Action>
//                 <a
//                   className="text-sm font-semibold hover:text-blue-700"
//                   href="#app-services"
//                 >
//                   Explore services ↓
//                 </a>
//               </div>
//             </div>
//             <div className="relative isolate overflow-hidden rounded-[36px] bg-[#edf4ff] px-3 py-8">
//               <motion.div
//                 aria-hidden="true"
//                 style={reduced ? {} : { rotate: rotation, y: drift }}
//                 className="absolute inset-x-[-15%] top-[16%] -z-10 aspect-square rounded-full bg-[conic-gradient(from_210deg,#397ee9,#c1dcff,#edf4ff,#397ee9)]"
//               />
//               <Phone />
//               <p className="mx-auto mt-5 w-fit rounded-full bg-white px-4 py-2 text-center text-xs font-semibold">
//                 Try the booking flow above
//               </p>
//             </div>
//           </div>
//         </div>
//         <section
//           id="app-services"
//           className="scroll-mt-24 bg-[#f5f8fd] py-16 lg:py-24"
//         >
//           <div className={shell + " grid gap-10 lg:grid-cols-[.85fr_1.15fr]"}>
//             <div>
//               <div className="lg:sticky lg:top-28">
//                 <Label>Our mobile app services</Label>
//                 <h2 className={heading}>
//                   From first tap
//                   <br />
//                   <span className="text-[#397ee9]">to release.</span>
//                 </h2>
//               </div>
//             </div>
//             <div>
//               {services.map(([Icon, label, text], i) => (
//                 <Rise key={label} delay={i * 0.04}>
//                   <article className="flex gap-4 border-t border-slate-200 py-7">
//                     <Icon className="mt-1 text-2xl text-[#397ee9]" />
//                     <div>
//                       <h3 className="text-2xl font-bold tracking-tight">
//                         {label}
//                       </h3>
//                       <p className={copy + " mt-2"}>{text}</p>
//                     </div>
//                   </article>
//                 </Rise>
//               ))}
//             </div>
//           </div>
//         </section>
//         <AppShowcase />
//         <section
//           className={
//             shell + " grid gap-10 py-16 lg:grid-cols-[.85fr_1.15fr] lg:py-24"
//           }
//         >
//           <div>
//             <Label>App development FAQs</Label>
//             <h2 className={heading}>
//               Planning your
//               <br />
//               first release?
//             </h2>
//           </div>
//           <Collapse
//             accordion
//             className="self-start"
//             items={questions.map(([q, a], i) => ({
//               key: String(i),
//               label: <h3 className="text-[15px] font-semibold">{q}</h3>,
//               children: <p className="text-sm leading-7 text-slate-600">{a}</p>,
//             }))}
//           />
//         </section>
//         <section className={shell + " pb-16"}>
//           <h2 className="mb-5 text-2xl font-bold tracking-tight">
//             Related services
//           </h2>
//           <div className="grid gap-3 sm:grid-cols-3">
//             {[
//               ["UI/UX Design", "ui-ux-design"],
//               ["Custom Software", "custom-software"],
//               ["Web Development", "web-development"],
//             ].map(([name, slug]) => (
//               <Link
//                 key={slug}
//                 className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 p-5 text-sm font-semibold transition hover:bg-[#0b1224] hover:text-white"
//                 to={"/services/" + slug}
//               >
//                 {name}
//                 <ArrowRightOutlined />
//               </Link>
//             ))}
//           </div>
//         </section>
//         <section className="bg-blue-50 py-16 text-center lg:py-24">
//           <div className={shell}>
//             <Rise>
//               <h2 className={heading}>
//                 What should your app
//                 <br />
//                 <span className="text-[#397ee9]">do first?</span>
//               </h2>
//               <p className={copy + " mx-auto my-6 max-w-lg"}>
//                 Tell us who will use it and the first task they need to
//                 complete. We’ll help you plan a practical first version.
//               </p>
//               <Action>Plan your app</Action>
//             </Rise>
//           </div>
//         </section>
//       </div>
//     </ConfigProvider>
//   );
// }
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
  AppstoreOutlined,
} from "@ant-design/icons";
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  AnimatePresence,
  MotionConfig,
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

const descriptions = [
  "Wake up with gentle yoga and guided breathing.",
  "Build stability with controlled Pilates movements.",
  "Unwind with longer holds and easy stretches.",
];

function Landscape() {
  const reduce = useReducedMotion();
  const id = React.useId().replace(/:/g, "");
  return (
    <svg className="fm-art" viewBox="0 0 300 145" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id+"sky"} x2="0" y2="1">
          <stop stopColor="#80b3ff"/><stop offset=".56" stopColor="#ffdfbe"/>
          <stop offset="1" stopColor="#ffa46c"/>
        </linearGradient>
        <linearGradient id={id+"lake"} x2="0" y2="1">
          <stop stopColor="#ffdebd"/><stop offset="1" stopColor="#739de2"/>
        </linearGradient>
      </defs>
      <motion.g initial={reduce?false:{y:10,scale:1.08}} animate={{y:0,scale:1}}
        transition={{duration:.8,ease}} style={{transformOrigin:"50% 50%"}}>
      <path fill={"url(#"+id+"sky)"} d="M0 0H300V145H0Z"/>
      <circle cx="199" cy="62" r="31" fill="#fff8db"/>
      <path fill="#b1afd4" d="M0 68L68 45 89 53 115 46 163 69 182 66 216 72 265 49 300 64V99H0"/>
      <path fill="#718dc6" d="M0 47Q36 50 74 65T210 91Q248 61 300 51V100H0"/>
      <path fill="#3866ac" d="M0 54Q47 62 82 81L159 96H0M300 61L220 92H300"/>
      <path fill={"url(#"+id+"lake)"} d="M0 92H300V145H0Z"/>
      <path stroke="#fff2cb" strokeWidth="1.7" strokeLinecap="round" d="M168 95h58m-45 4h32m-26 4h35m-49 5h32m-9 6h20m-34 6h23m-13 7h9"/>
      <path fill="#173e80" d="M0 72Q48 87 64 96L119 106H0M300 72Q274 78 254 94L214 99H300"/>
      <path fill="#092351" d="M0 90Q57 118 99 119L161 145H0M300 105Q271 111 234 131L183 145H300"/>
      {[[7,47,65],[23,66,50],[39,77,35],[282,63,39],[295,40,67],[269,75,25],[289,87,58],[49,94,31]].map(([x,y,h]) =>
        <path key={x} transform={`translate(${x} ${y}) scale(${h/60})`} fill="#092351" d="M0 0L-6 23 -3 21 -10 37 -5 35 -14 55 -1 53V60H1V53L14 55 5 35 10 37 3 21 6 23Z"/>)}
      <path stroke="#293e69" strokeWidth="1.4" fill="none" d="M100 27q6 0 8 4q2-5 8-6M124 19q4 0 6 3q2-4 7-4M139 35q4 0 5 2q2-3 6-3"/>
      </motion.g>
    </svg>
  );
}

function ClassIcon({ index }) {
  return <span className={"fm-icon fm-i"+index} aria-hidden="true">
    <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={[
        "M2 17h20M5 21h14M6 14a6 6 0 0 1 12 0M12 2v3M4 5l2 2m14-2-2 2M1 11l2 1m20-1-2 1",
        "M12 3l10 6-10 6L2 9zM2 14l10 6 10-6",
        "M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11ZM17 2v6m-3-3h6"
      ][index]}/>
    </svg>
  </span>;
}

function Phone() {
  const [screen, setScreen] = useState(0);
  const [selected, select] = useState(0);
  const [time, setTime] = useState("");
  const [busy, setBusy] = useState(false);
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
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => {
      setBusy(false);
      setDirection(1);
      setScreen(3);
    }, 650);
    return () => clearTimeout(timer);
  }, [busy]);

  return (
    <div className="fm-device" role="region" aria-label="Forma interactive booking demo">
      <div className="fm-display">
        <div className="fm-status" aria-hidden="true">
          9:41<span/>
          <svg viewBox="0 0 60 14" width="56" height="14" fill="currentColor">
            <path d="M0 12V9h3v3zm4 0V7h3v5zm4 0V5h3v7zm4 0V2h3v10z"/>
            <path d="M19 5q7-6 14 0m-12 3q5-4 10 0m-8 3q3-3 6 0" stroke="currentColor" strokeWidth="2" fill="none"/>
            <rect x="37" y="2" width="20" height="10" rx="3" fill="none" stroke="currentColor"/>
            <rect x="39" y="4" width="16" height="6" rx="1.5"/><path d="M59 5v4h1V5z"/>
          </svg>
        </div>
        <div className="fm-top">
          <strong>Forma<span>.</span></strong>
          <span>Studio demo</span>
        </div>
        <div className="fm-meter" aria-hidden="true">
          {[0,1,2,3].map(i => <i key={i} className={screen>=i?"on":""}/>)}
        </div>
        <motion.div key={screen} className={"fm-step fm-step"+screen}
          initial={reduce ? false : {opacity:0,x:direction*12}}
          animate={{opacity:1,x:0}} transition={{duration:reduce?0:0.21}}>
          {screen===3 && <motion.div className="fm-done" initial={reduce?false:{scale:.75}} animate={{scale:1}}><CheckOutlined/></motion.div>}
          <h2 ref={focus} tabIndex={-1}>
            <span className="sr-only">Step {screen+1} of 4. </span>
            {["Choose a class","Pick a time","Review demo","Demo complete"][screen]}
          </h2>
          {screen===0 ? <>
            <p>Tomorrow’s classes · Tap to explore</p>
            <Landscape/>
            {classes.map((c,i) => (
              <button key={c.name} type="button" className="fm-row" onClick={()=>{select(i);setTime("");go(1);}}>
                <ClassIcon index={i}/>
                <span>{c.name}<small>{c.duration}</small></span>
                <ArrowRightOutlined/>
              </button>
            ))}
          </> : <>
            {screen===1 && <p>{descriptions[selected]}</p>}
            {screen===2 && <p>Check your selection before you finish.</p>}
            {screen===3 && <p>This was a preview. No real booking was made.</p>}
            <div className="fm-ticket">
              <div className="fm-row"><ClassIcon index={selected}/><span>{item.name}<small>Tomorrow · {item.duration}</small></span></div>
              {screen>=2 && <div className="fm-when"><ClockCircleOutlined/> {time}</div>}
            </div>
            {screen===1 && <div role="group" aria-label="Available times" className="fm-times">
              {item.times.map(t => <button type="button" key={t} aria-pressed={t===time} onClick={()=>setTime(t)}>
                <ClockCircleOutlined/>{t}
                {t===time && <motion.span initial={reduce?false:{scale:.6}} animate={{scale:1}}><CheckOutlined/></motion.span>}
              </button>)}
            </div>}
            {screen===2 && <p className="fm-note">Demo only. No class will be reserved.</p>}
            <div className="fm-actions">
              <button type="button" className="fm-next" disabled={!time||busy} aria-live="polite"
                onClick={()=>{
                  if(screen===1) go(2);
                  else if(screen===2) setBusy(true);
                  else {setTime("");go(0);}
                }}>
                {busy?"Finishing demo…":screen===1?"Review booking":screen===2?"Confirm demo":"Try again"}
                {!busy && <ArrowRightOutlined/>}
              </button>
              {screen<3 && <button type="button" disabled={busy} onClick={()=>go(screen-1)}>
                <ArrowLeftOutlined/>{screen===1?"Change class":"Change time"}
              </button>}
            </div>
          </>}
        </motion.div>
        <div className="fm-home" aria-hidden="true"/>
      </div>
    </div>
  );
}

const shell = "gf-shell mx-auto w-full";
const heading = "gf-title";
const copy = "gf-copy";
function Label({ children }) {
  return (
    <div className="gf-label mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.2em] text-[#2a65c1]">
      <span className="h-px w-9 bg-current" />
      {children}
    </div>
  );
}
function Action({ children }) {
  return (
    <Link
      to="/contact"
      className="gf-action"
    >
      {children}
      <ArrowRightOutlined />
    </Link>
  );
}
// Only transforms and opacity update per frame. React state is reserved for
// viewport breakpoints, one-time entrances and explicit user selections.
const ease = [0.22, 1, 0.36, 1];
const settle = { stiffness: 210, damping: 31, mass: .7 };
const reveal = {
  hidden: { opacity: 0, y: 15 },
  shown: { opacity: 1, y: 0, transition: { duration: .52, ease } },
};
const sequence = {
  hidden: {},
  shown: { transition: { staggerChildren: .085 } },
};
const lineReveal = {
  hidden: { y: "105%", rotate: 1.2 },
  shown: { y: "0%", rotate: 0, transition: { duration: .74, ease } },
};

function useCompactMotion() {
  const query = "(max-width: 899px), (max-height: 699px), (pointer: coarse)";
  const [compact, setCompact] = useState(() =>
    typeof window === "undefined" || window.matchMedia(query).matches
  );
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return compact;
}

function useEntrance() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const entered = useInView(ref, { once: true, amount: "some", initial: typeof IntersectionObserver === "undefined" });
  return {
    ref,
    initial: reduced ? false : "hidden",
    animate: reduced || entered ? "shown" : "hidden",
    variants: sequence,
  };
}

function Lines({ lines, accent = true, hero = false }) {
  const Tag = hero ? motion.h1 : motion.h2;
  return (
    <Tag className={hero ? undefined : heading} variants={sequence}>
      {lines.map((line, i) => (
        <span className={"gf-mask" + (accent && i === lines.length-1 ? " gf-blue" : "")} key={line}>
          <motion.span variants={lineReveal}>{line}{" "}</motion.span>
        </span>
      ))}
    </Tag>
  );
}

function Title({ label, lines, accent }) {
  const entrance = useEntrance();
  return (
    <motion.div {...entrance}>
      <motion.div variants={reveal}><Label>{label}</Label></motion.div>
      <Lines lines={lines} accent={accent}/>
    </motion.div>
  );
}

function HeroCopy({ progress, compact }) {
  const reduced = useReducedMotion();
  const y = useTransform(progress, [0, .7], [0, compact ? -12 : -52]);
  const opacity = useTransform(progress, [.08, compact ? .45 : .81], [1, .46]);
  return (
    <motion.div className="gf-lead" style={reduced ? {} : { y, opacity }}
      initial={reduced ? false : "hidden"} animate="shown" variants={sequence}>
      <motion.div variants={reveal}><Label>Gfornex Technologies · Madurai</Label></motion.div>
      <Lines hero lines={["Mobile app","development","in Madurai."]}/>
      <motion.p className={copy + " mb-7 mt-6 max-w-lg"}
        variants={{...reveal, shown:{opacity:1,y:0,transition:{delay:.14,duration:.6,ease}}}}>
        Give customers a faster way to book a service, reorder a
        favourite or track a delivery. Gfornex Technologies designs and
        develops mobile apps around the tasks people come back to.
      </motion.p>
      <motion.div className="gf-links" variants={sequence}>
        <motion.div variants={reveal}><Action>Discuss your app</Action></motion.div>
        <motion.div variants={reveal}>
          <a className="text-sm font-semibold hover:text-blue-700" href="#app-services">Explore services ↓</a>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function DeviceScene({ compact }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  // Anchor to the device, not the headline. Small screens reach the phone later.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, settle);
  const stops = [0,.36,.62,1];
  const scale = useTransform(progress, stops, compact ? [.978,1,1,.98] : [.94,1,1,.93]);
  const rotateY = useTransform(progress, stops, compact ? [0,0,0,0] : [-7,0,0,6]);
  const rotateX = useTransform(progress, stops, compact ? [1,0,0,-1] : [4,0,0,-5]);
  const y = useTransform(progress, stops, compact ? [8,0,0,-8] : [28,0,0,-32]);
  const light = useTransform(progress,[0,1],["-12%","14%"]);
  return (
    <div ref={ref} className="gf-preview">
      <motion.div aria-hidden="true" className="gf-aura" style={reduced ? {} : { y: light }}/>
      <motion.div initial={reduced ? false : {opacity:0, y:24, scale:.975}}
        animate={{opacity:1,y:0,scale:1}} transition={{duration:.78, delay:.12, ease}}>
        <motion.div className="gf-orbit" style={reduced ? {} : {scale,rotateY,rotateX,y,transformPerspective:1200}}>
          <Phone/>
        </motion.div>
      </motion.div>
      <p>Try the booking flow above</p>
    </div>
  );
}

// Measure the stationary deck so sticky card offsets cannot feed back into progress.
function ServiceDeck({ compact }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target:ref, offset:["start 16%", "end 16%"],
  });
  const progress = useSpring(scrollYProgress, settle);
  return (
    <div className="gf-deck" ref={ref}>
      {services.map((service,index)=>
        <ServiceRow key={service[1]} service={service} index={index}
          compact={compact} progress={progress}/>
      )}
    </div>
  );
}

function ServiceRow({ service, index, compact, progress }) {
  const [Icon, label, body] = service;
  const entrance = useEntrance();
  const reduced = useReducedMotion();
  const start = index/services.length;
  const scale = useTransform(progress,[start,start+.22],[1,compact ? .97 : .95]);
  const tilt = useTransform(progress,[start,start+.22],[0,-3]);
  const shade = useTransform(progress,[start,start+.22],[0,.075]);
  const still = reduced || index === services.length-1;
  return (
    <div className="gf-layer" style={{"--card":index}}>
      <motion.article {...entrance} className="gf-service-card"
        style={still?{}:compact?{scale}:{scale,rotateX:tilt,transformPerspective:1100}}
        variants={{hidden:{},shown:{transition:{delayChildren:index*.035,staggerChildren:.07}}}}>
        <motion.div className="gf-card-top"
          variants={{hidden:{scale:.92,y:8,opacity:0},shown:{scale:1,y:0,opacity:1,transition:{type:"spring",...settle}}}}>
          <span className="gf-service-icon"><Icon/></span>
          <span aria-hidden="true">0{index+1} / 0{services.length}</span>
        </motion.div>
        <motion.div variants={sequence}>
          <motion.h3 variants={reveal} className="text-2xl font-bold tracking-tight">{label}</motion.h3>
          <motion.p variants={reveal} className={copy+" mt-2"}>{body}</motion.p>
        </motion.div>
        {!still && <motion.div aria-hidden="true" className="gf-card-shade" style={{opacity:shade}}/>}
      </motion.article>
    </div>
  );
}

function WorkflowStep({ step, index, progress, still }) {
  const start = .31 + index*.105;
  const x = useTransform(progress, [start,start+.092], [-9,0]);
  const strength = useTransform(progress, [start,start+.092], [0,1]);
  return (
    <motion.li variants={reveal} style={still ? {} : { x }}>
      <motion.i aria-hidden="true" style={{opacity:still ? 1 : strength}}/>
      <span>0{index+1}</span>{step}
    </motion.li>
  );
}

function AppShowcase({ compact }) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const [name, headline, body, Icon, steps] = chapters[index];
  const ref = useRef(null);
  const stage = useRef(null);
  const visible = useInView(stage, { once:true, amount:.08, initial:typeof IntersectionObserver === "undefined" });
  const { scrollYProgress } = useScroll({ target:ref, offset:["start end","end start"] });
  const progress = useSpring(scrollYProgress,settle);
  const tilt = useTransform(progress,[0,.38,.62,1],[9,0,0,-5]);
  const scale = useTransform(progress,[0,.42,.7,1],[.94,1,1,.975]);
  const light = useTransform(progress,[0,1],["-32%","32%"]);
  const rise = useTransform(progress,[0,.45,1],[compact?14:46,0,compact?-8:-34]);
  const exit = reduced ? undefined : {opacity:0,y:-5,transition:{duration:.12}};
  return (
    <section className="gf-show" ref={ref}>
      <div className="gf-lightwell" aria-hidden="true">
        <motion.div style={reduced ? {} : {x:light}}/>
      </div>
      <div className={shell+" gf-pair"}>
        <div>
          <Title label="Interactive app showcase" lines={["What will your","customers do?"]}/>
          <div className="gf-tabs" role="group" aria-label="App examples">
            {chapters.map(([label],i)=>
              <button type="button" key={label} aria-pressed={index===i} onClick={()=>setIndex(i)}>
                {label}
                {index===i && !reduced && <motion.span layoutId="gfma-active-app" transition={{type:"spring",...settle}}/>}
              </button>
            )}
          </div>
          <div aria-live="polite" aria-atomic="true" className="gf-description">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={name} initial={reduced?false:"hidden"} animate="shown" exit={exit} variants={sequence}>
                <motion.h3 variants={reveal}>{headline}</motion.h3>
                <motion.p variants={reveal} className={copy}>{body}</motion.p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div ref={stage} className="gf-stage-anchor">
          <motion.div className="gf-stage"
            style={reduced?{}:compact?{y:rise}:{y:rise,scale,rotateX:tilt,transformPerspective:1050}}>
            <AnimatePresence mode="wait">
              <motion.div key={name} initial={reduced?false:"hidden"} animate={visible||reduced?"shown":"hidden"}
                variants={sequence} exit={exit}>
                <motion.h3 variants={reveal}><Icon/>{name}</motion.h3>
                <motion.ol variants={sequence}>
                  {steps.map((step,i)=>
                    <WorkflowStep key={step} step={step} index={i} progress={progress} still={reduced||compact}/>
                  )}
                </motion.ol>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  const entrance = useEntrance();
  return (
    <motion.div {...entrance} className="gf-faq-list">
      <Collapse accordion ghost expandIconPosition="end" className="gf-questions"
        expandIcon={({isActive})=><span aria-hidden="true" className={"gf-plus"+(isActive?" gf-open":"")}>+</span>}
        items={questions.map(([q,a],i)=>({
          key:String(i),
          label:<motion.h3 variants={reveal} className="text-base font-semibold">{q}</motion.h3>,
          children:<p className="text-sm leading-7 text-slate-600">{a}</p>,
        }))}/>
    </motion.div>
  );
}

const relatedServices = [
  ["UI/UX Design", "ui-ux-design"],
  ["Custom Software", "custom-software"],
  ["Web Development", "web-development"],
];

function DriftLink({ name, slug, index, progress, compact }) {
  const reduced = useReducedMotion();
  // Drift resolves to the same baseline once the whole row is visible.
  const y = useTransform(progress, [0,.46,.76,1], [18+index*22,0,0,-index*9]);
  const x = useTransform(progress, [0,.5,1], [index===1?9:-9,0,0]);
  return (
    <motion.div className="gf-column" style={reduced?{}:compact?{x}:{y}}>
      <motion.div variants={reveal}>
        <Link className="gf-related-link" to={"/services/"+slug}>
          <span className="gf-roll">
            <span>{name}</span><span aria-hidden="true">{name}</span>
          </span>
          <ArrowRightOutlined/>
        </Link>
      </motion.div>
    </motion.div>
  );
}

function Related({ compact }) {
  const entrance = useEntrance();
  const {scrollYProgress} = useScroll({target:entrance.ref,offset:["start end","end start"]});
  const progress = useSpring(scrollYProgress,settle);
  return (
    <motion.section {...entrance} className={shell+" gf-related"}>
      <motion.h2 variants={reveal} className="mb-5 text-2xl font-bold tracking-tight">
        Related services
      </motion.h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {relatedServices.map(([name,slug],index)=>
          <DriftLink key={slug} name={name} slug={slug} index={index} progress={progress} compact={compact}/>
        )}
      </div>
    </motion.section>
  );
}

function Closing() {
  const entrance = useEntrance();
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target:entrance.ref,offset:["start end","end end"]});
  const progress = useSpring(scrollYProgress,settle);
  const y = useTransform(progress,[0,.84,1],["87%","0%","-3%"]);
  const rotate = useTransform(progress,[0,1],[-7,1]);
  const back = useTransform(progress,[0,1],["56%","-7%"]);
  return (
    <motion.section {...entrance} className="gf-final text-center">
      <motion.div aria-hidden="true" className="gf-wave-back" style={reduced?{}:{y:back}}/>
      <motion.div aria-hidden="true" className="gf-horizon" style={reduced?{}:{y,rotate}}/>
      <div className={shell}>
        <Lines lines={["What should your app","do first?"]}/>
        <motion.p variants={reveal} className={copy+" mx-auto my-6 max-w-lg"}>
          Tell us who will use it and the first task they need to
          complete. We’ll help you plan a practical first version.
        </motion.p>
        <motion.div variants={{hidden:{opacity:0,scale:.93,y:14},shown:{opacity:1,scale:1,y:0,
          transition:{type:"spring",stiffness:180,damping:20,delay:.15}}}}>
          <Action>Plan your app</Action>
        </motion.div>
      </div>
    </motion.section>
  );
}

function Waves({progress}) {
  const drift = useTransform(progress,[0,1],[0,-72]);
  const reduced = useReducedMotion();
  return <motion.div aria-hidden="true" className="gf-waves" style={reduced?{}:{y:drift}}>
    <svg viewBox="0 0 1000 760" preserveAspectRatio="none">
      {Array.from({length:42},(_,i)=>
        <path key={i} d={`M-10 ${570+i*5} C300 ${635-i*9} 440 ${720+i*4} 730 ${340+i*5} S990 ${175+i*9} 1100 ${30+i*7}`}
          fill="none" stroke="#478aff" strokeWidth=".85" opacity={.12+i*.007}/>
      )}
    </svg>
  </motion.div>;
}

export default function MobileAppDevelopment() {
  useSeo();
  const hero = useRef(null);
  const compact = useCompactMotion();
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const progress = useSpring(scrollYProgress, settle);
  return (
    <MotionConfig reducedMotion="user">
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
      <div className="gfma">
        <style>{styles}</style>
        <div ref={hero} className="gf-hero">
          <Waves progress={progress}/>
          <div className={shell}>
          <nav
            aria-label="Breadcrumb"
            className="gf-crumb"
          >
            <Link to="/">Home</Link>/<Link to="/services">Services</Link>/
            <span aria-current="page">Mobile App Development</span>
          </nav>
          <div className="gf-intro">
            <HeroCopy progress={progress} compact={compact}/>
            <DeviceScene compact={compact}/>
          </div>
          </div>
        </div>
        <section id="app-services" className="scroll-mt-24">
          <div className={shell+" gf-pair"}>
            <div>
              <div className="gf-service-title">
                <Title label="Our mobile app services" lines={["From first tap","to release."]}/>
              </div>
            </div>
            <ServiceDeck compact={compact}/>
          </div>
        </section>
        <AppShowcase compact={compact}/>
        <section className={shell+" gf-pair gf-faq"}>
          <Title label="App development FAQs" lines={["Planning your","first release?"]} accent={false}/>
          <Questions/>
        </section>
        <Related compact={compact}/>
        <Closing/>
      </div>
    </ConfigProvider>
    </MotionConfig>
  );
}

const styles = `
.gfma{--ink:#091832;--blue:#135de0;--line:#dde5f1;color:var(--ink);background:white;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased}
.gfma *{box-sizing:border-box;min-width:0}
.gfma :is(a,button,[role=tab]):focus-visible{outline:3px solid #388cff;outline-offset:2px}
.gfma :is(a,button){touch-action:manipulation;transition:transform .17s,background-color .17s,color .17s,border-color .17s}
.gfma button:enabled:active,.gfma a:active{transform:scale(.97)}
.gfma button:disabled{cursor:default;opacity:.52}
.gf-shell{max-width:1280px;padding-left:max(5%,env(safe-area-inset-left));padding-right:max(5%,env(safe-area-inset-right))}
.gf-hero{position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 80% 64%,#b8d7ff 0,transparent 48%),linear-gradient(118deg,#fff 20%,#edf5ff 85%);padding-top:env(safe-area-inset-top)}
.gf-waves{position:absolute;right:0;bottom:-3%;width:65%;height:100%;z-index:-1;mask-image:linear-gradient(90deg,transparent,#000 42%)}
.gf-waves svg{width:100%;height:100%}
.gf-crumb{display:flex;flex-wrap:wrap;align-items:center;gap:10px;color:#50627d;font-size:12px;padding-top:15px}
.gf-crumb a,.gf-links a{display:inline-flex;min-height:44px;min-width:44px;align-items:center}
.gf-crumb a:hover,.gf-blue,.fm-top strong span{color:var(--blue)}
.gf-intro,.gf-pair{display:grid;grid-template-columns:1.16fr 1fr;align-items:center;gap:5%}
.gf-intro{padding:clamp(24px,5svh,64px) 0 clamp(48px,8svh,96px)}
.gfma h1,.gf-title{font-size:clamp(40px,5.65vw,84px);line-height:1.015;letter-spacing:-.061em;font-weight:700}
.gfma h1>span{display:block}
#app-services .gf-pair>div:first-child{align-self:stretch}
.gf-copy{font-size:clamp(16px,1.26vw,18px);letter-spacing:-.012em;color:#4c5e78;line-height:1.65}
.gf-links{display:flex;align-items:center;gap:28px;flex-wrap:wrap}
.gf-action{display:inline-flex;align-items:center;justify-content:center;gap:16px;min-height:52px;background:var(--blue);color:white;padding:0 23px;font-size:15px;font-weight:600;border-radius:99px;box-shadow:0 8px 18px -7px #1758cb66}
.gf-action:hover{background:#0849ba;color:white;transform:translateY(-2px)}
.gf-preview>p{text-align:center;color:#405679;font-weight:500;font-size:13px;margin-top:23px}
.fm-device{position:relative;width:min(100%,324px);margin:auto;padding:4px;border-radius:54px;background:linear-gradient(115deg,#4c5260,#f6faff 14%,#596073 26%,#c6cddd 61%,#454a52 82%,#d5e2ef);box-shadow:0 0 0 1px #3f4755,0 35px 48px -21px #12336870,0 9px 18px -8px #09244e55}
.fm-device:before,.fm-device:after{content:"";position:absolute;width:3px;border-radius:3px;background:#717986;right:-3px;top:29%;height:68px}
.fm-device:before{left:-3px;top:23%;height:42px;box-shadow:0 54px #717986}
.fm-display{background:#fff;border:7px solid #07090e;border-radius:51px;display:flex;flex-direction:column;min-height:618px;padding:0 18px;overflow:hidden;line-height:1.35;color:#101d37}
.fm-status,.fm-top,.fm-row,.fm-times button,.fm-when{display:flex;align-items:center;gap:12px}
.fm-status,.fm-top{justify-content:space-between}
.fm-status{height:43px;padding:0 5px 0 9px;font-size:13px;position:relative;font-weight:700;color:#060810}
.fm-status span{position:absolute;left:50%;transform:translateX(-50%);background:black;width:34%;height:25px;border-radius:40px}
.fm-status span:after{content:"";position:absolute;right:8px;top:8px;width:9px;height:9px;border-radius:50%;background:radial-gradient(at 60% 40%,#243564,#090b14 60%)}
.fm-top strong{font-size:25px;letter-spacing:-.065em}
.fm-top>span{font-size:11px;color:#1455bf;background:#edf4ff;padding:5px 10px;border-radius:20px;font-weight:600}
.fm-meter{display:flex;gap:4px;margin:14px 0 18px}
.fm-meter i{flex:1;height:3px;border-radius:8px;background:#e8eef7;transition:background .3s}
.fm-meter .on{background:#2269f5}
.fm-step{display:flex;flex-direction:column;flex:auto}
.fm-step h2{font-size:26px;font-weight:700;letter-spacing:-.05em;outline:none}
.fm-step p,.fm-row small{font-size:13px;color:#53647d;line-height:1.45;margin-top:4px;font-weight:400;display:block}
.fm-art{width:100%;height:132px;border-radius:16px;margin:16px 0 6px}
.fm-row{min-height:67px;text-align:left;font-size:15px;font-weight:600;letter-spacing:-.02em}
button.fm-row{flex:1}
.fm-row+.fm-row{border-top:1px solid #ebeff5}
.fm-row small{margin-top:1px;font-size:12px}
.fm-row>.anticon,.fm-times button>span:last-child:not(.anticon){margin-left:auto;color:#446189}
.fm-icon{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:#fff1e1;color:#c96013}
.fm-i1{background:#eaf3ff;color:#1262de}
.fm-i2{background:#f1ebff;color:#7353ca}
.fm-ticket{margin:15px 0 10px;background:#f5f8fc;border-radius:16px;padding:2px 13px}
.fm-when{border-top:1px dashed #c2cfe1;min-height:58px;font-size:15px;font-weight:600}
.fm-times{display:grid;gap:7px}
.fm-times button{border-radius:12px;min-height:44px;padding:0 14px;border:1px solid var(--line);font-size:14px;font-weight:600}
.fm-times button[aria-pressed=true]{background:#edf5ff;border-color:#135de0;color:#114eb5;box-shadow:inset 0 0 0 .5px #135de0}
.fm-actions{margin-top:auto;padding-top:12px}
.fm-actions button{display:flex;width:100%;align-items:center;justify-content:center;gap:9px;min-height:44px;font-weight:600;font-size:14px;color:#385275}
.fm-actions .fm-next{background:var(--blue);color:white;border-radius:14px;min-height:47px}
.fm-step3{text-align:center;padding:18px 0}
.fm-done{display:grid;place-items:center;align-self:center;width:68px;height:68px;border-radius:50%;color:white;background:var(--blue);box-shadow:0 0 0 9px #edf5ff;margin:8px 0 21px;font-size:30px}
.fm-home{width:37%;height:4px;border-radius:6px;margin:13px auto 9px;background:#090d16}
@media(hover:hover){
 .fm-row:is(button):hover,.fm-times button:hover{color:var(--blue);background:#f5f9ff}
 .fm-next:enabled:hover{background:#0747b2}
}
.gf-title{font-size:clamp(36px,4.2vw,61px);line-height:1.06;letter-spacing:-.052em}
.gf-pair{padding-block:clamp(60px,8vw,110px);grid-template-columns:.92fr 1.08fr;align-items:start;gap:7%}
.gf-show{background:#08162f;color:white}
.gf-show .gf-pair{align-items:center;grid-template-columns:1fr 1fr}
.gf-show .gf-label,.gf-show h2 .gf-blue{color:#95c1ff}
.gf-show h3{font-size:23px;letter-spacing:-.035em;font-weight:600}
.gf-show .gf-copy{margin-top:8px;color:#c2d1e7;font-size:16px}
.gf-tabs{display:flex;margin:25px 0;border-bottom:1px solid #35445f;justify-content:space-between}
.gf-tabs button{font-size:14px;color:#bfd0ea;font-weight:500;min-height:48px;border-bottom:2px solid transparent}
.gf-tabs button[aria-pressed=true],.gf-tabs button:hover{color:white}
.gf-stage{display:grid;place-items:center;background:radial-gradient(ellipse at top right,#3064b4,#102958 65%);padding:55px 24px;border-radius:24px}
.gf-stage>div{width:min(100%,320px)}
.gf-stage h3,.gf-stage li{display:flex;align-items:center;gap:14px}
.gf-stage h3{margin-bottom:24px}
.gf-stage li{background:#ffffff0d;border:1px solid #ffffff30;padding:15px;font-size:15px;font-weight:500;border-radius:12px;margin-top:9px}
.gf-stage li span{font-size:13px;color:#abceff;font-variant-numeric:tabular-nums}
.gfma .gf-questions .ant-collapse-item{border-top:1px solid var(--line)}
.gfma .gf-questions .ant-collapse-header{padding:20px 0;align-items:center}
.gfma .gf-questions .ant-collapse-content-box{padding:0 16px 20px 0}
.gf-related{padding-bottom:clamp(56px,7vw,104px)}
.gf-related-link{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:22px 18px;font-size:16px;font-weight:600;letter-spacing:-.02em;border-radius:10px;background:#f3f7fd}
.gf-related-link:hover{color:white;background:var(--ink)}
.gf-final{background:#f3f8ff;padding:clamp(56px,8vw,110px) 0 calc(clamp(56px,8vw,110px) + env(safe-area-inset-bottom))}
@media(max-width:899px){
 .gf-pair,.gf-intro,.gf-show .gf-pair{grid-template-columns:1fr;gap:32px}
 .gf-shell{max-width:620px}
 .gf-crumb{padding-top:3px;gap:6px;font-size:11px}
 .gf-intro{text-align:center;padding:22px 0 35px}
 .gf-label{font-size:10px;letter-spacing:.15em;margin-bottom:13px}
 .gf-hero .gf-label,.gf-links{justify-content:center}
 .gf-hero .gf-label span{display:none}
 .gfma h1{font-size:clamp(36px,11.1vw,61px)}
 .gf-intro .gf-copy{margin:16px auto 19px;font-size:15px;line-height:1.5;max-width:42ch}
 .gf-links{gap:18px}
 .gf-action{padding:0 17px;min-height:48px;gap:9px;font-size:14px}
 .gf-preview{text-align:left}
 .gf-waves{width:145%;height:63%;bottom:6%}
 .gf-tabs button{font-size:13px}
 .gf-stage{padding:30px 20px}
 .gf-related-link{padding:17px 14px;font-size:15px}
 .gf-description{min-height:124px}
 .gfma article{padding-block:21px;gap:13px}
 .gfma article h3{font-size:21px}
}
@media(max-width:410px){
 .gf-links{gap:12px}
 .gf-links a{font-size:13px}
 .gf-intro{padding-top:12px;gap:26px}
 .gf-intro .gf-copy{font-size:14px}
 .gf-tabs button{font-size:12px}
}
@media(max-height:720px),(max-width:370px){
 .fm-device{max-width:306px}
 .fm-display{min-height:560px;padding-inline:15px}
 .fm-art{height:109px;margin-top:12px}
 .fm-meter{margin:9px 0 12px}
 .fm-row{min-height:61px}
 .fm-ticket{margin-top:10px}
 .fm-home{margin:8px auto}
}
@media(max-width:340px){
 .fm-display{padding-inline:12px}
 .gf-tabs{gap:6px}
 .gf-tabs button{flex:1}
}
.gf-mask{display:block;overflow:hidden;padding-bottom:.12em;margin-bottom:-.12em}
.gf-mask>span{display:block}
.gf-lead:focus-within,.gfma .gf-related div:focus-within,.gf-questions .ant-collapse-header:focus-within h3{opacity:1!important}
.gf-preview,.gf-show,.gf-final{isolation:isolate;position:relative}
.gf-aura,.gf-lightwell,.gf-horizon{position:absolute;inset:0;pointer-events:none;z-index:-1}
.gf-aura{background:radial-gradient(ellipse closest-side,#88bafa88,transparent)}
.gf-hero:after{content:"";position:absolute;inset:auto 0 0;height:9%;pointer-events:none;z-index:-1;background:linear-gradient(transparent,#fff)}
.gf-lightwell,.gf-final{overflow:hidden}
.gf-lightwell>div{height:100%;background:radial-gradient(ellipse closest-side,#15417d99,transparent)}
/* Two curved surfaces rise behind the closing copy at different speeds. */
.gf-final{background:white}
.gf-final .gf-horizon,.gf-wave-back{position:absolute;pointer-events:none;inset:12% -24% -52%;z-index:-1;border-radius:50% 50% 0 0/42% 42% 0 0}
.gf-wave-back{background:#edf5ff;inset:10% -35% -52% -12%}
.gf-final .gf-horizon{background:radial-gradient(ellipse at 55% 85%,#a8ceff,transparent 67%),linear-gradient(#e0efff,#f6faff)}
.gf-deck{position:relative;isolation:isolate}
.gf-layer{position:relative;z-index:var(--card)}
.gf-layer+.gf-layer{margin-top:18px}
#app-services .gf-service-card{position:relative;transform-origin:50% 0;padding:clamp(22px,3vw,36px);border-radius:22px;border:1px solid #d7e4f5;background:linear-gradient(120deg,#fff 30%,#eff6ff);box-shadow:0 14px 38px -23px #19447755}
.gf-layer:nth-child(even) .gf-service-card{background:linear-gradient(115deg,#eff6ff,#fbfdff)}
.gf-card-top{display:flex;align-items:center;justify-content:space-between;color:#506587;font:600 12px/1.3 ui-monospace,monospace;letter-spacing:.08em;margin-bottom:24px}
.gf-service-icon{display:grid;place-items:center;width:45px;height:45px;border:1px solid #d7e7ff;background:white;font-size:23px;color:var(--blue);border-radius:13px}
.gf-card-shade{position:absolute;inset:0;border-radius:inherit;background:#0f387b;pointer-events:none}
.gf-column>div{height:100%}
.gf-roll{display:grid;overflow:hidden;line-height:1.4}
.gf-roll>span{grid-area:1/1;transition:transform .42s cubic-bezier(.22,1,.36,1)}
.gf-roll>span:last-child{transform:translateY(105%)}
@media(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){
 .gf-related-link:hover .gf-roll>span:first-child{transform:translateY(-105%)}
 .gf-related-link:hover .gf-roll>span:last-child{transform:translateY(0)}
}
@media(min-height:650px) and (min-width:350px) and (prefers-reduced-motion:no-preference){
 .gf-layer{position:sticky;top:calc(max(86px,env(safe-area-inset-top)) + var(--card)*16px)}
 .gf-layer+.gf-layer{margin-top:clamp(34px,7svh,76px)}
 .gf-deck{padding-bottom:clamp(64px,13svh,142px)}
}
@media(min-width:900px) and (min-height:700px) and (prefers-reduced-motion:no-preference){
 .gf-layer{top:calc(112px + var(--card)*20px)}
}
@media(max-width:899px){
 .gf-card-top{margin-bottom:16px}
 .gf-service-card .gf-copy{font-size:15px}
}
.gf-stage li{position:relative;isolation:isolate}
.gf-stage li i{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(100deg,#539afa35,transparent);box-shadow:inset 2px 0 #83beff;z-index:-1}
.gf-tabs button{position:relative}
.gf-tabs button span{position:absolute;bottom:-2px;left:0;right:0;height:2px;background:#76aaff}
.gf-description{min-height:128px}
.gf-plus{display:inline-block;font:400 23px/1 Arial;color:var(--blue);transition:transform .32s}
.gf-open{transform:rotate(135deg)}
.gf-related-link{height:100%}
.gf-related-link .anticon,.gf-service-icon .anticon,#app-services article h3{transition:transform .3s,color .3s}
@media(hover:hover) and (pointer:fine){
 .gf-related-link:hover{transform:translateY(-3px)}
 .gf-related-link:hover .anticon{transform:translate(3px,-3px) rotate(-35deg)}
 #app-services article:hover .anticon{transform:translateY(-2px) scale(1.09)}
 #app-services article:hover h3{color:var(--blue);transform:translateX(3px)}
}
@media(min-width:900px) and (min-height:700px) and (pointer:fine) and (prefers-reduced-motion:no-preference){
 .gf-service-title{position:sticky;top:112px}
 .gf-show{min-height:135svh}
 .gf-show .gf-pair{position:sticky;top:0;min-height:100svh;padding-block:64px}
}
@media(prefers-reduced-motion:reduce){
 .gf-tabs button[aria-pressed=true]{border-color:#76aaff}
 .gfma .gf-mask{overflow:visible}
 .gfma .gf-mask>span,.gfma .gf-lead,.gfma .gf-orbit,.gfma .gf-stage,.gfma .gf-waves,.gfma .gf-aura,.gfma .gf-horizon,.gfma .gf-wave-back,.gfma .gf-lightwell>div{transform:none!important;opacity:1!important}
}

@media(prefers-reduced-motion:reduce){
 .gfma *{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
`;
