// // import { motion } from "motion/react";
// // import {
// //   ArrowDownRight,
// //   ArrowRight,
// //   ArrowUpRight,
// //   BarChart3,
// //   Blocks,
// //   Bot,
// //   Check,
// //   ChevronRight,
// //   Cloud,
// //   Code2,
// //   Globe2,
// //   LineChart,
// //   Megaphone,
// //   Monitor,
// //   MousePointerClick,
// //   Palette,
// //   Search,
// //   SearchCheck,
// //   Smartphone,
// //   Sparkles,
// //   Store,
// //   Target,
// //   TrendingUp,
// //   Users,
// //   Workflow,
// //   Zap,
// // } from "lucide-react";

// // const fadeUp = {
// //   hidden: { opacity: 0, y: 24 },
// //   visible: { opacity: 1, y: 0 },
// // };

// // const serviceGroups = [
// //   {
// //     number: "01",
// //     eyebrow: "BUILD YOUR DIGITAL PRESENCE",
// //     title: "Web Development",
// //     description:
// //       "Fast, responsive and conversion-focused websites that make your brand look credible and turn visitors into customers.",
// //     icon: Code2,
// //     tags: ["Business websites", "E-commerce", "Web applications"],
// //     accent: "blue",
// //     visual: "browser",
// //   },
// //   {
// //     number: "02",
// //     eyebrow: "YOUR BUSINESS IN EVERY POCKET",
// //     title: "Mobile App Development",
// //     description:
// //       "Intuitive mobile experiences that help your customers connect with your business wherever they are.",
// //     icon: Smartphone,
// //     tags: ["Android apps", "iOS-ready experiences", "Cross-platform apps"],
// //     accent: "violet",
// //     visual: "mobile",
// //   },
// //   {
// //     number: "03",
// //     eyebrow: "GET FOUND BY THE RIGHT PEOPLE",
// //     title: "Search Engine Optimization",
// //     description:
// //       "Improve your search visibility with a strong technical foundation, useful content and a strategy built around how customers search.",
// //     icon: SearchCheck,
// //     tags: ["Technical SEO", "On-page SEO", "Local SEO"],
// //     accent: "emerald",
// //     visual: "seo",
// //   },
// //   {
// //     number: "04",
// //     eyebrow: "TURN ATTENTION INTO ACTION",
// //     title: "Performance Marketing",
// //     description:
// //       "Reach high-intent audiences, generate qualified enquiries and make your advertising budget work harder.",
// //     icon: Target,
// //     tags: ["Google Ads", "Meta Ads", "Campaign optimization"],
// //     accent: "orange",
// //     visual: "ads",
// //   },
// // ];

// // const growthServices = [
// //   {
// //     name: "Google Ads",
// //     subtitle: "Reach customers who are ready to act.",
// //     icon: Target,
// //     label: "PAID SEARCH",
// //     tone: "from-amber-50 to-orange-50",
// //     iconTone: "text-amber-600 bg-amber-100",
// //     mark: (
// //       <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
// //         <span className="relative block h-7 w-7">
// //           <span className="absolute left-2 top-0 h-7 w-3 -rotate-[30deg] rounded-full bg-blue-500" />
// //           <span className="absolute bottom-0 left-0 h-3 w-5 -rotate-[60deg] rounded-full bg-yellow-400" />
// //           <span className="absolute bottom-0 left-0 h-3 w-3 rounded-full bg-green-500" />
// //         </span>
// //       </span>
// //     ),
// //   },
// //   {
// //     name: "Google Business Profile",
// //     subtitle: "Get discovered in local search and Maps.",
// //     icon: Store,
// //     label: "LOCAL VISIBILITY",
// //     tone: "from-blue-50 to-indigo-50",
// //     iconTone: "text-blue-600 bg-blue-100",
// //     mark: (
// //       <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
// //         <Store size={22} strokeWidth={2.2} />
// //       </span>
// //     ),
// //   },
// //   {
// //     name: "Meta Ads",
// //     subtitle: "Build awareness and drive demand on social.",
// //     icon: Users,
// //     label: "SOCIAL ADVERTISING",
// //     tone: "from-sky-50 to-violet-50",
// //     iconTone: "text-indigo-600 bg-indigo-100",
// //     mark: (
// //       <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
// //         <svg viewBox="0 0 40 28" className="h-7 w-8" fill="none" aria-hidden="true">
// //           <path
// //             d="M3 21.5C6.2 9.8 10.3 3.5 15.2 3.5c6.1 0 9.5 17.8 14.1 17.8 3.1 0 6.1-5.3 7.2-10.2"
// //             stroke="currentColor"
// //             strokeWidth="5"
// //             strokeLinecap="round"
// //           />
// //           <path
// //             d="M3 21.5C6.2 9.8 10.3 3.5 15.2 3.5c6.1 0 9.5 17.8 14.1 17.8"
// //             stroke="#3984F7"
// //             strokeWidth="5"
// //             strokeLinecap="round"
// //           />
// //         </svg>
// //       </span>
// //     ),
// //   },
// //   {
// //     name: "Google Search Console",
// //     subtitle: "Understand search performance and indexing.",
// //     icon: Search,
// //     label: "SEARCH ANALYTICS",
// //     tone: "from-emerald-50 to-cyan-50",
// //     iconTone: "text-emerald-600 bg-emerald-100",
// //     mark: (
// //       <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
// //         <span className="text-[21px] font-semibold tracking-tight">
// //           <span className="text-blue-500">G</span>
// //           <span className="text-red-500">o</span>
// //           <span className="text-yellow-500">o</span>
// //         </span>
// //       </span>
// //     ),
// //   },
// // ];

// // const extraServices = [
// //   {
// //     icon: Palette,
// //     title: "UI / UX Design",
// //     description: "Clear, thoughtful interfaces that make every interaction feel effortless.",
// //   },
// //   {
// //     icon: Cloud,
// //     title: "Cloud & Deployment",
// //     description: "Secure hosting, smooth deployments and infrastructure that can scale.",
// //   },
// //   {
// //     icon: Workflow,
// //     title: "Business Automation",
// //     description: "Reduce repetitive work with connected tools and smarter workflows.",
// //   },
// // ];

// // function SectionHeading({ eyebrow, title, description, centered = false }) {
// //   return (
// //     <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
// //       <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
// //         {eyebrow}
// //       </p>
// //       <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-5xl">
// //         {title}
// //       </h2>
// //       {description && (
// //         <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
// //           {description}
// //         </p>
// //       )}
// //     </div>
// //   );
// // }

