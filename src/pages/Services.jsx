// // import { motion } from "motion/react";
// // import { useEffect } from "react";
// // import {
// //   ArrowDown,
// //   ArrowUpRight,
// //   Check,
// //   Code2,
// //   Globe2,
// //   Megaphone,
// //   Search,
// //   SearchCheck,
// //   Smartphone,
// //   Store,
// //   Target,
// //   Workflow,
// //   Zap,
// // } from "lucide-react";
// // import LaptopPhoneVisual from "../components/sections/servicehelpers/LaptopPhoneVisual";
// // import JourneySection from "../components/sections/servicehelpers/journersection";

// // /* Business details. Leave a value as "" until you have the real one:
// //    empty values are not added to the page. */
// // const BUSINESS = {
// //   name: "Gfornex Technologies",
// //   url: "https://gfornex.com",
// //   phone: "",
// //   street: "",
// //   postalCode: "",
// //   image: "", // full https URL of a 1200x630 share image
// // };

// // const PAGE_URL = `${BUSINESS.url}/services`;
// // const PAGE_TITLE = "Web Development & Digital Marketing Services in Madurai";
// // const PAGE_DESCRIPTION =
// //   "Gfornex offers web development, digital marketing, SEO, mobile app development, custom software, Google Ads and Meta Ads services in Madurai.";
// // const faqs = [
// //   {
// //     q: "Which services does Gfornex Technologies offer in Madurai?",
// //     a: "Website and web application development, custom software, mobile apps, SEO, Google Business Profile optimisation, Google Ads and Meta Ads.",
// //   },
// //   {
// //     q: "What is the difference between SEO and Google Ads?",
// //     a: "SEO improves how your website appears in unpaid search results and builds over time. Google Ads places paid listings, which can bring visitors while the campaign is running.",
// //   },
// //   {
// //     q: "What is a Google Business Profile?",
// //     a: "It is the free business listing shown on Google Search and Maps, with your address, contact details, services, photos and reviews.",
// //   },
// //   {
// //     q: "Can you guarantee a first-page Google ranking?",
// //     a: "No. Rankings depend on competition, location, content and Google's systems, so no company can honestly guarantee a position.",
// //   },
// // ];

// // const reveal = {
// //   hidden: { opacity: 0, y: 28 },
// //   visible: { opacity: 1, y: 0 },
// // };

// // const coreServices = [
// //   {
// //     number: "01",
// //     title: "Website & Web Application Development",
// //     subtitle: "Your digital home, built around your business.",
// //     description:
// //       "We start with your domain and brand direction, then design and develop a responsive website or web application that explains your offering, builds trust and makes it easy for customers to enquire or buy.",
// //     tags: ["Domain & hosting setup", "UI / UX design", "Business websites", "E-commerce & web apps"],
// //     icon: Code2,
// //     color: "blue",
// //   },
// //   {
// //     number: "02",
// //     title: "Mobile Application Development",
// //     subtitle: "A useful experience, right in your customer's hand.",
// //     description:
// //       "We turn your product idea into a mobile experience with clear navigation, useful features and a reliable backend—so customers can interact with your business wherever they are.",
// //     tags: ["App planning", "Android development", "API integration", "Testing & launch"],
// //     icon: Smartphone,
// //     color: "violet",
// //   },
// //   {
// //     number: "03",
// //     title: "SEO & Search Visibility",
// //     subtitle: "Help the right people find you on Google.",
// //     description:
// //       "We strengthen your website's technical setup, pages, content and search signals to help search engines understand your business and connect relevant searches with your offering.",
// //     tags: ["Technical SEO", "On-page SEO", "Local SEO", "Search Console"],
// //     icon: SearchCheck,
// //     color: "emerald",
// //   },
// //   {
// //     number: "04",
// //     title: "Digital Advertising",
// //     subtitle: "Put your offer in front of the right audience.",
// //     description:
// //       "We plan and manage Google and Meta campaigns around your audience, offer and budget. Campaign performance is monitored so you can understand clicks, enquiries and conversion quality.",
// //     tags: ["Google Ads", "Meta Ads", "Campaign creatives", "Performance tracking"],
// //     icon: Target,
// //     color: "orange",
// //   },
// //   {
// //     number: "05",
// //     title: "Custom Software Development",
// //     subtitle: "Software that fits the way you work.",
// //     description:
// //       "We build custom software for businesses in Madurai and beyond, such as billing, customer management, booking and internal dashboards, so your team spends less time on repetitive work.",
// //     tags: ["Business software", "CRM & dashboards", "Automation", "Integrations"],
// //     icon: Workflow,
// //     color: "blue",
// //   },
// // ];

// // function Eyebrow({ children, light = false }) {
// //   return (
// //     <p className={`mb-3 text-[10px] font-bold uppercase tracking-[0.2em] ${light ? "text-blue-300" : "text-blue-600"}`}>
// //       {children}
// //     </p>
// //   );
// // }

