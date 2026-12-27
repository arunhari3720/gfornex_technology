
// import { useEffect, useRef } from "react";
// import {
//   motion,
//   useMotionTemplate,
//   useMotionValue,
//   useReducedMotion,
//   useScroll,
//   useSpring,
//   useTransform,
// } from "motion/react";
// import { Link } from "react-router-dom";
// import {
//   ArrowDownRight,
//   ArrowUpRight,
//   Code2,
//   Smartphone,
//   Cloud,
//   BrainCircuit,
//   Search,
//   ShieldCheck,
//   Palette,
//   Lightbulb,
//   Target,
//   Sparkles,
//   MoveRight,
// } from "lucide-react";
// import DigitalGlobe from "../components/sections/DigitakGlobe";

// const EASE = [0.22, 1, 0.36, 1];

// const reveal = {
//   hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
//   visible: (delay = 0) => ({
//     opacity: 1,
//     y: 0,
//     filter: "blur(0px)",
//     transition: { duration: 0.9, delay, ease: EASE },
//   }),
// };

// function Reveal({ children, className = "", delay = 0 }) {
//   return (
//     <motion.div
//       variants={reveal}
//       custom={delay}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.15 }}
//       className={className}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function Eyebrow({ children, dark = false, as: Tag = "div" }) {
//   return (
//     <Tag
//       className={`flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] ${
//         dark ? "text-brand-300" : "text-brand-600"
//       }`}
//     >
//       <motion.span
//         initial={{ scaleX: 0 }}
//         whileInView={{ scaleX: 1 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.9, ease: EASE }}
//         className="h-px w-8 origin-left bg-current"
//       />
//       {children}
//     </Tag>
//   );
// }

// function MaskLines({ lines, className = "", delay = 0 }) {
//   return (
//     <span className={`block ${className}`}>
//       {lines.map((line, i) => (
//         <span key={i} className="block overflow-hidden pb-[0.1em]">
//           <motion.span
//             className="block"
//             initial={{ y: "115%", rotate: 2 }}
//             whileInView={{ y: 0, rotate: 0 }}
//             viewport={{ once: true, amount: "some" }}
//             transition={{ duration: 1.1, delay: delay + i * 0.12, ease: EASE }}
//           >
//             {line}
//           </motion.span>
//         </span>
//       ))}
//     </span>
//   );
// }

// function Magnetic({ children, strength = 0.3, className = "" }) {
//   const ref = useRef(null);
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);
//   const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.3 });
//   const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.3 });

//   const onMove = (e) => {
//     const r = ref.current.getBoundingClientRect();
//     x.set((e.clientX - (r.left + r.width / 2)) * strength);
//     y.set((e.clientY - (r.top + r.height / 2)) * strength);
//   };
//   const onLeave = () => {
//     x.set(0);
//     y.set(0);
//   };

//   return (
//     <motion.div
//       ref={ref}
//       onMouseMove={onMove}
//       onMouseLeave={onLeave}
//       style={{ x: sx, y: sy }}
//       className={`inline-block ${className}`}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function Spotlight({
//   children,
//   className = "",
//   color = "rgba(96,165,250,0.18)",
//   size = 420,
// }) {
//   const mx = useMotionValue(-600);
//   const my = useMotionValue(-600);
//   const bg = useMotionTemplate`radial-gradient(${size}px circle at ${mx}px ${my}px, ${color}, transparent 70%)`;

//   const onMove = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     mx.set(e.clientX - r.left);
//     my.set(e.clientY - r.top);
//   };
//   const onLeave = () => {
//     mx.set(-600);
//     my.set(-600);
//   };

//   return (
//     <div
//       onMouseMove={onMove}
//       onMouseLeave={onLeave}
//       className={`relative ${className}`}
//     >
//       {children}
//       <motion.div
//         aria-hidden
//         style={{ background: bg }}
//         className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit]"
//       />
//     </div>
//   );
// }

// function TiltCard({ children, className = "", glow }) {
//   const rx = useMotionValue(0);
//   const ry = useMotionValue(0);
//   const mx = useMotionValue(-600);
//   const my = useMotionValue(-600);
//   const srx = useSpring(rx, { stiffness: 180, damping: 18 });
//   const sry = useSpring(ry, { stiffness: 180, damping: 18 });
//   const bg = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, ${glow}, transparent 70%)`;

//   const onMove = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     const px = (e.clientX - r.left) / r.width;
//     const py = (e.clientY - r.top) / r.height;
//     ry.set((px - 0.5) * 10);
//     rx.set((0.5 - py) * 10);
//     mx.set(e.clientX - r.left);
//     my.set(e.clientY - r.top);
//   };
//   const onLeave = () => {
//     rx.set(0);
//     ry.set(0);
//     mx.set(-600);
//     my.set(-600);
//   };

//   return (
//     <motion.div
//       onMouseMove={onMove}
//       onMouseLeave={onLeave}
//       style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
//       className={className}
//     >
//       {children}
//       <motion.div
//         aria-hidden
//         style={{ background: bg }}
//         className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"
//       />
//     </motion.div>
//   );
// }

// function Marquee({ items, className = "", speed = 30 }) {
//   const reduce = useReducedMotion();
//   const row = [...items, ...items];
//   return (
//     <div className={`flex overflow-hidden ${className}`}>
//       <motion.div
//         animate={reduce ? undefined : { x: ["0%", "-50%"] }}
//         transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
//         className="flex shrink-0 whitespace-nowrap"
//       >
//         {row.map((t, i) => (
//           <span key={i} className="flex items-center gap-8 pr-8">
//             {t}
//             <Sparkles size={18} className="shrink-0 text-brand-400" />
//           </span>
//         ))}
//       </motion.div>
//     </div>
//   );
// }

// function ScrollProgress() {
//   const { scrollYProgress } = useScroll();
//   const scaleX = useSpring(scrollYProgress, {
//     stiffness: 120,
//     damping: 30,
//     mass: 0.3,
//   });
//   return (
//     <motion.div
//       style={{ scaleX }}
//       className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-brand-400 via-blue-500 to-brand-700"
//     />
//   );
// }

// function AboutHero() {
//   const ref = useRef(null);
//   const reduce = useReducedMotion();
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start start", "end start"],
//   });
//   const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
//   const visualY = useTransform(scrollYProgress, [0, 1], [0, 70]);
//   const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);

//   return (
//     <section
//       ref={ref}
//       className="relative min-h-[90vh] overflow-hidden bg-white px-5 pb-20 pt-36 sm:px-8 sm:pt-44 lg:pt-48"
//     >
//       <div className="container-width relative z-10">
//         <Reveal>
//           <Eyebrow as="h1">
//               About Gfornex Technologies – Digital Solutions Company in Madurai
//           </Eyebrow>
//         </Reveal>

//         <motion.div
//           style={{ y: textY }}
//           className="mt-10 grid items-end gap-10 lg:grid-cols-[1.35fr_0.65fr]"
//         >
//           <div>
//             <p className="max-w-5xl font-heading text-[clamp(3.5rem,9vw,8rem)] font-extrabold leading-[0.92] tracking-[-0.075em] text-brand-950">
//               <MaskLines
//                 delay={0.1}
//                 lines={[
//                   "We build",
//                   <span key="n" className="text-brand-500">
//                     what's next.
//                   </span>,
//                 ]}
//               />
//             </p>

//             <Reveal delay={0.45}>
//               <div className="mt-10 flex flex-wrap items-center gap-5">
//                 <Magnetic strength={0.25}>
//                   <Link
//                     to="/contact"
//                     className="group inline-flex items-center gap-4 rounded-full bg-brand-950 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
//                   >
//                     Let's work together
//                     <ArrowUpRight
//                       size={17}
//                       className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
//                     />
//                   </Link>
//                 </Magnetic>

//                 <span className="text-xs font-medium text-slate-400">
//                   Ideas into meaningful digital experiences.
//                 </span>
//               </div>
//             </Reveal>
//           </div>