// // function BrowserMockup() {
// //   return (
// //     <div className="relative mx-auto w-full max-w-[570px]">
// //       <div className="absolute -inset-8 rounded-[2.5rem] bg-blue-200/30 blur-3xl" />
// //       <div className="relative rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_30px_90px_-35px_rgba(37,99,235,0.35)] sm:rounded-[1.4rem] sm:p-3">
// //         <div className="flex h-8 items-center gap-1.5 border-b border-slate-100 px-2">
// //           <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
// //           <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
// //           <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
// //           <div className="mx-auto flex h-5 w-2/5 items-center justify-center rounded-md bg-slate-50 text-[8px] text-slate-400">
// //             yourbrand.com
// //           </div>
// //         </div>
// //         <div className="overflow-hidden rounded-b-xl bg-[#f7f9fc] p-3 sm:p-5">
// //           <div className="flex items-center justify-between">
// //             <div className="text-[10px] font-black tracking-tight text-slate-900 sm:text-xs">
// //               YOUR<span className="text-blue-600">BRAND.</span>
// //             </div>
// //             <div className="hidden items-center gap-4 text-[8px] font-medium text-slate-500 sm:flex">
// //               <span>Home</span><span>About</span><span>Services</span><span>Contact</span>
// //             </div>
// //             <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[8px] font-semibold text-white sm:px-3">
// //               Let's Talk
// //             </span>
// //           </div>
// //           <div className="grid min-h-[190px] grid-cols-[1.1fr_0.9fr] items-center gap-2 py-5 sm:min-h-[245px] sm:gap-5 sm:py-8">
// //             <div>
// //               <span className="rounded-full bg-blue-50 px-2 py-1 text-[7px] font-bold uppercase tracking-wider text-blue-600 sm:text-[8px]">
// //                 Welcome to your future
// //               </span>
// //               <div className="mt-3 max-w-[230px] text-xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:mt-4 sm:text-3xl">
// //                 Make your brand <span className="text-blue-600">stand out.</span>
// //               </div>
// //               <p className="mt-2 max-w-[190px] text-[8px] leading-4 text-slate-500 sm:mt-3 sm:text-[10px] sm:leading-5">
// //                 A beautiful digital experience made for your business.
// //               </p>
// //               <div className="mt-3 inline-flex items-center gap-1 rounded-md bg-slate-900 px-3 py-2 text-[7px] font-semibold text-white sm:mt-4 sm:text-[8px]">
// //                 Explore More <ArrowUpRight size={10} />
// //               </div>
// //             </div>
// //             <div className="relative flex h-[145px] items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 via-indigo-100 to-sky-200 sm:h-[190px]">
// //               <div className="absolute right-3 top-3 h-9 w-9 rounded-full bg-white/60 blur-sm" />
// //               <div className="relative h-[105px] w-[105px] rounded-[28px] bg-gradient-to-br from-blue-500 to-indigo-700 shadow-xl sm:h-[140px] sm:w-[140px]">
// //                 <div className="absolute left-4 top-4 h-9 w-9 rounded-xl border border-white/30 bg-white/20 sm:h-12 sm:w-12" />
// //                 <div className="absolute bottom-4 right-4 h-14 w-14 rounded-full border-[8px] border-white/25 sm:h-20 sm:w-20 sm:border-[10px]" />
// //                 <Sparkles className="absolute right-4 top-4 text-white" size={15} />
// //               </div>
// //               <div className="absolute -bottom-2 -left-2 rounded-lg border border-white bg-white px-2 py-1.5 shadow-lg sm:-bottom-3 sm:-left-3 sm:px-3">
// //                 <div className="flex items-center gap-1 text-[7px] font-semibold text-slate-700 sm:text-[8px]">
// //                   <TrendingUp size={10} className="text-emerald-500" /> Growing digitally
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //           <div className="grid grid-cols-3 gap-2 border-t border-slate-200 pt-3">
// //             {["Creative design", "Smart technology", "Business growth"].map((item) => (
// //               <div key={item} className="rounded-md bg-white px-2 py-2 text-center text-[7px] font-semibold text-slate-600 shadow-sm sm:text-[8px]">
// //                 {item}
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //       <div className="absolute -bottom-8 -right-2 z-10 w-[105px] rounded-[1.25rem] border-[4px] border-slate-900 bg-white p-1.5 shadow-2xl sm:-bottom-10 sm:-right-5 sm:w-[132px] sm:rounded-[1.6rem] sm:border-[5px] sm:p-2">
// //         <div className="overflow-hidden rounded-[0.85rem] bg-slate-50 px-2 pb-3 pt-2 sm:rounded-[1.1rem] sm:px-2.5 sm:pb-4">
// //           <div className="mx-auto mb-3 h-1 w-7 rounded-full bg-slate-300" />
// //           <div className="text-[8px] font-black text-slate-900 sm:text-[10px]">
// //             YOUR<span className="text-blue-600">BRAND.</span>
// //           </div>
// //           <div className="mt-3 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-700 p-2.5 sm:mt-4 sm:p-3">
// //             <div className="text-[8px] font-bold leading-tight text-white sm:text-[10px]">
// //               Stand out.
// //               <br />
// //               Grow faster.
// //             </div>
// //             <div className="mt-2 h-1 w-8 rounded-full bg-white/60" />
// //           </div>
// //           <div className="mt-2 space-y-1.5">
// //             <div className="h-1.5 w-full rounded-full bg-slate-200" />
// //             <div className="h-1.5 w-4/5 rounded-full bg-slate-200" />
// //             <div className="h-1.5 w-3/5 rounded-full bg-slate-200" />
// //           </div>
// //         </div>
// //       </div>
// //       <div className="absolute -left-5 top-8 hidden items-center gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-lg sm:flex">
// //         <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
// //           <Check size={15} />
// //         </span>
// //         <span className="text-[10px] font-semibold text-slate-700">Responsive design</span>
// //       </div>
// //     </div>
// //   );
// // }

// // function ServiceCard({ service, index }) {
// //   const Icon = service.icon;
// //   const accents = {
// //     blue: "bg-blue-50 text-blue-600",
// //     violet: "bg-violet-50 text-violet-600",
// //     emerald: "bg-emerald-50 text-emerald-600",
// //     orange: "bg-orange-50 text-orange-600",
// //   };

// //   return (
// //     <motion.article
// //       variants={fadeUp}
// //       className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_24px_60px_-35px_rgba(37,99,235,0.35)] sm:p-8"
// //     >
// //       <div className="flex items-start justify-between">
// //         <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accents[service.accent]}`}>
// //           <Icon size={22} />
// //         </span>
// //         <span className="text-xs font-semibold tracking-widest text-slate-300">{service.number}</span>
// //       </div>
// //       <p className="mt-7 text-[9px] font-bold tracking-[0.17em] text-blue-600">{service.eyebrow}</p>
// //       <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{service.title}</h3>
// //       <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-500">{service.description}</p>
// //       <div className="mt-6 flex flex-wrap gap-2">
// //         {service.tags.map((tag) => (
// //           <span key={tag} className="rounded-full bg-slate-50 px-3 py-1.5 text-[10px] font-medium text-slate-600">
// //             {tag}
// //           </span>
// //         ))}
// //       </div>
// //       <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
// //         <span className="text-xs font-semibold text-slate-700">Explore service</span>
// //         <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
// //           <ArrowUpRight size={16} />
// //         </span>
// //       </div>
// //     </motion.article>
// //   );
// // }

// // export default function Services() {
// //   return (
// //     <main className="overflow-hidden bg-white text-slate-900">
// //       {/* HERO */}
// //       <section className="relative isolate">
// //         <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_35%,rgba(59,130,246,0.11),transparent_42%),linear-gradient(to_bottom,#fff,#f8fbff)]" />
// //         <div className="mx-auto grid min-h-[660px] max-w-7xl items-center gap-16 px-5 pb-20 pt-24 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 lg:px-10 lg:pb-28 lg:pt-28">
// //           <motion.div
// //             initial="hidden"
// //             animate="visible"
// //             variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
// //             className="relative z-10 max-w-xl"
// //           >
// //             <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3.5 py-2 shadow-sm">
// //               <span className="h-2 w-2 rounded-full bg-blue-600" />
// //               <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-600">Digital solutions · Real business growth</span>
// //             </motion.div>
// //             <motion.h1 variants={fadeUp} className="text-[2.8rem] font-semibold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[4.35rem]">
// //               Your brand deserves a{" "}
// //               <span className="relative inline-block text-blue-600">
// //                 bigger
// //                 <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 180 12" fill="none" aria-hidden="true">
// //                   <path d="M3 8C45 2 113 2 176 7" stroke="#93C5FD" strokeWidth="5" strokeLinecap="round" />
// //                 </svg>
// //               </span>{" "}
// //               digital presence.
// //             </motion.h1>
// //             <motion.p variants={fadeUp} className="mt-7 max-w-lg text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
// //               From stunning websites and mobile apps to performance marketing and SEO, we bring every part of your digital growth together.
// //             </motion.p>
// //             <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
// //               <a href="/contact" className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">
// //                 Let's build together
// //                 <ArrowUpRight size={17} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
// //               </a>
// //               <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
// //                 Explore services <ArrowDownRight size={16} />
// //               </a>
// //             </motion.div>
// //             <motion.div variants={fadeUp} className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-slate-200 pt-6">
// //               {[
// //                 ["01", "Strategy-led"],
// //                 ["02", "Built to scale"],
// //                 ["03", "Growth-focused"],
// //               ].map(([number, label]) => (
// //                 <div key={number} className="flex items-center gap-2">
// //                   <span className="text-[10px] font-bold text-blue-600">{number}</span>
// //                   <span className="text-xs font-medium text-slate-500">{label}</span>
// //                 </div>
// //               ))}
// //             </motion.div>
// //           </motion.div>

// //           <motion.div
// //             initial={{ opacity: 0, x: 35, scale: 0.97 }}
// //             animate={{ opacity: 1, x: 0, scale: 1 }}
// //             transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
// //             className="relative px-2 pb-12 pt-3 sm:px-6 lg:px-0"
// //           >
// //             <BrowserMockup />
// //             <div className="pointer-events-none absolute -right-2 top-0 -z-10 h-32 w-32 rounded-full border border-blue-100 sm:right-0 sm:h-48 sm:w-48" />
// //             <div className="pointer-events-none absolute -bottom-2 left-10 -z-10 h-24 w-24 rounded-full bg-cyan-100/60 blur-2xl" />
// //           </motion.div>
// //         </div>
// //       </section>

// //       {/* TRUST STRIP */}
// //       <section className="border-y border-slate-100 bg-white">
// //         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 sm:px-8 md:flex-row lg:px-10">
// //           <p className="text-center text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 md:text-left">
// //             Everything your digital growth needs
// //           </p>
// //           <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-semibold text-slate-500 sm:gap-x-10">
// //             <span className="flex items-center gap-2"><Globe2 size={15} className="text-blue-500" /> Web</span>
// //             <span className="flex items-center gap-2"><Smartphone size={15} className="text-blue-500" /> Mobile</span>
// //             <span className="flex items-center gap-2"><Search size={15} className="text-blue-500" /> SEO</span>
// //             <span className="flex items-center gap-2"><Megaphone size={15} className="text-blue-500" /> Marketing</span>
// //             <span className="flex items-center gap-2"><BarChart3 size={15} className="text-blue-500" /> Analytics</span>
// //           </div>
// //         </div>
// //       </section>