// // function SectionTitle({ eyebrow, title, description, centered = false, light = false }) {
// //   return (
// //     <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
// //       <Eyebrow light={light}>{eyebrow}</Eyebrow>
// //       <h2 className={`text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-slate-950"}`}>
// //         {title}
// //       </h2>
// //       {description && (
// //         <p className={`mt-5 text-sm leading-7 sm:text-base sm:leading-8 ${light ? "text-slate-400" : "text-slate-500"}`}>
// //           {description}
// //         </p>
// //       )}
// //     </div>
// //   );
// // }

// // const platformServices = [
// //   {
// //     number: "01",
// //     name: "Google Business Profile",
// //     eyebrow: "LOCAL DISCOVERY",
// //     title: "Help nearby customers find your business.",
// //     description:
// //       "We optimise your Google Business Profile with accurate business details, categories, services, products, photos and updates. This helps potential customers understand your business when they discover it on Google Search and Maps.",
// //     points: ["Business profile setup and optimisation", "Products, services, photos and updates", "Calls, website clicks and direction requests"],
// //     image: "https://res.cloudinary.com/ypkrlgno/image/upload/v1796869789/Google_Business_Profile_Storefront_Icon.png",
// //     alt: "Google Business Profile logo",
// //     imageSide: "left",
// //   },
// //   {
// //     number: "02",
// //     name: "Google Ads",
// //     eyebrow: "PAID SEARCH & LEAD GENERATION",
// //     title: "Reach people who are already searching.",
// //     description:
// //       "We create targeted campaigns around your services, location, keywords and budget. Your ads can appear when potential customers search for relevant products or services, bringing qualified visitors to your website or enquiry channel.",
// //     points: ["Keyword and audience targeting", "Search campaigns and ad creatives", "Clicks, calls and conversion tracking"],
// //     image: "https://cdn.simpleicons.org/googleads/4285F4",
// //     alt: "Google Ads logo",
// //     imageSide: "right",
// //   },
// //   {
// //     number: "03",
// //     name: "Meta Ads",
// //     eyebrow: "SOCIAL MEDIA ADVERTISING",
// //     title: "Create demand across Facebook and Instagram.",
// //     description:
// //       "We help your brand reach relevant audiences with campaign creatives and audience targeting. Meta campaigns can introduce your products, build awareness and bring interested people to your website, WhatsApp or lead form.",
// //     points: ["Facebook and Instagram campaigns", "Audience, location and interest targeting", "Lead and campaign performance monitoring"],
// //     image: "https://cdn.simpleicons.org/meta/0866FF",
// //     alt: "Meta Ads logo",
// //     imageSide: "left",
// //   },
// //   {
// //     number: "04",
// //     name: "Google Search Console",
// //     eyebrow: "ORGANIC SEARCH VISIBILITY",
// //     title: "Understand how your website appears on Google.",
// //     description:
// //       "We connect and configure Search Console to monitor indexing, search queries, clicks, impressions and technical issues. These insights help us improve the pages that matter to your business.",
// //     points: ["Website verification and sitemap submission", "Indexing and search performance monitoring", "Search query and page-level insights"],
// //     image: "https://cdn.simpleicons.org/googlesearchconsole/458CF5",
// //     alt: "Google Search Console logo",
// //     imageSide: "right",
// //   },
// //   {
// //     number: "05",
// //     name: "Google Analytics",
// //     eyebrow: "MEASURE WHAT MATTERS",
// //     title: "See what visitors do after they arrive.",
// //     description:
// //       "We configure analytics to understand how people reach your website and what actions they take. Track important events such as contact clicks, form submissions and purchases to make better marketing decisions.",
// //     points: ["Traffic source and audience insights", "Events, enquiries and conversion tracking", "Campaign performance measurement"],
// //     image: "https://cdn.simpleicons.org/googleanalytics/E37400",
// //     alt: "Google Analytics logo",
// //     imageSide: "left",
// //   },
// // ];

// // function DigitalMarketingPlatformsSection() {
// //   return (
// //     <section className="bg-[#f8fafc] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
// //       <div className="mx-auto max-w-7xl">
// //         <SectionTitle
// //           eyebrow="Digital growth platforms"
// //           title="Be discovered. Attract the right audience. Measure your growth."
// //           description="We use the platforms your customers already rely on to improve local visibility, generate targeted traffic and understand which activities are creating meaningful business results."
// //           centered
// //         />

