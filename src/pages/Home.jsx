// import { useRef, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { motion } from "motion/react";
// import { testimonials } from "../data";
// import HeroSection from "../components/sections/HeroSection";
// import {
//   SiReact,
//   SiNodedotjs,
//   SiExpress,
//   SiMongodb,
//   SiJavascript,
//   SiTypescript,
//   SiTailwindcss,
//   SiFirebase,
//   SiVite,
//   SiWordpress,
//   SiFramer,
//   SiGreensock,
//   SiThreedotjs,
//   SiRive,
//   SiFigma,
//   SiGooglesearchconsole,
//   SiGooglemaps,
//   SiSemrush,
//   SiYoast,
//   SiPagespeedinsights,
//   SiGoogleanalytics,
//   SiGoogletagmanager,
//   SiLooker,
//   SiGoogleads,
//   SiMeta,
//   SiFacebook,
//   SiInstagram,
//   SiYoutube,
//   SiBrevo,
//   SiMailchimp,
// } from "react-icons/si";
// import {
//   FaLinkedin,
//   FaFrog,
//   FaComments,
//   FaBullseye,
//   FaHandshake,
//   FaArrowTrendUp,
//   FaMagnifyingGlassChart,
//   FaHeadset,
//   FaCheck,
// } from "react-icons/fa6";

// /* ---------- DATA ---------- */

// const services = [
//   {
//     symbol: "</>",
//     title: "Website & Web Application Development",
//     desc: "We develop responsive, SEO-friendly business websites, e-commerce websites and scalable web applications designed to improve user experience and support business growth.",
//     tags: [
//       "Website Development",
//       "Web Applications",
//       "E-commerce Development",
//       "Responsive Web Design",
//     ],
//     image:
//       "https://res.cloudinary.com/ypkrlgno/image/upload/v1796868918/Neon_Blue_Web_Development_Workspace.png",
//   },
//   {
//     symbol: "{ }",
//     title: "Custom Software Development & Automation",
//     desc: "We build custom business software, API integrations and workflow automation solutions that simplify operations, reduce manual work and improve business productivity.",
//     tags: [
//       "Custom Software",
//       "API Integration",
//       "Business Automation",
//       "Business Management Systems",
//     ],
//     image:
//       "https://res.cloudinary.com/ypkrlgno/image/upload/v1796869253/Glassy_Blue_Dashboard_Workspace.png",
//   },
//   {
//     symbol: "✳",
//     title: "UI/UX Design & Digital Product Design",
//     desc: "Our UI/UX design services create intuitive website interfaces, mobile app designs and interactive prototypes that improve usability, customer engagement and digital experiences.",
//     tags: [
//       "UI/UX Design",
//       "Website Design",
//       "App Interface Design",
//       "Prototyping",
//     ],
//     image:
//       "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85",
//   },
//   {
//     symbol: "↗",
//     title: "SEO & Digital Marketing Services",
//     desc: "Grow your online presence with professional SEO services, local SEO, social media marketing and digital advertising strategies designed to increase search visibility, website traffic and qualified leads.",
//     tags: ["SEO Services",
// "Local SEO",
// "Digital Marketing",
// "Social Media Marketing",
// "Google Ads"],
//     image:
//       "https://res.cloudinary.com/ypkrlgno/image/upload/v1796869447/Glossy_3D_Digital_Growth_Analytics_Dashboard.png",
//   },
// ];

// const T = (name, icon, color) => ({ name, icon, color });
// // Brands with no official icon in react-icons get a brand-coloured badge
// const B = (name, badge, color, fg = "FFFFFF") => ({ name, badge, color, fg });

// const toolGroups = [
//   {
//     id: "engineering",
//     title: "Development & Frameworks",
//     description:
//       "The core technologies we use to engineer fast, scalable digital products.",
//     tools: [
//       T("React", SiReact, "61DAFB"),
//       T("Node.js", SiNodedotjs, "5FA04E"),
//       T("Express.js", SiExpress, "444444"),
//       T("MongoDB", SiMongodb, "47A248"),
//       T("JavaScript", SiJavascript, "F0DB4F"),
//       T("TypeScript", SiTypescript, "3178C6"),
//       T("Tailwind CSS", SiTailwindcss, "06B6D4"),
//       T("Firebase", SiFirebase, "DD2C00"),
//       T("Vite", SiVite, "646CFF"),
//       T("WordPress", SiWordpress, "21759B"),
//     ],
//   },
//   {
//     id: "motion",
//     title: "UI/UX Design & Animation Tools",
//     description:
//       "Creative tools for interactive interfaces, motion systems and visual design.",
//     tools: [
//       T("Framer Motion", SiFramer, "0055FF"),
//       T("GSAP", SiGreensock, "88CE02"),
//       T("Three.js", SiThreedotjs, "000000"),
//       T("Rive", SiRive, "1D1D1D"),
//       T("Figma", SiFigma, "F24E1E"),
//       B("After Effects", "Ae", "00005B", "9999FF"),
//     ],
//   },
//   {
//     id: "seo",
//     title: "SEO & Local Search Optimization Tools",
//     description:
//       "Platforms for search visibility, website health, local discovery and optimization.",
//     tools: [
//       T("Google Search Console", SiGooglesearchconsole, "458CF5"),
//       T("Google Business Profile", SiGooglemaps, "4285F4"),
//       T("Semrush", SiSemrush, "FF642D"),
//       B("Ahrefs", "a", "FF8C00"),
//       T("Yoast SEO", SiYoast, "A4286A"),
//       B("Rank Math", "RM", "F5A623"),
//       T("Screaming Frog", FaFrog, "72B72B"),
//       B("Moz", "M", "2E9BCE"),
//       T("PageSpeed Insights", SiPagespeedinsights, "4285F4"),
//     ],
//   },
//   {
//     id: "analytics-marketing",
//     title: "Digital Marketing, Advertising & Analytics Tools",
//     description:
//       "Measurement and campaign platforms to understand audiences and grow reach.",
//     tools: [
//       T("Google Analytics 4", SiGoogleanalytics, "E37400"),
//       T("Google Tag Manager", SiGoogletagmanager, "246FDB"),
//       T("Looker Studio", SiLooker, "4285F4"),
//       T("Google Ads", SiGoogleads, "4285F4"),
//       B("Google Ad Manager", "Ad", "4285F4"),
//       T("Meta Ads Manager", SiMeta, "0866FF"),
//       T("Meta Business Suite", SiMeta, "0866FF"),
//       T("Facebook", SiFacebook, "0866FF"),
//       T("Instagram", SiInstagram, "E4405F"),
//       T("YouTube", SiYoutube, "FF0033"),
//       T("Brevo", SiBrevo, "0B996E"),
//       T("Mailchimp", SiMailchimp, "241C15"),
//       B("Canva", "Ca", "00C4CC"),
//       T("LinkedIn", FaLinkedin, "0A66C2"),
//     ],
//   },
// ];

// const totalTools = toolGroups.flatMap((g) => g.tools).length;

// const steps = [
//   [
//     "01",
//     "Discover",
//     "We understand your business, audience, goals and the challenge to solve.",
//   ],
//   [
//     "02",
//     "Plan",
//     "We define the right strategy, user experience and technical direction.",
//   ],
//   [
//     "03",
//     "Build",
//     "We design, develop and refine your solution with care and precision.",
//   ],
//   ["04", "Launch", "We deploy, optimize and support your product as it grows."],
// ];

