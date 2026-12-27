// // // // import FAQ from "../components/FAQ";
// // // // import { PageIntro } from "../components/Shared";

// // // // export default function FAQPage() {
// // // //   return (
// // // //     <>
// // // //       <PageIntro
// // // //         eyebrow="Frequently asked questions"
// // // //         title="Answers before we get started."
// // // //         description="A few useful details about timelines, pricing, ownership and ongoing support."
// // // //       />
// // // //       <FAQ />
// // // //     </>
// // // //   );
// // // // }
// // // import { useEffect } from "react";
// // // import FAQ from "../components/FAQ";
// // // import { PageIntro } from "../components/Shared";

// // // export default function FAQPage() {
// // //   useEffect(() => {
// // //     // Page Title
// // //     document.title = "FAQs | GFORNEX Technologies";

// // //     // Meta Description
// // //     const description =
// // //       "Find answers to common questions about GFORNEX Technologies, including website development timelines, pricing, project ownership, and ongoing support.";

// // //     let metaDescription = document.querySelector(
// // //       'meta[name="description"]'
// // //     );

// // //     if (!metaDescription) {
// // //       metaDescription = document.createElement("meta");
// // //       metaDescription.setAttribute("name", "description");
// // //       document.head.appendChild(metaDescription);
// // //     }

// // //     metaDescription.setAttribute("content", description);

// // //     // Canonical URL
// // //     let canonical = document.querySelector(
// // //       'link[rel="canonical"]'
// // //     );

// // //     if (!canonical) {
// // //       canonical = document.createElement("link");
// // //       canonical.setAttribute("rel", "canonical");
// // //       document.head.appendChild(canonical);
// // //     }

// // //     canonical.setAttribute(
// // //       "href",
// // //       "https://gfornex.com/faq"
// // //     );
// // //   }, []);

// // //   return (
// // //     <>
// // //       <PageIntro
// // //         eyebrow="Frequently asked questions"
// // //         title="Answers before we get started."
// // //         description="A few useful details about timelines, pricing, ownership and ongoing support."
// // //       />
// // //       <FAQ />
// // //     </>
// // //   );
// // // }
// // import { useEffect } from "react";
// // import FAQ from "../components/FAQ";
// // import { PageIntro } from "../components/Shared";

// // const SEO = {
// //   title: "Website Development FAQs: Pricing & Timelines | GFORNEX",
// //   description:
// //     "Get answers about GFORNEX website development timelines, pricing, project ownership and ongoing support before you start your project.",
// //   url: "https://gfornex.com/faq",
// // };

// // // Creates the tag if it is missing, then sets its attributes
// // function setHeadTag(selector, tagName, attributes) {
// //   let element = document.head.querySelector(selector);

// //   if (!element) {
// //     element = document.createElement(tagName);
// //     document.head.appendChild(element);
// //   }

// //   Object.entries(attributes).forEach(([key, value]) => {
// //     element.setAttribute(key, value);
// //   });
// // }

// // const setMeta = (attr, key, content) =>
// //   setHeadTag(`meta[${attr}="${key}"]`, "meta", { [attr]: key, content });

// // export default function FAQPage() {
// //   useEffect(() => {
// //     document.title = SEO.title;

// //     setMeta("name", "description", SEO.description);
// //     setMeta("name", "robots", "index, follow");
// //     setHeadTag('link[rel="canonical"]', "link", {
// //       rel: "canonical",
// //       href: SEO.url,
// //     });

// //     // Open Graph (Facebook, LinkedIn, WhatsApp)
// //     setMeta("property", "og:type", "website");
// //     setMeta("property", "og:site_name", "GFORNEX Technologies");
// //     setMeta("property", "og:title", SEO.title);
// //     setMeta("property", "og:description", SEO.description);
// //     setMeta("property", "og:url", SEO.url);

// //     // Twitter / X
// //     setMeta("name", "twitter:card", "summary");
// //     setMeta("name", "twitter:title", SEO.title);
// //     setMeta("name", "twitter:description", SEO.description);
// //   }, []);

// //   return (
// //     <>
// //       <PageIntro
// //         eyebrow="Frequently asked questions"
// //         title="Website development FAQs."
// //         description="Answers about project timelines, pricing, ownership and ongoing support, before we get started."
// //       />
// //       <FAQ />
// //     </>
// //   );
// // }

// import { useEffect, useMemo, useState } from "react";
// import { Link } from "react-router-dom";
// import { AnimatePresence, motion } from "motion/react";
// import {
//   Search,
//   Plus,
//   Minus,
//   ArrowUpRight,
//   Globe,
//   Code2,
//   Smartphone,
//   Megaphone,
//   ChartNoAxesCombined,
//   Wallet,
//   ShieldCheck,
//   Headphones,
//   LayoutGrid,
//   MessageCircle,
//   CircleHelp,
//   X,
// } from "lucide-react";

// const SEO = {
//   title: "Web Development, SEO & Digital Marketing FAQs | Gfornex",
//   description:
//     "Find answers to frequently asked questions about website development, SEO services, digital marketing, software development, mobile apps, pricing and support at Gfornex Technologies in Madurai.",
//   url: "https://gfornex.com/faq",
// };