// //         <div className="mt-16 space-y-8 sm:space-y-12 lg:mt-20 lg:space-y-16">
// //           {platformServices.map((service, index) => {
// //             const imageOnLeft = service.imageSide === "left";
// //             return (
// //               <motion.article
// //                 key={service.number}
// //                 initial={{ opacity: 0, y: 28 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 viewport={{ once: true, amount: 0.18 }}
// //                 transition={{ duration: 0.55 }}
// //                 className="grid items-center gap-7 rounded-[1.75rem] border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_-42px_rgba(15,23,42,0.25)] sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-10"
// //               >
// //                 <div className={imageOnLeft ? "lg:order-1" : "lg:order-2"}>
// //                   <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6 sm:min-h-[260px]">
// //                     <div className="pointer-events-none absolute h-44 w-44 rounded-full bg-blue-100/60 blur-3xl" />
// //                     <img
// //                       src={service.image}
// //                       alt={service.alt}
// //                       width="300"
// //                       height="220"
// //                       loading="lazy"
// //                       className="relative z-10 max-h-[190px] w-full max-w-[300px] object-contain sm:max-h-[220px]"
// //                     />
// //                   </div>
// //                 </div>

// //                 <div className={imageOnLeft ? "lg:order-2" : "lg:order-1"}>
// //                   <div className="flex items-center gap-3">
// //                     <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
// //                       {service.number}
// //                     </span>
// //                     <span className="text-[9px] font-bold tracking-[0.18em] text-blue-600">
// //                       {service.eyebrow}
// //                     </span>
// //                   </div>
// //                   <p className="mt-5 text-xs font-semibold text-slate-400">{service.name}</p>
// //                   <h3 className="mt-2 max-w-xl text-2xl font-semibold leading-tight tracking-[-0.035em] text-slate-950 sm:text-3xl">
// //                     {service.title}
// //                   </h3>
// //                   <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
// //                     {service.description}
// //                   </p>
// //                   <ul className="mt-5 space-y-2.5">
// //                     {service.points.map((point) => (
// //                       <li key={point} className="flex items-start gap-2.5 text-xs font-medium text-slate-600">
// //                         <Check size={15} className="mt-0.5 shrink-0 text-emerald-600" />
// //                         <span>{point}</span>
// //                       </li>
// //                     ))}
// //                   </ul>
// //                 </div>
// //               </motion.article>
// //             );
// //           })}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // function ServiceOverview() {
// //   const colors = {
// //     blue: "bg-blue-50 text-blue-600",
// //     violet: "bg-violet-50 text-violet-600",
// //     emerald: "bg-emerald-50 text-emerald-600",
// //     orange: "bg-orange-50 text-orange-600",
// //   };
// //   return (
// //     <section className="bg-slate-950 px-5 py-24 text-white sm:px-8 lg:px-10 lg:py-28">
// //       <div className="mx-auto max-w-7xl">
// //         <SectionTitle light eyebrow="Our capabilities" title="The people, platforms and technology behind your growth." description="Bring the pieces together with one team—from the first design decision to the campaign that brings a customer to your door."/>
// //         <div className="mt-12 grid gap-4 md:grid-cols-2">
// //           {coreServices.map((service, index) => {
// //             const Icon = service.icon;
// //             return (
// //               <motion.article key={service.number} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*0.07}} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8 md:last:col-span-2">
// //                 <div className="flex items-center justify-between"><span className={`flex h-11 w-11 items-center justify-center rounded-xl ${colors[service.color]}`}><Icon size={21}/></span><span className="text-xs font-bold tracking-widest text-slate-500">{service.number}</span></div>
// //                 <p className="mt-6 text-[9px] font-bold uppercase tracking-[0.16em] text-blue-300">{service.subtitle}</p>
// //                 <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{service.title}</h3>
// //                 <p className="mt-3 text-sm leading-7 text-slate-400">{service.description}</p>
// //                 <div className="mt-6 flex flex-wrap gap-2">{service.tags.map((tag)=><span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] font-medium text-slate-300">{tag}</span>)}</div>
// //               </motion.article>
// //             );
// //           })}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // function FaqSection() {
// //   return (
// //     <section className="px-5 pt-20 sm:px-8 lg:px-10 lg:pt-28">
// //       <div className="mx-auto max-w-3xl">
// //         <SectionTitle centered eyebrow="FAQ" title="Web development and SEO questions, answered." />
// //         <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
// //           {faqs.map(({ q, a }) => (
// //             <details key={q} className="py-5">
// //               <summary className="cursor-pointer">
// //                 <h3 className="inline text-sm font-semibold text-slate-900">{q}</h3>
// //               </summary>
// //               <p className="mt-3 text-sm leading-7 text-slate-500">{a}</p>
// //             </details>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // export default function Services() {
// //   useEffect(() => {
// //     document.title = PAGE_TITLE;

// //     const upsert = (selector, tagName, attrs) => {
// //       let tag = document.head.querySelector(selector);
// //       if (!tag) {
// //         tag = document.createElement(tagName);
// //         document.head.appendChild(tag);
// //       }
// //       Object.entries(attrs).forEach(([key, value]) => tag.setAttribute(key, value));
// //     };
// //     const setMeta = (attr, key, content) =>
// //       upsert(`meta[${attr}="${key}"]`, "meta", { [attr]: key, content });