//           <Reveal delay={0.55} className="lg:pb-3">
//             <p className="max-w-sm text-base leading-8 text-slate-500 sm:text-lg">
//              Gfornex Technologies is a digital solutions company in Madurai
//                 delivering innovative web development, custom software and
//                 digital marketing services to help businesses grow.
//             </p>

//             <div className="mt-10 flex items-center gap-3">
//               <motion.span
//                 animate={reduce ? undefined : { y: [0, 5, 0], x: [0, 3, 0] }}
//                 transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
//                 className="grid h-11 w-11 place-items-center rounded-full bg-brand-50 text-brand-700"
//               >
//                 <ArrowDownRight size={19} />
//               </motion.span>
//               <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-900">
//                 Discover our approach
//               </span>
//             </div>
//           </Reveal>
//         </motion.div>

// <div className="relative mx-auto w-full max-w-5xl">
//   <DigitalGlobe />
// </div>
// </div>
// </section>
// );
// }

// function ServicesBand() {
//   return (
//     <section className="border-y border-brand-100 bg-white py-6">
//       <Marquee
//         speed={40}
//         className="text-xs font-bold uppercase tracking-[0.3em] text-brand-900"
//         items={[
//           "Web Development",
//           "Mobile Apps",
//           "Cloud & DevOps",
//           "AI & Automation",
//           "Cybersecurity",
//           "UI & UX Design",
//           "SEO & Digital Marketing",
//         ]}
//       />
//     </section>
//   );
// }

// function Word({ w, i, n, p }) {
//   const start = (i / n) * 0.8;
//   const opacity = useTransform(p, [start, start + 0.2], [0.12, 1]);
//   const y = useTransform(p, [start, start + 0.2], [10, 0]);
//   return (
//     <motion.span style={{ opacity, y }} className="mr-[.28em] inline-block">
//       {w}
//     </motion.span>
//   );
// }

// function Manifesto() {
//   const ref = useRef(null);
//   const { scrollYProgress: p } = useScroll({
//     target: ref,
//     offset: ["start start", "end end"],
//   });
//   const words =
//     "We don't build technology for its own sake. We build it so ideas move faster, customers feel confident and businesses keep growing.".split(
//       " "
//     );

//   return (
//     <section ref={ref} className="relative h-[220vh] bg-white">
//       <div className="sticky top-0 grid h-screen place-items-center px-5 sm:px-8">
//         <p className="container-width max-w-4xl font-heading text-3xl font-bold leading-snug tracking-tight text-brand-950 sm:text-5xl">
//           {words.map((w, i) => (
//             <Word key={i} w={w} i={i} n={words.length} p={p} />
//           ))}
//         </p>
//       </div>
//     </section>
//   );
// }

// const storyPanels = [
//   {
//     label: "Our belief",
//     title: "Technology starts with a real need.",
//     description:
//       "At Gfornex Technologies, we believe digital transformation should be practical and accessible. We start by understanding what a business needs, then find the technology that fits.",
//     icon: Lightbulb,
//   },
//   {
//     label: "Our expertise",
//     title: "Different skills. One clear direction.",
//     description:
//       "Based in Madurai, we bring together web development, custom software, mobile applications, cloud infrastructure, automation, UI/UX design and SEO to build connected solutions.",
//     icon: Code2,
//   },
//   {
//     label: "Our commitment",
//     title: "Build for today. Prepare for tomorrow.",
//     description:
//       "We combine thoughtful design, reliable engineering and transparent communication to help businesses improve customer experiences, simplify operations and support long-term growth.",
//     icon: Target,
//   },
// ];

// function StoryPanel({ item }) {
//   const ref = useRef(null);
//   const reduce = useReducedMotion();
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start 92%", "start 45%"],
//   });
//   const x = useTransform(scrollYProgress, [0, 1], [24, 0]);
//   const opacity = useTransform(scrollYProgress, [0, 1], [0.7, 1]);
//   const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);
//   const dotScale = useTransform(scrollYProgress, [0, 1], [0.7, 1]);
//   const Icon = item.icon;

//   return (
//     <article ref={ref} className="relative py-4 last:pb-0 sm:py-6">
//       <motion.span
//         aria-hidden="true"
//         style={{ scale: reduce ? 1 : dotScale }}
//         className="absolute -left-[2.1rem] top-12 z-10 grid h-4 w-4 place-items-center rounded-full border-2 border-brand-600 bg-white sm:-left-[3.1rem]"
//       >
//         <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
//       </motion.span>
//       <motion.div
//         style={{
//           x: reduce ? 0 : x,
//           opacity: reduce ? 1 : opacity,
//           scale: reduce ? 1 : scale,
//         }}
//         className="group origin-left rounded-[1.75rem] border border-brand-100 bg-white p-6 shadow-[0_16px_55px_rgba(15,23,42,0.05)] transition-colors hover:border-brand-300 sm:p-9"
//       >
//         <div className="flex items-center gap-3">
//           <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
//             <Icon aria-hidden="true" size={22} strokeWidth={1.7} />
//           </div>
//           <span className="text-xs font-semibold text-brand-600">
//             {item.label}
//           </span>
//         </div>
//         <h3 className="mt-7 font-heading text-2xl font-bold leading-tight tracking-tight text-brand-950 sm:text-3xl">
//           {item.title}
//         </h3>
//         <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">
//           {item.description}
//         </p>
//       </motion.div>
//     </article>
//   );
// }

// function OurStory() {
//   const railRef = useRef(null);
//   const reduce = useReducedMotion();
//   const { scrollYProgress } = useScroll({
//     target: railRef,
//     offset: ["start 78%", "end 55%"],
//   });
//   const progress = useSpring(scrollYProgress, {
//     stiffness: 120,
//     damping: 30,
//     mass: 0.3,
//   });
//   const markY = useTransform(progress, [0, 1], [20, -18]);
//   const markRotate = useTransform(progress, [0, 1], [-8, 8]);
//   const glowX = useTransform(progress, [0, 1], ["-28%", "32%"]);

//   return (
//     <section
//       id="our-story"
//       aria-labelledby="our-story-title"
//       className="bg-[#f5f6f8] px-5 py-24 sm:px-8 sm:py-32"
//     >
//       <div className="container-width grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
//         <div className="lg:sticky lg:top-28 lg:self-start">
//           <Eyebrow>Our Story</Eyebrow>
//           <h2
//             id="our-story-title"
//             className="mt-6 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-brand-950 sm:text-5xl"
//           >
//             Built around
//             <span className="block text-brand-600">your business.</span>
//           </h2>

//           <motion.div
//             initial={reduce ? false : { opacity: 0, y: 22 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.2 }}
//             transition={{ duration: reduce ? 0 : 0.8, ease: EASE }}
//             className="relative mt-8 isolate flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[2rem] bg-brand-950 p-7 text-white sm:min-h-[280px] sm:p-9"
//           >
//             <motion.div
//               aria-hidden="true"
//               style={{ x: reduce ? "0%" : glowX }}
//               className="pointer-events-none absolute -right-10 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-500/35 blur-[90px]"
//             />
//             <motion.span
//               aria-hidden="true"
//               style={{
//                 y: reduce ? 0 : markY,
//                 rotate: reduce ? 0 : markRotate,
//               }}
//               className="pointer-events-none absolute right-5 top-0 select-none font-heading text-[10rem] font-extrabold leading-none tracking-tighter text-white/[0.10] sm:text-[13rem]"
//             >
//               G<span className="text-brand-300/30">.</span>
//             </motion.span>
//             <p className="relative max-w-xs text-sm font-semibold text-brand-100">
//               Gfornex Technologies
//             </p>
//             <div className="relative mt-16">
//               <p className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
//                 Think. Create.
//                 <br />
//                 Build. Evolve.
//               </p>
//               <div
//                 aria-hidden="true"
//                 className="mt-8 h-1 overflow-hidden rounded-full bg-white/15"
//               >
//                 <motion.div
//                   style={{ scaleX: reduce ? 1 : progress }}
//                   className="h-full origin-left rounded-full bg-gradient-to-r from-brand-400 to-cyan-300"
//                 />
//               </div>
//             </div>
//           </motion.div>
//         </div>