// //       {/* CORE SERVICES */}
// //       <section id="services" className="bg-[#f8fafc] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
// //         <div className="mx-auto max-w-7xl">
// //           <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
// //             <SectionHeading
// //               eyebrow="What we do"
// //               title="The right solutions to move your business forward."
// //               description="A connected set of digital services, thoughtfully planned and built around your business goals."
// //             />
// //             <p className="max-w-xs text-sm leading-6 text-slate-500">
// //               One team to take your idea from the first sketch to launch and beyond.
// //             </p>
// //           </div>
// //           <motion.div
// //             variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
// //             initial="hidden"
// //             whileInView="visible"
// //             viewport={{ once: true, amount: 0.12 }}
// //             className="grid gap-4 md:grid-cols-2"
// //           >
// //             {serviceGroups.map((service, index) => (
// //               <ServiceCard key={service.number} service={service} index={index} />
// //             ))}
// //           </motion.div>
// //         </div>
// //       </section>

// //       {/* DIGITAL MARKETING ECOSYSTEM */}
// //       <section className="px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
// //         <div className="mx-auto max-w-7xl">
// //           <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.7fr]">
// //             <SectionHeading
// //               eyebrow="Digital growth ecosystem"
// //               title="Be visible. Get discovered. Grow consistently."
// //               description="We connect the platforms your customers already use with a clear strategy to help your business attract attention and generate enquiries."
// //             />
// //             <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
// //               <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
// //                 <LineChart size={20} />
// //               </span>
// //               <p className="text-xs leading-5 text-slate-600">
// //                 Every channel has a purpose. We help you focus on the right audience, message and outcome.
// //               </p>
// //             </div>
// //           </div>
// //           <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
// //             {growthServices.map((service, index) => {
// //               const Icon = service.icon;
// //               return (
// //                 <motion.article
// //                   key={service.name}
// //                   initial={{ opacity: 0, y: 20 }}
// //                   whileInView={{ opacity: 1, y: 0 }}
// //                   viewport={{ once: true }}
// //                   transition={{ delay: index * 0.08, duration: 0.5 }}
// //                   className={`group rounded-3xl border border-slate-200/80 bg-gradient-to-br ${service.tone} p-5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60`}
// //                 >
// //                   <div className="flex items-center justify-between">
// //                     {service.mark}
// //                     <span className="rounded-full bg-white/70 px-2.5 py-1 text-[8px] font-bold tracking-wider text-slate-500">
// //                       {service.label}
// //                     </span>
// //                   </div>
// //                   <h3 className="mt-7 text-lg font-semibold tracking-tight text-slate-900">{service.name}</h3>
// //                   <p className="mt-2 min-h-[48px] text-xs leading-5 text-slate-600">{service.subtitle}</p>
// //                   <div className="mt-6 flex items-center justify-between border-t border-white/80 pt-4">
// //                     <span className="text-[10px] font-semibold text-slate-600">Explore capability</span>
// //                     <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition group-hover:bg-slate-900 group-hover:text-white">
// //                       <ArrowUpRight size={14} />
// //                     </span>
// //                   </div>
// //                 </motion.article>
// //               );
// //             })}
// //           </div>
// //         </div>
// //       </section>

// //       {/* SUPPORTING CAPABILITIES */}
// //       <section className="bg-slate-950 px-5 py-24 text-white sm:px-8 lg:px-10 lg:py-28">
// //         <div className="mx-auto max-w-7xl">
// //           <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
// //             <div>
// //               <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Beyond the essentials</p>
// //               <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
// //                 More than services. A team for your next move.
// //               </h2>
// //               <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
// //                 Great digital experiences need more than code and campaigns. We bring design, infrastructure and smarter workflows together.
// //               </p>
// //               <a href="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-blue-300">
// //                 Talk about your project <ArrowUpRight size={16} />
// //               </a>
// //             </div>
// //             <div className="grid gap-3 sm:grid-cols-3">
// //               {extraServices.map((service, index) => {
// //                 const Icon = service.icon;
// //                 return (
// //                   <motion.div
// //                     key={service.title}
// //                     initial={{ opacity: 0, y: 18 }}
// //                     whileInView={{ opacity: 1, y: 0 }}
// //                     viewport={{ once: true }}
// //                     transition={{ delay: index * 0.1 }}
// //                     className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-blue-400/40 hover:bg-white/[0.07]"
// //                   >
// //                     <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
// //                       <Icon size={20} />
// //                     </span>
// //                     <h3 className="mt-6 text-sm font-semibold">{service.title}</h3>
// //                     <p className="mt-2 text-xs leading-5 text-slate-400">{service.description}</p>
// //                   </motion.div>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* PROCESS */}
// //       <section className="px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
// //         <div className="mx-auto max-w-7xl">
// //           <SectionHeading
// //             centered
// //             eyebrow="How we work"
// //             title="A clear process. A better outcome."
// //             description="From understanding your goals to launching and improving, every step has a purpose."
// //           />
// //           <div className="mt-14 grid gap-4 md:grid-cols-4">
// //             {[
// //               { n: "01", title: "Discover", text: "We understand your business, audience and goals.", icon: Search },
// //               { n: "02", title: "Plan", text: "We shape the right strategy, scope and direction.", icon: Blocks },
// //               { n: "03", title: "Build", text: "We design, develop, test and bring it to life.", icon: Code2 },
// //               { n: "04", title: "Grow", text: "We launch, measure and improve continuously.", icon: TrendingUp },
// //             ].map((step, index) => {
// //               const Icon = step.icon;
// //               return (
// //                 <motion.div
// //                   key={step.n}
// //                   initial={{ opacity: 0, y: 18 }}
// //                   whileInView={{ opacity: 1, y: 0 }}
// //                   viewport={{ once: true }}
// //                   transition={{ delay: index * 0.08 }}
// //                   className="relative rounded-2xl border border-slate-200 p-6"
// //                 >
// //                   <div className="flex items-center justify-between">
// //                     <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon size={19} /></span>
// //                     <span className="text-xs font-bold tracking-widest text-slate-300">{step.n}</span>
// //                   </div>
// //                   <h3 className="mt-7 text-lg font-semibold text-slate-900">{step.title}</h3>
// //                   <p className="mt-2 text-xs leading-5 text-slate-500">{step.text}</p>
// //                   {index !== 3 && <ChevronRight className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-slate-200 bg-white p-1 text-slate-400 md:block" size={25} />}
// //                 </motion.div>
// //               );
// //             })}
// //           </div>
// //         </div>
// //       </section>

// //       {/* CTA */}
// //       <section className="px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28">
// //         <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-blue-600 px-6 py-14 text-center sm:px-12 sm:py-20">
// //           <div className="pointer-events-none absolute -left-20 -top-32 h-72 w-72 rounded-full border border-white/15" />
// //           <div className="pointer-events-none absolute -bottom-44 -right-20 h-96 w-96 rounded-full border border-white/15" />
// //           <div className="relative mx-auto max-w-2xl">
// //             <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-blue-50">
// //               <Zap size={12} /> Let's make it happen
// //             </span>
// //             <h2 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
// //               Have a big idea? Let's build something meaningful.
// //             </h2>
// //             <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-blue-100">
// //               Tell us where you want to go. We'll help you find the right digital path to get there.
// //             </p>
// //             <a href="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">
// //               Start a conversation <ArrowUpRight size={17} />
// //             </a>
// //           </div>
// //         </div>
// //       </section>
// //     </main>
// //   );
// // }
// import { motion } from "motion/react";
// import {
//   ArrowDown,
//   ArrowDownRight,
//   ArrowRight,
//   ArrowUpRight,
//   Check,
//   ChevronRight,
//   Code2,
//   Globe2,
//   Megaphone,
//   Monitor,
//   Search,
//   SearchCheck,
//   Smartphone,
//   Sparkles,
//   Store,
//   MousePointerClick,
//   Wallet,
//   BarChart3,
//   Target,
//   TrendingUp,
//   Users,
//   Zap,
// } from "lucide-react";
// import LaptopPhoneVisual from "../components/sections/servicehelpers/LaptopPhoneVisual";
// import { useEffect } from "react";
// import JourneySection from "../components/sections/servicehelpers/journersection";
// const reveal = {
//   hidden: { opacity: 0, y: 28 },
//   visible: { opacity: 1, y: 0 },
// };

// const coreServices = [
//   {
//     number: "01",
//     title: "Website & Web Application Development",
//     subtitle: "Your digital home, built around your business.",
//     description:
//       "We start with your domain and brand direction, then design and develop a responsive website or web application that explains your offering, builds trust and makes it easy for customers to enquire or buy.",
//     tags: ["Domain & hosting setup", "UI / UX design", "Business websites", "E-commerce & web apps"],
//     icon: Code2,
//     color: "blue",
//   },
//   {
//     number: "02",
//     title: "Mobile Application Development",
//     subtitle: "A useful experience, right in your customer's hand.",
//     description:
//       "We turn your product idea into a mobile experience with clear navigation, useful features and a reliable backend—so customers can interact with your business wherever they are.",
//     tags: ["App planning", "Android development", "API integration", "Testing & launch"],
//     icon: Smartphone,
//     color: "violet",
//   },
//   {
//     number: "03",
//     title: "SEO & Search Visibility",
//     subtitle: "Help the right people find you on Google.",
//     description:
//       "We strengthen your website's technical setup, pages, content and search signals to help search engines understand your business and connect relevant searches with your offering.",
//     tags: ["Technical SEO", "On-page SEO", "Local SEO", "Search Console"],
//     icon: SearchCheck,
//     color: "emerald",
//   },
//   {
//     number: "04",
//     title: "Digital Advertising",
//     subtitle: "Put your offer in front of the right audience.",
//     description:
//       "We plan and manage Google and Meta campaigns around your audience, offer and budget. Campaign performance is monitored so you can understand clicks, enquiries and conversion quality.",
//     tags: ["Google Ads", "Meta Ads", "Campaign creatives", "Performance tracking"],
//     icon: Target,
//     color: "orange",
//   },
// ];