// //     setMeta("name", "description", PAGE_DESCRIPTION);
// //     setMeta("name", "robots", "index, follow");
// //     setMeta("property", "og:title", PAGE_TITLE);
// //     setMeta("property", "og:description", PAGE_DESCRIPTION);
// //     setMeta("property", "og:type", "website");
// //     setMeta("property", "og:url", PAGE_URL);
// //     setMeta("name", "twitter:card", BUSINESS.image ? "summary_large_image" : "summary");
// //     setMeta("name", "twitter:title", PAGE_TITLE);
// //     setMeta("name", "twitter:description", PAGE_DESCRIPTION);
// //     if (BUSINESS.image) {
// //       setMeta("property", "og:image", BUSINESS.image);
// //       setMeta("name", "twitter:image", BUSINESS.image);
// //     }
// //     upsert('link[rel="canonical"]', "link", { rel: "canonical", href: PAGE_URL });

// //     const schema = document.createElement("script");
// //     schema.type = "application/ld+json";
// //     schema.textContent = JSON.stringify({
// //       "@context": "https://schema.org",
// //       "@type": "ProfessionalService",
// //       name: BUSINESS.name,
// //       url: BUSINESS.url,
// //       description: PAGE_DESCRIPTION,
// //       areaServed: "Madurai",
// //       telephone: BUSINESS.phone || undefined,
// //       image: BUSINESS.image || undefined,
// //       address: {
// //         "@type": "PostalAddress",
// //         streetAddress: BUSINESS.street || undefined,
// //         postalCode: BUSINESS.postalCode || undefined,
// //         addressLocality: "Madurai",
// //         addressRegion: "Tamil Nadu",
// //         addressCountry: "IN",
// //       },
// //       knowsAbout: coreServices.map((service) => service.title),
// //     });
// //     document.head.appendChild(schema);

// //     return () => schema.remove();
// //   }, []);

// //   return (
// //     <main className="overflow-x-clip bg-white text-slate-900">
// //       {/* HERO: realistic laptop + phone showcase */}
// //       <section className="relative isolate">
// //         <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_42%,rgba(59,130,246,0.14),transparent_43%),linear-gradient(to_bottom,#fff,#f8fbff)]"/>
// //         <div className="mx-auto grid min-h-[690px] max-w-7xl items-center gap-14 px-5 pb-20 pt-24 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8 lg:px-10 lg:pb-28 lg:pt-28">
// //           <motion.div initial="hidden" animate="visible" variants={{visible:{transition:{staggerChildren:0.12}}}} className="relative z-10 max-w-xl">
// //             <motion.div variants={reveal} className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/85 px-3.5 py-2 shadow-sm">
// //               <span className="h-2 w-2 rounded-full bg-blue-600"/>
// //               <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-600 sm:text-[10px]">Your digital growth partner</span>
// //             </motion.div>
// //             <motion.h1 variants={reveal} className="text-[2.8rem] font-semibold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[3.6rem]">
// //                         Web Development &amp; Digital Marketing Services
// //                         <span className="text-blue-600">in Madurai</span>
// //                                </motion.h1>
// //             <motion.p variants={reveal} className="mt-7 max-w-lg text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
// //               Gfornex Technologies provides professional website development, custom software, mobile app development, SEO and digital marketing services to help businesses in Madurai grow online.
// //             </motion.p>
// //             <motion.div variants={reveal} className="mt-9 flex flex-wrap gap-3">
// //               <a href="/contact" className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">Start your project <ArrowUpRight size={17}/></a>
// //               <a href="#growth-journey" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">See how it works <ArrowDown size={15}/></a>
// //             </motion.div>
// //             <motion.div variants={reveal} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-6">
// //               {["Websites & apps","SEO & local visibility","Digital advertising"].map((item)=><span key={item} className="flex items-center gap-2 text-[10px] font-semibold text-slate-500"><Check size={13} className="text-emerald-600"/>{item}</span>)}
// //             </motion.div>
// //           </motion.div>
// //           <motion.div initial={{opacity:0,x:35,scale:.97}} animate={{opacity:1,x:0,scale:1}} transition={{duration:.8,ease:[.22,1,.36,1],delay:.12}} className="relative px-1 sm:px-5 lg:px-0">
// //             <LaptopPhoneVisual/>
// //           </motion.div>
// //         </div>
// //       </section>

