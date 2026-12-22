
// import { motion } from "framer-motion";
// import { useEffect } from "react";

// import { ArrowUpRight, Search, MapPin, TrendingUp, Globe } from "lucide-react";
// import { PageIntro } from "../components/Shared";

// const thirupathi = {
//   name: "Thirupathi Agencies",
//   category: "FMCG & FOOD DISTRIBUTION",
//   description:
//     "A digital presence for an established FMCG wholesaler and food products distributor in Madurai.",
//   logo:
//     "https://res.cloudinary.com/ypkrlgno/image/upload/v1796869948/ChatGPT_Image_Nov_30_2026_08_08_08_PM.png",
//   website: "https://thirupathiagencies.store/",
//   services: [
//     "Business Website",
//     "Local SEO",
//     "Technical SEO",
//     "Google Business Profile",
//     "Product SEO",
//     "Search Visibility",
//   ],
// };

// const seoResults = [
//   {
//     title: "RKG Ghee Ranking",
//     keyword: "RKG Ghee Wholesale Dealer Madurai",
//     category: "Google Search",
//     image:
//       "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870173/rkg_webiste_ranking.png",
//     icon: Search,
//   },
//   {
//     title: "RKG Ghee Search Result",
//     keyword: "RKG Ghee Wholesale Madurai",
//     category: "Google AI Overview",
//     image:
//       "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870172/rkg_ghee.png",
//     icon: TrendingUp,
//   },
//   {
//     title: "Local Search Visibility",
//     keyword: "FMCG Products Wholesaler in Madurai",
//     category: "Google Local Results",
//     image:
//       "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870171/primary_description_result.png",
//     icon: MapPin,
//   },
//   {
//     title: "MUGI Liquid Search",
//     keyword: "MUGI Liquid Wholesale Madurai",
//     category: "Google AI Overview",
//     image:
//       "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870171/mugi_liquids.png",
//     icon: Search,
//   },
//   {
//     title: "MAS Badam Search",
//     keyword: "MAS Badam Wholesale Distributors Madurai",
//     category: "Google AI Overview",
//     image:
//       "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870170/masbadam.png",
//     icon: TrendingUp,
//   },
//   {
//     title: "Arusuvai Masala Search",
//     keyword: "Arusuvai Masala Wholesale Distributor Madurai",
//     category: "Google AI Overview",
//     image:
//       "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870167/aRUSUVAIMASALA_2.png",
//     icon: Search,
//   },
// ];

// const clients = [
//   {
//     number: "02",
//     name: "MS Paints",
//     category: "PAINTS & COATINGS",
//     description:
//       "A modern digital experience to showcase paint products, services and business offerings.",
//     image:"https://res.cloudinary.com/ypkrlgno/image/upload/v1796870622/logo-CcCWidwj.png",
//     tags: ["Website Design", "Brand Presence", "Responsive UI"],
//   },
//   {
//     number: "03",
//     name: "Dr Pharmacy",
//     category: "PHARMACY & HEALTHCARE",
//     description:
//       "A pharmacy website experience with product discovery and management capabilities.",
//     image:"https://res.cloudinary.com/ypkrlgno/image/upload/v1796870452/Heart_and_Hands_Medical_Care_Logo.png",
//     tags: ["E-commerce", "Product Management", "Admin Panel"],
//   },
//   {
//     number: "04",
//     name: "King Fitness",
//     category: "FITNESS & WELLNESS",
//     description:
//       "A digital platform concept designed to present fitness services and build an online presence.",
//     image:
//       "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
//     tags: ["Website Design", "Fitness Branding", "Responsive UI"],
//   },
// ];

// export default function Portfolio() {
//  useEffect(() => {
//   // Page Title
//   document.title =
//     "Our Portfolio | Website Development & SEO Projects | Gfornex Technologies";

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
//     "Explore Gfornex Technologies portfolio featuring website development, custom software, web applications, UI/UX design and SEO projects. Discover digital solutions and client projects, including Thirupathi Agencies in Madurai.";

//   setMeta("description", description);

//   // Meta Keywords (Google does not use this tag for ranking)
//   setMeta(
//     "keywords",
//     "Gfornex Technologies portfolio, website development projects, web design portfolio, SEO projects Madurai, custom software projects, web application development, UI UX design projects, digital marketing portfolio, Thirupathi Agencies website, website developers Madurai"
//   );