// const journey = [
//   {
//     step: "01",
//     title: "Secure your domain",
//     label: "THE FOUNDATION",
//     description:
//       "We help choose a relevant domain, connect hosting and configure the essentials. Your brand gets a professional address on the internet.",
//     outcome: "A domain and hosting environment ready for development.",
//     icon: Globe2,
//     visual: "domain",
//   },
//   {
//     step: "02",
//     title: "Design & build your product",
//     label: "MAKE IT REAL",
//     description:
//       "We understand your business, plan the pages and user journey, then design and develop your website, online store or web application for desktop and mobile.",
//     outcome: "A responsive digital product customers can actually use.",
//     icon: Code2,
//     visual: "build",
//   },
//   {
//     step: "03",
//     title: "Make your business discoverable",
//     label: "SEO + GOOGLE BUSINESS PROFILE",
//     description:
//       "We set up page titles, descriptions, indexing essentials and Search Console. For eligible local businesses, we optimise the Google Business Profile with accurate details, services, photos and updates.",
//     outcome: "A stronger foundation for organic search and local discovery.",
//     icon: SearchCheck,
//     visual: "discover",
//   },
//   {
//     step: "04",
//     title: "Reach more potential customers",
//     label: "GOOGLE ADS + META ADS",
//     description:
//       "We build campaigns around the right audience, location, keywords and offer. Ads can bring targeted visitors while organic visibility grows over time.",
//     outcome: "More relevant traffic and opportunities to generate enquiries.",
//     icon: Megaphone,
//     visual: "campaign",
//   },
//   {
//     step: "05",
//     title: "Convert enquiries into customers",
//     label: "MEASURE & IMPROVE",
//     description:
//       "Visitors can call, message, submit a form or place an order. We help connect the journey with tracking and analytics so you can see what is working and improve the experience.",
//     outcome: "A measurable path from discovery to enquiry, sale and revenue.",
//     icon: TrendingUp,
//     visual: "revenue",
//   },
// ];

// const zigzagServices = [
//   {
//     no: "01",
//     title: "Get discovered on Google Maps",
//     text: "A complete Google Business Profile helps nearby customers understand who you are, what you offer, where you are located and how to contact you.",
//     points: ["Business information & categories", "Services, products & photos", "Posts, reviews & profile insights"],
//     icon: Store,
//     visual: "profile",
//   },
//   {
//     no: "02",
//     title: "Show up when customers search",
//     text: "We align your website pages and local profile with the services and locations you genuinely serve. Clear information helps customers take the next step.",
//     points: ["Local keyword alignment", "Website and profile consistency", "Search visibility monitoring"],
//     icon: Search,
//     visual: "maps",
//   },
//   {
//     no: "03",
//     title: "Turn local discovery into enquiries",
//     text: "Make it easy for people to call, request directions, visit your website or message your business. Review profile performance and improve what customers see.",
//     points: ["Calls & website visits", "Direction requests", "Profile performance insights"],
//     icon: MousePointerClick,
//     visual: "insights",
//   },
// ];

// function Eyebrow({ children, light = false }) {
//   return (
//     <p className={`mb-3 text-[10px] font-bold uppercase tracking-[0.2em] ${light ? "text-blue-300" : "text-blue-600"}`}>
//       {children}
//     </p>
//   );
// }

// function SectionTitle({ eyebrow, title, description, centered = false, light = false }) {
//   return (
//     <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
//       <Eyebrow light={light}>{eyebrow}</Eyebrow>
//       <h2 className={`text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-slate-950"}`}>
//         {title}
//       </h2>
//       {description && (
//         <p className={`mt-5 text-sm leading-7 sm:text-base sm:leading-8 ${light ? "text-slate-400" : "text-slate-500"}`}>
//           {description}
//         </p>
//       )}
//     </div>
//   );
// }



// function DomainVisual() {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
//       <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
//         <Search size={15} className="text-slate-400" />
//         <span className="text-xs text-slate-400">Search your brand name...</span>
//         <span className="ml-auto rounded-lg bg-blue-600 px-3 py-1.5 text-[9px] font-semibold text-white">Search</span>
//       </div>
//       <div className="mt-4 flex items-center justify-between rounded-xl bg-emerald-50 p-3">
//         <div>
//           <p className="text-[9px] font-semibold text-emerald-700">YOUR BRAND IDENTITY</p>
//           <p className="mt-1 text-sm font-bold text-slate-900">yourbrand.com</p>
//           <p className="mt-1 text-[9px] text-emerald-700">Domain connected · Ready to build</p>
//         </div>
//         <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-emerald-600"><Check size={17} /></span>
//       </div>
//       <div className="mt-3 grid grid-cols-2 gap-2">
//         <div className="rounded-lg bg-slate-50 p-3"><Globe2 size={15} className="text-blue-600" /><p className="mt-2 text-[9px] font-semibold text-slate-700">Domain name</p></div>
//         <div className="rounded-lg bg-slate-50 p-3"><CloudIcon /><p className="mt-2 text-[9px] font-semibold text-slate-700">Web hosting</p></div>
//       </div>
//     </div>
//   );
// }

// function CloudIcon() {
//   return <svg viewBox="0 0 24 24" className="h-4 w-4 text-blue-600" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 18h12a4 4 0 0 0 .5-8A6.5 6.5 0 0 0 6 9a4.5 4.5 0 0 0 0 9Z" strokeLinecap="round" strokeLinejoin="round" /></svg>;
// }

// function BuildVisual() {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-sm sm:p-4">
//       <div className="rounded-xl border border-slate-200 bg-white p-3">
//         <div className="flex items-center justify-between border-b border-slate-100 pb-2">
//           <span className="text-[9px] font-black text-slate-800">YOUR<span className="text-blue-600">BRAND.</span></span>
//           <div className="flex gap-1"><span className="h-1.5 w-1.5 rounded-full bg-red-300"/><span className="h-1.5 w-1.5 rounded-full bg-amber-300"/><span className="h-1.5 w-1.5 rounded-full bg-emerald-300"/></div>
//         </div>
//         <div className="grid grid-cols-[1fr_0.8fr] gap-3 py-4">
//           <div><div className="h-2 w-4/5 rounded bg-slate-200"/><div className="mt-2 h-2 w-full rounded bg-slate-100"/><div className="mt-1 h-2 w-3/4 rounded bg-slate-100"/><div className="mt-3 h-5 w-14 rounded bg-blue-600"/></div>
//           <div className="h-20 rounded-lg bg-gradient-to-br from-blue-200 to-indigo-400"/>
//         </div>
//         <div className="grid grid-cols-3 gap-2"><div className="h-7 rounded bg-slate-100"/><div className="h-7 rounded bg-slate-100"/><div className="h-7 rounded bg-slate-100"/></div>
//       </div>
//       <div className="mt-3 flex items-center justify-between rounded-lg bg-white px-3 py-2">
//         <span className="text-[9px] font-medium text-slate-600">Desktop + Mobile responsive</span>
//         <span className="flex gap-1 text-blue-600"><Monitor size={14}/><Smartphone size={13}/></span>
//       </div>
//     </div>
//   );
// }

// function DiscoverVisual() {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
//       <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
//         <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Search size={16}/></span>
//         <div><p className="text-[10px] font-semibold text-slate-800">Google Search</p><p className="text-[8px] text-slate-400">Your business visibility</p></div>
//       </div>
//       <div className="mt-3 rounded-xl border border-slate-100 p-3">
//         <p className="text-[8px] text-slate-400">Search result preview</p>
//         <p className="mt-1 text-[11px] font-semibold text-blue-700">Your Brand | Official Website</p>
//         <p className="mt-1 text-[8px] leading-4 text-slate-500">A clear description of your business, services and what makes you different.</p>
//         <div className="mt-2 flex gap-2 text-[8px] text-emerald-700"><Check size={11}/> Indexing setup</div>
//       </div>
//       <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2">
//         <span className="text-[9px] font-semibold text-emerald-800">Search foundation configured</span>
//         <SearchCheck size={15} className="text-emerald-600"/>
//       </div>
//     </div>
//   );
// }