// //       {/* Capability strip */}
// //       <section className="border-y border-slate-100 bg-white">
// //         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 sm:px-8 md:flex-row lg:px-10">
// //           <p className="text-center text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 md:text-left">Everything connected. One growth journey.</p>
// //           <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-semibold text-slate-500 sm:gap-x-9">
// //             <span className="flex items-center gap-2"><Globe2 size={15} className="text-blue-500"/>Domain & Web</span>
// //             <span className="flex items-center gap-2"><Smartphone size={15} className="text-blue-500"/>Mobile Apps</span>
// //             <span className="flex items-center gap-2"><Search size={15} className="text-blue-500"/>SEO</span>
// //             <span className="flex items-center gap-2"><Store size={15} className="text-blue-500"/>Google Business</span>
// //             <span className="flex items-center gap-2"><Megaphone size={15} className="text-blue-500"/>Ads</span>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Full business journey */}
// //       <JourneySection/>

// //       {/* Google Business Profile zig-zag explanation */}
// //       <DigitalMarketingPlatformsSection/>

// //       {/* Core service descriptions */}
// //       <ServiceOverview/>

// //       <FaqSection/>

// //       {/* Closing CTA */}
// //       <section className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
// //         <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-blue-600 px-6 py-14 text-center sm:px-12 sm:py-20">
// //           <div className="pointer-events-none absolute -left-20 -top-32 h-72 w-72 rounded-full border border-white/15"/>
// //           <div className="pointer-events-none absolute -bottom-44 -right-20 h-96 w-96 rounded-full border border-white/15"/>
// //           <div className="relative mx-auto max-w-2xl">
// //             <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-blue-50"><Zap size={12}/> Let's build your next chapter</span>
// //             <h2 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">Ready to turn your idea into a digital business?</h2>
// //             <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-blue-100">Tell us about your business. We'll help map the right steps—from your first domain to your next customer.</p>
// //             <a href="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">Let's talk about your project <ArrowUpRight size={17}/></a>
// //           </div>
// //         </div>
// //       </section>
// //     </main>
// //   );
// // }
// import React, { useEffect } from "react";
// import { Link } from "react-router-dom";
// import { ArrowRightOutlined } from "@ant-design/icons";
// import { services } from "../data/services";
// import { ServiceIcon } from "../components/services/ServicePageLayout";

// export default function Services() {
//   useEffect(() => {
//     document.title =
//       "Web Development & Digital Marketing Services in Madurai | Gfornex";
//     const description =
//       "Explore Gfornex Technologies’ web development, SEO, mobile app, software and digital marketing services in Madurai.";
//     for (const [attr, name, value] of [
//       ["name", "description", description],
//       ["property", "og:title", document.title],
//       ["property", "og:description", description],
//       ["property", "og:url", "https://gfornex.com/services"],
//     ]) {
//       let node = document.head.querySelector(
//         "meta[" + attr + '="' + name + '"]',
//       );
//       if (!node) {
//         node = document.createElement("meta");
//         node.setAttribute(attr, name);
//         document.head.append(node);
//       }
//       node.content = value;
//     }
//     let canonical = document.head.querySelector("link[rel=canonical]");
//     if (!canonical) {
//       canonical = document.createElement("link");
//       canonical.rel = "canonical";
//       document.head.append(canonical);
//     }
//     canonical.href = "https://gfornex.com/services";
//   }, []);
//   return (
//     <main className="gfornex-services">
//       <div className="svc-shell">
//         <section className="py-12 sm:py-20 svc-reveal">
//           <div className="svc-eyebrow">Gfornex Technologies · Madurai</div>
//           <h1>
//             Technology that moves your business forward<span>.</span>
//           </h1>
//           <p className="svc-lead">
//             Explore our digital services, from your first website to custom
//             software and measurable marketing.
//           </p>
//         </section>
//         <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-16">
//           {services.map((service) => (
//             <Link
//               key={service.slug}
//               to={"/services/" + service.slug}
//               className="svc-feature flex-col min-h-52"
//             >
//               <ServiceIcon
//                 service={service}
//                 style={{ fontSize: 30, color: "#67ddfa" }}
//               />
//               <h2 style={{ fontSize: 22 }}>{service.name}</h2>
//               <p>{service.description}</p>
//               <span className="mt-auto text-accent text-sm">
//                 Explore service <ArrowRightOutlined />
//               </span>
//             </Link>
//           ))}
//         </section>
//       </div>
//     </main>
//   );
// }

import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRightOutlined,
  CheckOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { motion, useReducedMotion } from "motion/react";
import { services } from "../data/services";
import { ServiceIcon } from "../components/services/ServicePageLayout";

const url = "https://gfornex.com/services";
const title =
  "Web Development & Digital Marketing Services in Madurai | Gfornex";
const description =
  "Explore web development, mobile apps, custom software, SEO and digital marketing from Gfornex Technologies in Madurai.";