// const marqueeItems = [
//   "Web Development",
//   "Custom Software",
//   "UI/UX Design",
//   "SEO",
//   "Digital Marketing",
//   "Automation",
// ];

// const fadeUp = {
//   initial: { opacity: 0, y: 24 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, amount: 0.18 },
// };

// /* ---------- SHARED ---------- */
// function SectionHeading({ title, description, dark = false }) {
//   return (
//     <motion.div
//       {...fadeUp}
//       className="mb-14 grid gap-6 lg:mb-16 lg:grid-cols-2 lg:items-end"
//     >
//       <h2
//         className={`max-w-2xl font-heading text-3xl font-bold leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-5xl ${dark ? "text-white" : "text-[#101D38]"}`}
//       >
//         {title}
//       </h2>
//       {description && (
//         <p
//           className={`max-w-lg text-sm leading-8 lg:ml-auto ${dark ? "text-slate-400" : "text-slate-500"}`}
//         >
//           {description}
//         </p>
//       )}
//     </motion.div>
//   );
// }

// function ToolLogo({ tool }) {
//   if (tool.badge) {
//     return (
//       <span
//         className="grid h-7 w-7 place-items-center rounded-md text-[11px] font-extrabold leading-none"
//         style={{ background: `#${tool.color}`, color: `#${tool.fg}` }}
//         aria-hidden="true"
//       >
//         {tool.badge}
//       </span>
//     );
//   }
//   const Icon = tool.icon;
//   return (
//     <Icon
//       className="h-7 w-7"
//       style={{ color: `#${tool.color}` }}
//       aria-hidden="true"
//     />
//   );
// }

// /* ---------- MARQUEE ---------- */
// function Marquee() {
//   const row = [
//     ...marqueeItems,
//     ...marqueeItems,
//     ...marqueeItems,
//     ...marqueeItems,
//   ];
//   return (
//     <div className="overflow-hidden bg-[#101D38] py-5" aria-hidden="true">
//       <motion.div
//         className="flex w-max gap-10 whitespace-nowrap"
//         animate={{ x: ["0%", "-50%"] }}
//         transition={{ duration: 32, ease: "linear", repeat: Infinity }}
//       >
//         {row.map((text, i) => (
//           <span
//             key={i}
//             className="flex items-center gap-10 font-heading text-lg font-semibold text-slate-300"
//           >
//             {text}
//             <span className="text-blue-400">✳</span>
//           </span>
//         ))}
//       </motion.div>
//     </div>
//   );
// }

// /* ---------- SERVICES: cards stack as you scroll ---------- */
// // const serviceThemes = [
// //   { card: "bg-white ring-1 ring-slate-200", title: "text-[#101D38]", text: "text-slate-600", tag: "bg-[#F5F7FB] text-slate-600", glyph: "text-blue-100", link: "bg-[#101D38] text-white hover:bg-blue-700" },
// //   { card: "bg-[#101D38]", title: "text-white", text: "text-slate-300", tag: "bg-white/10 text-slate-200", glyph: "text-white/[0.06]", link: "bg-white text-[#101D38] hover:bg-blue-50" },
// //   { card: "bg-blue-700", title: "text-white", text: "text-blue-100", tag: "bg-white/15 text-white", glyph: "text-white/[0.09]", link: "bg-white text-blue-700 hover:bg-blue-50" },
// //   { card: "bg-[#080F20]", title: "text-white", text: "text-slate-400", tag: "bg-white/10 text-slate-300", glyph: "text-blue-500/[0.12]", link: "bg-blue-600 text-white hover:bg-blue-500" },
// // ];

// // function ServicesSection() {
// //   return (
// //     <section className="bg-[#F5F7FB] py-24 sm:py-32">
// //       <div className="container-width mx-auto px-5 sm:px-8">
// //         <SectionHeading
// //           title="Technology that moves your business forward."
// //           description="From the first idea to the finished product, we bring strategy, design and engineering together to solve meaningful business challenges."
// //         />

// // <div className="relative">
// //   {services.map((s, i) => {
// //     const t = serviceThemes[i % serviceThemes.length];

// //     return (
// //       <article
// //         key={s.title}
// //         className="sticky mb-6 last:mb-0"
// //         style={{ top: `${96 + i * 24}px` }}
// //       >
// //         <div
// //           className={`relative grid overflow-hidden rounded-[32px] shadow-[0_30px_80px_rgba(15,29,56,0.14)] lg:min-h-[360px] lg:grid-cols-2 ${t.card}`}
// //         >
// //           {/* Image */}
// //           <div className="relative min-h-[240px] overflow-hidden lg:order-2 lg:min-h-[360px]">
// //             <img
// //               src={s.image}
// //               alt={s.title}
// //               loading="lazy"
// //               className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
// //             />

// //             <div className="absolute inset-0 bg-gradient-to-t from-[#080F20]/50 to-transparent" />

// //             <span className="absolute bottom-6 right-7 font-heading text-6xl font-bold text-white/80">
// //               0{i + 1}
// //             </span>
// //           </div>

// //           {/* Content */}
// //           <div className="relative flex flex-col justify-center p-8 sm:p-12 lg:order-1">
// //             <span
// //               className={`mb-5 font-heading text-6xl font-bold ${t.glyph}`}
// //             >
// //               {s.symbol}
// //             </span>

// //             <h3 className={`font-heading text-2xl font-bold leading-tight tracking-tight sm:text-4xl ${t.title}`}>
// //               {s.title}
// //             </h3>

// //             <p className={`mt-4 text-sm leading-7 sm:text-base ${t.text}`}>
// //               {s.desc}
// //             </p>

// //             <div className="mt-6 flex flex-wrap gap-2">
// //               {s.tags.map((tag) => (
// //                 <span
// //                   key={tag}
// //                   className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${t.tag}`}
// //                 >
// //                   {tag}
// //                 </span>
// //               ))}
// //             </div>

// //             <Link
// //               to="/services"
// //               aria-label={`Explore ${s.title}`}
// //               className={`mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors ${t.link}`}
// //             >
// //               Explore service <span>↗</span>
// //             </Link>
// //           </div>
// //         </div>
// //       </article>
// //     );
// //   })}
// // </div>

// //       </div>
// //     </section>
// //   );
// // }

// function ServicesSection() {
//   return (
//     <section className="bg-[#F5F7FB] py-20 sm:py-28">
//       <div className="container-width mx-auto px-5 sm:px-8">
//         <SectionHeading
//           title="Web Development, Software & Digital Marketing Services"
//           description="We provide professional website development, custom software, UI/UX design and digital marketing services in Madurai to help businesses improve their online presence, streamline operations and achieve sustainable growth."
//         />

//         <div className="relative space-y-6">
//           {services.map((s, i) => (
//             <article
//               key={s.title}
//               className="sticky"
//               style={{ top: `${90 + i * 20}px` }}
//             >
//               <div className="group relative isolate min-h-[370px] overflow-hidden rounded-[28px] bg-[#EAF2FF] shadow-[0_20px_60px_rgba(15,29,56,0.12)] sm:min-h-[400px]">
//                 {/* Background Image */}
//                 <img
//                   src={s.image}
//                   alt={s.title}
//                   loading="lazy"
//                   className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
//                 />

//                 {/* Soft Blue Gradient Overlay */}
//                 <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102B55]/65 via-[#102B55]/25 to-transparent" />

//                 {/* Subtle Bottom Overlay */}
//                 <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102B55]/20 to-transparent" />