// function CampaignVisual() {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
//       <div className="flex items-center justify-between">
//         <div><p className="text-[9px] font-semibold text-slate-500">CAMPAIGN OVERVIEW</p><p className="mt-1 text-sm font-bold text-slate-900">Reach the right audience</p></div>
//         <span className="rounded-full bg-blue-50 px-2 py-1 text-[8px] font-semibold text-blue-700">Campaign live</span>
//       </div>
//       <div className="mt-4 grid grid-cols-2 gap-2">
//         <div className="rounded-xl bg-slate-50 p-3"><Users size={15} className="text-blue-600"/><p className="mt-2 text-[8px] text-slate-500">Audience</p><p className="text-xs font-bold text-slate-800">Targeted</p></div>
//         <div className="rounded-xl bg-slate-50 p-3"><Target size={15} className="text-orange-500"/><p className="mt-2 text-[8px] text-slate-500">Objective</p><p className="text-xs font-bold text-slate-800">Enquiries</p></div>
//       </div>
//       <div className="mt-3 flex items-end gap-1 rounded-xl bg-blue-50 px-3 pb-3 pt-4">
//         {[28, 42, 35, 58, 48, 75, 62, 90, 72, 100, 82, 115].map((height, i) => <span key={i} className="flex-1 rounded-t bg-blue-500/80" style={{height: `${height / 4}px`}} />)}
//       </div>
//       <p className="mt-2 text-[8px] text-slate-400">Illustrative campaign activity — results depend on audience, offer and budget.</p>
//     </div>
//   );
// }

// function RevenueVisual() {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
//       <div className="flex items-center justify-between">
//         <div><p className="text-[9px] font-semibold text-slate-500">CUSTOMER JOURNEY</p><p className="mt-1 text-sm font-bold text-slate-900">From click to customer</p></div>
//         <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><TrendingUp size={16}/></span>
//       </div>
//       <div className="mt-4 space-y-2">
//         {[
//           ["Visitor discovers your business", "bg-blue-50 text-blue-700"],
//           ["Customer visits your website", "bg-indigo-50 text-indigo-700"],
//           ["Enquiry / call / order received", "bg-violet-50 text-violet-700"],
//           ["Follow-up and conversion", "bg-emerald-50 text-emerald-700"],
//         ].map(([label, tone], i) => (
//           <div key={label} className="flex items-center gap-2">
//             <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[9px] font-bold ${tone}`}>{String(i + 1).padStart(2, "0")}</span>
//             <div className="flex-1 rounded-lg bg-slate-50 px-3 py-2 text-[9px] font-medium text-slate-700">{label}</div>
//             {i < 3 && <ChevronRight size={13} className="text-slate-300"/>}
//           </div>
//         ))}
//       </div>
//       <div className="mt-3 rounded-xl bg-emerald-50 px-3 py-2.5">
//         <div className="flex items-center gap-2 text-emerald-700"><Wallet size={15}/><span className="text-[10px] font-bold">Business revenue</span></div>
//         <p className="mt-1 text-[8px] leading-4 text-emerald-800">Revenue comes when qualified enquiries convert into paid customers or orders.</p>
//       </div>
//     </div>
//   );
// }

// function JourneyVisual({ type }) {
//   if (type === "domain") return <DomainVisual />;
//   if (type === "build") return <BuildVisual />;
//   if (type === "discover") return <DiscoverVisual />;
//   if (type === "campaign") return <CampaignVisual />;
//   return <RevenueVisual />;
// }

// function GoogleProfileMockup({ type }) {
//   if (type === "profile") {
//     return (
//       <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_45px_-28px_rgba(15,23,42,.3)]">
//         <div className="flex items-center gap-3">
//           <img src="/images.webp" alt="Google Business Profile" className="h-11 w-11 rounded-xl object-contain" />
//           <div className="min-w-0 flex-1"><p className="truncate text-xs font-bold text-slate-900">Your Business Name</p><p className="text-[9px] text-slate-500">Google Business Profile</p></div>
//           <span className="text-[9px] font-semibold text-blue-600">View profile</span>
//         </div>
//         <div className="mt-4 grid grid-cols-3 gap-2">
//           <div className="h-16 rounded-lg bg-gradient-to-br from-amber-100 to-orange-200"/>
//           <div className="h-16 rounded-lg bg-gradient-to-br from-blue-100 to-cyan-200"/>
//           <div className="h-16 rounded-lg bg-gradient-to-br from-emerald-100 to-lime-200"/>
//         </div>
//         <div className="mt-3 flex flex-wrap gap-2">
//           {["Call", "Directions", "Website"].map((x) => <span key={x} className="rounded-full border border-blue-100 px-3 py-1.5 text-[8px] font-semibold text-blue-700">{x}</span>)}
//         </div>
//       </div>
//     );
//   }
//   if (type === "maps") {
//     return (
//       <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#edf3ee] p-4 shadow-sm">
//         <div className="absolute inset-0 opacity-70" style={{backgroundImage: "linear-gradient(35deg, transparent 42%, #fff 43%, #fff 46%, transparent 47%), linear-gradient(125deg, transparent 35%, #fff 36%, #fff 39%, transparent 40%), linear-gradient(90deg, transparent 68%, #d5e5d7 69%, #d5e5d7 78%, transparent 79%)"}}/>
//         <div className="relative flex h-[155px] items-center justify-center">
//           <div className="absolute left-[15%] top-[20%] h-8 w-20 rotate-12 rounded bg-white/80"/>
//           <div className="absolute bottom-[15%] right-[12%] h-7 w-24 -rotate-12 rounded bg-white/80"/>
//           <div className="flex flex-col items-center">
//             <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-white shadow-lg"><img src="/images.webp" alt="Google Business Profile" className="h-9 w-9 rounded-full object-contain"/></span>
//             <span className="mt-1 rounded-md bg-white px-2 py-1 text-[8px] font-bold text-slate-700 shadow">Your business</span>
//           </div>
//         </div>
//         <div className="relative rounded-lg bg-white/90 px-3 py-2 text-[9px] font-medium text-slate-600">Local search · Map discovery · Directions</div>
//       </div>
//     );
//   }
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
//       <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Profile performance</p>
//       <div className="mt-3 grid grid-cols-3 gap-2">
//         {[["Calls","☎"],["Website visits","↗"],["Directions","⌖"]].map(([name, symbol]) => <div key={name} className="rounded-xl bg-slate-50 p-3"><span className="text-lg text-blue-600">{symbol}</span><p className="mt-2 text-[8px] font-semibold text-slate-700">{name}</p><p className="mt-1 text-[7px] text-slate-400">Track actions</p></div>)}
//       </div>
//       <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 p-3"><BarChart3 size={16} className="text-emerald-600"/><p className="text-[9px] font-medium text-emerald-800">Use insights to improve your profile.</p></div>
//     </div>
//   );
// }

// const platformServices = [
//   {
//     number: "01",
//     name: "Google Business Profile",
//     eyebrow: "LOCAL DISCOVERY",
//     title: "Help nearby customers find your business.",
//     description:
//       "We optimise your Google Business Profile with accurate business details, categories, services, products, photos and updates. This helps potential customers understand your business when they discover it on Google Search and Maps.",
//     points: ["Business profile setup and optimisation", "Products, services, photos and updates", "Calls, website clicks and direction requests"],
//     image: "https://res.cloudinary.com/ypkrlgno/image/upload/v1796869789/Google_Business_Profile_Storefront_Icon.png",
//     alt: "Google Business Profile logo",
//     imageSide: "left",
//   },
//   {
//     number: "02",
//     name: "Google Ads",
//     eyebrow: "PAID SEARCH & LEAD GENERATION",
//     title: "Reach people who are already searching.",
//     description:
//       "We create targeted campaigns around your services, location, keywords and budget. Your ads can appear when potential customers search for relevant products or services, bringing qualified visitors to your website or enquiry channel.",
//     points: ["Keyword and audience targeting", "Search campaigns and ad creatives", "Clicks, calls and conversion tracking"],
//     image: "https://cdn.simpleicons.org/googleads/4285F4",
//     alt: "Google Ads logo",
//     imageSide: "right",
//   },
//   {
//     number: "03",
//     name: "Meta Ads",
//     eyebrow: "SOCIAL MEDIA ADVERTISING",
//     title: "Create demand across Facebook and Instagram.",
//     description:
//       "We help your brand reach relevant audiences with campaign creatives and audience targeting. Meta campaigns can introduce your products, build awareness and bring interested people to your website, WhatsApp or lead form.",
//     points: ["Facebook and Instagram campaigns", "Audience, location and interest targeting", "Lead and campaign performance monitoring"],
//     image: "https://cdn.simpleicons.org/meta/0866FF",
//     alt: "Meta Ads logo",
//     imageSide: "left",
//   },
//   {
//     number: "04",
//     name: "Google Search Console",
//     eyebrow: "ORGANIC SEARCH VISIBILITY",
//     title: "Understand how your website appears on Google.",
//     description:
//       "We connect and configure Search Console to monitor indexing, search queries, clicks, impressions and technical issues. These insights help us improve the pages that matter to your business.",
//     points: ["Website verification and sitemap submission", "Indexing and search performance monitoring", "Search query and page-level insights"],
//     image: "https://cdn.simpleicons.org/googlesearchconsole/458CF5",
//     alt: "Google Search Console logo",
//     imageSide: "right",
//   },
//   {
//     number: "05",
//     name: "Google Analytics",
//     eyebrow: "MEASURE WHAT MATTERS",
//     title: "See what visitors do after they arrive.",
//     description:
//       "We configure analytics to understand how people reach your website and what actions they take. Track important events such as contact clicks, form submissions and purchases to make better marketing decisions.",
//     points: ["Traffic source and audience insights", "Events, enquiries and conversion tracking", "Campaign performance measurement"],
//     image: "https://cdn.simpleicons.org/googleanalytics/E37400",
//     alt: "Google Analytics logo",
//     imageSide: "left",
//   },
// ];