const summaries = {
  "web-development":
    "Give customers a fast, mobile-friendly website where they can compare services, view your work and request a quote.",
    "ui-ux-design":
    "Test how people navigate your website or app with an interactive prototype before development begins.",
  "digital-marketing":
    "Reach potential customers with Google Ads and Meta Ads. Track which campaigns bring calls and enquiries.",
  seo: "Improve site structure, page speed and content so search engines can find and understand your service pages.",
  "mobile-app-development":
    "Let customers book appointments, track orders or manage their accounts in an app connected to your business systems.",
  "custom-software":
    "Replace repeated spreadsheet work with dashboards, approval flows and tools built around your team’s routine.",
  "ecommerce-development":
    "Sell online with a searchable product catalogue, mobile checkout and order management for your team.",
  "google-business-profile":
    "Help nearby customers find your business on Google Search and Maps with accurate hours, services and location details.",
  
};

const guide = {
  "web-development": {
    goal: "Help visitors decide whether to get in touch.",
    body: "We start with the questions people ask before calling you. We use those questions to plan your pages, write clear navigation labels and put enquiry options where visitors need them. We then test the site on phones and desktops, including what happens after someone submits a form.",
    work: [
      "Page structure and responsive layouts",
      "Service pages, portfolios and enquiry forms",
      "Loading speed and form delivery checks",
    ],
    example:
      "A building contractor in Madurai could group completed projects by property type. Visitors could open a project and request a similar estimate without having to describe it from scratch.",
  },
  "digital-marketing": {
    goal: "Find out which campaigns bring useful enquiries.",
    body: "We agree on what counts as a useful response, such as a booked consultation or a request for a wholesale price list. We match each ad to a landing page and compare campaign results with the enquiries your sales team receives.",
    work: [
      "Google Ads search campaigns and Meta Ads creatives",
      "Landing pages matched to each offer",
      "Conversion tracking and cost per qualified enquiry",
    ],
    example:
      "A training centre could run separate campaigns for weekday and weekend courses. Recording the course preference on each form helps the team see which ads lead to enrolments.",
  },
  seo: {
    goal: "Make the right page easier to find in search.",
    body: "We check which pages search engines can access, what people search for and where several pages compete for the same query. We then prioritise technical fixes, improve headings and page copy, and connect related pages with useful internal links.",
    work: [
      "Technical SEO audit and indexing checks",
      "Keyword research and on-page improvements",
      "Search Console reviews of clicks, impressions and queries",
    ],
    example:
      "A repair business could give installation and maintenance separate pages. Someone searching for annual maintenance could then find the visit schedule, coverage and contact form in one place.",
  },
  "mobile-app-development": {
    goal: "Make repeat tasks quicker on a phone.",
    body: "An app is most useful when customers return regularly. We map one frequent task, build a prototype and test it before connecting it to your backend. We also plan for weak connections, expired sessions and actions that customers need to undo.",
    work: [
      "Android and iOS screen designs",
      "Sign-in, API integration and notification preferences",
      "Device testing and release preparation",
    ],
    example:
      "A fitness studio could let members check available classes, reserve a place and move a booking. The app could show the next session as soon as a member signs in.",
  },
  "custom-software": {
    goal: "Keep everyone working from the same information.",
    body: "We follow a real task through your business, from the first request to final approval. We identify where staff copy information or wait for updates, then build a shared workflow with access controls for each role.",
    work: [
      "Workflow mapping and role-based permissions",
      "Dashboards, approval queues and change history",
      "Data imports and connections to existing systems",
    ],
    example:
      "A distributor could let sales staff enter orders while warehouse staff update dispatch status. Managers could see overdue orders without collecting separate reports from each team.",
  },
  "ecommerce-development": {
    goal: "Make it easy to choose, pay and track an order.",
    body: "We organise your catalogue around how people compare products, including size, pack quantity and availability. We design the cart and checkout alongside the order tools your staff use, then test payment success, payment failure and order updates.",
    work: [
      "Product filters, variants and stock information",
      "Cart, shipping options and payment gateway integration",
      "Order management and customer confirmations",
    ],
    example:
      "A grocery store could show the price per pack and per carton, let shoppers choose local delivery and display the full delivery charge before payment.",
  },
  "google-business-profile": {
    goal: "Help nearby customers plan a call or visit.",
    body: "For eligible businesses, we review how your details appear on Google Search and Maps. We check the business category, hours, contact details and location or service area against how you operate. We also help you plan updates when those details change.",
    work: [
      "Profile review and category selection",
      "Service descriptions, photos and special hours",
      "Review response guidance and profile performance checks",
    ],
    example:
      "A Madurai showroom could publish festival opening hours, add a photo of the entrance and link to its product range so customers can plan their trip.",
  },
  "ui-ux-design": {
    goal: "Spot confusing steps before you build.",
    body: "We turn a customer task into a sequence of screens and make a clickable prototype. We review where people hesitate, simplify the wording and refine the layout. Developers get reusable components with clear instructions for loading, error and success states.",
    work: [
      "User journeys and wireframes",
      "Interactive prototypes and usability reviews",
      "Responsive designs and component specifications",
    ],
    example:
      "A booking team could test whether first-time visitors understand the difference between reserving a slot and paying a deposit. The prototype lets the team try different labels before development.",
  },
};