// const FAQ_DATA = [
//   {
//     category: "Website Development",
//     icon: Globe,
//     questions: [
//       {
//         question: "What is website development?",
//         answer:
//           "Website development is the process of designing, building and maintaining websites and web applications. It includes frontend development, backend development, database integration, responsive design, performance optimization and security.",
//       },
//       {
//         question:
//           "Do you provide website development services in Madurai?",
//         answer:
//           "Gfornex Technologies is a Madurai-based technology company offering website development and digital solutions. Contact our team to discuss your business website, e-commerce platform or custom web application requirements.",
//       },
//       {
//         question:
//           "How long does it take to develop a website?",
//         answer:
//           "A basic business website may take a few weeks, while e-commerce websites and custom web applications may require several weeks or months. The timeline depends on the project scope, features, content availability, integrations and approval process.",
//       },
//       {
//         question:
//           "Will my website be mobile-friendly?",
//         answer:
//           "Responsive website development helps websites adapt to mobile phones, tablets, laptops and desktop computers. Mobile usability is an important consideration for both user experience and search engine optimization.",
//       },
//       {
//         question:
//           "Can you redesign my existing website?",
//         answer:
//           "Website redesign can improve visual appearance, usability, mobile responsiveness, loading speed and content structure. Existing websites can be evaluated to identify improvements based on business goals and technical requirements.",
//       },
//       {
//         question:
//           "Do you develop e-commerce websites?",
//         answer:
//           "E-commerce website development can include product catalogues, shopping carts, payment gateway integration, customer accounts, inventory management and order processing. The required features depend on your business model.",
//       },
//       {
//         question:
//           "What technologies are used for website development?",
//         answer:
//           "Modern website development may use HTML, CSS, JavaScript, React, Node.js and database technologies. The technology stack is selected according to project requirements, scalability, performance and maintenance needs.",
//       },
//       {
//         question:
//           "Can I update my website content after development?",
//         answer:
//           "Websites can be developed with a content management system or custom administration dashboard that allows authorized users to update content, images, products and other information. Content management requirements should be discussed during project planning.",
//       },
//     ],
//   },
//   {
//     category: "SEO Services",
//     icon: ChartNoAxesCombined,
//     questions: [
//       {
//         question:
//           "What is SEO and why is it important for businesses?",
//         answer:
//           "Search Engine Optimization, or SEO, is the process of improving a website's visibility in organic search results. SEO helps businesses attract relevant visitors, improve online discoverability and generate potential customer enquiries without paying for every website click.",
//       },
//       {
//         question:
//           "Do you provide SEO services in Madurai?",
//         answer:
//           "Gfornex Technologies offers SEO as part of its digital marketing services in Madurai. SEO strategies can be planned around website performance, relevant keywords, business objectives and target audiences.",
//       },
//       {
//         question:
//           "How long does SEO take to show results?",
//         answer:
//           "SEO improvements often take several months to become measurable. Many businesses evaluate progress over a period of three to six months or longer. Results depend on competition, website quality, technical issues, content and search engine updates.",
//       },
//       {
//         question:
//           "What is local SEO and how does it help my business?",
//         answer:
//           "Local SEO helps businesses improve visibility in location-based searches. It involves optimizing Google Business Profile information, local keywords, business listings, website content and location-specific pages to attract nearby customers.",
//       },
//       {
//         question:
//           "Can you guarantee first-page rankings on Google?",
//         answer:
//           "No legitimate SEO service can guarantee a specific Google ranking. Search rankings depend on competition, content quality, website authority, user experience and search engine algorithms. SEO focuses on sustainable improvements rather than guaranteed positions.",
//       },
//       {
//         question:
//           "What is technical SEO?",
//         answer:
//           "Technical SEO focuses on improving website infrastructure so search engines can discover, crawl and understand website content. It includes XML sitemaps, robots.txt, canonical URLs, structured data, mobile usability, page speed and indexing improvements.",
//       },
//       {
//         question:
//           "What is the difference between on-page and off-page SEO?",
//         answer:
//           "On-page SEO focuses on website content, headings, metadata, internal links and keyword relevance. Off-page SEO focuses on external factors such as relevant backlinks, brand mentions and online reputation. Both contribute to a broader SEO strategy.",
//       },
//       {
//         question:
//           "Does website speed affect SEO rankings?",
//         answer:
//           "Website speed and Core Web Vitals contribute to page experience. A fast and responsive website can improve usability and reduce visitor frustration. However, search rankings also depend on content relevance, quality and many other factors.",
//       },
//       {
//         question:
//           "What should a monthly SEO report include?",
//         answer:
//           "A useful SEO report may include organic traffic, keyword performance, search impressions, clicks, indexing status, technical issues and conversions. Reporting requirements and frequency can be agreed upon when planning an SEO campaign.",
//       },
//       {
//         question:
//           "Is SEO a one-time service or an ongoing process?",
//         answer:
//           "SEO is generally an ongoing process because search behaviour, competition, website content and search engine algorithms change over time. Regular monitoring, content improvements and technical maintenance help support long-term organic visibility.",
//       },
//     ],
//   },
//   {
//     category: "Digital Marketing",
//     icon: Megaphone,
//     questions: [
//       {
//         question:
//           "What digital marketing services does Gfornex Technologies offer?",
//         answer:
//           "Gfornex Technologies offers digital marketing services including SEO, Google Ads and Meta Ads. Campaign strategies can be developed based on business goals, target audiences, marketing budgets and customer acquisition requirements.",
//       },
//       {
//         question:
//           "What is the difference between SEO and Google Ads?",
//         answer:
//           "SEO focuses on improving organic search visibility over time. Google Ads allows businesses to advertise through paid campaigns and reach potential customers more quickly. Both approaches can complement each other within a digital marketing strategy.",
//       },
//       {
//         question:
//           "What are Meta Ads?",
//         answer:
//           "Meta Ads are paid advertisements delivered across platforms such as Facebook and Instagram. Businesses can use Meta Ads to promote products, increase brand awareness, generate leads and encourage website visits.",
//       },
//       {
//         question:
//           "How much should a small business spend on digital marketing?",
//         answer:
//           "Digital marketing budgets depend on business objectives, industry competition, target location and expected customer acquisition costs. Businesses can begin with a manageable testing budget and adjust spending based on measurable campaign performance.",
//       },
//       {
//         question:
//           "Can digital marketing help generate business leads?",
//         answer:
//           "Digital marketing can help attract potential customers through relevant advertisements, search visibility, landing pages and enquiry forms. Lead generation results depend on audience targeting, campaign quality, offers and the business's follow-up process.",
//       },
//       {
//         question:
//           "How is digital marketing performance measured?",
//         answer:
//           "Digital marketing performance can be measured using impressions, clicks, website traffic, conversion rates, cost per lead, customer acquisition costs and return on advertising spend. The most relevant metrics depend on the campaign objectives.",
//       },
//     ],
//   },
//   {
//     category: "Software Development",
//     icon: Code2,
//     questions: [
//       {
//         question:
//           "What is custom software development?",
//         answer:
//           "Custom software development involves creating software specifically designed for an organization's business requirements. It can help automate processes, manage information, improve operational efficiency and integrate existing systems.",
//       },
//       {
//         question:
//           "What types of business software can be developed?",
//         answer:
//           "Custom business software may include CRM systems, inventory management platforms, billing applications, administration dashboards, employee management tools and workflow automation systems. The final solution depends on project requirements.",
//       },
//       {
//         question:
//           "Can custom software integrate with existing applications?",
//         answer:
//           "Custom software can often integrate with existing applications using APIs, webhooks and database connections. Integration feasibility depends on the available documentation, access permissions and technical limitations of each system.",
//       },
//       {
//         question:
//           "Can software be scaled as my business grows?",
//         answer:
//           "Scalable software architecture allows applications to accommodate increasing users, data and business requirements. Scalability should be considered during system design, database planning and infrastructure selection.",
//       },
//     ],
//   },
//   {
//     category: "Mobile App Development",
//     icon: Smartphone,
//     questions: [
//       {
//         question:
//           "Do you provide mobile app development services?",
//         answer:
//           "Gfornex Technologies offers mobile app development as part of its technology services. Mobile application requirements can be discussed based on business objectives, target users, required features and supported platforms.",
//       },
//       {
//         question:
//           "What is the difference between native and cross-platform apps?",
//         answer:
//           "Native applications are developed specifically for an operating system such as Android or iOS. Cross-platform applications use a shared codebase to support multiple platforms, which can reduce development effort for suitable projects.",
//       },
//       {
//         question:
//           "How long does mobile app development take?",
//         answer:
//           "Mobile app development timelines depend on the number of screens, features, backend requirements, third-party integrations and testing. Simple applications may take several weeks, while complex applications may require several months.",
//       },
//       {
//         question:
//           "Can a mobile app connect to my existing website?",
//         answer:
//           "Mobile applications can connect to existing website backends through APIs. This allows websites and mobile apps to share customer accounts, product information, business data and other supported functionality.",
//       },
//     ],
//   },
//   {
//     category: "Pricing & Payments",
//     icon: Wallet,
//     questions: [
//       {
//         question:
//           "How much does website development cost in Madurai?",
//         answer:
//           "Website development costs vary depending on the number of pages, design complexity, functionality, integrations and content management requirements. Contact Gfornex Technologies with your project details to discuss a suitable quotation.",
//       },
//       {
//         question:
//           "How much do SEO services cost?",
//         answer:
//           "SEO pricing depends on website size, keyword competition, target locations, technical requirements and the scope of ongoing optimization. A suitable SEO plan can be discussed after understanding your business objectives.",
//       },
//       {
//         question:
//           "Are domain and hosting charges included in development costs?",
//         answer:
//           "Domain registration, hosting, premium plugins and third-party service charges may be separate from development costs. These expenses should be clearly identified in the project quotation before work begins.",
//       },
//       {
//         question:
//           "Who owns the website and source code after development?",
//         answer:
//           "Website ownership, source code access, intellectual property rights and third-party software licences depend on the agreed project contract. Ownership and handover requirements should be confirmed before development begins.",
//       },
//     ],
//   },
//   {
//     category: "Hosting & Security",
//     icon: ShieldCheck,
//     questions: [
//       {
//         question:
//           "What is website hosting?",
//         answer:
//           "Website hosting provides the server infrastructure required to make a website accessible on the internet. Hosting requirements depend on website traffic, storage, application functionality and performance expectations.",
//       },
//       {
//         question:
//           "Why is an SSL certificate important?",
//         answer:
//           "An SSL or TLS certificate enables encrypted HTTPS connections between website visitors and the server. HTTPS helps protect information in transit, improves visitor confidence and supports modern browser security requirements.",
//       },
//       {
//         question:
//           "How can website security be improved?",
//         answer:
//           "Website security can be improved through secure authentication, HTTPS, input validation, software updates, access controls, regular backups and security monitoring. Security measures should be selected according to the application's risk and functionality.",
//       },
//       {
//         question:
//           "Why are website backups important?",
//         answer:
//           "Website backups help recover files and databases following accidental deletion, technical failures or security incidents. Backup frequency, retention and recovery procedures should be planned according to business requirements.",
//       },
//     ],
//   },
//   {
//     category: "Support & Maintenance",
//     icon: Headphones,
//     questions: [
//       {
//         question:
//           "Why does a website need ongoing maintenance?",
//         answer:
//           "Website maintenance helps keep software updated, resolve technical issues, monitor performance and maintain compatibility with modern browsers. Regular maintenance can reduce operational risks and improve long-term reliability.",
//       },
//       {
//         question:
//           "Can new features be added after website launch?",
//         answer:
//           "New features can generally be added after launch, depending on the existing website architecture and technical requirements. Additional development work should be evaluated and estimated before implementation.",
//       },
//       {
//         question:
//           "Can an existing website be migrated to another hosting provider?",
//         answer:
//           "Website migration can involve transferring files, databases, domain settings and application configurations to another hosting environment. Careful planning and testing help reduce downtime and data loss during migration.",
//       },
//       {
//         question:
//           "How do I start a project with Gfornex Technologies?",
//         answer:
//           "You can contact Gfornex Technologies through the website's contact page and share your business requirements, expected features, preferred timeline and budget. These details help establish the project scope and identify suitable solutions.",
//       },
//     ],
//   },
// ];

