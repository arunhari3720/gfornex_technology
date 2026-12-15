// // import { ArrowUpRight, TrendingUp, Check } from "lucide-react";

// // export default function DesktopSitePreview() {
// //   return (
// //     <div className="flex h-full w-full flex-col bg-[#f7f9fc] p-3 sm:p-5">
// //       {/* Navbar */}
// //       <div className="flex items-center justify-between">
// //         <div className="text-[8px] font-black tracking-tight text-slate-900 sm:text-xs">
// //           G<span className="text-blue-600">FORNEX.</span>
// //         </div>
// //         <div className="hidden items-center gap-4 text-[7px] font-medium text-slate-500 sm:flex sm:text-[8px]">
// //           <span>Home</span>
// //           <span>About</span>
// //           <span>Services</span>
// //           <span>Contact</span>
// //         </div>
// //         <span className="rounded-full bg-blue-600 px-2 py-1 text-[6px] font-semibold text-white sm:px-3 sm:text-[8px]">
// //           Let's Talk
// //         </span>
// //       </div>

// //       {/* Hero */}
// //       <div className="grid flex-1 grid-cols-[1.1fr_0.9fr] items-center gap-2 py-3 sm:gap-5 sm:py-6">
// //         <div>
// //           <span className="rounded-full bg-blue-50 px-2 py-1 text-[5px] font-bold uppercase tracking-wider text-blue-600 sm:text-[8px]">
// //             Connecting Technology
// //           </span>
// //           <h3 className="mt-2 max-w-[230px] text-sm font-bold leading-[1.08] tracking-tight text-slate-900 sm:mt-4 sm:text-3xl">
// //             Creating <span className="text-blue-600">Growth.</span>
// //           </h3>
// //           <p className="mt-1.5 max-w-[190px] text-[5px] leading-3 text-slate-500 sm:mt-3 sm:text-[10px] sm:leading-5">
// //             Websites, apps and digital marketing built for your business.
// //           </p>
// //           <div className="mt-2 inline-flex items-center gap-1 rounded-md bg-slate-900 px-2 py-1.5 text-[5px] font-semibold text-white sm:mt-4 sm:px-3 sm:py-2 sm:text-[8px]">
// //             Explore More <ArrowUpRight size={9} />
// //           </div>
// //         </div>

// //         <div className="relative flex h-full max-h-[190px] items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 via-indigo-100 to-sky-200">
// //           <div className="relative h-[60%] aspect-square rounded-[24px] bg-gradient-to-br from-blue-500 to-indigo-700 shadow-xl">
// //             <div className="absolute left-3 top-3 h-6 w-6 rounded-lg border border-white/30 bg-white/20 sm:h-10 sm:w-10" />
// //             <div className="absolute bottom-3 right-3 h-10 w-10 rounded-full border-[6px] border-white/25 sm:h-16 sm:w-16 sm:border-[10px]" />
// //           </div>
// //           <div className="absolute -bottom-2 -left-2 flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[5px] font-semibold text-slate-700 shadow-lg sm:text-[8px]">
// //             <TrendingUp size={9} className="text-emerald-500" /> Growing digitally
// //           </div>
// //         </div>
// //       </div>

// //       {/* Footer chips */}
// //       <div className="grid grid-cols-3 gap-2 border-t border-slate-200 pt-2">
// //         {["Web & Apps", "SEO", "Ads"].map((item) => (
// //           <div
// //             key={item}
// //             className="flex items-center justify-center gap-1 rounded-md bg-white px-2 py-1.5 text-[5px] font-semibold text-slate-600 shadow-sm sm:text-[8px]"
// //           >
// //             <Check size={8} className="text-emerald-500" /> {item}
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// import { AnimatePresence, motion } from "motion/react";
// import {
//   ArrowUpRight,
//   ArrowRight,
//   ShoppingBag,
//   Menu,
//   Search,
//   Heart,
//   MoveRight,
// } from "lucide-react";

