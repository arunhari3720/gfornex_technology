// // import { ArrowUpRight, Menu } from "lucide-react";

// // export default function MobileSitePreview() {
// //   return (
// //     <div className="flex h-full w-full flex-col bg-[#f7f9fc] px-2 pb-2 pt-4 sm:px-3 sm:pt-5">
// //       {/* Navbar */}
// //       <div className="flex items-center justify-between">
// //         <span className="text-[7px] font-black text-slate-900 sm:text-[9px]">
// //           G<span className="text-blue-600">FORNEX.</span>
// //         </span>
// //         <Menu size={10} className="text-slate-600" />
// //       </div>

// //       {/* Hero card */}
// //       <div className="mt-3 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-700 p-2.5 sm:mt-4 sm:p-3">
// //         <p className="text-[7px] font-bold leading-tight text-white sm:text-[10px]">
// //           Connecting Technology.
// //           <br />
// //           Creating Growth.
// //         </p>
// //         <span className="mt-2 inline-flex items-center gap-0.5 rounded bg-white px-1.5 py-1 text-[5px] font-semibold text-blue-700 sm:text-[7px]">
// //           Start now <ArrowUpRight size={7} />
// //         </span>
// //       </div>

// //       {/* Content lines */}
// //       <div className="mt-2.5 space-y-1.5">
// //         <div className="h-1.5 w-full rounded-full bg-slate-200" />
// //         <div className="h-1.5 w-4/5 rounded-full bg-slate-200" />
// //         <div className="h-1.5 w-3/5 rounded-full bg-slate-200" />
// //       </div>

// //       {/* Service tiles */}
// //       <div className="mt-3 grid grid-cols-2 gap-1.5">
// //         {["Web", "Apps", "SEO", "Ads"].map((x) => (
// //           <div
// //             key={x}
// //             className="rounded-md bg-white py-2 text-center text-[6px] font-semibold text-slate-600 shadow-sm sm:text-[8px]"
// //           >
// //             {x}
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// import { useEffect, useRef } from "react";
// import {
//   ArrowUpRight,
//   ArrowRight,
//   ShoppingBag,
//   Menu,
//   Heart,
//   Search,
//   Star,
//   Plus
// } from "lucide-react";
// import { FaInstagram } from "react-icons/fa";

// const img = (id) =>
//   `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=85`;

// const products = [
//   {
//     name: "Essential Oversized",
//     price: "₹899",
//     image: "photo-1521572163474-6864f9cf17ab",
//     label: "BESTSELLER"
//   },
//   {
//     name: "Streetwear Classic",
//     price: "₹1,099",
//     image: "photo-1503341504253-dff4815485f1",
//     label: "NEW"
//   },
//   {
//     name: "Heavyweight Tee",
//     price: "₹1,299",
//     image: "photo-1523398002811-999ca8dec234",
//     label: "LIMITED"
//   },
//   {
//     name: "Everyday Essential",
//     price: "₹999",
//     image: "photo-1529139574466-a303027c1d8b",
//     label: "POPULAR"
//   }
// ];

// const collections = [
//   {
//     title: "OVERSIZED",
//     subtitle: "Relaxed fit. Maximum comfort.",
//     image: "photo-1521572163474-6864f9cf17ab"
//   },
//   {
//     title: "STREET CULTURE",
//     subtitle: "Made for the streets.",
//     image: "photo-1503341504253-dff4815485f1"
//   }
// ];

// function Header() {
//   return (
//     <header className="sticky top-0 z-30 flex h-9 items-center justify-between border-b border-stone-200 bg-[#faf9f6] px-3">
//       <Menu size={13} strokeWidth={1.8} />
//       <span className="text-[10px] font-black tracking-[.2em] text-stone-950">
//         YOUR LOGO
//       </span>
//       <div className="flex items-center gap-2.5">
//         <Search size={12} strokeWidth={1.8} />
//         <ShoppingBag size={13} strokeWidth={1.8} />
//       </div>
//     </header>
//   );
// }