// const ALL_QUESTIONS = FAQ_DATA.flatMap((group, groupIndex) =>
//   group.questions.map((item, questionIndex) => ({
//     ...item,
//     category: group.category,
//     id: `${groupIndex}-${questionIndex}`,
//   })),
// );

// const FAQ_SCHEMA = {
//   "@context": "https://schema.org",
//   "@type": "FAQPage",
//   mainEntity: ALL_QUESTIONS.map((item) => ({
//     "@type": "Question",
//     name: item.question,
//     acceptedAnswer: {
//       "@type": "Answer",
//       text: item.answer,
//     },
//   })),
// };

// function setHeadTag(selector, tagName, attributes) {
//   let element = document.head.querySelector(selector);

//   if (!element) {
//     element = document.createElement(tagName);
//     document.head.appendChild(element);
//   }

//   Object.entries(attributes).forEach(([key, value]) => {
//     element.setAttribute(key, value);
//   });

//   return element;
// }

// function setMeta(attribute, key, content) {
//   return setHeadTag(
//     `meta[${attribute}="${key}"]`,
//     "meta",
//     {
//       [attribute]: key,
//       content,
//     },
//   );
// }

// export default function FAQPage() {
//   const [activeCategory, setActiveCategory] = useState("All questions");
//   const [search, setSearch] = useState("");
//   const [openId, setOpenId] = useState(null);

//   useEffect(() => {
//     document.title = SEO.title;

//     setMeta("name", "description", SEO.description);
//     setMeta(
//       "name",
//       "robots",
//       "index, follow, max-image-preview:large",
//     );

//     setHeadTag('link[rel="canonical"]', "link", {
//       rel: "canonical",
//       href: SEO.url,
//     });

//     setMeta("property", "og:type", "website");
//     setMeta("property", "og:site_name", "Gfornex Technologies");
//     setMeta("property", "og:title", SEO.title);
//     setMeta("property", "og:description", SEO.description);
//     setMeta("property", "og:url", SEO.url);

//     setMeta("name", "twitter:card", "summary");
//     setMeta("name", "twitter:title", SEO.title);
//     setMeta("name", "twitter:description", SEO.description);

//     const schema = setHeadTag(
//       "#gfornex-faq-schema",
//       "script",
//       {
//         id: "gfornex-faq-schema",
//         type: "application/ld+json",
//       },
//     );

//     schema.textContent = JSON.stringify(FAQ_SCHEMA);

//     return () => {
//       schema.remove();
//     };
//   }, []);

//   const filteredQuestions = useMemo(() => {
//     const keyword = search.trim().toLowerCase();

//     return ALL_QUESTIONS.filter((item) => {
//       const matchesCategory =
//         activeCategory === "All questions" ||
//         item.category === activeCategory;

//       const matchesSearch =
//         !keyword ||
//         item.question.toLowerCase().includes(keyword) ||
//         item.answer.toLowerCase().includes(keyword) ||
//         item.category.toLowerCase().includes(keyword);

//       return matchesCategory && matchesSearch;
//     });
//   }, [activeCategory, search]);

//   const groupedQuestions = useMemo(() => {
//     return FAQ_DATA.map((group) => ({
//       ...group,
//       questions: filteredQuestions.filter(
//         (item) => item.category === group.category,
//       ),
//     })).filter((group) => group.questions.length > 0);
//   }, [filteredQuestions]);

//   const categories = [
//     {
//       category: "All questions",
//       icon: LayoutGrid,
//       count: ALL_QUESTIONS.length,
//     },
//     ...FAQ_DATA.map((group) => ({
//       category: group.category,
//       icon: group.icon,
//       count: group.questions.length,
//     })),
//   ];

//   const selectCategory = (category) => {
//     setActiveCategory(category);
//     setOpenId(null);
//   };

//   const resetFilters = () => {
//     setSearch("");
//     setActiveCategory("All questions");
//     setOpenId(null);
//   };

//   return (
//     <main className="min-h-screen bg-[#f5f6f8] text-brand-950">
//       <section className="relative overflow-hidden border-b border-brand-100 bg-white px-5 pb-8 pt-28 sm:px-8 sm:pb-10 sm:pt-32">
//         <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-brand-100/50 blur-[100px]" />

//         <div className="container-width relative">
//           <motion.div
//             initial={{ opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
//               <span className="h-2 w-2 rounded-full bg-brand-500" />
//               Gfornex Technologies · Help Center
//             </div>

//             <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-center">
//               <div>
//                 <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-950 sm:text-4xl lg:text-5xl">
//                   Frequently asked{" "}
//                   <span className="text-brand-500">
//                     questions.
//                   </span>
//                 </h1>

//                 <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
//                   Find answers about website development,
//                   SEO, digital marketing, software solutions,
//                   project pricing and ongoing support.
//                 </p>
//               </div>