// function DigitalMarketingPlatformsSection() {
//   return (
//     <section className="bg-[#f8fafc] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
//       <div className="mx-auto max-w-7xl">
//         <SectionTitle
//           eyebrow="Digital growth platforms"
//           title="Be discovered. Attract the right audience. Measure your growth."
//           description="We use the platforms your customers already rely on to improve local visibility, generate targeted traffic and understand which activities are creating meaningful business results."
//           centered
//         />

//         <div className="mt-16 space-y-8 sm:space-y-12 lg:mt-20 lg:space-y-16">
//           {platformServices.map((service, index) => {
//             const imageOnLeft = service.imageSide === "left";
//             return (
//               <motion.article
//                 key={service.number}
//                 initial={{ opacity: 0, y: 28 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.18 }}
//                 transition={{ duration: 0.55 }}
//                 className="grid items-center gap-7 rounded-[1.75rem] border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_-42px_rgba(15,23,42,0.25)] sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-10"
//               >
//                 <div className={imageOnLeft ? "lg:order-1" : "lg:order-2"}>
//                   <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6 sm:min-h-[260px]">
//                     <div className="pointer-events-none absolute h-44 w-44 rounded-full bg-blue-100/60 blur-3xl" />
//                     <img
//                       src={service.image}
//                       alt={service.alt}
//                       loading="lazy"
//                       className="relative z-10 max-h-[190px] w-full max-w-[300px] object-contain sm:max-h-[220px]"
//                     />
//                   </div>
//                 </div>

//                 <div className={imageOnLeft ? "lg:order-2" : "lg:order-1"}>
//                   <div className="flex items-center gap-3">
//                     <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
//                       {service.number}
//                     </span>
//                     <span className="text-[9px] font-bold tracking-[0.18em] text-blue-600">
//                       {service.eyebrow}
//                     </span>
//                   </div>
//                   <p className="mt-5 text-xs font-semibold text-slate-400">{service.name}</p>
//                   <h3 className="mt-2 max-w-xl text-2xl font-semibold leading-tight tracking-[-0.035em] text-slate-950 sm:text-3xl">
//                     {service.title}
//                   </h3>
//                   <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
//                     {service.description}
//                   </p>
//                   <ul className="mt-5 space-y-2.5">
//                     {service.points.map((point) => (
//                       <li key={point} className="flex items-start gap-2.5 text-xs font-medium text-slate-600">
//                         <Check size={15} className="mt-0.5 shrink-0 text-emerald-600" />
//                         <span>{point}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </motion.article>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }



// function ServiceOverview() {
//   const colors = {
//     blue: "bg-blue-50 text-blue-600",
//     violet: "bg-violet-50 text-violet-600",
//     emerald: "bg-emerald-50 text-emerald-600",
//     orange: "bg-orange-50 text-orange-600",
//   };
//   return (
//     <section className="bg-slate-950 px-5 py-24 text-white sm:px-8 lg:px-10 lg:py-28">
//       <div className="mx-auto max-w-7xl">
//         <SectionTitle light eyebrow="Our capabilities" title="The people, platforms and technology behind your growth." description="Bring the pieces together with one team—from the first design decision to the campaign that brings a customer to your door."/>
//         <div className="mt-12 grid gap-4 md:grid-cols-2">
//           {coreServices.map((service, index) => {
//             const Icon = service.icon;
//             return (
//               <motion.article key={service.number} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*0.07}} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
//                 <div className="flex items-center justify-between"><span className={`flex h-11 w-11 items-center justify-center rounded-xl ${colors[service.color]}`}><Icon size={21}/></span><span className="text-xs font-bold tracking-widest text-slate-500">{service.number}</span></div>
//                 <p className="mt-6 text-[9px] font-bold uppercase tracking-[0.16em] text-blue-300">{service.subtitle}</p>
//                 <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{service.title}</h3>
//                 <p className="mt-3 text-sm leading-7 text-slate-400">{service.description}</p>
//                 <div className="mt-6 flex flex-wrap gap-2">{service.tags.map((tag)=><span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] font-medium text-slate-300">{tag}</span>)}</div>
//               </motion.article>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default function Services() {
//  useEffect(() => {
//   // Page Title
//   document.title =
//     "Web Development, SEO & Digital Marketing Services | Gfornex Technologies";

//   // Meta Helper
//   const setMeta = (name, content) => {
//     let tag = document.querySelector(`meta[name="${name}"]`);

//     if (!tag) {
//       tag = document.createElement("meta");
//       tag.setAttribute("name", name);
//       document.head.appendChild(tag);
//     }

//     tag.setAttribute("content", content);
//   };

//   // Open Graph Helper
//   const setPropertyMeta = (property, content) => {
//     let tag = document.querySelector(
//       `meta[property="${property}"]`
//     );

//     if (!tag) {
//       tag = document.createElement("meta");
//       tag.setAttribute("property", property);
//       document.head.appendChild(tag);
//     }

//     tag.setAttribute("content", content);
//   };

//   // Twitter Helper
//   const setTwitterMeta = (name, content) => {
//     let tag = document.querySelector(`meta[name="${name}"]`);

//     if (!tag) {
//       tag = document.createElement("meta");
//       tag.setAttribute("name", name);
//       document.head.appendChild(tag);
//     }

//     tag.setAttribute("content", content);
//   };

//   // Meta Description
//   const description =
//     "Explore Gfornex Technologies services in Madurai, including website development, custom software, mobile app development, SEO, Google Business Profile optimization, Google Ads and Meta Ads to help businesses grow online.";

//   setMeta("description", description);

//   // Meta Keywords (Google does not use this tag for ranking)
//   setMeta(
//     "keywords",
//     "Gfornex Technologies services, web development company Madurai, website development Madurai, custom software development, mobile app development, SEO services Madurai, digital marketing agency Madurai, Google Business Profile optimization, Google Ads management, Meta Ads management, social media marketing, web design services"
//   );

//   // Robots
//   setMeta("robots", "index, follow");

//   // Open Graph
//   setPropertyMeta(
//     "og:title",
//     "Web Development, SEO & Digital Marketing Services | Gfornex Technologies"
//   );

//   setPropertyMeta("og:description", description);
//   setPropertyMeta("og:type", "website");
//   setPropertyMeta(
//     "og:url",
//     "https://gfornex.com/services"
//   );

//   // Twitter
//   setTwitterMeta("twitter:card", "summary_large_image");
//   setTwitterMeta(
//     "twitter:title",
//     "Our Services | Gfornex Technologies"
//   );
//   setTwitterMeta("twitter:description", description);

//   // Canonical URL
//   let canonical = document.querySelector(
//     'link[rel="canonical"]'
//   );

//   if (!canonical) {
//     canonical = document.createElement("link");
//     canonical.setAttribute("rel", "canonical");
//     document.head.appendChild(canonical);
//   }

//   canonical.setAttribute(
//     "href",
//     "https://gfornex.com/services"
//   );
// }, []);

//   return (
//     <main className="overflow-hidden bg-white text-slate-900">
//       {/* HERO: realistic laptop + phone showcase */}
//       <section className="relative isolate">
//         <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_42%,rgba(59,130,246,0.14),transparent_43%),linear-gradient(to_bottom,#fff,#f8fbff)]"/>
//         <div className="mx-auto grid min-h-[690px] max-w-7xl items-center gap-14 px-5 pb-20 pt-24 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8 lg:px-10 lg:pb-28 lg:pt-28">
//           <motion.div initial="hidden" animate="visible" variants={{visible:{transition:{staggerChildren:0.12}}}} className="relative z-10 max-w-xl">
//             <motion.div variants={reveal} className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/85 px-3.5 py-2 shadow-sm">
//               <span className="h-2 w-2 rounded-full bg-blue-600"/>
//               <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-600 sm:text-[10px]">Your digital growth partner</span>
//             </motion.div>
//             <motion.h1 variants={reveal} className="text-[2.8rem] font-semibold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[4.2rem]">
//               Your brand. Your vision. <span className="text-blue-600">Built for growth.</span>
//             </motion.h1>
//             <motion.p variants={reveal} className="mt-7 max-w-lg text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
//               We build your digital presence from the ground up—websites and apps that showcase your brand, with SEO and marketing that help customers discover you.
//             </motion.p>
//             <motion.div variants={reveal} className="mt-9 flex flex-wrap gap-3">
//               <a href="/contact" className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">Start your project <ArrowUpRight size={17}/></a>
//               <a href="#growth-journey" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">See how it works <ArrowDown size={15}/></a>
//             </motion.div>
//             <motion.div variants={reveal} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-6">
//               {["Websites & apps","SEO & local visibility","Digital advertising"].map((item)=><span key={item} className="flex items-center gap-2 text-[10px] font-semibold text-slate-500"><Check size={13} className="text-emerald-600"/>{item}</span>)}
//             </motion.div>
//           </motion.div>
//           <motion.div initial={{opacity:0,x:35,scale:.97}} animate={{opacity:1,x:0,scale:1}} transition={{duration:.8,ease:[.22,1,.36,1],delay:.12}} className="relative px-1 sm:px-5 lg:px-0">
//             <LaptopPhoneVisual/>
//           </motion.div>
//         </div>
//       </section>