// function SectionTitle({ eyebrow, title }) {
//   return (
//     <div>
//       <p className="text-[6px] font-bold uppercase tracking-[.24em] text-stone-500">
//         {eyebrow}
//       </p>
//       <h2 className="mt-1 text-[13px] font-black uppercase tracking-tight text-stone-950">
//         {title}
//       </h2>
//     </div>
//   );
// }

// function ProductCard({ product }) {
//   return (
//     <article className="min-w-0">
//       <div className="relative aspect-[.76] overflow-hidden bg-[#e9e5dd]">
//         <img
//           src={img(product.image)}
//           alt={product.name}
//           loading="lazy"
//           className="h-full w-full object-cover"
//         />
//         <span className="absolute left-1 top-1 bg-[#faf9f6] px-1.5 py-1 text-[5px] font-bold tracking-wider text-stone-900">
//           {product.label}
//         </span>
//         <button className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white">
//           <Plus size={11} />
//         </button>
//       </div>

//       <div className="mt-1.5">
//         <p className="truncate text-[7px] font-bold text-stone-900">
//           {product.name}
//         </p>
//         <p className="mt-0.5 text-[7px] text-stone-600">
//           {product.price}
//         </p>
//       </div>
//     </article>
//   );
// }

// export default function MobileSitePreview() {
//   const scrollRef = useRef(null);

//   useEffect(() => {
//     const element = scrollRef.current;
//     if (!element) return;

//     let frame;
//     let previous = 0;

//     const animate = (time) => {
//       if (!element) return;

//       if (!previous) previous = time;

//       const delta = Math.min(time - previous, 40);
//       previous = time;

//       const max = element.scrollHeight - element.clientHeight;

//       if (max > 0) {
//         if (element.scrollTop >= max - 1) {
//           element.scrollTop = 0;
//         } else {
//           element.scrollTop += delta * 0.012;
//         }
//       }

//       frame = requestAnimationFrame(animate);
//     };

//     frame = requestAnimationFrame(animate);

//     return () => cancelAnimationFrame(frame);
//   }, []);

//   return (
//     <div
//       ref={scrollRef}
//       className="h-full w-full overflow-x-hidden overflow-y-auto bg-[#faf9f6]"
//       style={{
//         scrollbarWidth: "none",
//         msOverflowStyle: "none"
//       }}
//     >
//       <Header />

//       {/* HERO */}
//       <section className="bg-[#eee9df]">
//         <div className="px-3 pb-3 pt-5">
//           <p className="text-[6px] font-bold uppercase tracking-[.3em] text-stone-500">
//             THE NEW COLLECTION · 2026
//           </p>

//           <h1 className="mt-2 text-[25px] font-black uppercase leading-[.92] tracking-[-.055em] text-stone-950">
//             WEAR YOUR
//             <br />
//             <span className="text-stone-500">IDENTITY.</span>
//           </h1>

//           <p className="mt-2 max-w-[125px] text-[7px] leading-[1.7] text-stone-600">
//             Premium everyday essentials. Designed to express who you are.
//           </p>

//           <span className="mt-3 inline-flex items-center gap-2 bg-stone-950 px-3 py-2 text-[6px] font-bold uppercase tracking-widest text-white">
//             Shop Collection <ArrowUpRight size={9} />
//           </span>
//         </div>

//         <div className="relative h-[145px] overflow-hidden">
//           <img
//             src={img("photo-1529139574466-a303027c1d8b")}
//             alt="Fashion campaign"
//             className="h-full w-full object-cover object-center"
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
//           <div className="absolute bottom-2 left-3 text-white">
//             <p className="text-[6px] font-bold uppercase tracking-[.25em]">
//               THE STREET EDITION
//             </p>
//             <p className="mt-1 text-[10px] font-black uppercase">
//               Own Your Style.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* MARQUEE */}
//       <div className="bg-stone-950 py-2 text-center text-[6px] font-bold uppercase tracking-[.2em] text-white">
//         PREMIUM STREETWEAR · MADE FOR YOU
//       </div>

//       {/* PRODUCTS */}
//       <section className="px-3 py-5">
//         <div className="flex items-end justify-between">
//           <SectionTitle
//             eyebrow="JUST DROPPED"
//             title="New Arrivals"
//           />
//           <span className="flex items-center gap-1 text-[6px] font-bold uppercase tracking-wider text-stone-700">
//             View All <ArrowRight size={9} />
//           </span>
//         </div>