//               <div className="flex w-fit shrink-0 items-center gap-3 rounded-xl border border-brand-100 bg-brand-50 px-4 py-3">
//                 <div className="grid h-11 w-11 place-items-center rounded-lg bg-white text-brand-600">
//                   <CircleHelp size={23} />
//                 </div>

//                 <div>
//                   <p className="text-xs text-slate-500">
//                     Helpful answers
//                   </p>

//                   <p className="font-heading text-2xl font-bold text-brand-950">
//                     {ALL_QUESTIONS.length}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="relative mt-6 max-w-2xl">
//               <Search
//                 size={20}
//                 className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-500"
//               />

//               <input
//                 type="search"
//                 aria-label="Search frequently asked questions"
//                 placeholder="Search your questions..."
//                 value={search}
//                 onChange={(e) => {
//                   setSearch(e.target.value);
//                   setOpenId(null);
//                 }}
//                 className="w-full rounded-xl border border-brand-100 bg-[#f8f9fb] py-3.5 pl-12 pr-12 text-sm text-brand-950 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100"
//               />

//               {search && (
//                 <button
//                   type="button"
//                   aria-label="Clear search"
//                   onClick={() => setSearch("")}
//                   className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-brand-600"
//                 >
//                   <X size={18} />
//                 </button>
//               )}
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       <section className="px-5 py-8 sm:px-8 sm:py-10">
//         <div className="container-width">
//           <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
//             <aside className="lg:sticky lg:top-28">
//               <div className="hidden rounded-2xl border border-brand-100 bg-white p-3 lg:block">
//                 <p className="px-3 pb-3 pt-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
//                   Browse categories
//                 </p>

//                 <nav
//                   aria-label="FAQ categories"
//                   className="grid gap-1"
//                 >
//                   {categories.map((item) => {
//                     const Icon = item.icon;
//                     const active =
//                       activeCategory === item.category;

//                     return (
//                       <button
//                         key={item.category}
//                         type="button"
//                         aria-pressed={active}
//                         onClick={() =>
//                           selectCategory(item.category)
//                         }
//                         className={`relative flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition-all duration-200 ${
//                           active
//                             ? "bg-brand-50 text-brand-700"
//                             : "text-slate-600 hover:bg-slate-50 hover:text-brand-600"
//                         }`}
//                       >
//                         {active && (
//                           <motion.span
//                             layoutId="faq-active-category"
//                             className="absolute bottom-2 left-0 top-2 w-[3px] rounded-full bg-brand-500"
//                           />
//                         )}

//                         <Icon
//                           size={17}
//                           strokeWidth={1.8}
//                           className="shrink-0"
//                         />

//                         <span className="flex-1">
//                           {item.category}
//                         </span>

//                         <span
//                           className={`text-xs ${
//                             active
//                               ? "text-brand-600"
//                               : "text-slate-400"
//                           }`}
//                         >
//                           {item.count}
//                         </span>
//                       </button>
//                     );
//                   })}
//                 </nav>
//               </div>

//               <div className="lg:hidden">
//                 <label
//                   htmlFor="faq-category"
//                   className="mb-2 block text-xs font-semibold text-slate-500"
//                 >
//                   Browse categories
//                 </label>

//                 <select
//                   id="faq-category"
//                   value={activeCategory}
//                   onChange={(e) =>
//                     selectCategory(e.target.value)
//                   }
//                   className="w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm font-semibold text-brand-950 outline-none focus:border-brand-400"
//                 >
//                   {categories.map((item) => (
//                     <option
//                       key={item.category}
//                       value={item.category}
//                     >
//                       {item.category} ({item.count})
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="mt-4 hidden overflow-hidden rounded-2xl bg-brand-950 p-5 text-white lg:block">
//                 <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-brand-400">
//                   <MessageCircle size={21} />
//                 </div>

//                 <h2 className="mt-4 font-heading text-lg font-bold">
//                   Need more help?
//                 </h2>

//                 <p className="mt-2 text-xs leading-6 text-white/60">
//                   Have a specific question about your project?
//                   Let's discuss your requirements.
//                 </p>

//                 <Link
//                   to="/contact"
//                   className="mt-4 flex items-center justify-between rounded-lg bg-brand-500 px-4 py-3 text-xs font-bold text-white transition hover:bg-brand-600"
//                 >
//                   Contact our team
//                   <ArrowUpRight size={16} />
//                 </Link>
//               </div>
//             </aside>

//             <div className="min-w-0">
//               <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
//                 <div>
//                   <h2 className="font-heading text-2xl font-bold tracking-tight text-brand-950 sm:text-3xl">
//                     {activeCategory === "All questions"
//                       ? "Explore our FAQs"
//                       : activeCategory}
//                   </h2>

//                   <p
//                     aria-live="polite"
//                     className="mt-1 text-sm text-slate-500"
//                   >
//                     {filteredQuestions.length}{" "}
//                     {filteredQuestions.length === 1
//                       ? "question"
//                       : "questions"}{" "}
//                     available
//                   </p>
//                 </div>

//                 {(search ||
//                   activeCategory !== "All questions") && (
//                   <button
//                     type="button"
//                     onClick={resetFilters}
//                     className="inline-flex items-center gap-1.5 rounded-lg border border-brand-100 bg-white px-3 py-2 text-xs font-semibold text-brand-600 transition hover:bg-brand-50"
//                   >
//                     <X size={14} />
//                     Clear filters
//                   </button>
//                 )}
//               </div>

//               {filteredQuestions.length === 0 ? (
//                 <div className="rounded-2xl border border-brand-100 bg-white px-6 py-12 text-center">
//                   <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-brand-50 text-brand-500">
//                     <Search size={25} />
//                   </div>

//                   <h3 className="mt-4 font-heading text-xl font-bold text-brand-950">
//                     No matching questions
//                   </h3>

//                   <p className="mt-2 text-sm text-slate-500">
//                     Try a different keyword or browse another
//                     category.
//                   </p>

//                   <button
//                     type="button"
//                     onClick={resetFilters}
//                     className="mt-5 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
//                   >
//                     View all questions
//                   </button>
//                 </div>
//               ) : (
//                 <div className="grid gap-8">
//                   {groupedQuestions.map((group) => {
//                     const GroupIcon = group.icon;

//                     return (
//                       <section
//                         key={group.category}
//                         className="min-w-0"
//                       >
//                         {activeCategory === "All questions" && (
//                           <div className="mb-3 flex items-center gap-3">
//                             <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-brand-100 bg-white text-brand-600">
//                               <GroupIcon size={18} />
//                             </span>

//                             <h3 className="font-heading text-lg font-bold text-brand-950">
//                               {group.category}
//                             </h3>

//                             <span className="text-xs text-slate-400">
//                               ({group.questions.length})
//                             </span>
//                           </div>
//                         )}

//                         <div className="grid gap-2.5">
//                           {group.questions.map((item) => {
//                             const isOpen =
//                               openId === item.id;

//                             const questionId =
//                               `faq-question-${item.id}`;

//                             const answerId =
//                               `faq-answer-${item.id}`;