//       {/* Capability strip */}
//       <section className="border-y border-slate-100 bg-white">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 sm:px-8 md:flex-row lg:px-10">
//           <p className="text-center text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 md:text-left">Everything connected. One growth journey.</p>
//           <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-semibold text-slate-500 sm:gap-x-9">
//             <span className="flex items-center gap-2"><Globe2 size={15} className="text-blue-500"/>Domain & Web</span>
//             <span className="flex items-center gap-2"><Smartphone size={15} className="text-blue-500"/>Mobile Apps</span>
//             <span className="flex items-center gap-2"><Search size={15} className="text-blue-500"/>SEO</span>
//             <span className="flex items-center gap-2"><Store size={15} className="text-blue-500"/>Google Business</span>
//             <span className="flex items-center gap-2"><Megaphone size={15} className="text-blue-500"/>Ads</span>
//           </div>
//         </div>
//       </section>

//       {/* Full business journey */}
//       <div id="growth-journey"><JourneySection/></div>

//       {/* Google Business Profile zig-zag explanation */}
//       <DigitalMarketingPlatformsSection/>

//       {/* Core service descriptions */}
//       <ServiceOverview/>

//       {/* Closing CTA */}
//       <section className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
//         <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-blue-600 px-6 py-14 text-center sm:px-12 sm:py-20">
//           <div className="pointer-events-none absolute -left-20 -top-32 h-72 w-72 rounded-full border border-white/15"/>
//           <div className="pointer-events-none absolute -bottom-44 -right-20 h-96 w-96 rounded-full border border-white/15"/>
//           <div className="relative mx-auto max-w-2xl">
//             <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-blue-50"><Zap size={12}/> Let's build your next chapter</span>
//             <h2 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">Ready to turn your idea into a digital business?</h2>
//             <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-blue-100">Tell us about your business. We'll help map the right steps—from your first domain to your next customer.</p>
//             <a href="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">Let's talk about your project <ArrowUpRight size={17}/></a>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }
import { motion } from "motion/react";
import { useEffect } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Globe2,
  Megaphone,
  Search,
  SearchCheck,
  Smartphone,
  Store,
  Target,
  Workflow,
  Zap,
} from "lucide-react";
import LaptopPhoneVisual from "../components/sections/servicehelpers/LaptopPhoneVisual";
import JourneySection from "../components/sections/servicehelpers/journersection";

/* Business details. Leave a value as "" until you have the real one:
   empty values are not added to the page. */
const BUSINESS = {
  name: "Gfornex Technologies",
  url: "https://gfornex.com",
  phone: "",
  street: "",
  postalCode: "",
  image: "", // full https URL of a 1200x630 share image
};

const PAGE_URL = `${BUSINESS.url}/services`;
const PAGE_TITLE = "Web Development & Digital Marketing Services in Madurai";
const PAGE_DESCRIPTION =
  "Gfornex offers web development, digital marketing, SEO, mobile app development, custom software, Google Ads and Meta Ads services in Madurai.";
const faqs = [
  {
    q: "Which services does Gfornex Technologies offer in Madurai?",
    a: "Website and web application development, custom software, mobile apps, SEO, Google Business Profile optimisation, Google Ads and Meta Ads.",
  },
  {
    q: "What is the difference between SEO and Google Ads?",
    a: "SEO improves how your website appears in unpaid search results and builds over time. Google Ads places paid listings, which can bring visitors while the campaign is running.",
  },
  {
    q: "What is a Google Business Profile?",
    a: "It is the free business listing shown on Google Search and Maps, with your address, contact details, services, photos and reviews.",
  },
  {
    q: "Can you guarantee a first-page Google ranking?",
    a: "No. Rankings depend on competition, location, content and Google's systems, so no company can honestly guarantee a position.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const coreServices = [
  {
    number: "01",
    title: "Website & Web Application Development",
    subtitle: "Your digital home, built around your business.",
    description:
      "We start with your domain and brand direction, then design and develop a responsive website or web application that explains your offering, builds trust and makes it easy for customers to enquire or buy.",
    tags: ["Domain & hosting setup", "UI / UX design", "Business websites", "E-commerce & web apps"],
    icon: Code2,
    color: "blue",
  },
  {
    number: "02",
    title: "Mobile Application Development",
    subtitle: "A useful experience, right in your customer's hand.",
    description:
      "We turn your product idea into a mobile experience with clear navigation, useful features and a reliable backend—so customers can interact with your business wherever they are.",
    tags: ["App planning", "Android development", "API integration", "Testing & launch"],
    icon: Smartphone,
    color: "violet",
  },
  {
    number: "03",
    title: "SEO & Search Visibility",
    subtitle: "Help the right people find you on Google.",
    description:
      "We strengthen your website's technical setup, pages, content and search signals to help search engines understand your business and connect relevant searches with your offering.",
    tags: ["Technical SEO", "On-page SEO", "Local SEO", "Search Console"],
    icon: SearchCheck,
    color: "emerald",
  },
  {
    number: "04",
    title: "Digital Advertising",
    subtitle: "Put your offer in front of the right audience.",
    description:
      "We plan and manage Google and Meta campaigns around your audience, offer and budget. Campaign performance is monitored so you can understand clicks, enquiries and conversion quality.",
    tags: ["Google Ads", "Meta Ads", "Campaign creatives", "Performance tracking"],
    icon: Target,
    color: "orange",
  },
  {
    number: "05",
    title: "Custom Software Development",
    subtitle: "Software that fits the way you work.",
    description:
      "We build custom software for businesses in Madurai and beyond, such as billing, customer management, booking and internal dashboards, so your team spends less time on repetitive work.",
    tags: ["Business software", "CRM & dashboards", "Automation", "Integrations"],
    icon: Workflow,
    color: "blue",
  },
];

function Eyebrow({ children, light = false }) {
  return (
    <p className={`mb-3 text-[10px] font-bold uppercase tracking-[0.2em] ${light ? "text-blue-300" : "text-blue-600"}`}>
      {children}
    </p>
  );
}

function SectionTitle({ eyebrow, title, description, centered = false, light = false }) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-slate-950"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-sm leading-7 sm:text-base sm:leading-8 ${light ? "text-slate-400" : "text-slate-500"}`}>
          {description}
        </p>
      )}
    </div>
  );
}



const platformServices = [
  {
    number: "01",
    name: "Google Business Profile",
    eyebrow: "LOCAL DISCOVERY",
    title: "Help nearby customers find your business.",
    description:
      "We optimise your Google Business Profile with accurate business details, categories, services, products, photos and updates. This helps potential customers understand your business when they discover it on Google Search and Maps.",
    points: ["Business profile setup and optimisation", "Products, services, photos and updates", "Calls, website clicks and direction requests"],
    image: "https://res.cloudinary.com/ypkrlgno/image/upload/v1796869789/Google_Business_Profile_Storefront_Icon.png",
    alt: "Google Business Profile logo",
    imageSide: "left",
  },
  {
    number: "02",
    name: "Google Ads",
    eyebrow: "PAID SEARCH & LEAD GENERATION",
    title: "Reach people who are already searching.",
    description:
      "We create targeted campaigns around your services, location, keywords and budget. Your ads can appear when potential customers search for relevant products or services, bringing qualified visitors to your website or enquiry channel.",
    points: ["Keyword and audience targeting", "Search campaigns and ad creatives", "Clicks, calls and conversion tracking"],
    image: "https://cdn.simpleicons.org/googleads/4285F4",
    alt: "Google Ads logo",
    imageSide: "right",
  },
  {
    number: "03",
    name: "Meta Ads",
    eyebrow: "SOCIAL MEDIA ADVERTISING",
    title: "Create demand across Facebook and Instagram.",
    description:
      "We help your brand reach relevant audiences with campaign creatives and audience targeting. Meta campaigns can introduce your products, build awareness and bring interested people to your website, WhatsApp or lead form.",
    points: ["Facebook and Instagram campaigns", "Audience, location and interest targeting", "Lead and campaign performance monitoring"],
    image: "https://cdn.simpleicons.org/meta/0866FF",
    alt: "Meta Ads logo",
    imageSide: "left",
  },
  {
    number: "04",
    name: "Google Search Console",
    eyebrow: "ORGANIC SEARCH VISIBILITY",
    title: "Understand how your website appears on Google.",
    description:
      "We connect and configure Search Console to monitor indexing, search queries, clicks, impressions and technical issues. These insights help us improve the pages that matter to your business.",
    points: ["Website verification and sitemap submission", "Indexing and search performance monitoring", "Search query and page-level insights"],
    image: "https://cdn.simpleicons.org/googlesearchconsole/458CF5",
    alt: "Google Search Console logo",
    imageSide: "right",
  },
  {
    number: "05",
    name: "Google Analytics",
    eyebrow: "MEASURE WHAT MATTERS",
    title: "See what visitors do after they arrive.",
    description:
      "We configure analytics to understand how people reach your website and what actions they take. Track important events such as contact clicks, form submissions and purchases to make better marketing decisions.",
    points: ["Traffic source and audience insights", "Events, enquiries and conversion tracking", "Campaign performance measurement"],
    image: "https://cdn.simpleicons.org/googleanalytics/E37400",
    alt: "Google Analytics logo",
    imageSide: "left",
  },
];