//   // Robots
//   setMeta("robots", "index, follow");

//   // Open Graph
//   setPropertyMeta(
//     "og:title",
//     "Our Portfolio | Website Development & SEO Projects | Gfornex Technologies"
//   );

//   setPropertyMeta("og:description", description);
//   setPropertyMeta("og:type", "website");
//   setPropertyMeta(
//     "og:url",
//     "https://gfornex.com/portfolio"
//   );

//   // Twitter
//   setTwitterMeta("twitter:card", "summary_large_image");
//   setTwitterMeta(
//     "twitter:title",
//     "Our Portfolio | Gfornex Technologies"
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
//     "https://gfornex.com/portfolio"
//   );
// }, []);
//   return (
//     <>
//       <PageIntro
//         eyebrow="Our Clients"
//         title="Building digital experiences for growing businesses."
//         description="Explore our client projects, digital solutions and search visibility work."
//       />

//       <section className="bg-[#F5F7FB] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
//         <div className="mx-auto max-w-7xl">

//           {/* Section Heading */}
//           <div className="mb-12">
//             <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
//               SELECTED PROJECTS
//             </span>

//             <h2 className="mt-4 font-heading text-3xl font-bold text-[#101D38] sm:text-5xl">
//               Our Work. Our Clients.
//             </h2>

//             <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
//               Real projects, practical solutions and digital growth
//               through thoughtful development and SEO.
//             </p>
//           </div>

//           {/* THIRUPATHI AGENCIES FEATURED PROJECT */}
//           <motion.article
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.1 }}
//             transition={{ duration: 0.7 }}
//             className="overflow-hidden rounded-[30px] border border-blue-100 bg-white shadow-[0_20px_60px_rgba(30,64,175,0.07)]"
//           >

//             {/* Brand Header */}
//             <div className="grid items-center gap-8 border-b border-slate-100 p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:p-12">

//               <div>
//                 <span className="rounded-full bg-blue-50 px-4 py-2 text-[10px] font-bold tracking-widest text-blue-700">
//                   {thirupathi.category}
//                 </span>

//                 {/* Original Logo */}
//                 <div className="mt-7 flex h-32 w-48 items-center justify-start">
//                   <img
//                     src={thirupathi.logo}
//                     alt="THIRUPATHI AGENCIES Logo"
//                     className="max-h-full max-w-full object-contain"
//                   />
//                 </div>

//                 <h3 className="mt-5 font-heading text-3xl font-bold text-[#101D38] sm:text-4xl">
//                   {thirupathi.name}
//                 </h3>

//                 <p className="mt-4 max-w-md text-sm leading-8 text-slate-500">
//                   {thirupathi.description}
//                 </p>

//                 <div className="mt-6 flex flex-wrap gap-2">
//                   {thirupathi.services.map((service) => (
//                     <span
//                       key={service}
//                       className="rounded-full border border-blue-100 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700"
//                     >
//                       {service}
//                     </span>
//                   ))}
//                 </div>

//                 <a
//                   href={thirupathi.website}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="mt-8 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#101D38]"
//                 >
//                   Visit Live Website
//                   <ArrowUpRight size={18} />
//                 </a>
//               </div>

//               {/* Project Overview */}
//               <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#EAF3FF] to-white p-6 sm:p-9">
//                 <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-200/50 blur-3xl" />

//                 <div className="relative">
//                   <span className="text-xs font-bold tracking-widest text-blue-600">
//                     PROJECT OVERVIEW
//                   </span>

//                   <h4 className="mt-4 font-heading text-2xl font-bold text-[#101D38] sm:text-3xl">
//                     Digital Presence & Search Visibility
//                   </h4>

//                   <p className="mt-4 text-sm leading-7 text-slate-600">
//                     Website development, product-focused SEO,
//                     local search optimization and Google Business
//                     Profile visibility for an FMCG distributor.
//                   </p>