// const slides = ["home", "collection", "lookbook", "story"];

// const products = [
//   {
//     name: "Essential Oversized Tee",
//     price: "₹899",
//     tag: "BESTSELLER",
//     image: "photo-1521572163474-6864f9cf17ab",
//   },
//   {
//     name: "Classic Streetwear Tee",
//     price: "₹1,099",
//     tag: "NEW ARRIVAL",
//     image: "photo-1503341504253-dff4815485f1",
//   },
//   {
//     name: "Urban Heavyweight Tee",
//     price: "₹1,299",
//     tag: "LIMITED",
//     image: "photo-1523398002811-999ca8dec234",
//   },
// ];

// const photo = (id) =>
//   `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

// function BrandNav() {
//   return (
//     <nav className="flex h-12 items-center justify-between border-b border-stone-200 bg-[#faf9f6] px-5 sm:h-14 sm:px-9">
//       <div className="flex items-center gap-5 text-[7px] font-semibold uppercase tracking-widest text-stone-600">
//         <span>Shop</span>
//         <span>Collections</span>
//         <span>About</span>
//       </div>
//       <div className="absolute left-1/2 -translate-x-1/2 text-[13px] font-black tracking-[.22em] text-stone-950 sm:text-base">
//         YOUR LOGO
//       </div>
//       <div className="flex items-center gap-3 text-stone-900">
//         <Search size={13} />
//         <Heart size={13} />
//         <ShoppingBag size={14} />
//       </div>
//     </nav>
//   );
// }

// function HomeSlide() {
//   return (
//     <div className="h-full bg-[#f4f0e9]">
//       <BrandNav />
//       <div className="relative grid h-[calc(100%-48px)] grid-cols-2 overflow-hidden sm:h-[calc(100%-56px)]">
//         <div className="flex flex-col justify-center px-5 py-4 sm:px-10">
//           <p className="text-[7px] font-semibold uppercase tracking-[.3em] text-stone-500 sm:text-[9px]">
//             EST. 2026 · NEW COLLECTION
//           </p>
//           <h1 className="mt-4 text-[29px] font-black uppercase leading-[.94] tracking-[-.06em] text-[#171713] sm:text-[55px]">
//             Wear
//             <br />
//             Your
//             <br />
//             <span className="text-stone-500">Identity.</span>
//           </h1>
//           <p className="mt-4 max-w-[220px] text-[7px] leading-4 text-stone-600 sm:text-[10px] sm:leading-5">
//             Everyday essentials. Elevated streetwear. Made to stand out without
//             saying a word.
//           </p>
//           <div className="mt-5 flex items-center gap-2">
//             <span className="bg-stone-950 px-4 py-3 text-[7px] font-bold uppercase tracking-widest text-white sm:text-[9px]">
//               Shop Collection <ArrowUpRight className="ml-2 inline" size={11} />
//             </span>
//           </div>
//           <div className="mt-8 flex items-center gap-2">
//             <span className="h-px w-7 bg-stone-950" />
//             <span className="text-[6px] font-semibold uppercase tracking-widest text-stone-500">
//               01 / New Season
//             </span>
//           </div>
//         </div>
//         <div className="relative overflow-hidden">
//           <img
//             src={photo("photo-1529139574466-a303027c1d8b")}
//             className="h-full w-full object-cover object-center"
//             alt="Streetwear fashion campaign"
//           />
//           <div className="absolute bottom-4 right-3 bg-[#f4f0e9] px-3 py-2 text-[7px] font-bold uppercase tracking-widest text-stone-900 sm:bottom-8 sm:right-6 sm:px-5 sm:py-3">
//             Define Your Style ↗
//           </div>
//         </div>
//         <div className="absolute bottom-3 left-5 text-[6px] font-semibold tracking-[.25em] text-stone-500 sm:left-10">
//           CLOTHING · CULTURE · IDENTITY
//         </div>
//       </div>
//     </div>
//   );
// }