//         <div className="mt-3 grid grid-cols-2 gap-x-2.5 gap-y-4">
//           {products.map((product) => (
//             <ProductCard key={product.name} product={product} />
//           ))}
//         </div>
//       </section>

//       {/* PROMO */}
//       <section className="mx-3 overflow-hidden bg-[#e9e3d9]">
//         <div className="grid grid-cols-2">
//           <div className="flex flex-col justify-center p-3">
//             <p className="text-[6px] font-bold uppercase tracking-widest text-stone-500">
//               THE ESSENTIALS
//             </p>
//             <h3 className="mt-2 text-[15px] font-black uppercase leading-none text-stone-950">
//               Less Noise.
//               <br />
//               More Style.
//             </h3>
//             <p className="mt-2 text-[6px] leading-4 text-stone-600">
//               Minimal design. Maximum expression.
//             </p>
//             <span className="mt-3 flex items-center gap-1 text-[6px] font-bold uppercase tracking-widest">
//               Explore <ArrowRight size={9} />
//             </span>
//           </div>
//           <img
//             src={img("photo-1523398002811-999ca8dec234")}
//             alt="Streetwear essentials"
//             className="h-[130px] w-full object-cover"
//           />
//         </div>
//       </section>

//       {/* COLLECTIONS */}
//       <section className="bg-[#eee9df] px-3 py-5">
//         <div className="text-center">
//           <SectionTitle
//             eyebrow="FIND YOUR FIT"
//             title="Explore Collections"
//           />
//         </div>

//         <div className="mt-3 grid grid-cols-2 gap-2">
//           {collections.map((collection) => (
//             <div
//               key={collection.title}
//               className="relative h-[140px] overflow-hidden bg-stone-300"
//             >
//               <img
//                 src={img(collection.image)}
//                 alt={collection.title}
//                 className="h-full w-full object-cover"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
//               <div className="absolute bottom-2 left-2 right-1 text-white">
//                 <p className="text-[7px] font-black tracking-wider">
//                   {collection.title}
//                 </p>
//                 <p className="mt-1 text-[5px] text-white/80">
//                   {collection.subtitle}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* LOOKBOOK */}
//       <section className="relative h-[200px] overflow-hidden">
//         <img
//           src={img("photo-1523398002811-999ca8dec234")}
//           alt="Fashion lookbook"
//           className="h-full w-full object-cover"
//         />
//         <div className="absolute inset-0 bg-black/35" />

//         <div className="absolute bottom-4 left-3 text-white">
//           <p className="text-[6px] font-bold uppercase tracking-[.25em]">
//             OUR LATEST CAMPAIGN
//           </p>
// <h2 className="mt-2 text-[clamp(17px,6vw,24px)] font-black uppercase leading-[.95] tracking-[-.05em]">
//   BEYOND
//   <br />
//   ORDINARY.
// </h2>
//           <span className="mt-3 inline-flex items-center gap-1 border-b border-white pb-1 text-[6px] font-bold uppercase tracking-widest">
//             Discover Lookbook <ArrowUpRight size={9} />
//           </span>
//         </div>
//       </section>

//       {/* BRAND STORY */}
//       <section className="bg-[#171713] px-4 py-6 text-white">
//         <p className="text-[6px] font-bold uppercase tracking-[.3em] text-stone-400">
//           MORE THAN CLOTHING
//         </p>

//         <h2 className="mt-3 text-[22px] font-black uppercase leading-[.95] tracking-tight">
//           STYLE IS A
//           <br />
//           STATE OF MIND.
//         </h2>

//         <p className="mt-3 text-[7px] leading-[1.8] text-stone-400">
//           Inspired by individuality. Created for confidence. Designed for
//           those who never follow the ordinary.
//         </p>

//         <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3">
//           <span className="text-[9px] font-black tracking-[.2em]">
//             YOUR LOGO
//           </span>
//           <span className="text-[6px] tracking-widest text-stone-400">
//             YOUR STYLE. YOUR RULES.
//           </span>
//         </div>
//       </section>