//                             return (
//                               <article
//                                 key={item.id}
//                                 className={`overflow-hidden rounded-xl border bg-white transition-colors duration-300 ${
//                                   isOpen
//                                     ? "border-brand-300 shadow-sm"
//                                     : "border-brand-100 hover:border-brand-200"
//                                 }`}
//                               >
//                                 <h4>
//                                   <button
//                                     id={questionId}
//                                     type="button"
//                                     aria-expanded={isOpen}
//                                     aria-controls={answerId}
//                                     onClick={() =>
//                                       setOpenId(
//                                         isOpen
//                                           ? null
//                                           : item.id,
//                                       )
//                                     }
//                                     className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
//                                   >
//                                     <span
//                                       className={`text-sm font-semibold leading-6 transition-colors sm:text-[15px] ${
//                                         isOpen
//                                           ? "text-brand-600"
//                                           : "text-brand-950"
//                                       }`}
//                                     >
//                                       {item.question}
//                                     </span>

//                                     <span
//                                       className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors duration-300 ${
//                                         isOpen
//                                           ? "bg-brand-600 text-white"
//                                           : "bg-brand-50 text-brand-600"
//                                       }`}
//                                     >
//                                       {isOpen ? (
//                                         <Minus size={17} />
//                                       ) : (
//                                         <Plus size={17} />
//                                       )}
//                                     </span>
//                                   </button>
//                                 </h4>

//                                 <motion.div
//                                   id={answerId}
//                                   aria-labelledby={questionId}
//                                   aria-hidden={!isOpen}
//                                   initial={false}
//                                   animate={{
//                                     height: isOpen
//                                       ? "auto"
//                                       : 0,
//                                     opacity: isOpen ? 1 : 0,
//                                   }}
//                                   transition={{
//                                     duration: 0.25,
//                                     ease: "easeInOut",
//                                   }}
//                                   className="overflow-hidden"
//                                 >
//                                   <div className="mx-4 border-t border-slate-100 pb-5 pt-4 sm:mx-5">
//                                     <p className="text-sm leading-7 text-slate-600">
//                                       {item.answer}
//                                     </p>
//                                   </div>
//                                 </motion.div>
//                               </article>
//                             );
//                           })}
//                         </div>
//                       </section>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="px-5 pb-10 sm:px-8 sm:pb-14">
//         <div className="container-width">
//           <div className="relative overflow-hidden rounded-2xl bg-brand-950 px-6 py-8 text-white sm:px-10 sm:py-10">
//             <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-brand-500/20 blur-[90px]" />

//             <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
//               <div>
//                 <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-400">
//                   <MessageCircle size={16} />
//                   Let's connect
//                 </div>

//                 <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
//                   Still have questions?
//                 </h2>

//                 <p className="mt-2 max-w-xl text-sm leading-7 text-white/60">
//                   Talk to Gfornex Technologies about your
//                   website, SEO, digital marketing or custom
//                   software requirements.
//                 </p>
//               </div>

//               <Link
//                 to="/contact"
//                 className="inline-flex w-fit shrink-0 items-center justify-center gap-3 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600"
//               >
//                 Contact our team
//                 <ArrowUpRight size={18} />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  Search,
  Plus,
  Minus,
  ArrowUpRight,
  Globe,
  Code2,
  Smartphone,
  Megaphone,
  ChartNoAxesCombined,
  Wallet,
  ShieldCheck,
  Headphones,
  LayoutGrid,
  MessageCircle,
  CircleHelp,
  X,
} from "lucide-react";

const SEO = {
  title: "Website, SEO & AI Search FAQs | Gfornex Technologies",
  description:
    "Find practical answers from Gfornex Technologies in Madurai about website development, local SEO, AI search, digital marketing, software and project costs.",
  url: "https://gfornex.com/faq",
};