// function CollectionSlide() {
//   return (
//     <div className="h-full bg-[#faf9f6]">
//       <BrandNav />
//       <div className="px-5 py-4 sm:px-9 sm:py-5">
//         <div className="flex items-end justify-between">
//           <div>
//             <p className="text-[7px] font-bold uppercase tracking-[.25em] text-stone-500 sm:text-[9px]">
//               CURATED FOR YOU
//             </p>
//             <h2 className="mt-1 text-xl font-black uppercase tracking-tight text-stone-950 sm:text-3xl">
//               Latest Drops.
//             </h2>
//           </div>
//           <span className="text-[7px] font-bold uppercase tracking-widest text-stone-700 sm:text-[9px]">
//             View All <ArrowRight className="ml-1 inline" size={10} />
//           </span>
//         </div>

//         <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-5">
//           {products.map((p) => (
//             <div key={p.name}>
//               <div className="relative aspect-[.76] overflow-hidden bg-[#ece8e1]">
//                 <img
//                   src={photo(p.image)}
//                   alt={p.name}
//                   className="h-full w-full object-cover"
//                 />
//                 <span className="absolute left-1.5 top-1.5 bg-[#faf9f6] px-2 py-1 text-[5px] font-bold tracking-widest text-stone-900 sm:text-[7px]">
//                   {p.tag}
//                 </span>
//                 <button className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-stone-900">
//                   <ShoppingBag size={12} />
//                 </button>
//               </div>
//               <p className="mt-2 text-[7px] font-semibold text-stone-900 sm:text-[10px]">
//                 {p.name}
//               </p>
//               <p className="mt-1 text-[7px] text-stone-600 sm:text-[9px]">
//                 {p.price}
//               </p>
//             </div>
//           ))}
//         </div>
//         <div className="mt-5 border-y border-stone-200 py-3 text-center">
//           <p className="text-[7px] font-bold uppercase tracking-[.25em] text-stone-500 sm:text-[9px]">
//             Premium Fabric · Everyday Comfort · Timeless Style
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function LookbookSlide() {
//   return (
//     <div className="h-full bg-[#e9e4da]">
//       <BrandNav />
//       <div className="relative grid h-[calc(100%-48px)] grid-cols-[1.1fr_.9fr] overflow-hidden sm:h-[calc(100%-56px)]">
//         <div className="relative overflow-hidden">
//           <img
//   src={photo("photo-1523398002811-999ca8dec234")}
//             className="h-full w-full object-cover"
//             alt="Streetwear lookbook"
//           />
//           <div className="absolute inset-0 bg-black/10" />
//           <span className="absolute bottom-4 left-4 text-[7px] font-semibold uppercase tracking-[.25em] text-white sm:bottom-8 sm:left-8 sm:text-[9px]">
//             THE STREET EDITION · 2026
//           </span>
//         </div>
//         <div className="flex flex-col justify-center px-4 sm:px-8">
//           <p className="text-[7px] font-bold uppercase tracking-[.25em] text-stone-500 sm:text-[9px]">
//             THE LOOKBOOK
//           </p>
//           <h2 className="mt-3 text-[25px] font-black uppercase leading-[.95] tracking-[-.05em] text-stone-950 sm:text-[48px]">
//             Beyond
//             <br />
//             The
//             <br />
//             Ordinary.
//           </h2>
//           <p className="mt-4 text-[7px] leading-4 text-stone-600 sm:text-[10px] sm:leading-5">
//             A collection built around individuality, effortless comfort and the
//             culture of streetwear.
//           </p>
//           <div className="mt-5 flex items-center gap-2 border-b border-stone-500 pb-2 text-[7px] font-bold uppercase tracking-widest text-stone-950 sm:text-[9px]">
//             Explore Lookbook <MoveRight size={13} />
//           </div>
//           <p className="mt-8 text-[6px] tracking-[.3em] text-stone-500">
//             02 — CAMPAIGN
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function StorySlide() {
//   return (
//     <div className="h-full bg-[#171713] text-white">
//       <div className="flex items-center justify-between border-b border-white/15 px-5 py-3 sm:px-9">
//         <span className="text-[11px] font-black tracking-[.22em]">
//           YOUR LOGO
//         </span>
//         <span className="text-[7px] uppercase tracking-widest text-stone-400">
//           OUR PHILOSOPHY
//         </span>
//       </div>
//       <div className="grid h-[calc(100%-48px)] grid-cols-2">
//         <div className="flex flex-col justify-center px-5 sm:px-10">
//           <p className="text-[7px] font-semibold uppercase tracking-[.3em] text-stone-400 sm:text-[9px]">
//             MORE THAN CLOTHING
//           </p>
//           <h2 className="mt-4 text-[25px] font-black uppercase leading-[.95] tracking-[-.05em] sm:text-[48px]">
//             Style Is
//             <br />A State
//             <br />
//             <span className="text-stone-500">Of Mind.</span>
//           </h2>
//           <p className="mt-4 max-w-[200px] text-[7px] leading-4 text-stone-400 sm:text-[10px] sm:leading-5">
//             Built for those who move differently. Inspired by culture. Defined
//             by individuality.
//           </p>
//           <span className="mt-5 text-[7px] font-bold uppercase tracking-widest text-white">
//             Discover Our Story{" "}
//             <ArrowUpRight className="ml-2 inline" size={11} />
//           </span>
//         </div>
//         <div className="relative overflow-hidden">
//           <img
//             src={photo("photo-1523398002811-999ca8dec234")}
//             alt="Fashion brand story"
//             className="h-full w-full object-cover opacity-85"
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
//           <p className="absolute bottom-4 right-3 text-[7px] font-bold tracking-[.2em] sm:bottom-8 sm:right-6">
//             YOUR STYLE. YOUR RULES.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// const content = {
//   home: HomeSlide,
//   collection: CollectionSlide,
//   lookbook: LookbookSlide,
//   story: StorySlide,
// };

// export default function DesktopSitePreview() {
//   const [active, setActive] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(
//       () => setActive((v) => (v + 1) % slides.length),
//       4500,
//     );
//     return () => clearInterval(timer);
//   }, []);

//   const Current = content[slides[active]];

//   return (
//     <div className="relative h-full w-full overflow-hidden">
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={slides[active]}
//           initial={{ opacity: 0, x: 35 }}
//           animate={{ opacity: 1, x: 0 }}
//           exit={{ opacity: 0, x: -35 }}
//           transition={{ duration: 0.65, ease: "easeInOut" }}
//           className="absolute inset-0"
//         >
//           <Current />
//         </motion.div>
//       </AnimatePresence>
//       <div className="absolute bottom-2 left-1/2 z-30 flex -translate-x-1/2 gap-1 rounded-full bg-black/75 px-2 py-1.5">
//         {slides.map((s, i) => (
//           <span
//             key={s}
//             className={`h-1 rounded-full transition-all ${active === i ? "w-5 bg-white" : "w-1.5 bg-white/40"}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  ShoppingBag,
  Search,
  Heart,
  MoveRight,
} from "lucide-react";

/* ------------------------------------------------------------------ *
 *  Every size here is in `cqw` (1% of this component's own width), and
 *  the root is a size container. The page therefore renders like a real
 *  1440px website scaled to fit, at any screen or mockup size, instead of
 *  depending on viewport breakpoints.
 * ------------------------------------------------------------------ */

const SLIDES = ["home", "collection", "lookbook", "story"];

const photo = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=85`;

const PRODUCTS = [
  {
    name: "Essential Oversized Tee",
    price: "₹899",
    tag: "Bestseller",
    image: "photo-1521572163474-6864f9cf17ab",
  },
  {
    name: "Classic Streetwear Tee",
    price: "₹1,099",
    tag: "New arrival",
    image: "photo-1503341504253-dff4815485f1",
  },
  {
    name: "Urban Heavyweight Tee",
    price: "₹1,299",
    tag: "Limited",
    image: "photo-1523398002811-999ca8dec234",
  },
];

/* shared type styles */
const EYEBROW =
  "text-[0.9cqw] font-semibold uppercase tracking-[.3em]";
const BODY = "text-[1.15cqw] leading-[1.75]";

function BrandNav({ dark = false }) {
  return (
    <nav
      className={`relative flex h-[5.4cqw] shrink-0 items-center justify-between border-b px-[3.4cqw] ${
        dark
          ? "border-white/15 bg-[#14140f] text-white"
          : "border-[#e3ded2] bg-[#faf8f3] text-stone-900"
      }`}
    >
      <div
        className={`flex items-center gap-[2.2cqw] text-[0.9cqw] font-medium uppercase tracking-[.22em] ${
          dark ? "text-stone-400" : "text-stone-600"
        }`}
      >
        <span>Shop</span>
        <span>Collections</span>
        <span>About</span>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 text-[1.5cqw] font-semibold tracking-[.34em]">
        YOUR LOGO
      </div>
      <div className="flex items-center gap-[1.4cqw]">
        <Search className="h-[1.35cqw] w-[1.35cqw]" strokeWidth={1.6} />
        <Heart className="h-[1.35cqw] w-[1.35cqw]" strokeWidth={1.6} />
        <ShoppingBag className="h-[1.4cqw] w-[1.4cqw]" strokeWidth={1.6} />
      </div>
    </nav>
  );
}

function HomeSlide() {
  return (
    <div className="flex h-full flex-col bg-[#f3efe7]">
      <BrandNav />
      <div className="grid min-h-0 flex-1 grid-cols-2">
        <div className="relative flex flex-col justify-center px-[4cqw]">
          <div className="flex items-center gap-[0.9cqw]">
            <span className="h-px w-[2.4cqw] bg-stone-900" />
            <p className={`${EYEBROW} text-stone-500`}>New collection · 2026</p>
          </div>

          <h1 className="mt-[1.8cqw] text-[6.6cqw] font-black uppercase leading-[.9] tracking-[-.055em] text-[#171713]">
            Wear
            <br />
            Your
            <br />
            <span className="text-stone-400">Identity.</span>
          </h1>

          <p className={`${BODY} mt-[1.8cqw] max-w-[26cqw] text-stone-600`}>
            Everyday essentials. Elevated streetwear. Made to stand out without
            saying a word.
          </p>

          <div className="mt-[2.2cqw] flex items-center gap-[2cqw]">
            <span className="inline-flex items-center gap-[0.8cqw] bg-stone-950 px-[1.9cqw] py-[1.2cqw] text-[0.9cqw] font-semibold uppercase tracking-[.2em] text-white">
              Shop collection
              <ArrowUpRight className="h-[1.1cqw] w-[1.1cqw]" />
            </span>
            <span className="border-b border-stone-900 pb-[0.3cqw] text-[0.9cqw] font-semibold uppercase tracking-[.2em] text-stone-900">
              View lookbook
            </span>
          </div>

          <div className="absolute bottom-[4.4cqw] left-[4cqw] right-[4cqw] flex items-center justify-between text-[0.8cqw] font-semibold uppercase tracking-[.28em] text-stone-500">
            <span>Clothing · Culture · Identity</span>
            <span className="text-stone-900">01 / 04</span>
          </div>
        </div>

        <div className="relative overflow-hidden bg-[#ddd6c8]">
          <img
            src={photo("photo-1529139574466-a303027c1d8b")}
            alt="Streetwear fashion campaign"
            draggable={false}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          <div className="absolute bottom-[4.4cqw] left-[2.4cqw] bg-[#faf8f3]/95 px-[1.6cqw] py-[1.2cqw]">
            <p className="text-[0.75cqw] font-semibold uppercase tracking-[.26em] text-stone-500">
              Featured piece
            </p>
            <p className="mt-[0.4cqw] text-[1.15cqw] font-bold text-stone-950">
              Essential Oversized Tee
              <span className="ml-[0.8cqw] font-medium text-stone-500">
                ₹899
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CollectionSlide() {
  return (
    <div className="flex h-full flex-col bg-[#faf8f3]">
      <BrandNav />
      <div className="flex min-h-0 flex-1 flex-col px-[3.4cqw] pb-[4.2cqw] pt-[2.4cqw]">
        <div className="flex items-end justify-between">
          <div>
            <p className={`${EYEBROW} text-stone-500`}>Curated for you</p>
            <h2 className="mt-[0.5cqw] text-[2.9cqw] font-black uppercase leading-none tracking-[-.03em] text-stone-950">
              Latest drops.
            </h2>
          </div>
          <span className="flex items-center gap-[0.6cqw] border-b border-stone-900 pb-[0.3cqw] text-[0.9cqw] font-semibold uppercase tracking-[.2em] text-stone-900">
            View all
            <ArrowRight className="h-[1.1cqw] w-[1.1cqw]" />
          </span>
        </div>

        <div className="mt-[1.8cqw] grid grid-cols-3 gap-[2.4cqw]">
          {PRODUCTS.map((p) => (
            <div key={p.name}>
              <div className="relative aspect-[1/1.08] overflow-hidden bg-[#ece8e1]">
                <img
                  src={photo(p.image)}
                  alt={p.name}
                  draggable={false}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-[0.9cqw] top-[0.9cqw] bg-[#faf8f3] px-[0.9cqw] py-[0.5cqw] text-[0.7cqw] font-semibold uppercase tracking-[.2em] text-stone-900">
                  {p.tag}
                </span>
                <span className="absolute bottom-[0.9cqw] right-[0.9cqw] flex h-[2.6cqw] w-[2.6cqw] items-center justify-center rounded-full bg-white text-stone-900 shadow-[0_0.3cqw_1cqw_rgba(0,0,0,.18)]">
                  <ShoppingBag className="h-[1.1cqw] w-[1.1cqw]" strokeWidth={1.8} />
                </span>
              </div>
              <div className="mt-[0.9cqw] flex items-baseline justify-between">
                <p className="text-[1.1cqw] font-semibold text-stone-900">
                  {p.name}
                </p>
                <p className="text-[1.1cqw] text-stone-600">{p.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto border-t border-[#e3ded2] pt-[1.2cqw] text-center text-[0.85cqw] font-semibold uppercase tracking-[.28em] text-stone-500">
          Premium fabric · Everyday comfort · Timeless style
        </div>
      </div>
    </div>
  );
}

function LookbookSlide() {
  return (
    <div className="flex h-full flex-col bg-[#e9e4da]">
      <BrandNav />
      <div className="grid min-h-0 flex-1 grid-cols-[1.1fr_.9fr]">
        <div className="relative overflow-hidden bg-[#d6cfc0]">
          <img
            src={photo("photo-1523398002811-999ca8dec234")}
            alt="Streetwear lookbook"
            draggable={false}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
          <span className="absolute bottom-[4.4cqw] left-[2.8cqw] text-[0.9cqw] font-semibold uppercase tracking-[.28em] text-white">
            The street edition · 2026
          </span>
        </div>

        <div className="relative flex flex-col justify-center px-[3.6cqw]">
          <div className="flex items-center gap-[0.9cqw]">
            <span className="h-px w-[2.4cqw] bg-stone-900" />
            <p className={`${EYEBROW} text-stone-500`}>The lookbook</p>
          </div>
          <h2 className="mt-[1.6cqw] text-[5.4cqw] font-black uppercase leading-[.92] tracking-[-.05em] text-stone-950">
            Beyond
            <br />
            The
            <br />
            Ordinary.
          </h2>
          <p className={`${BODY} mt-[1.6cqw] max-w-[24cqw] text-stone-600`}>
            A collection built around individuality, effortless comfort and the
            culture of streetwear.
          </p>
          <div className="mt-[2cqw] inline-flex items-center gap-[0.8cqw] self-start border-b border-stone-900 pb-[0.5cqw] text-[0.9cqw] font-semibold uppercase tracking-[.2em] text-stone-950">
            Explore lookbook
            <MoveRight className="h-[1.3cqw] w-[1.3cqw]" />
          </div>
          <p className="absolute bottom-[4.4cqw] left-[3.6cqw] text-[0.8cqw] font-semibold uppercase tracking-[.28em] text-stone-500">
            <span className="text-stone-900">03 / 04</span> · Campaign
          </p>
        </div>
      </div>
    </div>
  );
}

function StorySlide() {
  return (
    <div className="flex h-full flex-col bg-[#14140f] text-white">
      <BrandNav dark />
      <div className="grid min-h-0 flex-1 grid-cols-2">
        <div className="relative flex flex-col justify-center px-[4cqw]">
          <div className="flex items-center gap-[0.9cqw]">
            <span className="h-px w-[2.4cqw] bg-white/70" />
            <p className={`${EYEBROW} text-stone-400`}>More than clothing</p>
          </div>
          <h2 className="mt-[1.6cqw] text-[5.4cqw] font-black uppercase leading-[.92] tracking-[-.05em]">
            Style Is
            <br />A State
            <br />
            <span className="text-stone-500">Of Mind.</span>
          </h2>
          <p className={`${BODY} mt-[1.6cqw] max-w-[24cqw] text-stone-400`}>
            Built for those who move differently. Inspired by culture. Defined
            by individuality.
          </p>
          <span className="mt-[2cqw] inline-flex items-center gap-[0.8cqw] self-start border-b border-white pb-[0.5cqw] text-[0.9cqw] font-semibold uppercase tracking-[.2em]">
            Discover our story
            <ArrowUpRight className="h-[1.1cqw] w-[1.1cqw]" />
          </span>
          <p className="absolute bottom-[4.4cqw] left-[4cqw] text-[0.8cqw] font-semibold uppercase tracking-[.28em] text-stone-500">
            <span className="text-white">04 / 04</span> · Our philosophy
          </p>
        </div>

        <div className="relative overflow-hidden bg-[#25251d]">
          <img
            src={photo("photo-1523398002811-999ca8dec234")}
            alt="Fashion brand story"
            draggable={false}
            className="h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
          <p className="absolute bottom-[4.4cqw] right-[2.6cqw] text-[0.9cqw] font-semibold uppercase tracking-[.26em]">
            Your style. Your rules.
          </p>
        </div>
      </div>
    </div>
  );
}

const CONTENT = {
  home: HomeSlide,
  collection: CollectionSlide,
  lookbook: LookbookSlide,
  story: StorySlide,
};

export default function DesktopSitePreview() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setActive((v) => (v + 1) % SLIDES.length),
      4500,
    );
    return () => clearInterval(timer);
  }, []);

  const Current = CONTENT[SLIDES[active]];

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ containerType: "inline-size" }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={SLIDES[active]}
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -35 }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Current />
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-[1.3cqw] left-1/2 z-30 flex -translate-x-1/2 items-center gap-[0.5cqw] rounded-full bg-black/75 px-[1cqw] py-[0.65cqw] backdrop-blur-sm">
        {SLIDES.map((s, i) => (
          <span
            key={s}
            className={`h-[0.38cqw] rounded-full transition-all ${
              active === i ? "w-[2cqw] bg-white" : "w-[0.6cqw] bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}