//                   <div className="mt-8 grid grid-cols-2 gap-3">
//                     {[
//                       { icon: Globe, label: "Website Development" },
//                       { icon: Search, label: "Product SEO" },
//                       { icon: MapPin, label: "Local SEO" },
//                       { icon: TrendingUp, label: "Search Visibility" },
//                     ].map((item) => (
//                       <div
//                         key={item.label}
//                         className="flex items-center gap-3 rounded-xl border border-white bg-white/80 p-3 shadow-sm"
//                       >
//                         <item.icon
//                           size={19}
//                           className="shrink-0 text-blue-600"
//                         />
//                         <span className="text-xs font-semibold text-[#101D38]">
//                           {item.label}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* SEO Case Study Heading */}
//             <div className="px-7 pt-9 sm:px-10 sm:pt-12 lg:px-12">

//               <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
//                 <div>
//                   <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
//                     SEO CASE STUDY
//                   </span>

//                   <h3 className="mt-3 font-heading text-2xl font-bold text-[#101D38] sm:text-3xl">
//                     Google Search Results & SEO Work
//                   </h3>

//                   <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
//                     Search visibility evidence across RKG Ghee,
//                     MUGI, MAS Badam and Arusuvai Masala keywords.
//                   </p>
//                 </div>

//                 <span className="w-fit rounded-full bg-green-50 px-4 py-2 text-xs font-bold text-green-700">
//                   6 SEO Screenshots
//                 </span>
//               </div>

//               {/* SEO Results Gallery */}
//               <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

//                 {seoResults.map((result, index) => (
//                   <motion.a
//                     key={result.title}
//                     href={result.image}
//                     target="_blank"
//                     rel="noreferrer"
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true, amount: 0.1 }}
//                     transition={{
//                       duration: 0.5,
//                       delay: index * 0.06,
//                     }}
//                     className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
//                   >
//                     {/* Screenshot */}
//                     <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
//                       <img
//                         src={result.image}
//                         alt={`${result.title} - ${result.keyword}`}
//                         loading="lazy"
//                         className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
//                       />

//                       <div className="absolute inset-0 bg-[#101D38]/0 transition group-hover:bg-[#101D38]/10" />

//                       <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-blue-600 shadow-md">
//                         <ArrowUpRight size={17} />
//                       </span>
//                     </div>

//                     {/* Screenshot Details */}
//                     <div className="p-5">
//                       <div className="flex items-center gap-2">
//                         <result.icon size={15} className="text-blue-600" />

//                         <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
//                           {result.category}
//                         </span>
//                       </div>

//                       <h4 className="mt-3 font-heading text-lg font-bold text-[#101D38]">
//                         {result.title}
//                       </h4>

//                       <p className="mt-2 text-xs leading-6 text-slate-500">
//                         {result.keyword}
//                       </p>

//                       <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-blue-600">
//                         View Screenshot
//                         <ArrowUpRight size={14} />
//                       </span>
//                     </div>
//                   </motion.a>
//                 ))}

//               </div>
//             </div>

//             {/* Product SEO Keywords */}
//             <div className="p-7 sm:p-10 lg:p-12">
//               <div className="rounded-2xl bg-[#F1F6FF] p-6 sm:p-8">
//                 <span className="text-xs font-bold tracking-[0.18em] text-blue-600">
//                   PRODUCT-FOCUSED SEO
//                 </span>

//                 <h4 className="mt-3 font-heading text-xl font-bold text-[#101D38]">
//                   Targeted Product Search Queries
//                 </h4>

//                 <div className="mt-5 flex flex-wrap gap-2">
//                   {[
//                     "RKG Ghee Wholesale Madurai",
//                     "MUGI Liquid Wholesale Madurai",
//                     "MAS Badam Wholesale Madurai",
//                     "Arusuvai Masala Distributor Madurai",
//                     "FMCG Wholesaler in Madurai",
//                   ].map((keyword) => (
//                     <span
//                       key={keyword}
//                       className="rounded-full border border-blue-100 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700"
//                     >
//                       {keyword}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>

//           </motion.article>

//           {/* OTHER CLIENTS */}
//           <div className="mt-24">

//             <div className="mb-9">
//               <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
//                 MORE PROJECTS
//               </span>

//               <h3 className="mt-3 font-heading text-3xl font-bold text-[#101D38] sm:text-4xl">
//                 Other Client Projects
//               </h3>
//             </div>

//             <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