function DigitalMarketingPlatformsSection() {
  return (
    <section className="bg-[#f8fafc] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Digital growth platforms"
          title="Be discovered. Attract the right audience. Measure your growth."
          description="We use the platforms your customers already rely on to improve local visibility, generate targeted traffic and understand which activities are creating meaningful business results."
          centered
        />

        <div className="mt-16 space-y-8 sm:space-y-12 lg:mt-20 lg:space-y-16">
          {platformServices.map((service, index) => {
            const imageOnLeft = service.imageSide === "left";
            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55 }}
                className="grid items-center gap-7 rounded-[1.75rem] border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_-42px_rgba(15,23,42,0.25)] sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-10"
              >
                <div className={imageOnLeft ? "lg:order-1" : "lg:order-2"}>
                  <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6 sm:min-h-[260px]">
                    <div className="pointer-events-none absolute h-44 w-44 rounded-full bg-blue-100/60 blur-3xl" />
                    <img
                      src={service.image}
                      alt={service.alt}
                      width="300"
                      height="220"
                      loading="lazy"
                      className="relative z-10 max-h-[190px] w-full max-w-[300px] object-contain sm:max-h-[220px]"
                    />
                  </div>
                </div>

                <div className={imageOnLeft ? "lg:order-2" : "lg:order-1"}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                      {service.number}
                    </span>
                    <span className="text-[9px] font-bold tracking-[0.18em] text-blue-600">
                      {service.eyebrow}
                    </span>
                  </div>
                  <p className="mt-5 text-xs font-semibold text-slate-400">{service.name}</p>
                  <h3 className="mt-2 max-w-xl text-2xl font-semibold leading-tight tracking-[-0.035em] text-slate-950 sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-xs font-medium text-slate-600">
                        <Check size={15} className="mt-0.5 shrink-0 text-emerald-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}



function ServiceOverview() {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600",
  };
  return (
    <section className="bg-slate-950 px-5 py-24 text-white sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionTitle light eyebrow="Our capabilities" title="The people, platforms and technology behind your growth." description="Bring the pieces together with one team—from the first design decision to the campaign that brings a customer to your door."/>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {coreServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article key={service.number} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*0.07}} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8 md:last:col-span-2">
                <div className="flex items-center justify-between"><span className={`flex h-11 w-11 items-center justify-center rounded-xl ${colors[service.color]}`}><Icon size={21}/></span><span className="text-xs font-bold tracking-widest text-slate-500">{service.number}</span></div>
                <p className="mt-6 text-[9px] font-bold uppercase tracking-[0.16em] text-blue-300">{service.subtitle}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{service.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">{service.tags.map((tag)=><span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] font-medium text-slate-300">{tag}</span>)}</div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="px-5 pt-20 sm:px-8 lg:px-10 lg:pt-28">
      <div className="mx-auto max-w-3xl">
        <SectionTitle centered eyebrow="FAQ" title="Web development and SEO questions, answered." />
        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map(({ q, a }) => (
            <details key={q} className="py-5">
              <summary className="cursor-pointer">
                <h3 className="inline text-sm font-semibold text-slate-900">{q}</h3>
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-500">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  useEffect(() => {
    document.title = PAGE_TITLE;

    const upsert = (selector, tagName, attrs) => {
      let tag = document.head.querySelector(selector);
      if (!tag) {
        tag = document.createElement(tagName);
        document.head.appendChild(tag);
      }
      Object.entries(attrs).forEach(([key, value]) => tag.setAttribute(key, value));
    };
    const setMeta = (attr, key, content) =>
      upsert(`meta[${attr}="${key}"]`, "meta", { [attr]: key, content });

    setMeta("name", "description", PAGE_DESCRIPTION);
    setMeta("name", "robots", "index, follow");
    setMeta("property", "og:title", PAGE_TITLE);
    setMeta("property", "og:description", PAGE_DESCRIPTION);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", PAGE_URL);
    setMeta("name", "twitter:card", BUSINESS.image ? "summary_large_image" : "summary");
    setMeta("name", "twitter:title", PAGE_TITLE);
    setMeta("name", "twitter:description", PAGE_DESCRIPTION);
    if (BUSINESS.image) {
      setMeta("property", "og:image", BUSINESS.image);
      setMeta("name", "twitter:image", BUSINESS.image);
    }
    upsert('link[rel="canonical"]', "link", { rel: "canonical", href: PAGE_URL });

    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: BUSINESS.name,
      url: BUSINESS.url,
      description: PAGE_DESCRIPTION,
      areaServed: "Madurai",
      telephone: BUSINESS.phone || undefined,
      image: BUSINESS.image || undefined,
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.street || undefined,
        postalCode: BUSINESS.postalCode || undefined,
        addressLocality: "Madurai",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      knowsAbout: coreServices.map((service) => service.title),
    });
    document.head.appendChild(schema);

    return () => schema.remove();
  }, []);

  return (
    <main className="overflow-x-clip bg-white text-slate-900">
      {/* HERO: realistic laptop + phone showcase */}
      <section className="relative isolate">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_42%,rgba(59,130,246,0.14),transparent_43%),linear-gradient(to_bottom,#fff,#f8fbff)]"/>
        <div className="mx-auto grid min-h-[690px] max-w-7xl items-center gap-14 px-5 pb-20 pt-24 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8 lg:px-10 lg:pb-28 lg:pt-28">
          <motion.div initial="hidden" animate="visible" variants={{visible:{transition:{staggerChildren:0.12}}}} className="relative z-10 max-w-xl">
            <motion.div variants={reveal} className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/85 px-3.5 py-2 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-blue-600"/>
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-600 sm:text-[10px]">Your digital growth partner</span>
            </motion.div>
            <motion.h1 variants={reveal} className="text-[2.8rem] font-semibold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[3.6rem]">
                        Web Development &amp; Digital Marketing Services
                        <span className="text-blue-600">in Madurai</span>     
                               </motion.h1>
            <motion.p variants={reveal} className="mt-7 max-w-lg text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              Gfornex Technologies provides professional website development, custom software, mobile app development, SEO and digital marketing services to help businesses in Madurai grow online.
            </motion.p>
            <motion.div variants={reveal} className="mt-9 flex flex-wrap gap-3">
              <a href="/contact" className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">Start your project <ArrowUpRight size={17}/></a>
              <a href="#growth-journey" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">See how it works <ArrowDown size={15}/></a>
            </motion.div>
            <motion.div variants={reveal} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-6">
              {["Websites & apps","SEO & local visibility","Digital advertising"].map((item)=><span key={item} className="flex items-center gap-2 text-[10px] font-semibold text-slate-500"><Check size={13} className="text-emerald-600"/>{item}</span>)}
            </motion.div>
          </motion.div>
          <motion.div initial={{opacity:0,x:35,scale:.97}} animate={{opacity:1,x:0,scale:1}} transition={{duration:.8,ease:[.22,1,.36,1],delay:.12}} className="relative px-1 sm:px-5 lg:px-0">
            <LaptopPhoneVisual/>
          </motion.div>
        </div>
      </section>

      {/* Capability strip */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 sm:px-8 md:flex-row lg:px-10">
          <p className="text-center text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 md:text-left">Everything connected. One growth journey.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-semibold text-slate-500 sm:gap-x-9">
            <span className="flex items-center gap-2"><Globe2 size={15} className="text-blue-500"/>Domain & Web</span>
            <span className="flex items-center gap-2"><Smartphone size={15} className="text-blue-500"/>Mobile Apps</span>
            <span className="flex items-center gap-2"><Search size={15} className="text-blue-500"/>SEO</span>
            <span className="flex items-center gap-2"><Store size={15} className="text-blue-500"/>Google Business</span>
            <span className="flex items-center gap-2"><Megaphone size={15} className="text-blue-500"/>Ads</span>
          </div>
        </div>
      </section>

      {/* Full business journey */}
      <JourneySection/>

      {/* Google Business Profile zig-zag explanation */}
      <DigitalMarketingPlatformsSection/>

      {/* Core service descriptions */}
      <ServiceOverview/>

      <FaqSection/>

      {/* Closing CTA */}
      <section className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-blue-600 px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-32 h-72 w-72 rounded-full border border-white/15"/>
          <div className="pointer-events-none absolute -bottom-44 -right-20 h-96 w-96 rounded-full border border-white/15"/>
          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-blue-50"><Zap size={12}/> Let's build your next chapter</span>
            <h2 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">Ready to turn your idea into a digital business?</h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-blue-100">Tell us about your business. We'll help map the right steps—from your first domain to your next customer.</p>
            <a href="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">Let's talk about your project <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </section>
    </main>
  );
}