//       {/* REVIEWS */}
//       <section className="px-3 py-5">
//         <div className="text-center">
//           <p className="text-[6px] font-bold uppercase tracking-widest text-stone-500">
//             THE COMMUNITY
//           </p>
//           <h2 className="mt-2 text-[13px] font-black uppercase text-stone-950">
//             Made To Be Worn.
//           </h2>
//         </div>

//         <div className="mt-3 border border-stone-200 bg-white p-3">
//           <div className="flex items-center gap-1 text-amber-500">
//             {[1, 2, 3, 4, 5].map((i) => (
//               <Star key={i} size={9} fill="currentColor" />
//             ))}
//           </div>
//           <p className="mt-2 text-[7px] italic leading-4 text-stone-600">
//             "Great fit, premium feel and a clean everyday look."
//           </p>
//           <p className="mt-2 text-[6px] font-bold uppercase tracking-wider text-stone-900">
//             — Customer feedback
//           </p>
//         </div>
//       </section>

//       {/* NEWSLETTER */}
//       <section className="bg-[#e9e3d9] px-4 py-5 text-center">
//         <p className="text-[6px] font-bold uppercase tracking-widest text-stone-500">
//           STAY CONNECTED
//         </p>
//         <h2 className="mt-2 text-[16px] font-black uppercase text-stone-950">
//           Join The Movement.
//         </h2>
//         <p className="mt-2 text-[7px] text-stone-600">
//           Get first access to exclusive drops.
//         </p>
//         <div className="mt-3 flex items-center justify-between border-b border-stone-500 pb-2">
//           <span className="text-[7px] text-stone-500">
//             Your email address
//           </span>
//           <ArrowRight size={11} />
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer className="bg-stone-950 px-3 py-5 text-center text-white">
//         <p className="text-[12px] font-black tracking-[.25em]">
//           YOUR LOGO
//         </p>
//         <p className="mt-2 text-[6px] tracking-[.2em] text-stone-400">
//           WEAR YOUR IDENTITY.
//         </p>

//         <div className="mt-4 flex justify-center gap-3 text-[6px] font-semibold uppercase tracking-wider text-stone-300">
//           <span>Shop</span>
//           <span>About</span>
//           <span>Contact</span>
//           <span>Privacy</span>
//         </div>

//         <FaInstagram size={13} className="mx-auto mt-4 text-stone-300" />

//         <p className="mt-3 text-[5px] text-stone-500">
//           © 2026 YOUR LOGO. ALL RIGHTS RESERVED.
//         </p>
//       </footer>
//     </div>
//   );
// }
import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ShoppingBag,
  Menu,
  Search,
  Star,
  Plus,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa";