//                 {/* Content */}
//                 <div className="flex min-h-[370px] flex-col justify-center p-7 sm:min-h-[400px] sm:p-10 lg:p-12">
//                   <div className="max-w-xl">
//                     {/* Symbol */}
//                     <span className="mb-4 block font-heading text-5xl font-bold text-[#65B5FF] sm:text-6xl">
//                       {s.symbol}
//                     </span>

//                     {/* Title */}
//                     <h3 className="max-w-lg font-heading text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
//                       {s.title}
//                     </h3>

//                     {/* Description */}
//                     <p className="mt-4 max-w-md text-sm leading-7 text-white/90 sm:text-base">
//                       {s.desc}
//                     </p>

//                     {/* Tags */}
//                     <div className="mt-5 flex flex-wrap gap-2">
//                       {s.tags.map((tag) => (
//                         <span
//                           key={tag}
//                           className="rounded-full border border-white/30 bg-white/15 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md sm:text-sm"
//                         >
//                           {tag}
//                         </span>
//                       ))}
//                     </div>

//                     {/* Explore Button */}
//                     <Link
//                       to="/services"
//                       aria-label={`Explore ${s.title}`}
//                       className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#102B55] transition-all duration-300 hover:-translate-y-1 hover:bg-[#2563EB] hover:text-white"
//                     >
//                       Explore service
//                       <span className="text-lg">↗</span>
//                     </Link>
//                   </div>
//                 </div>

//                 {/* Bottom Accent */}
//                 <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-transparent" />
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------- TECHNOLOGY: auto-scrolling logo rails (all content always in the DOM) ---------- */
// function LogoRail({ tools, reverse, speed }) {
//   const copies = 4;
//   return (
//     <div className="fx-rail relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
//       <ul
//         className="fx-track flex w-max gap-3"
//         style={{
//           animation: `${reverse ? "fx-right" : "fx-left"} ${speed}s linear infinite`,
//         }}
//       >
//         {Array.from({ length: copies }).flatMap((_, c) =>
//           tools.map((tool) => (
//             <li
//               key={`${c}-${tool.name}`}
//               aria-hidden={c > 0 ? "true" : undefined}
//               className="flex items-center gap-3 rounded-full border border-white/[0.09] bg-white/[0.05] py-2 pl-2 pr-6 backdrop-blur"
//             >
//               <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white">
//                 <ToolLogo tool={tool} />
//               </span>
//               <span className="whitespace-nowrap text-sm font-semibold text-slate-200">
//                 {tool.name}
//               </span>
//             </li>
//           )),
//         )}
//       </ul>
//     </div>
//   );
// }

// function TechnologySection() {
//   return (
//     <section className="relative isolate overflow-hidden bg-[#080F20] py-24 sm:py-32">
//       <style>{`
//         @keyframes fx-left { to { transform: translateX(-50%); } }
//         @keyframes fx-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
//         .fx-rail:hover .fx-track { animation-play-state: paused; }
//         @media (prefers-reduced-motion: reduce) { .fx-track { animation: none !important; } }
//       `}</style>

//       <div className="pointer-events-none absolute inset-0 -z-10">
//         <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[130px]" />
//         <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-indigo-500/10 blur-[130px]" />
//       </div>

//       <div className="container-width relative mx-auto px-5 sm:px-8">
//         <motion.div
//           {...fadeUp}
//           className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
//         >
//           <div className="max-w-3xl">
//             <h2 className="font-heading text-4xl font-bold leading-[1.12] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
//               	Modern Technologies for
//               <br />
//               <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
//                 Web Development & Digital Growth.
//               </span>
//             </h2>
//             <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
//              We use modern web development frameworks, UI/UX design tools, SEO platforms and marketing technologies to build secure, scalable and high-performance digital solutions.
//             </p>
//           </div>
//           <div className="shrink-0">
//             <p className="font-heading text-6xl font-bold tracking-tight text-white sm:text-7xl">
//               {totalTools}+
//             </p>
//             <p className="mt-1 text-sm text-slate-500">
//               technologies and platforms
//             </p>
//           </div>
//         </motion.div>

//         <div className="border-t border-white/10">
//           {toolGroups.map((group, i) => (
//             <motion.div
//               key={group.id}
//               {...fadeUp}
//               className="grid items-center gap-6 border-b border-white/10 py-9 lg:grid-cols-[300px_1fr] lg:gap-10"
//             >
//               <div>
//                 <h3 className="font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
//                   {group.title}
//                 </h3>
//                 <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
//                   {group.description}
//                 </p>
//               </div>
//               <LogoRail
//                 tools={group.tools}
//                 reverse={i % 2 === 1}
//                 speed={Math.max(70, group.tools.length * 11)}
//               />
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------- WHY: business challenge -> our solution ---------- */
// const whyPillars = [
//   {
//     icon: FaComments,
//     title: "Clear communication",
//     challenge:
//       "Projects drift when updates are vague and nobody is sure what is happening or what comes next.",
//     solution:
//       "One point of contact, a shared plan and regular check-ins, so you always know where your project stands.",
//     points: [
//       "Single point of contact",
//       "Regular progress updates",
//       "Plain language, no jargon",
//     ],
//   },
//   {
//     icon: FaBullseye,
//     title: "Business-first thinking",
//     challenge:
//       "Technology picked because it is trending rarely fixes the real problem a business is facing.",
//     solution:
//       "We start with your goals, customers and workflows, then choose the simplest technology that gets you there.",
//     points: [
//       "Goal and audience discovery",
//       "Right-sized technology choices",
//       "Clear success measures",
//     ],
//   },
//   {
//     icon: FaHandshake,
//     title: "No surprises",
//     challenge:
//       "Hidden costs, shifting scope and missed deadlines slowly erode trust between a business and its tech partner.",
//     solution:
//       "Scope, milestones and timelines are agreed before we write a single line of code, and reviewed at every stage.",
//     points: [
//       "Upfront scope and timeline",
//       "Milestone-based delivery",
//       "Review before every release",
//     ],
//   },
//   {
//     icon: FaArrowTrendUp,
//     title: "Built to grow with you",
//     challenge:
//       "A website or system that works today can slow down or break as traffic, users and features increase.",
//     solution:
//       "Clean architecture and modern stacks that handle growth without forcing a full rebuild.",
//     points: [
//       "Modular, maintainable code",
//       "Fast, responsive performance",
//       "Ready for new features",
//     ],
//   },
//   {
//     icon: FaMagnifyingGlassChart,
//     title: "Easy to find, easy to measure",
//     challenge:
//       "A great product that customers cannot find, or that you cannot measure, will not generate business.",
//     solution:
//       "SEO, speed and analytics are built in from day one, so you can be found and see what is working.",
//     points: [
//       "Technical and local SEO",
//       "Page speed optimization",
//       "Analytics and tracking setup",
//     ],
//   },
//   {
//     icon: FaHeadset,
//     title: "Support after launch",
//     challenge:
//       "Launch day is not the finish line. Fixes, updates and new ideas keep coming as the business changes.",
//     solution:
//       "We stay involved after go-live with fixes, updates and improvements as your needs evolve.",
//     points: [
//       "Post-launch bug fixing",
//       "Updates and maintenance",
//       "Ongoing improvements",
//     ],
//   },
// ];

// const includedEverywhere = [
//   "A dedicated point of contact",
//   "Written scope and timeline",
//   "Mobile-ready, fast-loading builds",
//   "Clean code with handover notes",
// ];