const FAQ_DATA = [
  {
    category: "Website Development",
    icon: Globe,
    questions: [
      {
        question: "What kind of website should a small business in Madurai build first?",
        answer:
          "Start with a responsive business website that explains what you sell, whom you serve and how customers can contact you. A useful first version includes service pages, business details, enquiry options and testimonials you can verify. Add online payments or customer accounts only when the business needs them.",
      },
      {
        question: "Is a website necessary if my business already gets enquiries through WhatsApp and Instagram?",
        answer:
          "A website gives customers a central place to check your services, products and contact details before messaging you. Instagram can introduce your brand and WhatsApp can support enquiries; a website connects those channels and makes your business easier to discover through search.",
      },
      {
        question: "Should a Madurai wholesaler choose a product catalogue or a full e-commerce website?",
        answer:
          "A product catalogue is usually a better starting point when orders depend on quantity, availability, dealer pricing or delivery arrangements. Full e-commerce makes more sense when prices and stock can be maintained online and customers can complete purchases without manual quotations.",
      },
      {
        question: "Can Gfornex redesign a website without losing its existing Google visibility?",
        answer:
          "A redesign should preserve important URLs and useful content, or use permanent redirects when URLs change. Audit existing indexed pages before launch, check metadata and internal links, and monitor indexing afterwards. These steps reduce migration risk, but no redesign can guarantee unchanged rankings.",
      },
      {
        question: "What information does Gfornex need to estimate a website development project?",
        answer:
          "Share your business type, target customers, required pages, product or service list, branding assets, domain details and any features such as payment, booking or enquiry forms. This allows the team to define a realistic scope, identify dependencies and prepare a project quotation.",
      },
      {
        question: "How can I tell whether a new business website is ready to launch?",
        answer:
          "Test key customer journeys on phones and desktops, verify contact and enquiry forms, check page titles and URLs, confirm HTTPS and backups, and review content with the business owner. Launch readiness also includes confirming analytics, hosting access and responsibility for future updates.",
      },
    ],
  },
  {
    category: "SEO Services",
    icon: ChartNoAxesCombined,
    questions: [
      {
        question: "How can a business in Madurai appear for local searches without repeating Madurai in every heading?",
        answer:
          "Use location naturally on relevant service pages, contact information and genuine project examples. Keep business details consistent with your Google Business Profile and explain the services you actually offer. Repeating a city name across every heading adds little value to customers.",
      },
      {
        question: "Should a business create separate pages for each service it offers?",
        answer:
          "Separate pages are useful when each service addresses a distinct customer need and has enough original information. For example, website development and local SEO need different explanations, examples and calls to action. Avoid creating thin pages that repeat the same text with different city names.",
      },
      {
        question: "Why is my website live but not appearing in Google search results?",
        answer:
          "A live website is not necessarily indexed. Check whether Google can access its pages, whether robots rules or noindex directives restrict discovery, and whether canonical URLs and sitemap entries are correct. Search Console can help diagnose indexing issues, but indexing is not guaranteed.",
      },
      {
        question: "Can a new brand compete with established digital marketing companies in Madurai?",
        answer:
          "A new brand can build visibility by answering specific customer needs, showcasing genuine local projects and publishing useful service information. Start with narrowly focused searches related to real offerings, rather than expecting broad competitive keywords to rank immediately. Measure progress using impressions, relevant clicks and enquiries.",
      },
      {
        question: "How does Gfornex approach SEO for a wholesale or distribution business?",
        answer:
          "A useful wholesale SEO plan connects product categories with customer search intent, location, service area and enquiry options. The Gfornex portfolio includes a Thirupathi Agencies project demonstrating business website and local search work for an FMCG distributor. Search visibility varies over time; a past screenshot is not a promise of future rankings.",
      },
      {
        question: "Which SEO metrics matter most when a business wants enquiries instead of traffic?",
        answer:
          "Track relevant organic visits, enquiry form submissions, qualified calls or messages, and the pages that lead to those actions. Search impressions and clicks help explain visibility, but a campaign should ultimately be evaluated against the business goal rather than rankings alone.",
      },
      {
        question: "How soon can a business expect SEO improvements after fixing its website?",
        answer:
          "Technical fixes can help search engines process pages more effectively, but meaningful search visibility may take weeks or months. The timeline depends on crawling, competition, existing content and the scope of improvements. Agree on milestones rather than a guaranteed ranking date.",
      },
    ],
  },
  {
    category: "AI Search & GEO",
    icon: Search,
    questions: [
      {
        question: "What is generative engine optimization (GEO) for a small business?",
        answer:
          "Generative engine optimization is an approach to making trustworthy business information useful and discoverable in AI-powered search experiences. It complements SEO through clear answers, original examples, consistent business information and accessible web pages. GEO does not guarantee that an AI answer will mention a particular company.",
      },
      {
        question: "Can FAQ content help a business appear in Google AI Overviews or ChatGPT Search?",
        answer:
          "Well-written FAQs can help readers understand a business and may provide useful material for search systems to retrieve. Answers should directly address genuine questions, include relevant context and avoid unsupported claims. AI platforms choose their own sources, so an FAQ or structured data alone cannot guarantee visibility.",
      },
      {
        question: "How should a local business describe itself so AI search can understand what it does?",
        answer:
          "State the business name, actual location or service area, services, customer types and contact options consistently. Include concrete evidence such as completed projects, product categories or documented business processes. Make this information available as readable text rather than only in images, carousels or videos.",
      },
      {
        question: "What kind of website content is more useful than generic AI-written articles?",
        answer:
          "First-hand project explanations, original screenshots with context, real customer questions, documented results and service-specific decision guides are useful because they add information that generic summaries lack. Verify each factual claim and keep business details up to date before publishing.",
      },
      {
        question: "Does a website need a special AI keyword tag or FAQ schema to appear in AI search?",
        answer:
          "No special keyword tag guarantees inclusion in AI search. Standard SEO foundations, readable content and accurate structured data are more practical starting points. FAQ markup can describe the questions already present on a page, but it is not a promise of ranking or citation.",
      },
      {
        question: "How can I measure whether an AI-powered search strategy is helping my business?",
        answer:
          "Compare relevant referral visits, organic landing-page performance and qualified enquiries over time. Record genuinely observed AI mentions with their query and date, because answers can vary by platform and session. Treat those observations as supporting evidence rather than a reliable rank-tracking system.",
      },
    ],
  },
  {
    category: "Digital Marketing",
    icon: Megaphone,
    questions: [
      {
        question: "Should a Madurai business start with Google Ads or Meta Ads?",
        answer:
          "Google Ads can suit customers who are actively searching for a service, while Meta Ads can suit product discovery, local awareness and creative offers. Choose the channel based on purchase intent, customer behaviour and your ability to follow up on leads. Test results instead of assuming one platform is always cheaper.",
      },
      {
        question: "Why do advertising campaigns get clicks but very few qualified enquiries?",
        answer:
          "Clicks may not convert when targeting is too broad, the offer is unclear, the landing page is slow or the enquiry process is difficult. Review search terms, audience settings, page messaging and lead quality together. A campaign should be optimized for meaningful customer actions rather than clicks alone.",
      },
      {
        question: "How can a local shop use Google Business Profile alongside its website?",
        answer:
          "Keep the profile accurate with business hours, category, service information, contact details and genuine photos. Use the website to explain products, services and customer questions in more depth. Both should show consistent details so nearby customers can confidently enquire or visit.",
      },
      {
        question: "Can digital marketing work before a business has an e-commerce website?",
        answer:
          "Yes, campaigns can direct customers to a suitable enquiry form, phone number or messaging channel when online checkout is not needed. Define how enquiries will be answered, measured and converted into orders before increasing the advertising budget.",
      },
      {
        question: "What should I prepare before spending money on a lead generation campaign?",
        answer:
          "Prepare an identifiable audience, a clear offer, a suitable landing page or enquiry destination, tracking and a plan for responding to leads. Separate advertising spend from management and creative costs, and review qualified enquiries before increasing the budget.",
      },
    ],
  },
  {
    category: "Software Development",
    icon: Code2,
    questions: [
      {
        question: "When should a small business replace Excel with custom business software?",
        answer:
          "Consider custom software when several people need reliable access to shared data, repetitive work causes frequent errors or the existing spreadsheet cannot support operational workflows. Define required reports, user permissions and processes before deciding whether custom software or an existing tool is a better fit.",
      },
      {
        question: "Can Gfornex build one dashboard for billing, inventory and customer records?",
        answer:
          "A connected dashboard is technically possible when the required workflows and data sources are defined. Billing, inventory and customer management can share a database with appropriate permissions and audit capabilities. The exact features and integration effort must be confirmed during project discovery.",
      },
      {
        question: "Can separate websites and applications share a single backend?",
        answer:
          "Yes, multiple frontends can use a shared backend through documented APIs if authentication, access control, domain configuration and data separation are designed correctly. This approach can reduce duplicated business logic, but each application must be tested for its own security and functional requirements.",
      },
      {
        question: "How do I decide between an off-the-shelf CRM and custom CRM software?",
        answer:
          "Choose a ready-made CRM when your workflow fits its existing features and subscription costs are acceptable. Custom CRM software may be worth considering when unique approval processes, integrations or data requirements are central to operations. Compare implementation, ongoing support and migration effort.",
      },
      {
        question: "What is the safest way to add automation to an existing business workflow?",
        answer:
          "Document the current workflow, identify repetitive steps and start with one well-defined task. Add permission checks, error handling and a manual fallback before automating more complex processes. Measure whether the change actually reduces workload without introducing new errors.",
      },
    ],
  },
  {
    category: "Mobile App Development",
    icon: Smartphone,
    questions: [
      {
        question: "Does a local business need a mobile app or is a mobile-friendly website enough?",
        answer:
          "A responsive website is often sufficient for customers who primarily discover services, view products and submit enquiries. An app may be worthwhile when repeat customers need frequent access, saved preferences, notifications or device-specific features. Choose according to observed customer needs.",
      },
      {
        question: "Can a website and mobile app share customer accounts and inventory?",
        answer:
          "Yes, both can connect to the same backend through authenticated APIs. Shared data can help maintain consistent accounts, orders and inventory when updates and permissions are handled correctly. Planning the data model early makes this integration easier.",
      },
      {
        question: "What should be included in the first version of a business mobile app?",
        answer:
          "Prioritize the main customer journey, such as product browsing, booking or managing an existing account. Add only the screens and integrations needed for that task, then test with actual users. Features such as loyalty rewards or advanced analytics can be evaluated after launch.",
      },
      {
        question: "How should a business choose between native and cross-platform mobile development?",
        answer:
          "A shared codebase can be useful when the app needs consistent features across platforms. Native development may be preferable for specialized device functionality or demanding platform-specific experiences. Compare feature needs, budget, maintenance effort and supported devices before choosing.",
      },
      {
        question: "What affects the timeline for developing and launching a mobile app?",
        answer:
          "The number of screens, backend complexity, design approvals, integrations, testing and distribution requirements all affect the schedule. A clearly defined feature list and acceptance criteria make estimates more meaningful than a fixed timeline without a project scope.",
      },
    ],
  },
  {
    category: "Pricing & Payments",
    icon: Wallet,
    questions: [
      {
        question: "How much does a professional website cost for a business in Madurai?",
        answer:
          "There is no single standard price for every website. The number of pages, design, product catalogue, integrations, content and administrative features determine the scope. Share your requirements with Gfornex Technologies for a project-specific quotation rather than relying on an unverified fixed price.",
      },
      {
        question: "What should a website development quotation include before I approve it?",
        answer:
          "A complete quotation should identify included pages and functionality, content responsibilities, project milestones, revisions, third-party costs, hosting arrangements and handover terms. Clarify anything excluded so the final cost is not driven by misunderstood requirements.",
      },
      {
        question: "Are SEO management fees and Google or Meta advertising budgets the same thing?",
        answer:
          "No. SEO management fees cover agreed optimization work, while advertising budgets are amounts allocated to paid campaigns. Marketing management fees and creative production may also be separate. Ask for a clear breakdown of service fees, platform spend and reporting.",
      },
      {
        question: "How can I plan a digital project when the initial budget is limited?",
        answer:
          "Prioritize features that support essential business outcomes, such as enquiries or product discovery. Scope a useful first release and list optional features separately for future phases. This avoids committing to expensive functionality before its value has been established.",
      },
      {
        question: "Who controls the domain, source code and business accounts after a project ends?",
        answer:
          "Ownership and transfer rights depend on the signed agreement and applicable third-party licences. Before starting, confirm access to domain registration, hosting, analytics, advertising accounts, source code and data exports. Record the responsibilities and handover requirements in writing.",
      },
    ],
  },
  {
    category: "Hosting & Security",
    icon: ShieldCheck,
    questions: [
      {
        question: "What type of hosting is suitable for a website that may later become an online store?",
        answer:
          "Select hosting based on the current application's storage, traffic, backend and security needs, while leaving a practical upgrade path. A static website and an online store have different requirements. Review database, backup and payment integration needs before expanding.",
      },
      {
        question: "What happens to customer data if a website or server fails?",
        answer:
          "Recovery depends on whether recent backups exist and can be restored successfully. Plan automated backups, retention, separate storage and tested recovery procedures according to the business's tolerance for downtime and data loss.",
      },
      {
        question: "What security checks should be completed before accepting online customer enquiries?",
        answer:
          "Use HTTPS, validate submitted information, restrict access to administrative functions and avoid collecting data that is not needed. Test form handling, spam controls, backup recovery and error messages, and keep software dependencies maintained.",
      },
      {
        question: "Can a business change its hosting provider without changing its domain name?",
        answer:
          "Yes. A domain can typically point to a new hosting provider by updating the appropriate DNS settings. Plan the move carefully, including application files, databases, email records, HTTPS and redirects, and verify the new setup before retiring the old service.",
      },
    ],
  },
  {
    category: "Support & Maintenance",
    icon: Headphones,
    questions: [
      {
        question: "What should a business check during the first month after launching a website?",
        answer:
          "Review enquiry forms, mobile usability, analytics, search indexing, broken links, real customer feedback and any operational errors. Compare these findings with the launch goals and prioritize fixes that help users complete important tasks.",
      },
      {
        question: "How should I request new website features after a project goes live?",
        answer:
          "Describe the new business need, the people who will use it and what should happen when they complete the task. Share examples and any integration requirements. The development team can then assess the effect on the existing system and estimate the additional work.",
      },
      {
        question: "What should be included in an ongoing website maintenance plan?",
        answer:
          "A suitable plan covers agreed software updates, backups, security checks, uptime or performance monitoring and a process for reporting problems. Clarify response expectations, exclusions and how additional feature development will be charged.",
      },
      {
        question: "How do I start a web development or digital marketing project with Gfornex Technologies?",
        answer:
          "Use the Gfornex contact page to explain your business, goals, current website or marketing activity, required features and preferred timeline. If you already have analytics or search performance information, include it so the project discussion can focus on your actual needs.",
      },
      {
        question: "Where can I review real work before choosing Gfornex Technologies?",
        answer:
          "The Gfornex portfolio page presents selected website projects and local search work, including the Thirupathi Agencies example. Review the project scope, screenshots and service details alongside your own requirements. Historical search results should be evaluated in their original context.",
      },
    ],
  },
];