//         <div ref={railRef} className="relative ml-2 pl-6 pr-4 sm:pl-10 sm:pr-6">
//           <div
//             aria-hidden="true"
//             className="absolute bottom-0 left-0 top-0 w-px bg-brand-200"
//           >
//             <motion.div
//               style={{ scaleY: reduce ? 1 : progress }}
//               className="h-full w-full origin-top bg-brand-600"
//             />
//           </div>
//           {storyPanels.map((item) => (
//             <StoryPanel key={item.label} item={item} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// const expertise = [
//   {
//     number: "01",
//     title: "Web Development",
//     description:
//       "High-performance websites, e-commerce platforms and custom web applications.",
//     icon: Code2,
//     size: "lg:col-span-2",
//     style: "bg-brand-950 text-white",
//     glow: "rgba(255,255,255,0.14)",
//   },
//   {
//     number: "02",
//     title: "Mobile Applications",
//     description:
//       "Purposeful Android and iOS experiences built around your customers.",
//     icon: Smartphone,
//     size: "",
//     style: "bg-white text-brand-950",
//     glow: "rgba(59,130,246,0.14)",
//   },
//   {
//     number: "03",
//     title: "Cloud & DevOps",
//     description:
//       "Reliable infrastructure, deployment automation and scalable systems.",
//     icon: Cloud,
//     size: "",
//     style: "bg-white text-brand-950",
//     glow: "rgba(59,130,246,0.14)",
//   },
//   {
//     number: "04",
//     title: "AI & Automation",
//     description:
//       "Intelligent workflows and practical automation that simplify operations.",
//     icon: BrainCircuit,
//     size: "lg:col-span-2",
//     style: "bg-brand-600 text-white",
//     glow: "rgba(255,255,255,0.18)",
//   },
//   {
//     number: "05",
//     title: "Cybersecurity",
//     description:
//       "Security-conscious architecture and safeguards for digital products.",
//     icon: ShieldCheck,
//     size: "",
//     style: "bg-brand-950 text-white",
//     glow: "rgba(255,255,255,0.14)",
//   },
//   {
//     number: "06",
//     title: "UI & UX Design",
//     description:
//       "Thoughtful interfaces that balance usability, clarity and visual identity.",
//     icon: Palette,
//     size: "",
//     style: "bg-white text-brand-950",
//     glow: "rgba(59,130,246,0.14)",
//   },
//   {
//     number: "07",
//     title: "SEO & Digital Marketing",
//     description:
//       "Local SEO, social media marketing and digital advertising that help customers find your business.",
//     icon: Search,
//     size: "",
//     style: "bg-brand-600 text-white",
//     glow: "rgba(255,255,255,0.18)",
//   },
// ];

// function Expertise() {
//   return (
//     <section className="bg-white px-5 py-28 sm:px-8 sm:py-36">
//       <div className="container-width">
//         <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
//           <div>
//             <Eyebrow>Our Expertise</Eyebrow>
//             <h2 className="mt-7 max-w-3xl font-heading text-4xl font-bold tracking-tight text-brand-950 sm:text-6xl">
//               <MaskLines
//                 lines={[
//                   "Different capabilities.",
//                   <span key="o" className="text-brand-500">
//                     One connected vision.
//                   </span>,
//                 ]}
//               />
//             </h2>
//           </div>

//           <Reveal>
//             <p className="max-w-sm text-sm leading-7 text-slate-500">
//               We combine engineering, design and technology to create
//               solutions that work together.
//             </p>
//           </Reveal>
//         </div>

//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           {expertise.map((item, i) => {
//             const Icon = item.icon;
//             return (
//               <Reveal
//                 key={item.number}
//                 delay={i * 0.07}
//                 className={item.size}
//               >
//                 <TiltCard
//                   glow={item.glow}
//                   className={`${item.style} group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-brand-100/60 p-7 sm:p-9`}
//                 >
//                   <div className="relative z-[3] flex items-start justify-between">
//                     <div className="grid h-12 w-12 place-items-center rounded-2xl border border-current/15 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110">
//                       <Icon size={22} strokeWidth={1.6} />
//                     </div>
//                     <span className="text-xs font-bold opacity-40">
//                       {item.number}
//                     </span>
//                   </div>

//                   <div className="relative z-[3] mt-14">
//                     <h3 className="font-heading text-2xl font-bold tracking-tight">
//                       {item.title}
//                     </h3>
//                     <p className="mt-3 max-w-md text-sm leading-7 opacity-65">
//                       {item.description}
//                     </p>
//                   </div>

//                   <Icon
//                     size={130}
//                     strokeWidth={0.6}
//                     className="pointer-events-none absolute -bottom-7 -right-7 opacity-[0.06] transition-transform duration-700 group-hover:-translate-x-4 group-hover:-translate-y-4 group-hover:rotate-6"
//                   />
//                 </TiltCard>
//               </Reveal>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Purpose() {
//   const ref = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start end", "end start"],
//   });
//   const bgX = useTransform(scrollYProgress, [0, 1], ["8%", "-40%"]);

//   return (
//     <section
//       ref={ref}
//       className="relative overflow-hidden bg-brand-950 px-5 py-28 text-white sm:px-8 sm:py-36"
//     >
      
//       <motion.div
//         aria-hidden
//         style={{ x: bgX, WebkitTextStroke: "2px #ffffff" }}
//         className="pointer-events-none absolute left-0 top-[18%] select-none whitespace-nowrap font-heading text-[22vw] font-extrabold leading-none tracking-tighter text-transparent opacity-[0.07]"
//       >
//         THINK CREATE BUILD EVOLVE
//       </motion.div>

//       <div className="container-width relative z-10">
//         <Eyebrow dark>What Drives Us</Eyebrow>

//         <h2 className="mt-8 max-w-4xl font-heading text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
//           <MaskLines
//             lines={[
//               <>
//                 We don't just follow
//                 <span className="text-brand-300"> change.</span>
//               </>,
//               "We build for it.",
//             ]}
//           />
//         </h2>

//         <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
//           <Reveal className="h-full">
//             <Spotlight
//               color="rgba(147,197,253,0.16)"
//               className="h-full bg-brand-950 p-8 sm:p-12"
//             >
//               <motion.div
//                 whileHover={{ rotate: [0, -12, 12, 0], scale: 1.1 }}
//                 transition={{ duration: 0.6 }}
//                 className="inline-block"
//               >
//                 <Lightbulb size={32} className="text-brand-300" />
//               </motion.div>

//               <p className="mt-12 text-xs font-bold uppercase tracking-[0.25em] text-brand-300">
//                 Our Mission
//               </p>
//               <h3 className="mt-5 font-heading text-3xl font-bold leading-tight sm:text-4xl">
//                 Make technology meaningful.
//               </h3>
//               <p className="mt-6 text-sm leading-8 text-brand-100/60">
//                 To deliver innovative, reliable and user-focused digital
//                 solutions that simplify challenges, improve experiences and
//                 empower businesses.
//               </p>
//             </Spotlight>
//           </Reveal>

//           <Reveal delay={0.15} className="h-full">
//             <Spotlight
//               color="rgba(147,197,253,0.16)"
//               className="h-full bg-brand-900 p-8 sm:p-12"
//             >
//               <motion.div
//                 whileHover={{ rotate: 90, scale: 1.1 }}
//                 transition={{ duration: 0.6 }}
//                 className="inline-block"
//               >
//                 <Target size={32} className="text-brand-300" />
//               </motion.div>

//               <p className="mt-12 text-xs font-bold uppercase tracking-[0.25em] text-brand-300">
//                 Our Vision
//               </p>
//               <h3 className="mt-5 font-heading text-3xl font-bold leading-tight sm:text-4xl">
//                 Shape a smarter digital future.
//               </h3>
//               <p className="mt-6 text-sm leading-8 text-brand-100/60">
//                 To become a trusted technology partner, creating meaningful
//                 impact through creativity, engineering excellence and
//                 continuous innovation.
//               </p>
//             </Spotlight>
//           </Reveal>
//         </div>
//       </div>
//     </section>
//   );
// }