/* ------------------------------------------------------------------ *
 *  All sizes are in `cqw` (1% of the phone screen's own width) and the
 *  scroll container is a size container, so the page lays out like a
 *  real ~390px mobile site scaled to fit. Nothing can clip horizontally
 *  and text never wraps differently at different mockup sizes.
 * ------------------------------------------------------------------ */

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`;

const PRODUCTS = [
  {
    name: "Essential Oversized",
    price: "₹899",
    image: "photo-1521572163474-6864f9cf17ab",
    label: "Bestseller",
  },
  {
    name: "Streetwear Classic",
    price: "₹1,099",
    image: "photo-1503341504253-dff4815485f1",
    label: "New",
  },
  {
    name: "Heavyweight Tee",
    price: "₹1,299",
    image: "photo-1523398002811-999ca8dec234",
    label: "Limited",
  },
  {
    name: "Everyday Essential",
    price: "₹999",
    image: "photo-1529139574466-a303027c1d8b",
    label: "Popular",
  },
];

const COLLECTIONS = [
  {
    title: "Oversized",
    subtitle: "Relaxed fit. Maximum comfort.",
    image: "photo-1521572163474-6864f9cf17ab",
  },
  {
    title: "Street Culture",
    subtitle: "Made for the streets.",
    image: "photo-1503341504253-dff4815485f1",
  },
];

const LABEL = "text-[2.6cqw] font-semibold uppercase tracking-[.24em]";

function Header() {
  return (
    <>
      <div className="bg-stone-950 py-[1.8cqw] text-center text-[2.4cqw] font-medium uppercase tracking-[.2em] text-white">
        Free shipping over ₹999
      </div>
      <header className="sticky top-0 z-30 flex h-[12cqw] items-center justify-between border-b border-[#e3ded2] bg-[#faf8f3]/95 px-[5cqw] backdrop-blur">
        <Menu className="h-[5cqw] w-[5cqw]" strokeWidth={1.6} />
        <span className="text-[3.7cqw] font-semibold tracking-[.3em] text-stone-950">
          YOUR LOGO
        </span>
        <div className="flex items-center gap-[3.4cqw]">
          <Search className="h-[4.8cqw] w-[4.8cqw]" strokeWidth={1.6} />
          <ShoppingBag className="h-[5cqw] w-[5cqw]" strokeWidth={1.6} />
        </div>
      </header>
    </>
  );
}

function SectionTitle({ eyebrow, title }) {
  return (
    <div>
      <p className={`${LABEL} text-stone-500`}>{eyebrow}</p>
      <h2 className="mt-[1.4cqw] text-[6.4cqw] font-black uppercase leading-none tracking-[-.03em] text-stone-950">
        {title}
      </h2>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <article className="min-w-0">
      <div className="relative aspect-[.8] overflow-hidden bg-[#e9e5dd]">
        <img
          src={img(product.image)}
          alt={product.name}
          draggable={false}
          className="h-full w-full object-cover"
        />
        <span className="absolute left-[2cqw] top-[2cqw] bg-[#faf8f3] px-[2cqw] py-[1.1cqw] text-[2.1cqw] font-semibold uppercase tracking-[.16em] text-stone-900">
          {product.label}
        </span>
        <span className="absolute bottom-[2.2cqw] right-[2.2cqw] flex h-[8cqw] w-[8cqw] items-center justify-center rounded-full bg-white shadow-[0_1cqw_3cqw_rgba(0,0,0,.18)]">
          <Plus className="h-[3.8cqw] w-[3.8cqw]" strokeWidth={1.8} />
        </span>
      </div>
      <div className="mt-[2.4cqw]">
        <p className="truncate text-[3.5cqw] font-semibold text-stone-900">
          {product.name}
        </p>
        <p className="mt-[0.8cqw] text-[3.3cqw] text-stone-600">
          {product.price}
        </p>
      </div>
    </article>
  );
}

export default function MobileSitePreview() {
  const scrollRef = useRef(null);

  /* Auto-scroll: pauses briefly at the bottom, then loops to the top.
     The exact position is tracked in `pos` because browsers can round
     `scrollTop` to whole pixels, which would stall sub-pixel steps. */
  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    let frame;
    let previous = 0;
    let pos = element.scrollTop;
    let hold = 0;
    let atEnd = false;

    const tick = (time) => {
      if (!previous) previous = time;
      const delta = Math.min(time - previous, 40);
      previous = time;

      const max = element.scrollHeight - element.clientHeight;

      if (max > 0) {
        // follow the viewer if they scroll manually
        if (Math.abs(element.scrollTop - pos) > 2) pos = element.scrollTop;

        if (hold > 0) {
          hold -= delta;
          if (hold <= 0 && atEnd) {
            atEnd = false;
            pos = 0;
            element.scrollTop = 0;
            hold = 800;
          }
        } else if (pos >= max - 1) {
          atEnd = true;
          hold = 1600;
        } else {
          // speed scales with width so one loop takes the same time at any size
          pos += delta * element.clientWidth * 0.00016;
          element.scrollTop = pos;
        }
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={scrollRef}
      className="h-full w-full overflow-y-auto overflow-x-hidden bg-[#faf8f3] [&::-webkit-scrollbar]:hidden"
      style={{
        containerType: "inline-size",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      <Header />

      {/* HERO */}
      <section className="bg-[#efeae0]">
        <div className="px-[6cqw] pb-[7cqw] pt-[9cqw]">
          <div className="flex items-center gap-[2.4cqw]">
            <span className="h-px w-[7cqw] bg-stone-900" />
            <p className={`${LABEL} text-stone-500`}>New collection · 2026</p>
          </div>

          <h1 className="mt-[5cqw] text-[15cqw] font-black uppercase leading-[.9] tracking-[-.06em] text-stone-950">
            Wear Your
            <br />
            <span className="text-stone-400">Identity.</span>
          </h1>

          <p className="mt-[4.6cqw] max-w-[78cqw] text-[3.9cqw] leading-[1.7] text-stone-600">
            Premium everyday essentials. Designed to express who you are.
          </p>

          <span className="mt-[6cqw] inline-flex items-center gap-[2.4cqw] bg-stone-950 px-[6cqw] py-[3.8cqw] text-[2.8cqw] font-semibold uppercase tracking-[.2em] text-white">
            Shop collection
            <ArrowUpRight className="h-[3.6cqw] w-[3.6cqw]" />
          </span>
        </div>

        <div className="relative h-[92cqw] overflow-hidden bg-[#d9d2c3]">
          <img
            src={img("photo-1529139574466-a303027c1d8b")}
            alt="Fashion campaign"
            draggable={false}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-[5cqw] left-[6cqw] text-white">
            <p className="text-[2.4cqw] font-semibold uppercase tracking-[.26em]">
              The street edition
            </p>
            <p className="mt-[1.6cqw] text-[5.6cqw] font-black uppercase tracking-[-.02em]">
              Own your style.
            </p>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="bg-stone-950 py-[3.2cqw] text-center text-[2.5cqw] font-semibold uppercase tracking-[.24em] text-white">
        Premium streetwear · Made for you
      </div>

      {/* NEW ARRIVALS */}
      <section className="px-[6cqw] py-[9cqw]">
        <div className="flex items-end justify-between">
          <SectionTitle eyebrow="Just dropped" title="New arrivals" />
          <span className="flex items-center gap-[1.4cqw] border-b border-stone-900 pb-[0.8cqw] text-[2.5cqw] font-semibold uppercase tracking-[.18em] text-stone-900">
            View all <ArrowRight className="h-[3.2cqw] w-[3.2cqw]" />
          </span>
        </div>
        <div className="mt-[6cqw] grid grid-cols-2 gap-x-[4cqw] gap-y-[8cqw]">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </section>

      {/* PROMO */}
      <section className="mx-[6cqw] overflow-hidden bg-[#e9e3d9]">
        <div className="grid grid-cols-2">
          <div className="flex flex-col justify-center p-[5cqw]">
            <p className={`${LABEL} text-stone-500`}>The essentials</p>
            <h3 className="mt-[3cqw] text-[6.4cqw] font-black uppercase leading-[.95] tracking-[-.03em] text-stone-950">
              Less noise.
              <br />
              More style.
            </h3>
            <p className="mt-[3cqw] text-[3.3cqw] leading-[1.6] text-stone-600">
              Minimal design. Maximum expression.
            </p>
            <span className="mt-[5cqw] flex items-center gap-[1.6cqw] text-[2.6cqw] font-semibold uppercase tracking-[.2em]">
              Explore <ArrowRight className="h-[3.4cqw] w-[3.4cqw]" />
            </span>
          </div>
          <img
            src={img("photo-1523398002811-999ca8dec234")}
            alt="Streetwear essentials"
            draggable={false}
            className="h-full min-h-[60cqw] w-full object-cover"
          />
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="mt-[9cqw] bg-[#efeae0] px-[6cqw] py-[9cqw]">
        <div className="text-center">
          <SectionTitle eyebrow="Find your fit" title="Collections" />
        </div>
        <div className="mt-[6cqw] grid grid-cols-2 gap-[3cqw]">
          {COLLECTIONS.map((collection) => (
            <div
              key={collection.title}
              className="relative h-[64cqw] overflow-hidden bg-stone-300"
            >
              <img
                src={img(collection.image)}
                alt={collection.title}
                draggable={false}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute bottom-[3.4cqw] left-[3.4cqw] right-[2cqw] text-white">
                <p className="text-[3.6cqw] font-bold uppercase tracking-[.14em]">
                  {collection.title}
                </p>
                <p className="mt-[1.2cqw] text-[2.7cqw] text-white/80">
                  {collection.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LOOKBOOK */}
      <section className="relative h-[110cqw] overflow-hidden bg-stone-800">
        <img
          src={img("photo-1523398002811-999ca8dec234")}
          alt="Fashion lookbook"
          draggable={false}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
        <div className="absolute bottom-[8cqw] left-[6cqw] right-[6cqw] text-white">
          <p className="text-[2.5cqw] font-semibold uppercase tracking-[.28em]">
            Our latest campaign
          </p>
          <h2 className="mt-[3cqw] text-[13cqw] font-black uppercase leading-[.92] tracking-[-.05em]">
            Beyond
            <br />
            Ordinary.
          </h2>
          <span className="mt-[5cqw] inline-flex items-center gap-[1.8cqw] border-b border-white pb-[1.2cqw] text-[2.6cqw] font-semibold uppercase tracking-[.2em]">
            Discover lookbook <ArrowUpRight className="h-[3.4cqw] w-[3.4cqw]" />
          </span>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="bg-[#14140f] px-[6cqw] py-[11cqw] text-white">
        <p className={`${LABEL} text-stone-400`}>More than clothing</p>
        <h2 className="mt-[4.4cqw] text-[11cqw] font-black uppercase leading-[.93] tracking-[-.05em]">
          Style is a
          <br />
          <span className="text-stone-500">state of mind.</span>
        </h2>
        <p className="mt-[5cqw] text-[3.7cqw] leading-[1.75] text-stone-400">
          Inspired by individuality. Created for confidence. Designed for those
          who never follow the ordinary.
        </p>
        <div className="mt-[8cqw] flex items-center justify-between border-t border-white/20 pt-[5cqw]">
          <span className="text-[3.4cqw] font-semibold tracking-[.28em]">
            YOUR LOGO
          </span>
          <span className="text-[2.4cqw] uppercase tracking-[.2em] text-stone-400">
            Your style. Your rules.
          </span>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="px-[6cqw] py-[9cqw]">
        <div className="text-center">
          <SectionTitle eyebrow="The community" title="Made to be worn." />
        </div>
        <div className="mt-[6cqw] border border-[#e3ded2] bg-white p-[6cqw]">
          <div className="flex items-center gap-[1.2cqw] text-amber-500">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                className="h-[4cqw] w-[4cqw]"
                fill="currentColor"
                strokeWidth={0}
              />
            ))}
          </div>
          <p className="mt-[4cqw] text-[4cqw] italic leading-[1.6] text-stone-700">
            “Great fit, premium feel and a clean everyday look.”
          </p>
          <p className="mt-[4cqw] text-[2.5cqw] font-semibold uppercase tracking-[.2em] text-stone-900">
            — Customer feedback
          </p>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-[#e9e3d9] px-[6cqw] py-[10cqw] text-center">
        <p className={`${LABEL} text-stone-500`}>Stay connected</p>
        <h2 className="mt-[3cqw] text-[8cqw] font-black uppercase leading-none tracking-[-.03em] text-stone-950">
          Join the movement.
        </h2>
        <p className="mt-[3.4cqw] text-[3.6cqw] text-stone-600">
          Get first access to exclusive drops.
        </p>
        <div className="mt-[6cqw] flex items-center justify-between border-b border-stone-500 pb-[3cqw] text-left">
          <span className="text-[3.6cqw] text-stone-500">Your email address</span>
          <ArrowRight className="h-[4.4cqw] w-[4.4cqw]" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-950 px-[6cqw] py-[9cqw] text-center text-white">
        <p className="text-[5cqw] font-semibold tracking-[.3em]">YOUR LOGO</p>
        <p className="mt-[3cqw] text-[2.4cqw] uppercase tracking-[.24em] text-stone-400">
          Wear your identity.
        </p>
        <div className="mt-[6cqw] flex justify-center gap-[5cqw] text-[2.6cqw] font-semibold uppercase tracking-[.16em] text-stone-300">
          <span>Shop</span>
          <span>About</span>
          <span>Contact</span>
          <span>Privacy</span>
        </div>
        <FaInstagram className="mx-auto mt-[6cqw] h-[5.4cqw] w-[5.4cqw] text-stone-300" />
        <p className="mt-[5cqw] text-[2.2cqw] tracking-[.1em] text-stone-500">
          © 2026 YOUR LOGO. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
}