function ServiceGuide() {
  return (
    <section
      aria-labelledby="guide-title"
      className="border-t border-slate-200 py-14 lg:py-20"
    >
      <h2
        id="guide-title"
        className="font-heading text-4xl font-extrabold leading-tight tracking-[-.055em] sm:text-5xl lg:text-6xl"
      >
        What each service <span className="text-[#397ee9]">includes.</span>
      </h2>
      <p className="mt-4 max-w-2xl leading-7 text-slate-600">
        Compare the work involved and see how each service could fit your
        business. We agree on the features and deliverables with you before the
        project starts.
      </p>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(250px,1fr)_2.3fr] lg:gap-16">
        <nav
          aria-label="Jump to a service"
          className="rounded-3xl bg-[#f3f7ff] p-5 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto"
        >
          <p className="mb-3 px-2 text-xs font-bold uppercase tracking-[.15em] text-blue-700">
            Jump to a service
          </p>
          {services.map(({ slug, name }, i) => (
            <a
              key={slug}
              href={"#guide-" + slug}
              className="flex items-center gap-3 rounded-xl px-2 py-3 text-sm font-semibold transition hover:bg-white hover:text-blue-700"
            >
              <span className="text-xs tabular-nums text-blue-700">
                {String(i + 1).padStart(2, "0")}
              </span>
              {name}
            </a>
          ))}
        </nav>
        <div className="min-w-0">
          {services.map(({ slug, name, description }, i) => {
            const details = guide[slug];
            return (
              <article
                key={slug}
                id={"guide-" + slug}
                className="scroll-mt-28 border-b border-slate-200 py-12 first:pt-0 last:border-0 last:pb-0"
              >
                <div className="flex items-baseline gap-3">
                  <span
                    aria-hidden
                    className="text-sm font-bold tabular-nums text-blue-600"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {name}
                  </h3>
                </div>
                {details && (
                  <p className="mt-5 text-lg font-semibold text-blue-700">
                    {details.goal}
                  </p>
                )}
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {details?.body || description}
                </p>
                {details && (
                  <div className="my-6 grid gap-6 md:grid-cols-2">
                    <ul className="space-y-3 self-center">
                      {details.work.map((line) => (
                        <li
                          key={line}
                          className="flex gap-3 text-[15px] leading-6 text-slate-700"
                        >
                          <CheckOutlined
                            aria-hidden
                            className="mt-1 shrink-0 self-start text-blue-600"
                          />
                          {line}
                        </li>
                      ))}
                    </ul>
                    <div className="rounded-2xl bg-blue-50 p-5">
                      <h4 className="mb-2 text-sm font-bold text-blue-800">
                        Example project
                      </h4>
                      <p className="text-[15px] leading-6 text-slate-700">
                        {details.example}
                      </p>
                    </div>
                  </div>
                )}
                <Link
                  to={"/services/" + slug}
                  className="inline-flex items-center gap-3 font-semibold text-blue-700 hover:underline"
                >
                  Explore {name} <ArrowRightOutlined aria-hidden />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const questions = [
  [
    "Which service should I start with for a local business in Madurai?",
    "If customers usually call or visit, start with a clear website and, for eligible businesses, a Google Business Profile. Include your hours, service areas and a direct way to get in touch. If you already have both, check which pages bring enquiries before investing in more traffic.",
  ],
  [
    "Do I need SEO or paid advertising?",
    "SEO helps people discover your pages through unpaid search results. Google Ads can put a specific offer in front of people while your campaign runs. For a seasonal promotion, consider ads. For services you offer year-round, start with useful search-friendly pages.",
  ],
  [
    "Can you improve my existing website?",
    "Yes. We can review mobile usability, loading speed and the steps from visiting a page to making an enquiry. For example, if visitors leave at the quote form, we can simplify it and measure whether more people complete it.",
  ],
  [
    "How much does a website or app cost?",
    "The quote depends on the number of pages or screens, the content you already have and features such as payments, booking or inventory sync. Share your must-have features, examples and target launch date so we can estimate the work.",
  ],
];

function useServicesSeo() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    const restore = [];
    function setTag(tag, attr, key, field, value) {
      const existing = document.head.querySelector(`${tag}[${attr}="${key}"]`);
      const node = existing || document.createElement(tag);
      const before = node.getAttribute(field);
      node.setAttribute(attr, key);
      node.setAttribute(field, value);
      if (!existing) document.head.append(node);
      restore.push(() => {
        if (node.getAttribute(field) !== value) return;
        if (!existing) node.remove();
        else if (before === null) node.removeAttribute(field);
        else node.setAttribute(field, before);
      });
    }
    setTag("link", "rel", "canonical", "href", url);
    setTag("meta", "name", "description", "content", description);
    for (const [key, value] of Object.entries({
      title,
      description,
      url,
      type: "website",
    })) {
      setTag("meta", "property", "og:" + key, "content", value);
    }
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      url,
      description,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: services.map(({ slug, name }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          url: url + "/" + slug,
        })),
      },
    });
    document.head.append(schema);
    return () => {
      schema.remove();
      restore.forEach((reset) => reset());
      if (document.title === title) document.title = previousTitle;
    };
  }, []);
}