// const principles = [
//   ["01", "Clarity", "Clear communication, transparent scope and predictable progress."],
//   ["02", "Quality", "Thoughtful engineering and attention to every detail."],
//   ["03", "Ownership", "Building solutions with long-term reliability in mind."],
//   ["04", "Partnership", "Working collaboratively towards shared business goals."],
// ];

// function Principles() {
//   return (
//     <section className="bg-[#f5f6f8] px-5 py-28 sm:px-8 sm:py-36">
//       <div className="container-width grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
//         <div>
//           <Eyebrow>What We Believe</Eyebrow>

//           <h2 className="mt-8 font-heading text-4xl font-bold tracking-tight text-brand-950 sm:text-6xl">
//             <MaskLines
//               lines={["Principles", "that shape", "our work."]}
//             />
//           </h2>

//           <Reveal delay={0.2}>
//             <p className="mt-6 max-w-sm text-sm leading-8 text-slate-500">
//               Strong digital products start with strong principles. These
//               values guide every decision we make.
//             </p>
//           </Reveal>
//         </div>

//         <div className="relative">
//           <motion.div
//             initial={{ scaleX: 0 }}
//             whileInView={{ scaleX: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 1.2, ease: EASE }}
//             className="h-px origin-left bg-brand-200"
//           />

//           {principles.map(([number, title, description], i) => (
//             <Reveal key={number} delay={i * 0.08}>
//               <div className="group relative overflow-hidden">
                
//                 <span className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-500 ease-out group-hover:scale-y-100" />

//                 <div className="relative grid grid-cols-[45px_1fr] gap-4 px-2 py-8 sm:grid-cols-[65px_1fr] sm:gap-7">
//                   <span className="pt-1 text-xs font-bold text-brand-400 transition-colors group-hover:text-brand-600">
//                     {number}
//                   </span>

//                   <div className="transition-transform duration-500 group-hover:translate-x-3">
//                     <div className="flex items-center justify-between pr-2">
//                       <h3 className="font-heading text-xl font-bold text-brand-950 transition-colors group-hover:text-brand-600 sm:text-2xl">
//                         {title}
//                       </h3>
//                       <ArrowUpRight
//                         size={19}
//                         className="text-brand-400 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:rotate-12"
//                       />
//                     </div>
//                     <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">
//                       {description}
//                     </p>
//                   </div>
//                 </div>

//                 <motion.span
//                   initial={{ scaleX: 0 }}
//                   whileInView={{ scaleX: 1 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 1.1, delay: 0.1 + i * 0.1, ease: EASE }}
//                   className="absolute bottom-0 left-0 h-px w-full origin-left bg-brand-200"
//                 />
//               </div>
//             </Reveal>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// const approach = [
//   { number: "01", title: "Discover", desc: "Understand your business, goals, users and challenges." },
//   { number: "02", title: "Design", desc: "Create clear experiences and a thoughtful solution plan." },
//   { number: "03", title: "Build", desc: "Develop, test and refine your product through focused cycles." },
//   { number: "04", title: "Launch", desc: "Deploy, support and continuously improve your solution." },
// ];

// function ApproachStep({ item, i, n, p, last }) {
//   const reduce = useReducedMotion();
//   const from = i / n;
//   const to = (i + 1) / n;
//   const line = useTransform(p, [from, to], [0, 1]);
//   const lit = useTransform(p, [from, from + 0.08], [0, 1]);

//   return (
//     <div className="relative pt-7">
//       <div className="absolute inset-x-0 top-0 h-px bg-brand-200" />
//       <motion.div
//         style={{ scaleX: line }}
//         className="absolute inset-x-0 top-0 h-[2px] origin-left bg-brand-600"
//       />
//       <motion.span
//         style={{ opacity: lit, scale: lit }}
//         className="absolute -top-[5px] left-0 h-3 w-3 rounded-full bg-brand-600 shadow-[0_0_18px_rgba(37,99,235,0.7)]"
//       />

//       <div className="flex items-center justify-between">
//         <span className="relative font-heading text-4xl font-bold text-brand-300">
//           {item.number}
//           <motion.span
//             aria-hidden
//             style={{ opacity: lit }}
//             className="absolute inset-0 text-brand-600"
//           >
//             {item.number}
//           </motion.span>
//         </span>

//         {!last && (
//           <motion.span
//             animate={reduce ? undefined : { x: [0, 6, 0] }}
//             transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
//             className="text-brand-400"
//           >
//             <MoveRight size={20} />
//           </motion.span>
//         )}
//       </div>

//       <h3 className="mt-10 font-heading text-2xl font-bold text-brand-950">
//         {item.title}
//       </h3>
//       <p className="mt-3 text-sm leading-7 text-slate-500">{item.desc}</p>
//     </div>
//   );
// }

// function OurApproach() {
//   const gridRef = useRef(null);
//   const { scrollYProgress: p } = useScroll({
//     target: gridRef,
//     offset: ["start 75%", "end 55%"],
//   });

//   return (
//     <section className="bg-white px-5 py-28 sm:px-8 sm:py-36">
//       <div className="container-width">
//         <Eyebrow>Our Approach</Eyebrow>

//         <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
//           <h2 className="max-w-2xl font-heading text-4xl font-bold tracking-tight text-brand-950 sm:text-6xl">
//             <MaskLines
//               lines={["From first thought", "to final product."]}
//             />
//           </h2>

//           <Reveal delay={0.2}>
//             <p className="max-w-xs text-sm leading-7 text-slate-500">
//               A transparent process designed to keep collaboration simple and
//               progress clear.
//             </p>
//           </Reveal>
//         </div>

//         <div
//           ref={gridRef}
//           className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10"
//         >
//           {approach.map((item, i) => (
//             <ApproachStep
//               key={item.number}
//               item={item}
//               i={i}
//               n={approach.length}
//               p={p}
//               last={i === approach.length - 1}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function BigMarquee() {
//   return (
//     <section className="overflow-hidden bg-white py-10 sm:py-14">
//       <Marquee
//         speed={45}
//         className="font-heading text-6xl font-extrabold tracking-tighter text-brand-100 sm:text-8xl"
//         items={["Think", "Create", "Build", "Evolve"]}
//       />
//     </section>
//   );
// }

// function AboutCTA() {
//   const reduce = useReducedMotion();

//   return (
//     <section className="px-5 pb-10 sm:px-8">
//       <div className="container-width">
//         <Spotlight
//           size={600}
//           color="rgba(96,165,250,0.2)"
//           className="overflow-hidden rounded-[2rem] bg-brand-950 px-7 py-20 text-center sm:px-16 sm:py-28"
//         >
//           <motion.div
//             animate={reduce ? undefined : { x: [0, 80, 0], y: [0, 40, 0] }}
//             transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-500/20 blur-[100px]"
//           />
//           <motion.div
//             animate={reduce ? undefined : { x: [0, -70, 0], y: [0, -50, 0] }}
//             transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]"
//           />

//           <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
//             <Eyebrow dark>Have Something in Mind?</Eyebrow>

//             <h2 className="mt-9 font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
//               <MaskLines
//                 lines={[
//                   "Let's make your",
//                   <span key="m" className="text-brand-300">
//                     next move
//                   </span>,
//                   "meaningful.",
//                 ]}
//               />
//             </h2>

//             <Reveal delay={0.3}>
//               <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-brand-100/60 sm:text-base">
//                 Tell us what you're building. We'll help you find the right
//                 technology and turn your vision into something real.
//               </p>
//             </Reveal>

//             <Reveal delay={0.4} className="mt-10">
//               <Magnetic strength={0.35}>
//                 <Link
//                   to="/contact"
//                   className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-bold text-brand-950"
//                 >
//                   <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-brand-200 transition-transform duration-500 ease-out group-hover:scale-y-100" />
//                   <span className="relative">Start a Conversation</span>
//                   <ArrowUpRight
//                     size={18}
//                     className="relative transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
//                   />
//                 </Link>
//               </Magnetic>
//             </Reveal>
//           </div>
//         </Spotlight>
//       </div>
//     </section>
//   );
// }