// function WhyFornexSection() {
//   return (
//     <section id="why" className="bg-white py-24 sm:py-32">
//       <div className="container-width mx-auto grid gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
//         <div className="lg:sticky lg:top-28 lg:self-start">
//           <motion.div {...fadeUp}>
//             <h2 className="font-heading text-3xl font-bold leading-[1.12] tracking-[-0.045em] text-[#101D38] sm:text-4xl lg:text-5xl">
//               Why Choose Gfornex Technologies?.
//             </h2>
//             <p className="mt-6 max-w-md text-sm leading-8 text-slate-500">
//               Every business hits the same roadblocks when building digital
//               products. Here is how we handle each one, so your project stays on
//               track from first call to long after launch.
//             </p>

//             <div className="mt-8 rounded-2xl bg-[#F5F7FB] p-6">
//               <p className="font-heading text-sm font-bold text-[#101D38]">
//                 Included in every project
//               </p>
//               <ul className="mt-4 space-y-3">
//                 {includedEverywhere.map((item) => (
//                   <li
//                     key={item}
//                     className="flex items-center gap-3 text-sm text-slate-600"
//                   >
//                     <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue-600 text-[9px] text-white">
//                       <FaCheck />
//                     </span>
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <Link
//               to="/contact"
//               className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#101D38]"
//             >
//               Talk to our team <span>↗</span>
//             </Link>
//           </motion.div>
//         </div>

//         <div className="space-y-5">
//           {whyPillars.map((p) => {
//             const Icon = p.icon;
//             return (
//               <motion.article
//                 key={p.title}
//                 {...fadeUp}
//                 transition={{ duration: 0.5 }}
//                 className="group rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-blue-200 hover:shadow-[0_22px_55px_rgba(15,23,42,0.08)] sm:p-8"
//               >
//                 <div className="flex items-center gap-4">
//                   <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-lg text-blue-700 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
//                     <Icon aria-hidden="true" />
//                   </span>
//                   <h3 className="font-heading text-xl font-bold tracking-tight text-[#101D38] sm:text-2xl">
//                     {p.title}
//                   </h3>
//                 </div>

//                 <div className="mt-6 grid gap-4 md:grid-cols-2">
//                   <div className="rounded-2xl bg-[#F5F7FB] p-5">
//                     <p className="text-sm font-bold text-slate-500">
//                       The challenge
//                     </p>
//                     <p className="mt-2 text-sm leading-7 text-slate-600">
//                       {p.challenge}
//                     </p>
//                   </div>
//                   <div className="rounded-2xl bg-[#101D38] p-5">
//                     <p className="text-sm font-bold text-blue-300">
//                       How we solve it
//                     </p>
//                     <p className="mt-2 text-sm leading-7 text-slate-300">
//                       {p.solution}
//                     </p>
//                   </div>
//                 </div>

//                 <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
//                   {p.points.map((pt) => (
//                     <li
//                       key={pt}
//                       className="flex items-center gap-2 text-sm font-semibold text-[#101D38]"
//                     >
//                       <span className="text-xs text-blue-600">
//                         <FaCheck />
//                       </span>
//                       {pt}
//                     </li>
//                   ))}
//                 </ul>
//               </motion.article>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------- PROCESS: big outlined numbers + drawing line ---------- */
// function ProcessSection() {
//   return (
//     <section className="bg-[#F5F7FB] py-24 sm:py-32">
//       <div className="container-width mx-auto px-5 sm:px-8">
//         <SectionHeading
//           title="A clear process. A better outcome."
//           description="A thoughtful, collaborative process keeps every project focused, transparent and moving in the right direction."
//         />

//         <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
//           {steps.map(([number, title, description], index) => (
//             <motion.div
//               key={number}
//               {...fadeUp}
//               transition={{ delay: index * 0.1, duration: 0.6 }}
//             >
//               <p
//                 className="font-heading text-7xl font-bold leading-none text-transparent sm:text-8xl"
//                 style={{ WebkitTextStroke: "1.5px #93C5FD" }}
//               >
//                 {number}
//               </p>
//               <motion.div
//                 initial={{ scaleX: 0 }}
//                 whileInView={{ scaleX: 1 }}
//                 viewport={{ once: true }}
//                 transition={{
//                   delay: 0.2 + index * 0.1,
//                   duration: 0.7,
//                   ease: "easeOut",
//                 }}
//                 className="mt-6 h-0.5 origin-left bg-blue-600"
//               />
//               <h3 className="mt-5 font-heading text-2xl font-bold tracking-tight text-[#101D38]">
//                 {title}
//               </h3>
//               <p className="mt-3 max-w-xs text-sm leading-7 text-slate-500">
//                 {description}
//               </p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------- TESTIMONIALS: swipe / scroll row (all quotes always in the DOM) ---------- */
// function Testimonials() {
//   const rail = useRef(null);
//   if (!testimonials.length) return null;
//   const scroll = (dir) =>
//     rail.current?.scrollBy({ left: dir * 400, behavior: "smooth" });

//   return (
//     <section className="bg-white py-24 sm:py-32">
//       <div className="container-width mx-auto px-5 sm:px-8">
//         <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
//           <h2 className="max-w-xl font-heading text-3xl font-bold leading-tight tracking-[-0.04em] text-[#101D38] sm:text-4xl lg:text-5xl">
//             What working with us feels like.
//           </h2>
//           <div className="flex gap-3">
//             <button
//               type="button"
//               onClick={() => scroll(-1)}
//               aria-label="Scroll feedback left"
//               className="grid h-12 w-12 place-items-center rounded-full border border-slate-300 text-lg text-[#101D38] transition-colors hover:border-blue-700 hover:bg-blue-700 hover:text-white"
//             >
//               ←
//             </button>
//             <button
//               type="button"
//               onClick={() => scroll(1)}
//               aria-label="Scroll feedback right"
//               className="grid h-12 w-12 place-items-center rounded-full bg-blue-700 text-lg text-white transition-colors hover:bg-[#101D38]"
//             >
//               →
//             </button>
//           </div>
//         </div>