//               {clients.map((client, index) => (
//                 <motion.article
//                   key={client.number}
//                   initial={{ opacity: 0, y: 25 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                   className="group overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
//                 >
//                   <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
//                     <img
//                       src={client.image}
//                       alt={client.name}
//                       loading="lazy"
//                       className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//                     />

//                     <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/20 px-3 py-2 text-[10px] font-bold tracking-widest text-white backdrop-blur-md">
//                       {client.category}
//                     </span>
//                   </div>

//                   <div className="p-7">
//                     <h4 className="font-heading text-2xl font-bold text-[#101D38]">
//                       {client.name}
//                     </h4>

//                     <p className="mt-3 text-sm leading-7 text-slate-500">
//                       {client.description}
//                     </p>

//                     <div className="mt-5 flex flex-wrap gap-2">
//                       {client.tags.map((tag) => (
//                         <span
//                           key={tag}
//                           className="rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700"
//                         >
//                           {tag}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </motion.article>
//               ))}

//             </div>
//           </div>

//           {/* CTA */}
//           <div className="mt-24 rounded-[30px] bg-[#101D38] px-7 py-14 text-center sm:px-12">
//             <p className="text-xs font-bold tracking-[0.2em] text-blue-400">
//               HAVE A PROJECT IN MIND?
//             </p>

//             <h2 className="mx-auto mt-5 max-w-2xl font-heading text-3xl font-bold text-white sm:text-5xl">
//               Let's build something remarkable together.
//             </h2>

//             <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
//               Have an idea for your business? Let's turn it into a
//               powerful digital experience.
//             </p>

//             <a
//               href="/contact"
//               className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#101D38] transition hover:bg-blue-600 hover:text-white"
//             >
//               Start Your Project
//               <ArrowUpRight size={18} />
//             </a>
//           </div>

//         </div>
//       </section>
//     </>
//   );
// }
import { motion } from "motion/react";
import { useEffect } from "react";

import { ArrowUpRight, Search, MapPin, TrendingUp, Check } from "lucide-react";
import { PageIntro } from "../components/Shared";

const SITE_URL = "https://gfornex.com";
const PAGE_URL = `${SITE_URL}/portfolio`;
const PAGE_TITLE = "Website & SEO Portfolio in Madurai | Gfornex";
const PAGE_DESCRIPTION =
  "Website and SEO work by Gfornex Technologies, Madurai, including Thirupathi Agencies: business website, local SEO and Google Business Profile.";
const SHARE_IMAGE = ""; // full https URL of a 1200x630 image; leave "" until you have one

const thirupathi = {
  name: "Thirupathi Agencies",
  category: "FMCG & FOOD DISTRIBUTION",
  description:
    "A digital presence for an established FMCG wholesaler and food products distributor in Madurai.",
  logo:
    "https://res.cloudinary.com/ypkrlgno/image/upload/v1796869948/ChatGPT_Image_Nov_30_2026_08_08_08_PM.png",
  website: "https://thirupathiagencies.store/",
  services: [
    "Business Website",
    "Local SEO",
    "Technical SEO",
    "Google Business Profile",
    "Product SEO",
    "Search Visibility",
  ],
};

const seoResults = [
  {
    title: "RKG Ghee Ranking",
    keyword: "RKG Ghee Wholesale Dealer Madurai",
    category: "Google Search",
    image:
      "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870173/rkg_webiste_ranking.png",
    icon: Search,
  },
  {
    title: "RKG Ghee Search Result",
    keyword: "RKG Ghee Wholesale Madurai",
    category: "Google AI Overview",
    image:
      "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870172/rkg_ghee.png",
    icon: TrendingUp,
  },
  {
    title: "Local Search Visibility",
    keyword: "FMCG Products Wholesaler in Madurai",
    category: "Google Local Results",
    image:
      "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870171/primary_description_result.png",
    icon: MapPin,
  },
  {
    title: "MUGI Liquid Search",
    keyword: "MUGI Liquid Wholesale Madurai",
    category: "Google AI Overview",
    image:
      "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870171/mugi_liquids.png",
    icon: Search,
  },
  {
    title: "MAS Badam Search",
    keyword: "MAS Badam Wholesale Distributors Madurai",
    category: "Google AI Overview",
    image:
      "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870170/masbadam.png",
    icon: TrendingUp,
  },
  {
    title: "Arusuvai Masala Search",
    keyword: "Arusuvai Masala Wholesale Distributor Madurai",
    category: "Google AI Overview",
    image:
      "https://res.cloudinary.com/ypkrlgno/image/upload/v1796870167/aRUSUVAIMASALA_2.png",
    icon: Search,
  },
];