// const PAGE_URL = "https://gfornex.com/about";
// const PAGE_TITLE =
//   "About Gfornex Technologies | Digital Solutions in Madurai";
//   const PAGE_DESCRIPTION =
//   "Gfornex Technologies is a digital solutions company in Madurai specializing in web development, custom software, mobile apps, SEO and digital marketing.";
// const OG_IMAGE =
//   "https://res.cloudinary.com/ypkrlgno/image/upload/f_jpg,q_auto,c_fill,w_1200,h_630/v1796868918/Neon_Blue_Web_Development_Workspace.png";

// function setHeadTag(selector, tagName, attributes) {
//   let tag = document.head.querySelector(selector);
//   if (!tag) {
//     tag = document.createElement(tagName);
//     document.head.appendChild(tag);
//   }
//   Object.entries(attributes).forEach(([key, value]) => tag.setAttribute(key, value));
// }

// export default function About() {
//   useEffect(() => {
//     document.title = PAGE_TITLE;

//     const meta = (attr, key, content) =>
//       setHeadTag(`meta[${attr}="${key}"]`, "meta", { [attr]: key, content });

//     document.querySelector('meta[name="keywords"]')?.remove();
//     meta("name", "description", PAGE_DESCRIPTION);
//     meta("name", "robots", "index, follow");

//     meta("property", "og:title", PAGE_TITLE);
//     meta("property", "og:description", PAGE_DESCRIPTION);
//     meta("property", "og:type", "website");
//     meta("property", "og:url", PAGE_URL);
//     meta("property", "og:image", OG_IMAGE);

//     meta("name", "twitter:card", "summary_large_image");
//     meta("name", "twitter:title", PAGE_TITLE);
//     meta("name", "twitter:description", PAGE_DESCRIPTION);
//     meta("name", "twitter:image", OG_IMAGE);

//     setHeadTag('link[rel="canonical"]', "link", { rel: "canonical", href: PAGE_URL });
//   }, []);

//   return (
//     <main className="overflow-x-clip bg-white">
//       <ScrollProgress />
//       <AboutHero />
//       <ServicesBand />
//       <Manifesto />
//       <OurStory />
//       <Expertise />
//       <Purpose />
//       <Principles />
//       <OurApproach />
//       <BigMarquee />
//       <AboutCTA />
//     </main>
//   );
// }
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Smartphone,
  Cloud,
  BrainCircuit,
  Search,
  ShieldCheck,
  Palette,
  Lightbulb,
  Target,
  Sparkles,
  MoveRight,
} from "lucide-react";
import DigitalGlobe from "../components/sections/DigitakGlobe";

const EASE = [0.22, 1, 0.36, 1];

function useCompactLayout() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const sync = () => setCompact(media.matches);
    sync();

    if (media.addEventListener) {
      media.addEventListener("change", sync);
      return () => media.removeEventListener("change", sync);
    }

    media.addListener(sync);
    return () => media.removeListener(sync);
  }, []);

  return compact;
}

const reveal = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay, ease: EASE },
  }),
};