//         <div
//           ref={rail}
//           className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
//         >
//           {testimonials.map((c, i) => {
//             const dark = i % 3 === 0;
//             return (
//               <figure
//                 key={`${c.name}-${i}`}
//                 className={`relative flex w-[86%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[28px] p-8 sm:w-[420px] sm:p-10 ${
//                   dark
//                     ? "bg-[#101D38] text-white"
//                     : "bg-[#F5F7FB] text-[#101D38]"
//                 }`}
//               >
//                 <span
//                   aria-hidden="true"
//                   className={`pointer-events-none absolute -top-4 right-6 font-heading text-[8rem] leading-none ${dark ? "text-blue-400/20" : "text-blue-200"}`}
//                 >
//                   ”
//                 </span>
//                 <blockquote
//                   className={`relative font-heading text-lg font-semibold leading-snug sm:text-xl ${dark ? "text-white" : "text-[#101D38]"}`}
//                 >
//                   “{c.quote}”
//                 </blockquote>
//                 <figcaption className="relative mt-10 flex items-center gap-4">
//                   <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-blue-600 font-heading font-bold text-white">
//                     {c.name?.[0] || "C"}
//                   </span>
//                   <span>
//                     <span className="block font-heading text-sm font-bold">
//                       {c.name}
//                     </span>
//                     <span
//                       className={`block text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}
//                     >
//                       {c.role}
//                     </span>
//                   </span>
//                 </figcaption>
//               </figure>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------- FINAL CTA ---------- */
// function FinalCTA() {
//   return (
//     <section className="bg-[#F5F7FB] px-5 py-20 sm:px-8 sm:py-28">
//       <div className="container-width mx-auto">
//         <motion.div
//           {...fadeUp}
//           className="relative isolate overflow-hidden rounded-[30px] bg-[#101D38] px-7 py-14 text-white shadow-[0_28px_80px_rgba(15,29,56,0.16)] sm:px-12 sm:py-16 lg:px-16"
//         >
//           <div className="pointer-events-none absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-600/30 blur-[90px]" />
//           <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
//             <div className="max-w-2xl">
//               <h2 className="text-3xl font-bold leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-6xl">
//                 Have a challenge
//                 <br />
//                 <span className="text-blue-300">worth solving?</span>
//               </h2>
//               <p className="mt-6 max-w-lg text-sm leading-8 text-slate-300">
//                 Tell us what you’re looking to build. Let’s explore how the
//                 right technology can move your business forward.
//               </p>
//             </div>
//             <Link
//               to="/contact"
//               className="group inline-flex shrink-0 items-center gap-5 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#101D38] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50"
//             >
//               Start a Conversation
//               <span className="transition-transform group-hover:translate-x-1">
//                 ↗
//               </span>
//             </Link>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// /* ---------- PAGE ---------- */
// export default function Home() {
//   useEffect(() => {
//     // Page Title
//     document.title =
//       "Gfornex Technologies | Web Development & Digital Marketing in Madurai";

//     // Meta Helper
//     const setMeta = (name, content) => {
//       let tag = document.querySelector(`meta[name="${name}"]`);

//       if (!tag) {
//         tag = document.createElement("meta");
//         tag.setAttribute("name", name);
//         document.head.appendChild(tag);
//       }

//       tag.setAttribute("content", content);
//     };

//     // Open Graph Helper
//     const setPropertyMeta = (property, content) => {
//       let tag = document.querySelector(`meta[property="${property}"]`);

//       if (!tag) {
//         tag = document.createElement("meta");
//         tag.setAttribute("property", property);
//         document.head.appendChild(tag);
//       }

//       tag.setAttribute("content", content);
//     };

//     // Twitter Helper
//     const setTwitterMeta = (name, content) => {
//       let tag = document.querySelector(`meta[name="${name}"]`);

//       if (!tag) {
//         tag = document.createElement("meta");
//         tag.setAttribute("name", name);
//         document.head.appendChild(tag);
//       }

//       tag.setAttribute("content", content);
//     };

//     // Meta Description
//     const description =
//       "Gfornex Technologies is a technology and digital solutions company in Madurai offering professional website development, custom software, web applications, UI/UX design, SEO and digital marketing services to help businesses grow.";

//     setMeta("description", description);

//     // Meta Keywords (Google does not use this tag for ranking)
//     setMeta(
//       "keywords",
//       "Gfornex Technologies, web development company in Madurai, website development Madurai, software development company Madurai, custom software development, web application development, UI UX design, SEO services Madurai, digital marketing agency Madurai, business website development",
//     );

//     // Robots
//     setMeta("robots", "index, follow");

//     // Open Graph
//     setPropertyMeta(
//       "og:title",
//       "Gfornex Technologies | Web Development & Digital Marketing in Madurai",
//     );

//     setPropertyMeta("og:description", description);
//     setPropertyMeta("og:type", "website");
//     setPropertyMeta("og:url", "https://gfornex.com/");

//     // Twitter
//     setTwitterMeta("twitter:card", "summary_large_image");
//     setTwitterMeta("twitter:title", "Gfornex Technologies | Digital Solutions");
//     setTwitterMeta("twitter:description", description);

//     // Canonical URL
//     let canonical = document.querySelector('link[rel="canonical"]');

//     if (!canonical) {
//       canonical = document.createElement("link");
//       canonical.setAttribute("rel", "canonical");
//       document.head.appendChild(canonical);
//     }

//     canonical.setAttribute("href", "https://gfornex.com/");
//   }, []);

//   return (
//     // overflow-x-clip (not overflow-hidden) so the sticky column in "Why" works
//     <main className="overflow-x-clip bg-white">
//       <HeroSection />
//       <Marquee />
//       <ServicesSection />
//       <TechnologySection />
//       <WhyFornexSection />
//       <ProcessSection />
//       <Testimonials />
//       <FinalCTA />
//     </main>
//   );
// }
import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { testimonials } from "../data";
import HeroSection from "../components/sections/HeroSection";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiFirebase,
  SiVite,
  SiWordpress,
  SiFramer,
  SiGreensock,
  SiThreedotjs,
  SiRive,
  SiFigma,
  SiGooglesearchconsole,
  SiGooglemaps,
  SiSemrush,
  SiYoast,
  SiPagespeedinsights,
  SiGoogleanalytics,
  SiGoogletagmanager,
  SiLooker,
  SiGoogleads,
  SiMeta,
  SiFacebook,
  SiInstagram,
  SiYoutube,
  SiBrevo,
  SiMailchimp,
} from "react-icons/si";
import {
  FaLinkedin,
  FaFrog,
  FaComments,
  FaBullseye,
  FaHandshake,
  FaArrowTrendUp,
  FaMagnifyingGlassChart,
  FaHeadset,
  FaCheck,
} from "react-icons/fa6";

/* ---------- DATA ---------- */

const services = [
  {
    symbol: "</>",
    title: "Website & Web Application Development",
    cta: "Explore Web Development",
    alt: "Website and web application development workspace",
    desc: "We develop responsive, SEO-friendly business websites, e-commerce websites and scalable web applications designed to improve user experience and support business growth.",
    tags: [
      "Website Development",
      "Web Applications",
      "E-commerce Development",
      "Responsive Web Design",
    ],
    image:
      "https://res.cloudinary.com/ypkrlgno/image/upload/f_auto,q_auto,w_1200/v1796868918/Neon_Blue_Web_Development_Workspace.png",
  },
  {
    symbol: "{ }",
    title: "Custom Software Development & Automation",
    cta: "Explore Custom Software",
    alt: "Business software dashboard for workflow automation",
    desc: "We build custom business software, API integrations and workflow automation solutions that simplify operations, reduce manual work and improve business productivity.",
    tags: [
      "Custom Software",
      "API Integration",
      "Business Automation",
      "Business Management Systems",
    ],
    image:
      "https://res.cloudinary.com/ypkrlgno/image/upload/f_auto,q_auto,w_1200/v1796869253/Glassy_Blue_Dashboard_Workspace.png",
  },
  {
    symbol: "✳",
    title: "UI/UX Design & Digital Product Design",
    cta: "Explore UI/UX Design",
    alt: "UI/UX design work for websites and mobile apps",
    desc: "Our UI/UX design services create intuitive website interfaces, mobile app designs and interactive prototypes that improve usability, customer engagement and digital experiences.",
    tags: [
      "UI/UX Design",
      "Website Design",
      "App Interface Design",
      "Prototyping",
    ],
    image:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    symbol: "↗",
    title: "SEO & Digital Marketing Services",
    cta: "Explore SEO & Marketing",
    alt: "SEO and digital marketing analytics dashboard",
    desc: "Grow your online presence with professional SEO services, local SEO, social media marketing and digital advertising strategies designed to increase search visibility, website traffic and qualified leads.",
    tags: ["SEO Services",
"Local SEO",
"Digital Marketing",
"Social Media Marketing",
"Google Ads"],
    image:
      "https://res.cloudinary.com/ypkrlgno/image/upload/f_auto,q_auto,w_1200/v1796869447/Glossy_3D_Digital_Growth_Analytics_Dashboard.png",
  },
];