const clients = [
  {
    number: "02",
    name: "MS Paints",
    category: "PAINTS & COATINGS",
    description:
      "A modern digital experience to showcase paint products, services and business offerings.",
    image:"https://res.cloudinary.com/ypkrlgno/image/upload/v1796870622/logo-CcCWidwj.png",
    tags: ["Website Design", "Brand Presence", "Responsive UI"],
  },
  {
    number: "03",
    name: "Dr Pharmacy",
    category: "PHARMACY & HEALTHCARE",
    description:
      "A pharmacy website experience with product discovery and management capabilities.",
    image:"https://res.cloudinary.com/ypkrlgno/image/upload/v1796870452/Heart_and_Hands_Medical_Care_Logo.png",
    tags: ["E-commerce", "Product Management", "Admin Panel"],
  },
  {
    number: "04",
    concept: true,
    name: "King Fitness",
    category: "FITNESS & WELLNESS",
    description:
      "A digital platform concept designed to present fitness services and build an online presence.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
    tags: ["Website Design", "Fitness Branding", "Responsive UI"],
  },
];

export default function Portfolio() {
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
    setMeta("name", "twitter:card", SHARE_IMAGE ? "summary_large_image" : "summary");
    setMeta("name", "twitter:title", PAGE_TITLE);
    setMeta("name", "twitter:description", PAGE_DESCRIPTION);
    if (SHARE_IMAGE) {
      setMeta("property", "og:image", SHARE_IMAGE);
      setMeta("name", "twitter:image", SHARE_IMAGE);
    }
    upsert('link[rel="canonical"]', "link", { rel: "canonical", href: PAGE_URL });

    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Portfolio", item: PAGE_URL },
      ],
    });
    document.head.appendChild(schema);

    return () => schema.remove();
  }, []);

  return (
    <>
      <PageIntro
        eyebrow="Our Clients"
        title="Website and SEO projects from our Madurai team."
        description="Explore our client projects, digital solutions and search visibility work."
      />

      <section className="bg-[#F5F7FB] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="mb-12">
            <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
              SELECTED PROJECTS
            </span>

            <h2 className="mt-4 font-heading text-3xl font-bold text-[#101D38] sm:text-5xl">
              Our Work. Our Clients.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-700">
              Real projects, practical solutions and digital growth
              through thoughtful development and SEO.
            </p>
          </div>

          {/* THIRUPATHI AGENCIES FEATURED PROJECT */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-[30px] border border-blue-100 bg-white shadow-[0_20px_60px_rgba(30,64,175,0.07)]"
          >

            {/* Brand Header */}
            <div className="grid items-center gap-8 border-b border-slate-100 p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:p-12">

              <div>
                <span className="rounded-full bg-blue-50 px-4 py-2 text-[10px] font-bold tracking-widest text-blue-700">
                  {thirupathi.category}
                </span>

                {/* Original Logo */}
                <div className="mt-7 flex h-32 w-48 items-center justify-start">
                  <img
                    src={thirupathi.logo}
                    alt="THIRUPATHI AGENCIES Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <h3 className="mt-5 font-heading text-3xl font-bold text-[#101D38] sm:text-4xl">
                  {thirupathi.name}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-8 text-slate-700">
                  {thirupathi.description}
                </p>

                <a
                  href={thirupathi.website}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#101D38]"
                >
                  Visit Live Website
                  <ArrowUpRight size={18} />
                </a>
              </div>

              {/* Project Overview */}
              <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#EAF3FF] to-white p-6 sm:p-9">
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-200/50 blur-3xl" />

                <div className="relative">
                  <span className="text-xs font-bold tracking-widest text-blue-600">
                    PROJECT OVERVIEW
                  </span>

                  <h4 className="mt-4 font-heading text-2xl font-bold text-[#101D38] sm:text-3xl">
                    Digital Presence & Search Visibility
                  </h4>

                  <p className="mt-4 text-sm leading-7 text-slate-700">
                    Website development, product-focused SEO,
                    local search optimization and Google Business
                    Profile visibility for an FMCG distributor.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-3">
                    {thirupathi.services.map((service) => (
                      <div
                        key={service}
                        className="flex items-center gap-3 rounded-xl border border-white bg-white/80 p-3 shadow-sm"
                      >
                        <Check size={18} className="shrink-0 text-blue-600" />
                        <span className="text-xs font-semibold text-[#101D38]">
                          {service}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* SEO Case Study Heading */}
            <div className="px-7 pt-9 sm:px-10 sm:pt-12 lg:px-12">

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
                    SEO CASE STUDY
                  </span>

                  <h3 className="mt-3 font-heading text-2xl font-bold text-[#101D38] sm:text-3xl">
                    Google Search Results & SEO Work
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-slate-700">
                    Search visibility evidence across RKG Ghee,
                    MUGI, MAS Badam and Arusuvai Masala keywords.
                  </p>
                </div>

                <span className="w-fit rounded-full bg-green-50 px-4 py-2 text-xs font-bold text-green-700">
                  {seoResults.length} SEO Screenshots
                </span>
              </div>

              {/* SEO Results Gallery */}
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                {seoResults.map((result, index) => (
                  <motion.a
                    key={result.title}
                    href={result.image}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.06,
                    }}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
                  >
                    {/* Screenshot */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                      <img
                        src={result.image}
                        alt={`${result.title} - ${result.keyword}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-[#101D38]/0 transition group-hover:bg-[#101D38]/10" />

                      <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-blue-600 shadow-md">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>

                    {/* Screenshot Details */}
                    <div className="p-5">
                      <div className="flex items-center gap-2">
                        <result.icon size={15} className="text-blue-600" />

                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          {result.category}
                        </span>
                      </div>

                      <h4 className="mt-3 font-heading text-lg font-bold text-[#101D38]">
                        {result.title}
                      </h4>

                      <p className="mt-2 text-xs leading-6 text-slate-700">
                        {result.keyword}
                      </p>

                      <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-blue-600">
                        View Screenshot
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </motion.a>
                ))}

              </div>
            </div>

            <p className="px-7 pb-8 pt-6 text-xs leading-6 text-slate-700 sm:px-10 lg:px-12">
              Screenshots show results at the time they were captured. Search
              results change and can differ by location and device.
            </p>

          </motion.article>

          {/* OTHER CLIENTS */}
          <div className="mt-24">

            <div className="mb-9">
              <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
                OTHER WORK
              </span>

              <h2 className="mt-3 font-heading text-3xl font-bold text-[#101D38] sm:text-4xl">
                More Projects
              </h2>
            </div>

            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

              {clients.map((client, index) => (
                <motion.article
                  key={client.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group flex flex-col overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-100 bg-white">
                    <img
                      src={client.image}
                      alt={client.concept ? `${client.name} concept` : `${client.name} logo`}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                        client.concept ? "object-cover" : "object-contain p-8"
                      }`}
                    />
                    {client.concept && (
                      <span className="absolute left-4 top-4 rounded-full bg-[#101D38] px-3 py-1.5 text-[10px] font-bold tracking-widest text-white">
                        CONCEPT
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <p className="mb-2 text-[11px] font-bold tracking-widest text-blue-600">
                      {client.category}
                    </p>
                    <h3 className="font-heading text-2xl font-bold text-[#101D38]">
                      {client.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      {client.description}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {client.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}

            </div>
          </div>

          {/* CTA */}
          <div className="mt-24 rounded-[30px] bg-[#101D38] px-7 py-14 text-center sm:px-12">
            <p className="text-xs font-bold tracking-[0.2em] text-blue-400">
              HAVE A PROJECT IN MIND?
            </p>

            <h2 className="mx-auto mt-5 max-w-2xl font-heading text-3xl font-bold text-white sm:text-5xl">
              Let's build something remarkable together.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-200">
              Have an idea for your business? Let's turn it into a
              powerful digital experience.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#101D38] transition hover:bg-blue-600 hover:text-white"
            >
              Start Your Project
              <ArrowUpRight size={18} />
            </a>
          </div>

        </div>
      </section>
    </>
  );
}