function ContactLink() {
  return (
    <Link
      to="/contact"
      className="group inline-flex items-center gap-6 rounded-full bg-[#0b1224] px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-700 hover:text-white motion-safe:active:scale-95"
    >
      Discuss your project
      <ArrowRightOutlined
        aria-hidden
        className="-rotate-45 transition-transform motion-safe:group-hover:rotate-0"
      />
    </Link>
  );
}

export default function Services() {
  useServicesSeo();
  const reduce = useReducedMotion();
  return (
    <div className="bg-white text-[#0b1224] [color-scheme:light]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16">
        <header className="py-14 sm:py-20 lg:py-24">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-700">
            <span className="h-px w-10 bg-blue-600" /> Gfornex Technologies
          </p>
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1.65fr_1fr]">
            <h1 className="font-heading text-[clamp(2.25rem,10.8vw,7rem)] font-extrabold leading-[1.02] tracking-[-0.075em] lg:text-[clamp(4rem,7.1vw,7rem)]">
              {["Digital services", "in Madurai."].map((line, i) => (
                <span
                  key={line}
                  className="block overflow-hidden pb-[0.15em] -mb-[0.15em]"
                >
                  <motion.span
                    className={i ? "block text-[#397ee9]" : "block"}
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: i * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <div className="max-w-lg">
              <p className="mb-6 text-base leading-relaxed text-slate-600 sm:text-lg">
                Gfornex Technologies builds websites, mobile apps and custom
                software for businesses in Madurai. Our SEO and digital
                marketing team helps customers find you and get in touch.
              </p>
              <ContactLink />
            </div>
          </div>
        </header>

        <section
          aria-labelledby="service-list"
          className="scroll-mt-24 border-t border-slate-200 pb-16 pt-7 lg:pb-24"
        >
          <h2
            id="service-list"
            className="mb-7 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Explore our services{" "}
            {/* <sup className="ml-1 text-sm text-blue-600">
              {String(services.length).padStart(2, "0")}
            </sup> */}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <motion.div
                key={service.slug}
                initial={reduce ? false : { y: 24 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
              >
                <Link
                  to={"/services/" + service.slug}
                  className="group flex h-full flex-col rounded-3xl border border-[#243859] bg-[#0b1224] bg-[radial-gradient(ellipse_at_top_left,#193662,transparent_68%)] p-6 text-white transition duration-300 hover:border-blue-400 hover:bg-[#122344] hover:text-white focus-visible:outline-blue-600 focus-visible:outline-offset-4 motion-safe:hover:-translate-y-1 motion-safe:active:scale-[0.98]"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-2xl text-blue-200 ring-1 ring-inset ring-white/10 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <ServiceIcon service={service} aria-hidden />
                    </span>
                    <ArrowRightOutlined
                      aria-hidden
                      className="-rotate-45 text-xl text-blue-300 transition-transform motion-safe:group-hover:rotate-0"
                    />
                  </div>
                  <h3 className="text-[1.35rem] font-bold leading-tight tracking-tight">
                    {service.name}
                  </h3>
                  <p className="mb-7 mt-3 text-[15px] leading-7 text-slate-300">
                    {summaries[service.slug] || service.description}
                  </p>
                  <span className="mt-auto border-t border-white/10 pt-4 text-sm font-semibold text-blue-300 group-hover:underline">
                    Explore service
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        <ServiceGuide />

        <section className="grid items-start gap-9 border-t border-slate-200 py-14 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-24">
          <div className="lg:sticky lg:top-28">
            <h2 className="mb-7 font-heading text-4xl font-extrabold leading-[1.05] tracking-[-0.055em] sm:text-5xl">
              Where should{" "}
              <span className="block text-[#397ee9]">you start?</span>
            </h2>
            <ContactLink />
          </div>
          <div>
            {questions.map(([question, answer]) => (
              <details
                key={question}
                className="group border-b border-slate-200"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-lg font-semibold hover:text-blue-700 [&::-webkit-details-marker]:hidden">
                  {question}
                  <PlusOutlined
                    aria-hidden
                    className="shrink-0 text-blue-600 motion-safe:transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-prose pb-6 leading-7 text-slate-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