const T = (name, icon, color) => ({ name, icon, color });
// Brands with no official icon in react-icons get a brand-coloured badge
const B = (name, badge, color, fg = "FFFFFF") => ({ name, badge, color, fg });

const toolGroups = [
  {
    id: "engineering",
    title: "Web & Software Development Technologies",
    description:
      "Frameworks and platforms for responsive websites, web applications and custom software development.",
    tools: [
      T("React", SiReact, "61DAFB"),
      T("Node.js", SiNodedotjs, "5FA04E"),
      T("Express.js", SiExpress, "444444"),
      T("MongoDB", SiMongodb, "47A248"),
      T("JavaScript", SiJavascript, "F0DB4F"),
      T("TypeScript", SiTypescript, "3178C6"),
      T("Tailwind CSS", SiTailwindcss, "06B6D4"),
      T("Firebase", SiFirebase, "DD2C00"),
      T("Vite", SiVite, "646CFF"),
      T("WordPress", SiWordpress, "21759B"),
    ],
  },
  {
    id: "motion",
    title: "UI/UX Design & Animation Tools",
    description:
      "Design and animation tools for intuitive interfaces, interactive prototypes and digital products.",
    tools: [
      T("Framer Motion", SiFramer, "0055FF"),
      T("GSAP", SiGreensock, "88CE02"),
      T("Three.js", SiThreedotjs, "000000"),
      T("Rive", SiRive, "1D1D1D"),
      T("Figma", SiFigma, "F24E1E"),
      B("After Effects", "Ae", "00005B", "9999FF"),
    ],
  },
  {
    id: "seo",
    title: "SEO & Local Search Optimization Tools",
    description:
      "Tools for technical SEO, keyword research, local search visibility and website performance.",
    tools: [
      T("Google Search Console", SiGooglesearchconsole, "458CF5"),
      T("Google Business Profile", SiGooglemaps, "4285F4"),
      T("Semrush", SiSemrush, "FF642D"),
      B("Ahrefs", "a", "FF8C00"),
      T("Yoast SEO", SiYoast, "A4286A"),
      B("Rank Math", "RM", "F5A623"),
      T("Screaming Frog", FaFrog, "72B72B"),
      B("Moz", "M", "2E9BCE"),
      T("PageSpeed Insights", SiPagespeedinsights, "4285F4"),
    ],
  },
  {
    id: "analytics-marketing",
    title: "Digital Marketing, Advertising & Analytics Tools",
    description:
      "Advertising and analytics platforms for measuring campaigns, understanding audiences and improving online reach.",
    tools: [
      T("Google Analytics 4", SiGoogleanalytics, "E37400"),
      T("Google Tag Manager", SiGoogletagmanager, "246FDB"),
      T("Looker Studio", SiLooker, "4285F4"),
      T("Google Ads", SiGoogleads, "4285F4"),
      B("Google Ad Manager", "Ad", "4285F4"),
      T("Meta Ads Manager", SiMeta, "0866FF"),
      T("Meta Business Suite", SiMeta, "0866FF"),
      T("Facebook", SiFacebook, "0866FF"),
      T("Instagram", SiInstagram, "E4405F"),
      T("YouTube", SiYoutube, "FF0033"),
      T("Brevo", SiBrevo, "0B996E"),
      T("Mailchimp", SiMailchimp, "241C15"),
      B("Canva", "Ca", "00C4CC"),
      T("LinkedIn", FaLinkedin, "0A66C2"),
    ],
  },
];

const totalTools = toolGroups.flatMap((g) => g.tools).length;

const steps = [
  [
    "01",
    "Discovery & Business Analysis",
    "We identify your business goals, target audience and website or software requirements.",
  ],
  [
    "02",
    "Strategy & UI/UX Design",
    "We plan the project scope, user experience and technical architecture.",
  ],
  [
    "03",
    "Development & Testing",
    "We develop and test your digital solution for usability, functionality and performance.",
  ],
  ["04", "Deployment & Support", "We launch your website or application and provide support based on the agreed project scope."],
];

const marqueeItems = [
  "Web Development",
  "Custom Software",
  "UI/UX Design",
  "SEO",
  "Digital Marketing",
  "Automation",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
};