const ALL_QUESTIONS = FAQ_DATA.flatMap((group, groupIndex) =>
  group.questions.map((item, questionIndex) => ({
    ...item,
    category: group.category,
    id: `${groupIndex}-${questionIndex}`,
  })),
);

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ALL_QUESTIONS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

function setHeadTag(selector, tagName, attributes) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement(tagName);
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });

  return element;
}

function setMeta(attribute, key, content) {
  return setHeadTag(
    `meta[${attribute}="${key}"]`,
    "meta",
    {
      [attribute]: key,
      content,
    },
  );
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("All questions");
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    document.title = SEO.title;

    setMeta("name", "description", SEO.description);
    setMeta(
      "name",
      "robots",
      "index, follow, max-image-preview:large",
    );

    setHeadTag('link[rel="canonical"]', "link", {
      rel: "canonical",
      href: SEO.url,
    });

    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "Gfornex Technologies");
    setMeta("property", "og:title", SEO.title);
    setMeta("property", "og:description", SEO.description);
    setMeta("property", "og:url", SEO.url);

    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", SEO.title);
    setMeta("name", "twitter:description", SEO.description);

    const schema = setHeadTag(
      "#gfornex-faq-schema",
      "script",
      {
        id: "gfornex-faq-schema",
        type: "application/ld+json",
      },
    );

    schema.textContent = JSON.stringify(FAQ_SCHEMA);

    return () => {
      schema.remove();
    };
  }, []);

  const filteredQuestions = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return ALL_QUESTIONS.filter((item) => {
      const matchesCategory =
        activeCategory === "All questions" ||
        item.category === activeCategory;

      const matchesSearch =
        !keyword ||
        item.question.toLowerCase().includes(keyword) ||
        item.answer.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const groupedQuestions = useMemo(() => {
    return FAQ_DATA.map((group) => ({
      ...group,
      questions: filteredQuestions.filter(
        (item) => item.category === group.category,
      ),
    })).filter((group) => group.questions.length > 0);
  }, [filteredQuestions]);

  const categories = [
    {
      category: "All questions",
      icon: LayoutGrid,
      count: ALL_QUESTIONS.length,
    },
    ...FAQ_DATA.map((group) => ({
      category: group.category,
      icon: group.icon,
      count: group.questions.length,
    })),
  ];

  const selectCategory = (category) => {
    setActiveCategory(category);
    setOpenId(null);
  };

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("All questions");
    setOpenId(null);
  };

  return (
    <main className="min-h-screen bg-[#f5f6f8] text-brand-950">
      <section className="relative overflow-hidden border-b border-brand-100 bg-white px-5 pb-8 pt-28 sm:px-8 sm:pb-10 sm:pt-32">
        <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-brand-100/50 blur-[100px]" />

        <div className="container-width relative">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
              <span className="h-2 w-2 rounded-full bg-brand-500" />
              Gfornex Technologies · Help Center
            </div>

            <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-950 sm:text-4xl lg:text-5xl">
                  Frequently asked{" "}
                  <span className="text-brand-500">
                    questions.
                  </span>
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                  Practical answers for businesses about website development,
                  local SEO, AI search, digital marketing, software,
                  project costs and ongoing support.
                </p>
              </div>

              <div className="flex w-fit shrink-0 items-center gap-3 rounded-xl border border-brand-100 bg-brand-50 px-4 py-3">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-white text-brand-600">
                  <CircleHelp size={23} />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Helpful answers
                  </p>

                  <p className="font-heading text-2xl font-bold text-brand-950">
                    {ALL_QUESTIONS.length}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-6 max-w-2xl">
              <Search
                size={20}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-500"
              />

              <input
                type="search"
                aria-label="Search frequently asked questions"
                placeholder="Search your questions..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setOpenId(null);
                }}
                className="w-full rounded-xl border border-brand-100 bg-[#f8f9fb] py-3.5 pl-12 pr-12 text-sm text-brand-950 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100"
              />

              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-brand-600"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8 sm:py-10">
        <div className="container-width">
          <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="lg:sticky lg:top-28">
              <div className="hidden rounded-2xl border border-brand-100 bg-white p-3 lg:block">
                <p className="px-3 pb-3 pt-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Browse categories
                </p>

                <nav
                  aria-label="FAQ categories"
                  className="grid gap-1"
                >
                  {categories.map((item) => {
                    const Icon = item.icon;
                    const active =
                      activeCategory === item.category;

                    return (
                      <button
                        key={item.category}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          selectCategory(item.category)
                        }
                        className={`relative flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition-all duration-200 ${
                          active
                            ? "bg-brand-50 text-brand-700"
                            : "text-slate-600 hover:bg-slate-50 hover:text-brand-600"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="faq-active-category"
                            className="absolute bottom-2 left-0 top-2 w-[3px] rounded-full bg-brand-500"
                          />
                        )}

                        <Icon
                          size={17}
                          strokeWidth={1.8}
                          className="shrink-0"
                        />

                        <span className="flex-1">
                          {item.category}
                        </span>

                        <span
                          className={`text-xs ${
                            active
                              ? "text-brand-600"
                              : "text-slate-400"
                          }`}
                        >
                          {item.count}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="lg:hidden">
                <label
                  htmlFor="faq-category"
                  className="mb-2 block text-xs font-semibold text-slate-500"
                >
                  Browse categories
                </label>

                <select
                  id="faq-category"
                  value={activeCategory}
                  onChange={(e) =>
                    selectCategory(e.target.value)
                  }
                  className="w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm font-semibold text-brand-950 outline-none focus:border-brand-400"
                >
                  {categories.map((item) => (
                    <option
                      key={item.category}
                      value={item.category}
                    >
                      {item.category} ({item.count})
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4 hidden overflow-hidden rounded-2xl bg-brand-950 p-5 text-white lg:block">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-brand-400">
                  <MessageCircle size={21} />
                </div>

                <h2 className="mt-4 font-heading text-lg font-bold">
                  Need more help?
                </h2>

                <p className="mt-2 text-xs leading-6 text-white/60">
                  Have a specific question about your project?
                  Let's discuss your requirements.
                </p>

                <Link
                  to="/contact"
                  className="mt-4 flex items-center justify-between rounded-lg bg-brand-500 px-4 py-3 text-xs font-bold text-white transition hover:bg-brand-600"
                >
                  Contact our team
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </aside>

            <div className="min-w-0">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-2xl font-bold tracking-tight text-brand-950 sm:text-3xl">
                    {activeCategory === "All questions"
                      ? "Explore our FAQs"
                      : activeCategory}
                  </h2>

                  <p
                    aria-live="polite"
                    className="mt-1 text-sm text-slate-500"
                  >
                    {filteredQuestions.length}{" "}
                    {filteredQuestions.length === 1
                      ? "question"
                      : "questions"}{" "}
                    available
                  </p>
                </div>

                {(search ||
                  activeCategory !== "All questions") && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-100 bg-white px-3 py-2 text-xs font-semibold text-brand-600 transition hover:bg-brand-50"
                  >
                    <X size={14} />
                    Clear filters
                  </button>
                )}
              </div>

              {filteredQuestions.length === 0 ? (
                <div className="rounded-2xl border border-brand-100 bg-white px-6 py-12 text-center">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-brand-50 text-brand-500">
                    <Search size={25} />
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-bold text-brand-950">
                    No matching questions
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Try a different keyword or browse another
                    category.
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
                  >
                    View all questions
                  </button>
                </div>
              ) : (
                <div className="grid gap-8">
                  {groupedQuestions.map((group) => {
                    const GroupIcon = group.icon;

                    return (
                      <section
                        key={group.category}
                        className="min-w-0"
                      >
                        {activeCategory === "All questions" && (
                          <div className="mb-3 flex items-center gap-3">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-brand-100 bg-white text-brand-600">
                              <GroupIcon size={18} />
                            </span>

                            <h3 className="font-heading text-lg font-bold text-brand-950">
                              {group.category}
                            </h3>

                            <span className="text-xs text-slate-400">
                              ({group.questions.length})
                            </span>
                          </div>
                        )}

                        <div className="grid gap-2.5">
                          {group.questions.map((item) => {
                            const isOpen =
                              openId === item.id;

                            const questionId =
                              `faq-question-${item.id}`;

                            const answerId =
                              `faq-answer-${item.id}`;

                            return (
                              <article
                                key={item.id}
                                className={`overflow-hidden rounded-xl border bg-white transition-colors duration-300 ${
                                  isOpen
                                    ? "border-brand-300 shadow-sm"
                                    : "border-brand-100 hover:border-brand-200"
                                }`}
                              >
                                <h4>
                                  <button
                                    id={questionId}
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={answerId}
                                    onClick={() =>
                                      setOpenId(
                                        isOpen
                                          ? null
                                          : item.id,
                                      )
                                    }
                                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
                                  >
                                    <span
                                      className={`text-sm font-semibold leading-6 transition-colors sm:text-[15px] ${
                                        isOpen
                                          ? "text-brand-600"
                                          : "text-brand-950"
                                      }`}
                                    >
                                      {item.question}
                                    </span>

                                    <span
                                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors duration-300 ${
                                        isOpen
                                          ? "bg-brand-600 text-white"
                                          : "bg-brand-50 text-brand-600"
                                      }`}
                                    >
                                      {isOpen ? (
                                        <Minus size={17} />
                                      ) : (
                                        <Plus size={17} />
                                      )}
                                    </span>
                                  </button>
                                </h4>

                                <motion.div
                                  id={answerId}
                                  aria-labelledby={questionId}
                                  aria-hidden={!isOpen}
                                  initial={false}
                                  animate={{
                                    height: isOpen
                                      ? "auto"
                                      : 0,
                                    opacity: isOpen ? 1 : 0,
                                  }}
                                  transition={{
                                    duration: 0.25,
                                    ease: "easeInOut",
                                  }}
                                  className="overflow-hidden"
                                >
                                  <div className="mx-4 border-t border-slate-100 pb-5 pt-4 sm:mx-5">
                                    <p className="text-sm leading-7 text-slate-600">
                                      {item.answer}
                                    </p>
                                  </div>
                                </motion.div>
                              </article>
                            );
                          })}
                        </div>
                      </section>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-10 sm:px-8 sm:pb-14">
        <div className="container-width">
          <div className="relative overflow-hidden rounded-2xl bg-brand-950 px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-brand-500/20 blur-[90px]" />

            <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-400">
                  <MessageCircle size={16} />
                  Let's connect
                </div>

                <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                  Still have questions?
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-7 text-white/60">
                  Talk to Gfornex Technologies about your
                  website, SEO, digital marketing or custom
                  software requirements.
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex w-fit shrink-0 items-center justify-center gap-3 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600"
              >
                Contact our team
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}