function Reveal({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      className={`min-w-0 ${className}`}
    >
      <motion.div
        variants={reveal}
        custom={delay}
        className="h-full min-w-0"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Eyebrow({ children, dark = false, as: Tag = "div" }) {
  return (
    <Tag
      className={`flex min-w-0 items-center gap-2 break-words text-[10px] font-bold uppercase tracking-[0.18em] sm:gap-3 sm:tracking-[0.25em] ${
        dark ? "text-brand-300" : "text-brand-600"
      }`}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
        className="h-px w-6 shrink-0 origin-left bg-current sm:w-8"
      />
      {children}
    </Tag>
  );
}

function MaskLines({ lines, className = "", delay = 0 }) {
  const reduce = useReducedMotion();

  return (
    <span className={`block min-w-0 max-w-full ${className}`}>
      {lines.map((line, i) => (
        <motion.span
          key={i}
          className="block min-w-0 max-w-full overflow-hidden pb-[0.18em] sm:pb-[0.1em]"
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
        >
          <motion.span
            className="block min-w-0 break-words"
            variants={{
              hidden: { y: "115%", rotate: 2 },
              visible: { y: 0, rotate: 0 },
            }}
            transition={{
              duration: 1.1,
              delay: delay + i * 0.12,
              ease: EASE,
            }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </span>
  );
}

function Magnetic({ children, strength = 0.3, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.3 });

  const onMove = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerCancel={onLeave}
      style={{ x: sx, y: sy }}
      className={`inline-block max-w-full ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Spotlight({
  children,
  className = "",
  color = "rgba(96,165,250,0.18)",
  size = 420,
}) {
  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${mx}px ${my}px, ${color}, transparent 70%)`;

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  const onLeave = () => {
    mx.set(-600);
    my.set(-600);
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerCancel={onLeave}
      className={`relative ${className}`}
    >
      {children}
      <motion.div
        aria-hidden
        style={{ background: bg }}
        className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit]"
      />
    </div>
  );
}

function TiltCard({ children, className = "", glow }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });
  const bg = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, ${glow}, transparent 70%)`;

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 10);
    rx.set((0.5 - py) * 10);
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    mx.set(-600);
    my.set(-600);
  };

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerCancel={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      className={className}
    >
      {children}
      <motion.div
        aria-hidden
        style={{ background: bg }}
        className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"
      />
    </motion.div>
  );
}

function Marquee({ items, className = "", speed = 30 }) {
  const reduce = useReducedMotion();
  const row = [...items, ...items];
  return (
    <div className={`flex w-full min-w-0 overflow-hidden ${className}`}>
      <motion.div
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        className="flex shrink-0 whitespace-nowrap"
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 pr-8">
            {t}
            <Sparkles size={18} className="shrink-0 text-brand-400" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-brand-400 via-blue-500 to-brand-700"
    />
  );
}

function AboutHero() {
  const ref = useRef(null);
  const compact = useCompactLayout();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, compact ? -28 : -90]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-white px-4 pb-14 pt-28 sm:min-h-[90vh] sm:px-8 sm:pb-20 sm:pt-44 lg:pt-48"
    >
      <div className="container-width relative z-10">
        <Reveal>
          <Eyebrow as="h1">
              About Gfornex Technologies – Digital Solutions Company in Madurai
          </Eyebrow>
        </Reveal>

        <motion.div
          style={{ y: reduce ? 0 : textY }}
          className="mt-7 grid min-w-0 grid-cols-1 items-end gap-7 sm:mt-10 sm:gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]"
        >
          <div>
            <p className="max-w-5xl min-w-0 font-heading text-[clamp(2.5rem,10vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.065em] text-brand-950 sm:text-[clamp(3.5rem,9vw,8rem)] sm:leading-[0.92] sm:tracking-[-0.075em]">
              <MaskLines
                delay={0.1}
                lines={[
                  "We build",
                  <span key="n" className="text-brand-500">
                    what's next.
                  </span>,
                ]}
              />
            </p>

            <Reveal delay={0.45}>
              <div className="mt-7 flex min-w-0 flex-wrap items-center gap-4 sm:mt-10 sm:gap-5">
                <Magnetic strength={0.25}>
                  <Link
                    to="/contact"
                    className="group inline-flex max-w-full items-center gap-3 rounded-full bg-brand-950 px-5 py-3.5 sm:gap-4 sm:px-7 sm:py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
                  >
                    Let's work together
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </Link>
                </Magnetic>

                <span className="text-xs font-medium text-slate-400">
                  Ideas into meaningful digital experiences.
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.55} className="min-w-0 lg:pb-3">
            <p className="max-w-sm text-sm leading-7 text-slate-500 sm:text-lg sm:leading-8">
             Gfornex Technologies is a digital solutions company in Madurai
                delivering innovative web development, custom software and
                digital marketing services to help businesses grow.
            </p>

            <div className="mt-6 flex items-center gap-3 sm:mt-10">
              <motion.span
                animate={reduce ? undefined : { y: [0, 5, 0], x: [0, 3, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="grid h-11 w-11 place-items-center rounded-full bg-brand-50 text-brand-700"
              >
                <ArrowDownRight size={19} />
              </motion.span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-900">
                Discover our approach
              </span>
            </div>
          </Reveal>
        </motion.div>

        <div className="relative mx-auto mt-5 w-full min-w-0 max-w-5xl sm:mt-0">
          <DigitalGlobe />
        </div>
      </div>
    </section>
  );
}

function ServicesBand() {
  return (
    <section className="border-y border-brand-100 bg-white py-6">
      <Marquee
        speed={40}
        className="text-xs font-bold uppercase tracking-[0.3em] text-brand-900"
        items={[
          "Web Development",
          "Mobile Apps",
          "Cloud & DevOps",
          "AI & Automation",
          "Cybersecurity",
          "UI & UX Design",
          "SEO & Digital Marketing",
        ]}
      />
    </section>
  );
}

function Word({ w, i, n, p, compact, reduce }) {
  const start = (i / n) * 0.8;
  const opacity = useTransform(p, [start, start + 0.2], [compact ? 0.46 : 0.12, 1]);
  const y = useTransform(p, [start, start + 0.2], [10, 0]);
  return (
    <motion.span style={{ opacity: reduce ? 1 : opacity, y: reduce ? 0 : y }} className="mr-[.28em] inline-block max-w-full break-words">
      {w}
    </motion.span>
  );
}

function Manifesto() {
  const ref = useRef(null);
  const compact = useCompactLayout();
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const words =
    "We don't build technology for its own sake. We build it so ideas move faster, customers feel confident and businesses keep growing.".split(
      " "
    );

  return (
    <section ref={ref} className="relative min-h-[220vh] bg-white supports-[height:100svh]:min-h-[220svh] sm:h-[220vh]">
      <div className="sticky top-16 grid min-h-[calc(100svh-4rem)] place-items-center px-4 py-8 sm:top-0 sm:h-screen sm:min-h-0 sm:px-8 sm:py-0">
        <p className="container-width w-full min-w-0 max-w-4xl break-words font-heading text-[clamp(1.375rem,5.8vw,1.875rem)] font-bold leading-snug tracking-tight text-brand-950 sm:text-5xl">
          {words.map((w, i) => (
            <Word key={i} w={w} i={i} n={words.length} p={p} compact={compact} reduce={reduce} />
          ))}
        </p>
      </div>
    </section>
  );
}

const storyPanels = [
  {
    label: "Our belief",
    title: "Technology starts with a real need.",
    description:
      "At Gfornex Technologies, we believe digital transformation should be practical and accessible. We start by understanding what a business needs, then find the technology that fits.",
    icon: Lightbulb,
  },
  {
    label: "Our expertise",
    title: "Different skills. One clear direction.",
    description:
      "Based in Madurai, we bring together web development, custom software, mobile applications, cloud infrastructure, automation, UI/UX design and SEO to build connected solutions.",
    icon: Code2,
  },
  {
    label: "Our commitment",
    title: "Build for today. Prepare for tomorrow.",
    description:
      "We combine thoughtful design, reliable engineering and transparent communication to help businesses improve customer experiences, simplify operations and support long-term growth.",
    icon: Target,
  },
];

function StoryPanel({ item }) {
  const ref = useRef(null);
  const compact = useCompactLayout();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 45%"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [compact ? 12 : 24, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.7, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);
  const dotScale = useTransform(scrollYProgress, [0, 1], [0.7, 1]);
  const Icon = item.icon;

  return (
    <article ref={ref} className="relative min-w-0 py-3 last:pb-0 sm:py-6">
      <motion.span
        aria-hidden="true"
        style={{ scale: reduce ? 1 : dotScale }}
        className="absolute -left-[1.75rem] top-10 sm:top-12 z-10 grid h-4 w-4 place-items-center rounded-full border-2 border-brand-600 bg-white sm:-left-[3.1rem]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
      </motion.span>
      <motion.div
        style={{
          x: reduce ? 0 : x,
          opacity: reduce ? 1 : opacity,
          scale: reduce ? 1 : scale,
        }}
        className="group w-full min-w-0 origin-left rounded-[1.5rem] border border-brand-100 bg-white p-5 sm:rounded-[1.75rem] shadow-[0_16px_55px_rgba(15,23,42,0.05)] transition-colors hover:border-brand-300 sm:p-9"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
            <Icon aria-hidden="true" size={22} strokeWidth={1.7} />
          </div>
          <span className="text-xs font-semibold text-brand-600">
            {item.label}
          </span>
        </div>
        <h3 className="mt-5 break-words font-heading text-xl font-bold leading-tight tracking-tight text-brand-950 sm:mt-7 sm:text-3xl">
          {item.title}
        </h3>
        <p className="mt-3 break-words text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
          {item.description}
        </p>
      </motion.div>
    </article>
  );
}

function OurStory() {
  const railRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 78%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });
  const markY = useTransform(progress, [0, 1], [20, -18]);
  const markRotate = useTransform(progress, [0, 1], [-8, 8]);
  const glowX = useTransform(progress, [0, 1], ["-28%", "32%"]);

  return (
    <section
      id="our-story"
      aria-labelledby="our-story-title"
      className="bg-[#f5f6f8] px-4 py-16 sm:px-8 sm:py-32"
    >
      <div className="container-width grid min-w-0 grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Our Story</Eyebrow>
          <h2
            id="our-story-title"
            className="mt-6 break-words font-heading text-3xl font-bold leading-[1.08] tracking-tight text-brand-950 sm:text-5xl"
          >
            Built around
            <span className="block text-brand-600">your business.</span>
          </h2>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduce ? 0 : 0.8, ease: EASE }}
            className="relative mt-8 isolate flex min-h-[210px] min-w-0 flex-col justify-between overflow-hidden rounded-[2rem] bg-brand-950 p-5 text-white sm:min-h-[280px] sm:p-9"
          >
            <motion.div
              aria-hidden="true"
              style={{ x: reduce ? "0%" : glowX }}
              className="pointer-events-none absolute -right-10 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-500/35 blur-[90px]"
            />
            <motion.span
              aria-hidden="true"
              style={{
                y: reduce ? 0 : markY,
                rotate: reduce ? 0 : markRotate,
              }}
              className="pointer-events-none absolute right-5 top-0 select-none font-heading text-[8rem] font-extrabold leading-none tracking-tighter text-white/[0.10] sm:text-[13rem]"
            >
              G<span className="text-brand-300/30">.</span>
            </motion.span>
            <p className="relative max-w-xs text-sm font-semibold text-brand-100">
              Gfornex Technologies
            </p>
            <div className="relative mt-12 sm:mt-16">
              <p className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Think. Create.
                <br />
                Build. Evolve.
              </p>
              <div
                aria-hidden="true"
                className="mt-8 h-1 overflow-hidden rounded-full bg-white/15"
              >
                <motion.div
                  style={{ scaleX: reduce ? 1 : progress }}
                  className="h-full origin-left rounded-full bg-gradient-to-r from-brand-400 to-cyan-300"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <div ref={railRef} className="relative ml-2 min-w-0 pl-5 pr-3 sm:pl-10 sm:pr-6">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-0 w-px bg-brand-200"
          >
            <motion.div
              style={{ scaleY: reduce ? 1 : progress }}
              className="h-full w-full origin-top bg-brand-600"
            />
          </div>
          {storyPanels.map((item) => (
            <StoryPanel key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

const expertise = [
  {
    number: "01",
    title: "Web Development",
    description:
      "High-performance websites, e-commerce platforms and custom web applications.",
    icon: Code2,
    size: "lg:col-span-2",
    style: "bg-brand-950 text-white",
    glow: "rgba(255,255,255,0.14)",
  },
  {
    number: "02",
    title: "Mobile Applications",
    description:
      "Purposeful Android and iOS experiences built around your customers.",
    icon: Smartphone,
    size: "",
    style: "bg-white text-brand-950",
    glow: "rgba(59,130,246,0.14)",
  },
  {
    number: "03",
    title: "Cloud & DevOps",
    description:
      "Reliable infrastructure, deployment automation and scalable systems.",
    icon: Cloud,
    size: "",
    style: "bg-white text-brand-950",
    glow: "rgba(59,130,246,0.14)",
  },
  {
    number: "04",
    title: "AI & Automation",
    description:
      "Intelligent workflows and practical automation that simplify operations.",
    icon: BrainCircuit,
    size: "lg:col-span-2",
    style: "bg-brand-600 text-white",
    glow: "rgba(255,255,255,0.18)",
  },
  {
    number: "05",
    title: "Cybersecurity",
    description:
      "Security-conscious architecture and safeguards for digital products.",
    icon: ShieldCheck,
    size: "",
    style: "bg-brand-950 text-white",
    glow: "rgba(255,255,255,0.14)",
  },
  {
    number: "06",
    title: "UI & UX Design",
    description:
      "Thoughtful interfaces that balance usability, clarity and visual identity.",
    icon: Palette,
    size: "",
    style: "bg-white text-brand-950",
    glow: "rgba(59,130,246,0.14)",
  },
  {
    number: "07",
    title: "SEO & Digital Marketing",
    description:
      "Local SEO, social media marketing and digital advertising that help customers find your business.",
    icon: Search,
    size: "",
    style: "bg-brand-600 text-white",
    glow: "rgba(255,255,255,0.18)",
  },
];

function Expertise() {
  return (
    <section className="bg-white px-4 py-16 sm:px-8 sm:py-36">
      <div className="container-width">
        <div className="mb-10 flex min-w-0 flex-col justify-between gap-6 sm:mb-16 sm:gap-8 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Our Expertise</Eyebrow>
            <h2 className="mt-7 min-w-0 max-w-3xl break-words font-heading text-3xl font-bold tracking-tight text-brand-950 sm:text-6xl">
              <MaskLines
                lines={[
                  "Different capabilities.",
                  <span key="o" className="text-brand-500">
                    One connected vision.
                  </span>,
                ]}
              />
            </h2>
          </div>

          <Reveal>
            <p className="max-w-sm text-sm leading-7 text-slate-500">
              We combine engineering, design and technology to create
              solutions that work together.
            </p>
          </Reveal>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.number}
                delay={i * 0.07}
                className={`h-full min-w-0 ${item.size}`}
              >
                <TiltCard
                  glow={item.glow}
                  className={`${item.style} group relative flex h-full min-h-[230px] w-full min-w-0 flex-col justify-between overflow-hidden rounded-[1.75rem] border border-brand-100/60 p-5 sm:min-h-[280px] sm:p-9`}
                >
                  <div className="relative z-[3] flex items-start justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-current/15 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110">
                      <Icon size={22} strokeWidth={1.6} />
                    </div>
                    <span className="text-xs font-bold opacity-40">
                      {item.number}
                    </span>
                  </div>

                  <div className="relative z-[3] mt-9 min-w-0 sm:mt-14">
                    <h3 className="break-words font-heading text-xl font-bold tracking-tight sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-md break-words text-sm leading-7 opacity-75 sm:opacity-65">
                      {item.description}
                    </p>
                  </div>

                  <Icon
                    size={130}
                    strokeWidth={0.6}
                    className="pointer-events-none absolute -bottom-7 -right-7 opacity-[0.06] transition-transform duration-700 group-hover:-translate-x-4 group-hover:-translate-y-4 group-hover:rotate-6"
                  />
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Purpose() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgX = useTransform(scrollYProgress, [0, 1], ["8%", "-40%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-brand-950 px-4 py-16 text-white sm:px-8 sm:py-36"
    >
      
      <motion.div
        aria-hidden
        style={{ x: bgX, WebkitTextStroke: "2px #ffffff" }}
        className="pointer-events-none absolute left-0 top-[18%] select-none whitespace-nowrap font-heading text-[22vw] font-extrabold leading-none tracking-tighter text-transparent opacity-[0.07]"
      >
        THINK CREATE BUILD EVOLVE
      </motion.div>

      <div className="container-width relative z-10">
        <Eyebrow dark>What Drives Us</Eyebrow>

        <h2 className="mt-8 min-w-0 max-w-4xl break-words font-heading text-3xl font-bold leading-tight tracking-tight sm:text-6xl">
          <MaskLines
            lines={[
              <>
                We don't just follow
                <span className="text-brand-300"> change.</span>
              </>,
              "We build for it.",
            ]}
          />
        </h2>

        <div className="mt-12 grid min-w-0 grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:mt-20 md:grid-cols-2">
          <Reveal className="h-full">
            <Spotlight
              color="rgba(147,197,253,0.16)"
              className="h-full min-w-0 bg-brand-950 p-6 sm:p-12"
            >
              <motion.div
                whileHover={{ rotate: [0, -12, 12, 0], scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="inline-block"
              >
                <Lightbulb size={32} className="text-brand-300" />
              </motion.div>

              <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-brand-300 sm:mt-12">
                Our Mission
              </p>
              <h3 className="mt-5 break-words font-heading text-2xl font-bold leading-tight sm:text-4xl">
                Make technology meaningful.
              </h3>
              <p className="mt-5 break-words text-sm leading-7 text-brand-100/75 sm:mt-6 sm:leading-8 sm:text-brand-100/60">
                To deliver innovative, reliable and user-focused digital
                solutions that simplify challenges, improve experiences and
                empower businesses.
              </p>
            </Spotlight>
          </Reveal>

          <Reveal delay={0.15} className="h-full">
            <Spotlight
              color="rgba(147,197,253,0.16)"
              className="h-full min-w-0 bg-brand-900 p-6 sm:p-12"
            >
              <motion.div
                whileHover={{ rotate: 90, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="inline-block"
              >
                <Target size={32} className="text-brand-300" />
              </motion.div>

              <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-brand-300 sm:mt-12">
                Our Vision
              </p>
              <h3 className="mt-5 break-words font-heading text-2xl font-bold leading-tight sm:text-4xl">
                Shape a smarter digital future.
              </h3>
              <p className="mt-5 break-words text-sm leading-7 text-brand-100/75 sm:mt-6 sm:leading-8 sm:text-brand-100/60">
                To become a trusted technology partner, creating meaningful
                impact through creativity, engineering excellence and
                continuous innovation.
              </p>
            </Spotlight>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const principles = [
  ["01", "Clarity", "Clear communication, transparent scope and predictable progress."],
  ["02", "Quality", "Thoughtful engineering and attention to every detail."],
  ["03", "Ownership", "Building solutions with long-term reliability in mind."],
  ["04", "Partnership", "Working collaboratively towards shared business goals."],
];

function Principles() {
  return (
    <section className="bg-[#f5f6f8] px-4 py-16 sm:px-8 sm:py-36">
      <div className="container-width grid min-w-0 grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <Eyebrow>What We Believe</Eyebrow>

          <h2 className="mt-8 min-w-0 break-words font-heading text-3xl font-bold tracking-tight text-brand-950 sm:text-6xl">
            <MaskLines
              lines={["Principles", "that shape", "our work."]}
            />
          </h2>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-sm text-sm leading-8 text-slate-500">
              Strong digital products start with strong principles. These
              values guide every decision we make.
            </p>
          </Reveal>
        </div>

        <div className="relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE }}
            className="h-px origin-left bg-brand-200"
          />

          {principles.map(([number, title, description], i) => (
            <Reveal key={number} delay={i * 0.08}>
              <div className="group relative overflow-hidden">
                
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-500 ease-out group-hover:scale-y-100" />

                <div className="relative grid min-w-0 grid-cols-[30px_minmax(0,1fr)] gap-3 px-2 py-6 sm:grid-cols-[65px_minmax(0,1fr)] sm:gap-7 sm:py-8">
                  <span className="pt-1 text-xs font-bold text-brand-400 transition-colors group-hover:text-brand-600">
                    {number}
                  </span>

                  <div className="min-w-0 transition-transform duration-500 group-hover:translate-x-1 sm:group-hover:translate-x-3">
                    <div className="flex min-w-0 items-center justify-between gap-2 pr-2">
                      <h3 className="font-heading text-xl font-bold text-brand-950 transition-colors group-hover:text-brand-600 sm:text-2xl">
                        {title}
                      </h3>
                      <ArrowUpRight
                        size={19}
                        className="shrink-0 text-brand-400 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:rotate-12"
                      />
                    </div>
                    <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">
                      {description}
                    </p>
                  </div>
                </div>

                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.1 + i * 0.1, ease: EASE }}
                  className="absolute bottom-0 left-0 h-px w-full origin-left bg-brand-200"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const approach = [
  { number: "01", title: "Discover", desc: "Understand your business, goals, users and challenges." },
  { number: "02", title: "Design", desc: "Create clear experiences and a thoughtful solution plan." },
  { number: "03", title: "Build", desc: "Develop, test and refine your product through focused cycles." },
  { number: "04", title: "Launch", desc: "Deploy, support and continuously improve your solution." },
];

function ApproachStep({ item, i, n, p, last, compact }) {
  const reduce = useReducedMotion();
  const stepRef = useRef(null);
  const { scrollYProgress: stepProgress } = useScroll({
    target: stepRef,
    offset: ["start 90%", "start 35%"],
  });
  const from = i / n;
  const to = (i + 1) / n;
  const line = useTransform(p, [from, to], [0, 1]);
  const lit = useTransform(p, [from, from + 0.08], [0, 1]);
  const mobileLine = useTransform(stepProgress, [0, 1], [0, 1]);
  const mobileLit = useTransform(stepProgress, [0, 0.32], [0, 1]);

  return (
    <div ref={stepRef} className="relative min-w-0 pt-6 sm:pt-7">
      <div className="absolute inset-x-0 top-0 h-px bg-brand-200" />
      <motion.div
        style={{ scaleX: reduce ? 1 : compact ? mobileLine : line }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-brand-600"
      />
      <motion.span
        style={{ opacity: reduce ? 1 : compact ? mobileLit : lit, scale: reduce ? 1 : compact ? mobileLit : lit }}
        className="absolute -top-[5px] left-0 h-3 w-3 rounded-full bg-brand-600 shadow-[0_0_18px_rgba(37,99,235,0.7)]"
      />

      <div className="flex items-center justify-between">
        <span className="relative font-heading text-4xl font-bold text-brand-300">
          {item.number}
          <motion.span
            aria-hidden
            style={{ opacity: reduce ? 1 : compact ? mobileLit : lit }}
            className="absolute inset-0 text-brand-600"
          >
            {item.number}
          </motion.span>
        </span>

        {!last && (
          <motion.span
            animate={reduce ? undefined : { x: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="text-brand-400"
          >
            <MoveRight size={20} />
          </motion.span>
        )}
      </div>

      <h3 className="mt-6 font-heading text-2xl font-bold text-brand-950 sm:mt-10">
        {item.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-slate-500">{item.desc}</p>
    </div>
  );
}

function OurApproach() {
  const gridRef = useRef(null);
  const compact = useCompactLayout();
  const { scrollYProgress: p } = useScroll({
    target: gridRef,
    offset: ["start 75%", "end 55%"],
  });

  return (
    <section className="bg-white px-4 py-16 sm:px-8 sm:py-36">
      <div className="container-width">
        <Eyebrow>Our Approach</Eyebrow>

        <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-2xl min-w-0 break-words font-heading text-3xl font-bold tracking-tight text-brand-950 sm:text-6xl">
            <MaskLines
              lines={["From first thought", "to final product."]}
            />
          </h2>

          <Reveal delay={0.2}>
            <p className="max-w-xs text-sm leading-7 text-slate-500">
              A transparent process designed to keep collaboration simple and
              progress clear.
            </p>
          </Reveal>
        </div>

        <div
          ref={gridRef}
          className="mt-12 grid min-w-0 grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4 lg:gap-10"
        >
          {approach.map((item, i) => (
            <ApproachStep
              key={item.number}
              item={item}
              i={i}
              n={approach.length}
              p={p}
              compact={compact}
              last={i === approach.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BigMarquee() {
  return (
    <section className="overflow-hidden bg-white py-10 sm:py-14">
      <Marquee
        speed={45}
        className="font-heading text-5xl font-extrabold tracking-tighter text-brand-100 sm:text-8xl"
        items={["Think", "Create", "Build", "Evolve"]}
      />
    </section>
  );
}

function AboutCTA() {
  const reduce = useReducedMotion();

  return (
    <section className="px-4 pb-10 sm:px-8">
      <div className="container-width">
        <Spotlight
          size={600}
          color="rgba(96,165,250,0.2)"
          className="overflow-hidden rounded-[2rem] bg-brand-950 px-5 py-14 text-center sm:px-16 sm:py-28"
        >
          <motion.div
            animate={reduce ? undefined : { x: [0, 80, 0], y: [0, 40, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-500/20 blur-[100px]"
          />
          <motion.div
            animate={reduce ? undefined : { x: [0, -70, 0], y: [0, -50, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]"
          />

          <div className="relative z-10 mx-auto flex w-full min-w-0 max-w-4xl flex-col items-center">
            <Eyebrow dark>Have Something in Mind?</Eyebrow>

            <h2 className="mt-7 w-full min-w-0 break-words font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:mt-9 sm:text-6xl lg:text-7xl">
              <MaskLines
                lines={[
                  "Let's make your",
                  <span key="m" className="text-brand-300">
                    next move
                  </span>,
                  "meaningful.",
                ]}
              />
            </h2>

            <Reveal delay={0.3}>
              <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-brand-100/75 sm:text-base sm:leading-8 sm:text-brand-100/60">
                Tell us what you're building. We'll help you find the right
                technology and turn your vision into something real.
              </p>
            </Reveal>

            <Reveal delay={0.4} className="mt-10">
              <Magnetic strength={0.35}>
                <Link
                  to="/contact"
                  className="group relative inline-flex max-w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-5 py-3.5 sm:gap-4 sm:px-8 sm:py-4 text-sm font-bold text-brand-950"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-brand-200 transition-transform duration-500 ease-out group-hover:scale-y-100" />
                  <span className="relative">Start a Conversation</span>
                  <ArrowUpRight
                    size={18}
                    className="relative transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>
              </Magnetic>
            </Reveal>
          </div>
        </Spotlight>
      </div>
    </section>
  );
}

const PAGE_URL = "https://gfornex.com/about";
const PAGE_TITLE =
  "About Gfornex Technologies | Digital Solutions in Madurai";
  const PAGE_DESCRIPTION =
  "Gfornex Technologies is a digital solutions company in Madurai specializing in web development, custom software, mobile apps, SEO and digital marketing.";
const OG_IMAGE =
  "https://res.cloudinary.com/ypkrlgno/image/upload/f_jpg,q_auto,c_fill,w_1200,h_630/v1796868918/Neon_Blue_Web_Development_Workspace.png";

function setHeadTag(selector, tagName, attributes) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement(tagName);
    document.head.appendChild(tag);
  }
  Object.entries(attributes).forEach(([key, value]) => tag.setAttribute(key, value));
}

export default function About() {
  useEffect(() => {
    document.title = PAGE_TITLE;

    const meta = (attr, key, content) =>
      setHeadTag(`meta[${attr}="${key}"]`, "meta", { [attr]: key, content });

    document.querySelector('meta[name="keywords"]')?.remove();
    meta("name", "description", PAGE_DESCRIPTION);
    meta("name", "robots", "index, follow");

    meta("property", "og:title", PAGE_TITLE);
    meta("property", "og:description", PAGE_DESCRIPTION);
    meta("property", "og:type", "website");
    meta("property", "og:url", PAGE_URL);
    meta("property", "og:image", OG_IMAGE);

    meta("name", "twitter:card", "summary_large_image");
    meta("name", "twitter:title", PAGE_TITLE);
    meta("name", "twitter:description", PAGE_DESCRIPTION);
    meta("name", "twitter:image", OG_IMAGE);

    setHeadTag('link[rel="canonical"]', "link", { rel: "canonical", href: PAGE_URL });
  }, []);

  return (
    <main className="overflow-x-clip bg-white">
      <ScrollProgress />
      <AboutHero />
      <ServicesBand />
      <Manifesto />
      <OurStory />
      <Expertise />
      <Purpose />
      <Principles />
      <OurApproach />
      <BigMarquee />
      <AboutCTA />
    </main>
  );
}