/* ---------- SHARED ---------- */
function SectionHeading({ title, description, dark = false }) {
  return (
    <motion.div
      {...fadeUp}
      className="mb-14 grid gap-6 lg:mb-16 lg:grid-cols-2 lg:items-end"
    >
      <h2
        className={`max-w-2xl font-heading text-3xl font-bold leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-5xl ${dark ? "text-white" : "text-[#101D38]"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-lg text-sm leading-8 lg:ml-auto ${dark ? "text-slate-400" : "text-slate-500"}`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

function ToolLogo({ tool }) {
  if (tool.badge) {
    return (
      <span
        className="grid h-7 w-7 place-items-center rounded-md text-[11px] font-extrabold leading-none"
        style={{ background: `#${tool.color}`, color: `#${tool.fg}` }}
        aria-hidden="true"
      >
        {tool.badge}
      </span>
    );
  }
  const Icon = tool.icon;
  return (
    <Icon
      className="h-7 w-7"
      style={{ color: `#${tool.color}` }}
      aria-hidden="true"
    />
  );
}

/* ---------- MARQUEE ---------- */
function Marquee() {
  const row = [
    ...marqueeItems,
    ...marqueeItems,
    ...marqueeItems,
    ...marqueeItems,
  ];
  return (
    <div className="overflow-hidden bg-[#101D38] py-5" aria-hidden="true">
      <motion.div
        className="flex w-max gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 32, ease: "linear", repeat: Infinity }}
      >
        {row.map((text, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-heading text-lg font-semibold text-slate-300"
          >
            {text}
            <span className="text-blue-400">✳</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------- SERVICES: cards stack as you scroll ---------- */
function ServicesSection() {
  return (
    <section className="bg-[#F5F7FB] py-20 sm:py-28">
      <div className="container-width mx-auto px-5 sm:px-8">
        <SectionHeading
          title="Web Development, Software & Digital Marketing Services"
          description="We provide professional website development, custom software, UI/UX design and digital marketing services in Madurai to help businesses improve their online presence, streamline operations and achieve sustainable growth."
        />

        <div className="relative space-y-6">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="sticky"
              style={{ top: `${90 + i * 20}px` }}
            >
              <div className="group relative isolate min-h-[370px] overflow-hidden rounded-[28px] bg-[#EAF2FF] shadow-[0_20px_60px_rgba(15,29,56,0.12)] sm:min-h-[400px]">
                {/* Background Image */}
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />

                {/* Soft Blue Gradient Overlay */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102B55]/65 via-[#102B55]/25 to-transparent" />

                {/* Subtle Bottom Overlay */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102B55]/20 to-transparent" />

                {/* Content */}
                <div className="flex min-h-[370px] flex-col justify-center p-7 sm:min-h-[400px] sm:p-10 lg:p-12">
                  <div className="max-w-xl">
                    {/* Symbol */}
                    <span className="mb-4 block font-heading text-5xl font-bold text-[#65B5FF] sm:text-6xl">
                      {s.symbol}
                    </span>

                    {/* Title */}
                    <h3 className="max-w-lg font-heading text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                      {s.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-4 max-w-md text-sm leading-7 text-white/90 sm:text-base">
                      {s.desc}
                    </p>

                    {/* Tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {s.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/30 bg-white/15 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md sm:text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Explore Button */}
                    <Link
                      to="/services"
                      className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#102B55] transition-all duration-300 hover:-translate-y-1 hover:bg-[#2563EB] hover:text-white"
                    >
                      {s.cta}
                      <span className="text-lg">↗</span>
                    </Link>
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-transparent" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TECHNOLOGY: auto-scrolling logo rails (all content always in the DOM) ---------- */
function LogoRail({ tools, reverse, speed }) {
  const copies = 4;
  return (
    <div className="fx-rail relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <ul
        className="fx-track flex w-max gap-3"
        style={{
          animation: `${reverse ? "fx-right" : "fx-left"} ${speed}s linear infinite`,
        }}
      >
        {Array.from({ length: copies }).flatMap((_, c) =>
          tools.map((tool) => (
            <li
              key={`${c}-${tool.name}`}
              aria-hidden={c > 0 ? "true" : undefined}
              className="flex items-center gap-3 rounded-full border border-white/[0.09] bg-white/[0.05] py-2 pl-2 pr-6 backdrop-blur"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white">
                <ToolLogo tool={tool} />
              </span>
              <span className="whitespace-nowrap text-sm font-semibold text-slate-200">
                {tool.name}
              </span>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

function TechnologySection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#080F20] py-24 sm:py-32">
      <style>{`
        @keyframes fx-left { to { transform: translateX(-50%); } }
        @keyframes fx-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .fx-rail:hover .fx-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .fx-track { animation: none !important; } }
      `}</style>

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-indigo-500/10 blur-[130px]" />
      </div>

      <div className="container-width relative mx-auto px-5 sm:px-8">
        <motion.div
          {...fadeUp}
          className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <h2 className="font-heading text-4xl font-bold leading-[1.12] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
              Modern Technologies for
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Web Development & Digital Growth.
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
             We use modern web development frameworks, UI/UX design tools, SEO platforms and marketing technologies to build secure, scalable and high-performance digital solutions.
            </p>
          </div>
          <div className="shrink-0">
            <p className="font-heading text-6xl font-bold tracking-tight text-white sm:text-7xl">
              {totalTools}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              technologies and platforms
            </p>
          </div>
        </motion.div>

        <div className="border-t border-white/10">
          {toolGroups.map((group, i) => (
            <motion.div
              key={group.id}
              {...fadeUp}
              className="grid items-center gap-6 border-b border-white/10 py-9 lg:grid-cols-[300px_1fr] lg:gap-10"
            >
              <div>
                <h3 className="font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {group.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
                  {group.description}
                </p>
              </div>
              <LogoRail
                tools={group.tools}
                reverse={i % 2 === 1}
                speed={Math.max(70, group.tools.length * 11)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY: business challenge -> our solution ---------- */
const whyPillars = [
  {
    icon: FaComments,
    title: "Transparent Project Communication",
    challenge:
      "Projects drift when updates are vague and nobody is sure what is happening or what comes next.",
    solution:
      "One point of contact, a shared plan and regular check-ins, so you always know where your project stands.",
    points: [
      "Single point of contact",
      "Regular progress updates",
      "Plain language, no jargon",
    ],
  },
  {
    icon: FaBullseye,
    title: "Business-Focused Digital Solutions",
    challenge:
      "Technology picked because it is trending rarely fixes the real problem a business is facing.",
    solution:
      "We start with your goals, customers and workflows, then choose the simplest technology that gets you there.",
    points: [
      "Goal and audience discovery",
      "Right-sized technology choices",
      "Clear success measures",
    ],
  },
  {
    icon: FaHandshake,
    title: "Clear Scope & Timelines",
    challenge:
      "Hidden costs, shifting scope and missed deadlines slowly erode trust between a business and its tech partner.",
    solution:
      "Scope, milestones and timelines are agreed before we write a single line of code, and reviewed at every stage.",
    points: [
      "Upfront scope and timeline",
      "Milestone-based delivery",
      "Review before every release",
    ],
  },
  {
    icon: FaArrowTrendUp,
    title: "Scalable Web & Software Solutions",
    challenge:
      "A website or system that works today can slow down or break as traffic, users and features increase.",
    solution:
      "Clean architecture and modern stacks that handle growth without forcing a full rebuild.",
    points: [
      "Modular, maintainable code",
      "Fast, responsive performance",
      "Ready for new features",
    ],
  },
  {
    icon: FaMagnifyingGlassChart,
    title: "SEO-Friendly Development",
    challenge:
      "A great product that customers cannot find, or that you cannot measure, will not generate business.",
    solution:
      "SEO, speed and analytics are built in from day one, so you can be found and see what is working.",
    points: [
      "Technical and local SEO",
      "Page speed optimization",
      "Analytics and tracking setup",
    ],
  },
  {
    icon: FaHeadset,
    title: "Website Maintenance & Technical Support",
    challenge:
      "Launch day is not the finish line. Fixes, updates and new ideas keep coming as the business changes.",
    solution:
      "We stay involved after go-live with fixes, updates and improvements as your needs evolve.",
    points: [
      "Post-launch bug fixing",
      "Updates and maintenance",
      "Ongoing improvements",
    ],
  },
];

const includedEverywhere = [
  "A dedicated point of contact",
  "Written scope and timeline",
  "Mobile-ready, fast-loading builds",
  "Clean code with handover notes",
];

function WhyFornexSection() {
  return (
    <section id="why" className="bg-white py-24 sm:py-32">
      <div className="container-width mx-auto grid gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div {...fadeUp}>
            <h2 className="font-heading text-3xl font-bold leading-[1.12] tracking-[-0.045em] text-[#101D38] sm:text-4xl lg:text-5xl">
              Why Choose Gfornex Technologies?
            </h2>
            <p className="mt-6 max-w-md text-sm leading-8 text-slate-500">
              As a web development and digital solutions company in Madurai, Gfornex Technologies combines transparent communication, scalable technology, SEO-friendly development and post-launch support.
            </p>

            <div className="mt-8 rounded-2xl bg-[#F5F7FB] p-6">
              <p className="font-heading text-sm font-bold text-[#101D38]">
                Included in every project
              </p>
              <ul className="mt-4 space-y-3">
                {includedEverywhere.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-slate-600"
                  >
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue-600 text-[9px] text-white">
                      <FaCheck />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#101D38]"
            >
              Talk to our team <span>↗</span>
            </Link>
          </motion.div>
        </div>

        <div className="space-y-5">
          {whyPillars.map((p) => {
            const Icon = p.icon;
            return (
              <motion.article
                key={p.title}
                {...fadeUp}
                transition={{ duration: 0.5 }}
                className="group rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-blue-200 hover:shadow-[0_22px_55px_rgba(15,23,42,0.08)] sm:p-8"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-lg text-blue-700 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-bold tracking-tight text-[#101D38] sm:text-2xl">
                    {p.title}
                  </h3>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-[#F5F7FB] p-5">
                    <p className="text-sm font-bold text-slate-500">
                      The challenge
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {p.challenge}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#101D38] p-5">
                    <p className="text-sm font-bold text-blue-300">
                      How we solve it
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {p.solution}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {p.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2 text-sm font-semibold text-[#101D38]"
                    >
                      <span className="text-xs text-blue-600">
                        <FaCheck />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROCESS: big outlined numbers + drawing line ---------- */
function ProcessSection() {
  return (
    <section className="bg-[#F5F7FB] py-24 sm:py-32">
      <div className="container-width mx-auto px-5 sm:px-8">
        <SectionHeading
          title="Our Web & Software Development Process"
          description="Our development process combines business analysis, strategic planning, UI/UX design, development, testing and deployment to deliver reliable digital solutions."
        />

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map(([number, title, description], index) => (
            <motion.div
              key={number}
              {...fadeUp}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <p
                className="font-heading text-7xl font-bold leading-none text-transparent sm:text-8xl"
                style={{ WebkitTextStroke: "1.5px #93C5FD" }}
              >
                {number}
              </p>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.2 + index * 0.1,
                  duration: 0.7,
                  ease: "easeOut",
                }}
                className="mt-6 h-0.5 origin-left bg-blue-600"
              />
              <h3 className="mt-5 font-heading text-2xl font-bold tracking-tight text-[#101D38]">
                {title}
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-7 text-slate-500">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS: swipe / scroll row (all quotes always in the DOM) ---------- */
function Testimonials() {
  const rail = useRef(null);
  if (!testimonials.length) return null;
  const scroll = (dir) =>
    rail.current?.scrollBy({ left: dir * 400, behavior: "smooth" });

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container-width mx-auto px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="max-w-xl font-heading text-3xl font-bold leading-tight tracking-[-0.04em] text-[#101D38] sm:text-4xl lg:text-5xl">
            What Our Clients Say About Gfornex Technologies
          </h2>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Scroll feedback left"
              className="grid h-12 w-12 place-items-center rounded-full border border-slate-300 text-lg text-[#101D38] transition-colors hover:border-blue-700 hover:bg-blue-700 hover:text-white"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Scroll feedback right"
              className="grid h-12 w-12 place-items-center rounded-full bg-blue-700 text-lg text-white transition-colors hover:bg-[#101D38]"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={rail}
          className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((c, i) => {
            const dark = i % 3 === 0;
            return (
              <figure
                key={`${c.name}-${i}`}
                className={`relative flex w-[86%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[28px] p-8 sm:w-[420px] sm:p-10 ${
                  dark
                    ? "bg-[#101D38] text-white"
                    : "bg-[#F5F7FB] text-[#101D38]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-4 right-6 font-heading text-[8rem] leading-none ${dark ? "text-blue-400/20" : "text-blue-200"}`}
                >
                  ”
                </span>
                <blockquote
                  className={`relative font-heading text-lg font-semibold leading-snug sm:text-xl ${dark ? "text-white" : "text-[#101D38]"}`}
                >
                  “{c.quote}”
                </blockquote>
                <figcaption className="relative mt-10 flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-blue-600 font-heading font-bold text-white">
                    {c.name?.[0] || "C"}
                  </span>
                  <span>
                    <span className="block font-heading text-sm font-bold">
                      {c.name}
                    </span>
                    <span
                      className={`block text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}
                    >
                      {c.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCTA() {
  return (
    <section className="bg-[#F5F7FB] px-5 py-20 sm:px-8 sm:py-28">
      <div className="container-width mx-auto">
        <motion.div
          {...fadeUp}
          className="relative isolate overflow-hidden rounded-[30px] bg-[#101D38] px-7 py-14 text-white shadow-[0_28px_80px_rgba(15,29,56,0.16)] sm:px-12 sm:py-16 lg:px-16"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-600/30 blur-[90px]" />
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-6xl">
                Ready to grow
                <br />
                <span className="text-blue-300">your business online?</span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-8 text-slate-300">
                Looking for website development, custom software or digital marketing services in Madurai? Discuss your business requirements with Gfornex Technologies and find the right digital solution.
              </p>
            </div>
            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center gap-5 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#101D38] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50"
            >
              Discuss Your Project
              <span className="transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
const faqs = [
  [
    "What services does Gfornex Technologies offer in Madurai?",
    "We offer website and web application development, e-commerce development, custom software and automation, UI/UX design, SEO and digital marketing.",
  ],
  [
    "How is the project timeline decided?",
    "Scope, milestones and timelines are agreed before development starts, and reviewed at every stage.",
  ],
  [
    "Will my website be SEO-friendly and mobile-ready?",
    "Yes. Our builds are mobile-ready and fast-loading, with SEO, speed and analytics considered from day one.",
  ],
  [
    "Do you provide support after launch?",
    "Yes. We provide fixes, updates and improvements after go-live, based on the agreed project scope.",
  ],
  [
    "Do you build custom software and API integrations?",
    "Yes. We build custom business software, API integrations and workflow automation that reduce manual work.",
  ],
];

function FAQSection() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container-width mx-auto px-5 sm:px-8">
        <SectionHeading
          title="Frequently Asked Questions"
          description="Common questions about our web development, software and SEO services in Madurai."
        />
        <div className="mx-auto max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <h3 className="font-heading text-base font-bold text-[#101D38] sm:text-lg">
                  {question}
                </h3>
                <span aria-hidden="true" className="text-xl text-blue-700 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SEO ---------- */
const SITE_URL = "https://gfornex.com/";
const PAGE_TITLE = "Web Development & SEO in Madurai | Gfornex Technologies";
const PAGE_DESCRIPTION =
  "Gfornex Technologies offers website development, custom software, UI/UX design, SEO and digital marketing services in Madurai to help businesses grow.";
const OG_IMAGE =
  "https://res.cloudinary.com/ypkrlgno/image/upload/f_jpg,q_auto,c_fill,w_1200,h_630/v1796868918/Neon_Blue_Web_Development_Workspace.png";

// Add telephone, streetAddress and postalCode once confirmed
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Gfornex Technologies",
  url: SITE_URL,
  description: PAGE_DESCRIPTION,
  image: OG_IMAGE,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Madurai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: "Madurai",
};

function setHeadTag(selector, tagName, attributes) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement(tagName);
    document.head.appendChild(tag);
  }
  Object.entries(attributes).forEach(([key, value]) => tag.setAttribute(key, value));
}

/* ---------- PAGE ---------- */
export default function Home() {
  useEffect(() => {
    document.title = PAGE_TITLE;

    const meta = (attr, key, content) =>
      setHeadTag(`meta[${attr}="${key}"]`, "meta", { [attr]: key, content });

    meta("name", "description", PAGE_DESCRIPTION);
    meta("name", "robots", "index, follow");

    meta("property", "og:title", PAGE_TITLE);
    meta("property", "og:description", PAGE_DESCRIPTION);
    meta("property", "og:type", "website");
    meta("property", "og:site_name", "Gfornex Technologies");
    meta("property", "og:locale", "en_IN");
    meta("property", "og:url", SITE_URL);
    meta("property", "og:image", OG_IMAGE);

    meta("name", "twitter:card", "summary_large_image");
    meta("name", "twitter:title", PAGE_TITLE);
    meta("name", "twitter:description", PAGE_DESCRIPTION);
    meta("name", "twitter:image", OG_IMAGE);

    setHeadTag('link[rel="canonical"]', "link", { rel: "canonical", href: SITE_URL });
  }, []);

  return (
    // overflow-x-clip (not overflow-hidden) so the sticky column in "Why" works
    <main className="overflow-x-clip bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <HeroSection />
      <Marquee />
      <ServicesSection />
      <TechnologySection />
      <WhyFornexSection />
      <ProcessSection />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </main>
  );
}
