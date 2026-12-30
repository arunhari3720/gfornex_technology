// import React, {useEffect, useRef, useState} from "react";
// import {Link} from "react-router-dom";
// import {Collapse, ConfigProvider, Drawer, theme} from "antd";
// import {
//   ArrowRightOutlined, ArrowLeftOutlined, ArrowDownOutlined, ShoppingOutlined,
//   ShoppingCartOutlined, SearchOutlined, AppstoreOutlined, CreditCardOutlined,
//   TruckOutlined, CheckCircleOutlined, DatabaseOutlined, ShopOutlined,
//   MinusOutlined, PlusOutlined, DeleteOutlined, HeartOutlined, TagsOutlined,
// } from "@ant-design/icons";
// import {
//   motion, AnimatePresence, MotionConfig, useScroll, useTransform, useSpring,
//   useReducedMotion, useMotionValueEvent, useMotionValue,
// } from "motion/react";


// const pageUrl = "https://gfornex.com/services/ecommerce-development";
// const seoTitle =
//   "E-commerce Website Development in Madurai | Gfornex Technologies";
// const seoDescription =
//   "Gfornex Technologies offers e-commerce website development in Madurai with mobile-friendly product catalogues, UPI checkout, delivery options and store SEO.";
// const products = [
//   {
//     id: "tote",
//     name: "Everyday tote",
//     category: "Accessories",
//     price: 799,
//     art: "tote",
//     color: "#dce8fa",
//   },
//   {
//     id: "bottle",
//     name: "Studio bottle",
//     category: "Lifestyle",
//     price: 649,
//     art: "bottle",
//     color: "#e4ebf5",
//   },
//   {
//     id: "headphones",
//     name: "Studio headphones",
//     category: "Electronics",
//     price: 1699,
//     art: "headphones",
//     color: "#dceafe",
//   },
//   {
//     id: "box",
//     name: "Essentials set",
//     category: "Lifestyle",
//     price: 999,
//     art: "box",
//     color: "#e9eefa",
//   },
// ];
// const capabilities = [
//   {
//     name: "Product catalogue",
//     headline: "Make every product easy to find.",
//     desc: "Organize products, categories, variations and search filters so customers can discover what they need quickly.",
//     icon: AppstoreOutlined,
//     view: "catalogue",
//   },
//   {
//     name: "Shopping & checkout",
//     headline: "A simpler journey from cart to order.",
//     desc: "Create clear cart and checkout experiences with supported payment options and practical delivery rules.",
//     icon: ShoppingCartOutlined,
//     view: "checkout",
//   },
//   {
//     name: "Store management",
//     headline: "Manage the work behind the storefront.",
//     desc: "Plan product management, order status, inventory and operational workflows around your business.",
//     icon: DatabaseOutlined,
//     view: "orders",
//   },
//   {
//     name: "Product visibility",
//     headline: "Help the right people discover your products.",
//     desc: "Build useful product and category content, structured navigation, responsive layouts and measurement foundations.",
//     icon: SearchOutlined,
//     view: "search",
//   },
// ];
// const bookPages = [
//   {
//     name: "Discover",
//     icon: SearchOutlined,
//     heading: "Find the right product.",
//     desc: "Categories, search and useful product details help customers understand the choices available.",
//     view: "catalogue",
//   },
//   {
//     name: "Choose",
//     icon: HeartOutlined,
//     heading: "Make the decision easier.",
//     desc: "Clear options, product information and transparent pricing help shoppers choose what fits.",
//     view: "product",
//   },
//   {
//     name: "Checkout",
//     icon: CreditCardOutlined,
//     heading: "Make placing an order simple.",
//     desc: "Give customers a clear order summary, supported payment methods and an understandable delivery flow.",
//     view: "checkout",
//   },
//   {
//     name: "Fulfil",
//     icon: TruckOutlined,
//     heading: "Keep the order moving.",
//     desc: "Connect order information to practical business workflows, fulfilment and customer updates.",
//     view: "orders",
//   },
// ];
// const faqs = [
//   [
//     "How much does an e-commerce website cost in Madurai?",
//     "Pricing depends on the number of products, catalogue complexity, payment and delivery integrations, management features and design requirements. We provide a scoped proposal after understanding your business.",
//   ],
//   [
//     "Can I manage products and orders myself?",
//     "Product and order management can be included in the agreed project scope. We review your catalogue, inventory and staff workflows before deciding the right solution.",
//   ],
//   [
//     "Can you integrate UPI and online payments?",
//     "Payment gateway integration can be included using supported payment methods and an eligible merchant account. Availability depends on the selected provider and its approval process.",
//   ],
//   [
//     "Will my online store work on mobile?",
//     "Responsive storefront layouts are part of our approach. Mobile browsing, product selection and checkout journeys are tested as agreed in your project scope.",
//   ],
//   [
//     "Do you help with SEO for online stores?",
//     "Yes. We can build technical and on-page SEO foundations, including product content, category structure and useful internal links. Search positions and sales cannot be guaranteed.",
//   ],
//   [
//     "What should I share with Gfornex Technologies for a website quotation?",
//     "Send a sample product list, a few photos and the delivery areas you serve. Include one example of a typical order, from product selection to dispatch. If you use billing or inventory software, tell us its name so we can check integration options and separate launch requirements from later improvements.",
//   ],
//   [
//     "Can my store offer pickup in Madurai and shipping across India?",
//     "Yes, if your business supports both options. We can plan local pickup instructions, delivery PIN codes and shipping charges based on your courier arrangements. A customer can then see the available choices and estimated cost before choosing a payment method.",
//   ],
//   [
//     "Should I choose WooCommerce or a custom React storefront?",
//     "WooCommerce may suit a store with a standard catalogue and familiar order management needs. A custom React storefront may be useful if buyers need a product configurator, approval steps or a connection to an existing inventory system. We compare the setup work, ongoing maintenance and daily tasks your team will handle.",
//   ],
//   [
//     "Can you redesign my existing e-commerce site and keep its product URLs?",
//     "We can review the current catalogue and identify important product and category URLs before the redesign. Where a URL needs to change, we can map it to the closest relevant replacement, set up redirects and check internal links after launch. Search positions may still change during a migration.",
//   ],
//   [
//     "How long does it take to launch an online store?",
//     "The schedule depends on how much product information is ready and which integrations need testing. A shop with prepared images, prices and delivery rules has a different timeline from a wholesale portal with customer-specific pricing. We can outline design, catalogue setup, checkout testing and launch milestones after reviewing your requirements.",
//   ],
//   [
//     "How can I check whether my e-commerce website is bringing in customers?",
//     "Start with the actions that matter to your business. A retail store may track product views, additions to cart and completed purchases. A wholesaler may track qualified quote requests. We can plan these events alongside search reporting so you can compare visits with actual orders or enquiries.",
//   ],
// ];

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
//     script.id = "gfornex-ecommerce-service-schema";
//     script.type = "application/ld+json";
//     script.textContent = JSON.stringify({
//       "@context": "https://schema.org",
//       "@graph": [
//         {
//           "@type": "Service",
//           name: "E-commerce Website Development",
//           serviceType: "E-commerce website development",
//           "@id": pageUrl + "#service",
//           url: pageUrl,
//           description: seoDescription,
//           provider: {
//             "@type": "Organization",
//             name: "Gfornex Technologies",
//             telephone: "+917397052527",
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
//               name: "E-commerce Development",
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
// function Reveal({ children, className = "", delay = 0 }) {
//   const reduce = useReducedMotion();
//   return (
//     <motion.div
//       className={className}
//       initial={reduce ? false : { opacity: 0, y: 24 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
//     >
//       {children}
//     </motion.div>
//   );
// }
// function money(n) {
//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(n);
// }

// const details = {
//   tote: ["A white canvas carryall with long shoulder straps.", "Size", ["Regular","Oversized"]],
//   bottle: ["A stainless steel bottle with a carry loop.", "Capacity", ["500 ml","750 ml"]],
//   headphones: ["Cushioned black over-ear headphones.", "Connection", ["Wireless","Wired"]],
//   box: ["A set of ribboned gift boxes for keepsakes and small objects.", "Set size", ["Small","Large"]],
// };
// const ease = [.22,1,.36,1];
// const spring = {stiffness:185,damping:29,mass:.7};
// const pair = {hidden:{},shown:{transition:{staggerChildren:.085}}};
// const lift = {hidden:{y:18,opacity:0},shown:{opacity:1,y:0,transition:{duration:.58,ease}}};
// const turn = {hidden:{y:"112%"},shown:{y:"0%",transition:{duration:.84,ease}}};
// const viewport = {once:true,amount:.08};
// const num = i => String(i+1).padStart(2,"0");
// const choice = p => details[p.id][2][0];

// function useScene(offset=["start end","end start"]) {
//   const ref=useRef(null);
//   const reduced=useReducedMotion();
//   const {scrollYProgress}=useScroll({target:ref,offset});
//   const progress=useSpring(scrollYProgress,spring);
//   return {ref,reduced,progress,raw:scrollYProgress};
// }
// // All pinned scenes share one passive listener. Measure the stationary track,
// // never the animated child. Native sticky handles the common case.
// const pinReaders = new Set();
// let pendingPinFrame = 0;
// function schedulePins() {
//   if (pendingPinFrame) return;
//   pendingPinFrame = requestAnimationFrame(() => {
//     pendingPinFrame = 0;
//     const updates = Array.from(pinReaders, read => read());
//     updates.forEach(update => update?.());
//   });
// }

// function usePinTrack(stack = false) {
//   const ref = useRef(null);
//   const raw = useMotionValue(0);
//   const reduced = useReducedMotion();
//   useEffect(() => {
//     const track = ref.current;
//     if (!track || reduced) return;
//     const pins = Array.from(track.children).filter(node => node.hasAttribute("data-pin"));
//     let fallback = false;
//     let scroller = null;

//     function inspectParents() {
//       fallback = false;
//       scroller = null;
//       for (let p = track.parentElement; p && p !== document.documentElement; p = p.parentElement) {
//         const style = getComputedStyle(p);
//         const mode = style.overflowY || style.overflow;
//         if (p !== document.body && /hidden|auto|scroll|overlay/.test(mode)) {
//           // A horizontal overflow wrapper can silently capture sticky positioning.
//           fallback = true;
//           if (/auto|scroll|overlay/.test(mode) && p.scrollHeight > p.clientHeight + 1) {
//             scroller = p;
//             break;
//           }
//         }
//       }
//       track.classList.toggle("ec-pin-fallback", fallback);
//       schedulePins();
//     }

//     function measure() {
//       const rect = track.getBoundingClientRect();
//       const bounds = scroller?.getBoundingClientRect();
//       const top = Math.max(0, bounds?.top ?? 0);
//       const bottom = Math.min(window.innerHeight, bounds?.bottom ?? window.innerHeight);
//       const available = bottom - top;
//       const header = parseFloat(getComputedStyle(track).getPropertyValue("--ec-header")) || 0;
//       const values = pins.map((node, i) => {
//         const height = node.offsetHeight;
//         // A tall card scrolls normally until its bottom is visible.
//         const inset = Math.min(available - height - 12,
//           stack ? header + i * 12 : Math.max(header, (available - height) / 2));
//         const start = fallback ? node.offsetTop : 0;
//         const distance = Math.max(0, rect.height - height - start);
//         const shift = Math.min(distance, Math.max(0, top + inset - rect.top - start));
//         return {node, inset, shift, fraction:distance ? shift / distance : 0};
//       });
//       return () => {
//         values.forEach(({node,inset,shift}) => {
//           const y = fallback ? 'translate3d(0,' + shift + 'px,0)' : '';
//           const offset = fallback ? '0px' : inset + 'px';
//           if (node.style.top !== offset) node.style.top = offset;
//           if (node.style.transform !== y) node.style.transform = y;
//         });
//         if (!stack && values.length) raw.set(values[0].fraction);
//       };
//     }
//     pinReaders.add(measure);
//     if (pinReaders.size === 1) {
//       window.addEventListener("scroll",schedulePins,{passive:true,capture:true});
//     }
//     inspectParents();
//     const observer = new ResizeObserver(schedulePins);
//     [track,...pins,track.closest(".ec-page")].forEach(node => node && observer.observe(node));
//     window.addEventListener("resize",inspectParents);
//     return () => {
//       observer.disconnect();
//       window.removeEventListener("resize",inspectParents);
//       pinReaders.delete(measure);
//       if (!pinReaders.size) {
//         window.removeEventListener("scroll",schedulePins,true);
//         cancelAnimationFrame(pendingPinFrame);
//         pendingPinFrame = 0;
//       }
//       track.classList.remove("ec-pin-fallback");
//       pins.forEach(node => {node.style.top="";node.style.transform="";});
//     };
//   },[raw,reduced,stack]);
//   return {ref,raw,reduced};
// }

// function useDesktop() {
//   const [wide,setWide]=useState(false);
//   useEffect(()=>{
//     const mq=window.matchMedia("(min-width: 960px) and (min-height: 720px)");
//     const sync=()=>setWide(mq.matches);
//     sync();
//     mq.addEventListener("change",sync);
//     return ()=>mq.removeEventListener("change",sync);
//   },[]);
//   return wide;
// }
// function Kicker({children}) {
//   return <div className="ec-kicker">{children}</div>;
// }
// function Heading({label,first,last,body}) {
//   return <Reveal className="ec-heading">
//     <Kicker>{label}</Kicker>
//     <h2>{first} <em>{last}</em></h2>
//     {body && <p>{body}</p>}
//   </Reveal>;
// }
// // Unsplash photography credits and fixed CDN URLs.
// const photos = {
//   tote: "https://images.unsplash.com/photo-1548863227-3af567fc3b27", // Rahul Bhogal · lihCTIOP28U
//   bottle: "https://images.unsplash.com/photo-1616170919057-5946e5f0c9f6", // Elias Kauerhof · 51HsL1iAknQ
//   headphones: "https://images.unsplash.com/photo-1620360643011-62ca208f4148", // Billy Freeman · yk-jzxSIk90
//   box: "https://images.unsplash.com/photo-1697719274531-5b647347a1ed", // Igor Omilaev · 7aozTzUb4yE
// };

// const photoAlt = {
//   tote: "White printed canvas tote against a white brick wall",
//   bottle: "Stainless steel bottle held against a blue sky",
//   headphones: "Black over-ear headphones on a blue surface",
//   box: "Dark gift boxes tied with blue ribbons",
// };

// function ProductArt({product,compact=false,priority=false}) {
//   return (
//     <span className={"ec-photo"+(compact?" ec-small":"")}>
//       <img src={photos[product.id] + (compact ? "?auto=format&fit=max&w=240&q=80" : "?auto=format&fit=max&w=1200&q=85")}
//         onError={event=>{
//           const img = event.currentTarget;
//           if (img.src.includes("?")) img.src = photos[product.id];
//         }}
//         alt={compact?"":photoAlt[product.id]}
//         loading={priority?"eager":"lazy"} decoding="async"/>
//     </span>
//   );
// }
// function Arrows({move,previous,next}) {
//   return <div className="ec-arrows">
//     <button type="button" aria-label={previous} onClick={()=>move(-1)}><ArrowLeftOutlined/></button>
//     <button type="button" aria-label={next} onClick={()=>move(1)}><ArrowRightOutlined/></button>
//   </div>;
// }

// function StorePreview({onAdd,onOpen,onDetails,count,zoom}) {
//   const [active,setActive]=useState(0);
//   const [category,setCategory]=useState("All");
//   const [direction,setDirection]=useState(1);
//   const reduced=useReducedMotion();
//   const list=category==="All"?products:products.filter(p=>p.category===category);
//   const product=list[active] || list[0];
//   const change=dir=>{
//     setDirection(Math.sign(dir));
//     setActive(i=>(i+dir+list.length)%list.length);
//   };
//   return <div className="ec-store" role="region" aria-label="Interactive illustrative online store">
//     <div className="ec-store-nav">
//       <strong>STUDIO<span>.</span></strong>
//       <span>Demo storefront</span>
//       <button type="button" onClick={onOpen} aria-label={"Open demo cart, "+count+" items"}><ShoppingOutlined/> ({count})</button>
//     </div>
//     <div className="ec-categories" role="group" aria-label="Product category">
//       {["All","Accessories","Lifestyle","Electronics"].map(c=>
//         <button type="button" key={c} aria-pressed={category===c} onClick={()=>{setActive(0);setCategory(c);}}>{c}</button>)}
//     </div>
//     <div className="ec-window">
//       <motion.div className="ec-depth" style={reduced?{}:{scale:zoom}}>
//         <AnimatePresence initial={false}>
//           <motion.button type="button" key={product.id} className="ec-scene" onClick={()=>onDetails(product)}
//             aria-label={"Details for "+product.name}
//             initial={reduced?false:{opacity:0,x:direction*25,scale:1.04}} animate={{opacity:1,x:0,scale:1}}
//             exit={reduced?undefined:{opacity:0}} transition={{duration:.45,ease}}>
//             <ProductArt product={product} priority/>
//           </motion.button>
//         </AnimatePresence>
//       </motion.div>
//       <div className="ec-caption">
//         <span>New collection &nbsp; / &nbsp; {num(products.indexOf(product))}</span>
//         <h2>Made for <em>everyday.</em></h2>
//       </div>
//       {list.length>1 && <Arrows previous="Previous product" next="Next product" move={change}/>}
//     </div>
//     <div className="ec-buy">
//       <button type="button" onClick={()=>onDetails(product)}><strong>{product.name}</strong><small>{money(product.price)} · {choice(product)} · Details ↗</small></button>
//       <button className="ec-btn" type="button" onClick={()=>onAdd(product)} aria-label={"Add "+product.name+" to demo cart"}><PlusOutlined/> Add</button>
//     </div>
//     <div className="ec-bottom">
//       <div className="ec-thumbs">
//         {products.map((p,i)=><button type="button" key={p.id} aria-pressed={p===product} aria-label={"View "+p.name}
//           onClick={()=>{setCategory("All");setDirection(i>products.indexOf(product)?1:-1);setActive(i);}}>
//           <ProductArt product={p} compact/>
//         </button>)}
//       </div>
//       <small>Illustrative products &amp; prices. No real orders or payments.</small>
//     </div>
//   </div>;
// }

// function Hero(props) {
//   const {ref,reduced,progress}=useScene(["start start","end start"]);
//   const y=useTransform(progress,[0,1],[0,-40]);
//   const fade=useTransform(progress,[.16,.85],[1,.45]);
//   const depth=useTransform(progress,[0,1],[1,1.045]);
//   const scale=useTransform(progress,[0,1],[1,.94]);
//   const drift=useTransform(progress,[0,1],[0,30]);
//   const badge=useTransform(progress,[0,1],[0,-7]);
//   return <section ref={ref} className="ec-hero">
//     <div className="ec-shell">
//       <nav className="ec-breadcrumb" aria-label="Breadcrumb">
//         <Link to="/">Home</Link> / <Link to="/services">Services</Link> / <span aria-current="page">E-commerce Development</span>
//       </nav>
//       <div className="ec-hero-grid">
//         <motion.div className="ec-intro" variants={pair} initial={reduced?false:"hidden"} animate="shown" style={reduced?{}:{y,opacity:fade}}>
//           <Kicker>Gfornex Technologies · E-commerce</Kicker>
//           <h1>{["E-commerce","website","development","in Madurai."].map((line,i)=>
//             <motion.span key={line} className={"ec-line"+(i===3?" ec-accent":"")} variants={pair}>
//               {line.split(" ").map(word=><motion.span key={word} variants={turn}>{word} </motion.span>)}{" "}
//             </motion.span>)}</h1>
//           <motion.p className="ec-lead" variants={lift}>Turn product discovery into a better shopping experience.</motion.p>
//           <motion.p variants={lift}>Gfornex Technologies builds mobile-friendly e-commerce websites in Madurai. We design product catalogues, shopping carts and checkout flows around how your customers buy and how your team manages orders.</motion.p>
//           <motion.div variants={lift} className="ec-actions">
//             <Link to="/contact" className="ec-btn">Build your online store <ArrowRightOutlined/></Link>
//             <a href="#ec-capabilities" className="ec-text">Explore features <ArrowDownOutlined/></a>
//           </motion.div>
//         </motion.div>
//         <motion.div style={reduced?{}:{scale,y:drift}}>
//           <motion.div className="ec-store-wrap" initial={reduced?false:{y:25,rotateX:5,opacity:0,scale:.97}} animate={{y:0,rotateX:0,opacity:1,scale:1}} transition={{duration:.85,ease}}>
//             <StorePreview {...props} zoom={depth}/>
//             <motion.span className="ec-ready" style={reduced?{}:{y:badge}}>
//               <CheckCircleOutlined/> Mobile-ready
//             </motion.span>
//           </motion.div>
//         </motion.div>
//       </div>
//       <div className="ec-foot">
//         <span>Responsive storefront</span><span>Catalogue · Checkout · Order management</span>
//         <a href="#ec-capabilities">Explore the shopping experience <ArrowDownOutlined/></a>
//       </div>
//     </div>
//   </section>;
// }

// function RailCard({p,index,onDetails,onAdd,track}) {
//   const ref=useRef(null);
//   const reduced=useReducedMotion();
//   const {scrollXProgress}=useScroll({container:track,target:ref,axis:"x",offset:["start end","end start"]});
//   const tilt=useTransform(scrollXProgress,[0,.36,.64,1],[5,0,0,-5]);

//   return <article className="ec-rail-card" ref={ref}>
//     <motion.div style={reduced?{}:{rotateY:tilt,transformPerspective:1100}}>
//       <motion.div initial={reduced?false:{clipPath:"inset(0 0 88% 0)",y:10}} whileInView={{clipPath:"inset(0 0 0% 0)",y:0}}
//         viewport={viewport} transition={{duration:.68,delay:index*.06,ease}}>
//         <button className="ec-photo-link" type="button" aria-label={"Explore "+p.name} onClick={()=>onDetails(p)}>
//           <ProductArt product={p}/>
          
//         </button>
//       </motion.div>
//       <div className="ec-buy">
//         <button type="button" onClick={()=>onDetails(p)}><small>{num(index)} / {p.category}</small><strong>{p.name}</strong>{money(p.price)}</button>
//         <button className="ec-quick" type="button" aria-label={"Add "+p.name+" to demo cart"} onClick={()=>onAdd(p)}><PlusOutlined/> Add</button>
//       </div>
//     </motion.div>
//   </article>;
// }
// function ProductRail({onAdd,onOpen,onDetails,count,desktop}) {
//   const rail=useRef(null);
//   const manual=useRef(false);
//   const touchOrigin=useRef(null);
//   const pin=usePinTrack();
//   const takeControl=()=>{manual.current=true;};
//   useMotionValueEvent(pin.raw,"change",position=>{
//     const el=rail.current;
//     if(!el || pin.reduced)return;
//     if(!manual.current) el.scrollLeft=position*(el.scrollWidth-el.clientWidth);
//     if(position<=0 || position>=1) manual.current=false;
//   });
//   // Measure the stationary frame. The native horizontal scroller stays inside it.
//   const {ref,progress,reduced}=useScene(["start end","start 28%"]);
//   const pitch=useTransform(progress,[0,.78,1],[17,1,0]);
//   const scale=useTransform(progress,[0,.9,1],[desktop ? .87 : .965,1,1]);
//   const rise=useTransform(progress,[0,1],[desktop ? 54 : 18,0]);
//   const {scrollXProgress}=useScroll({container:rail});
//   const move=dir=>{
//     takeControl();
//     const el=rail.current;
//     const max=el.scrollWidth-el.clientWidth;
//     const step=el.children[1].getBoundingClientRect().left-el.children[0].getBoundingClientRect().left;
//     const left=dir>0 && el.scrollLeft>=max-2?0:dir<0 && el.scrollLeft<2?max:el.scrollLeft+step*dir;
//     el.scrollTo({left,behavior:reduced?"auto":"smooth"});
//   };
//   return <section className="ec-shell ec-section" id="ec-products">
//     <Heading label="Product discovery" first="A storefront customers" last="want to explore." body="Showcase products in a way that helps customers browse, compare and choose."/>
//     <div ref={ref} className="ec-gallery-frame">
//       <div ref={pin.ref} className="ec-gallery-track ec-pin-track">
//       <div data-pin="" className="ec-gallery-lock">
//       <motion.div className="ec-gallery-panel" style={reduced ? {} : {
//         y:rise,scale,rotateX:desktop ? pitch : 0,transformPerspective:1400
//       }}>
//     <div className="ec-row">
//       <Kicker>Illustrative product rail</Kicker>
//       <Arrows move={move} previous="Scroll products left" next="Scroll products right"/>
//     </div>
//     <div ref={rail} onKeyDown={takeControl}
//       onTouchStart={e=>{
//         const finger=e.touches[0];
//         touchOrigin.current=[finger.clientX,finger.clientY];
//       }}
//       onTouchMove={e=>{
//         if(!touchOrigin.current)return;
//         const [x,y]=touchOrigin.current;
//         const dx=Math.abs(e.touches[0].clientX-x);
//         if(dx>6 && dx>Math.abs(e.touches[0].clientY-y))takeControl();
//       }}
//       onWheel={e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey)takeControl();}}
//       className="ec-product-rail" role="region" aria-label="Demo products" tabIndex={0}>
//       {products.map((p,i)=><RailCard key={p.id} p={p} index={i} track={rail} onDetails={onDetails} onAdd={onAdd}/>)}
//     </div>
//     <div className="ec-track"><motion.div style={{scaleX:scrollXProgress}}/></div>
//       </motion.div>
//       </div>
//       </div>
//     </div>
//     <div className="ec-row">
//       <small>This is a design concept using illustrative products and sample prices.</small>
//       <button type="button" className="ec-text" onClick={onOpen}>View demo cart ({count}) <ShoppingCartOutlined/></button>
//     </div>
//   </section>;
// }

// function MiniScreen({ view }) {
//   return (
//     <div className="ec-mini" aria-label={"Concept " + view + " interface"}>
//       <div className="ec-mini-top">
//         <span className="ec-mini-dots">
//           <i />
//           <i />
//           <i />
//         </span>
//         <span>Store workspace</span>
//         <ShoppingOutlined />
//       </div>
//       {view === "catalogue" && (
//         <div className="ec-mini-body">
//           <div className="ec-mini-search">
//             <SearchOutlined /> Search products <TagsOutlined />
//           </div>
//           <div className="ec-mini-products">
//             {products.slice(0, 3).map((p) => (
//               <div key={p.id}>
//                 <ProductArt product={p} compact />
//                 <strong>{p.name}</strong>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//       {view === "product" && (
//         <div className="ec-mini-body ec-mini-product">
//           <ProductArt product={products[0]} compact />
//           <div>
//             <strong>Everyday tote</strong>
//             <span className="ec-hint">
//               Product details and variations
//             </span>
//             <div className="ec-mini-swatches">
//               <i />
//               <i />
//               <i />
//             </div>
//             <span className="ec-mini-pill">Select option</span>
//           </div>
//         </div>
//       )}
//       {view === "checkout" && (
//         <div className="ec-mini-body">
//           <div className="ec-mini-checkout">
//             <span>Order summary</span>
//             <span>Sample amount</span>
//           </div>
//           {[
//             [ShoppingCartOutlined, "Shopping cart"],
//             [CreditCardOutlined, "Payment options"],
//             [TruckOutlined, "Delivery details"],
//           ].map(([Icon, label]) => (
//             <div className="ec-mini-row" key={label}>
//               <Icon />
//               <strong>{label}</strong>
//               <CheckCircleOutlined />
//             </div>
//           ))}
//         </div>
//       )}
//       {view === "orders" && (
//         <div className="ec-mini-body">
//           <div className="ec-mini-checkout">
//             <span>Order management</span>
//             <span>Example status</span>
//           </div>
//           {[
//             ["Order A", "Processing"],
//             ["Order B", "Ready to ship"],
//             ["Order C", "Complete"],
//           ].map(([label, status]) => (
//             <div className="ec-mini-row" key={label}>
//               <strong>{label}</strong>
//               <span>{status}</span>
//             </div>
//           ))}
//         </div>
//       )}
//       {view === "search" && (
//         <div className="ec-mini-body">
//           <div className="ec-mini-search">
//             <SearchOutlined /> everyday tote near me
//           </div>
//           <div className="ec-mini-result">
//             <small>Example search listing</small>
//             <strong>Everyday Tote · Online Store</strong>
//             <span>Discover product details, options and prices.</span>
//           </div>
//           <div className="ec-mini-checkout">
//             <span>Product content</span>
//             <span>Category links</span>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function Panel({item,i,progress,desktop}) {
//   const reduced=useReducedMotion();
//   const scale=useTransform(progress,[i/4,i/4+.23],[1,.95]);
//   const product=products[[0,1,3,2][i]];
//   return <div data-pin="" className={"ec-panel ec-layout-"+i} style={{"--n":i}}>
//     <motion.article style={desktop&&!reduced&&i<3?{scale}:{}}
//       initial={reduced?false:"hidden"} variants={pair} whileInView="shown" viewport={viewport}>
//       <motion.div className="ec-panel-copy" variants={pair}>
//         <motion.div variants={lift} className="ec-row"><Kicker>{num(i)} / {item.name}</Kicker><item.icon/></motion.div>
//         <motion.h3 variants={lift}>{item.headline}</motion.h3>
//         <motion.p variants={lift}>{item.desc}</motion.p>
//       </motion.div>
//       <motion.div className="ec-panel-art" variants={{
//         hidden:{clipPath:"inset(0 0 100% 0)",rotate:desktop?(i%2?3:-3):0,scale:.95},
//         shown:{clipPath:"inset(0 0 0% 0)",rotate:0,scale:1,transition:{duration:.78,ease}}
//       }}>
//         <ProductArt product={product}/>
//         <motion.div variants={lift}><MiniScreen view={item.view}/></motion.div>
//       </motion.div>
//     </motion.article>
//   </div>;
// }
// function Capabilities({desktop}) {
//   const {ref}=usePinTrack(true);
//   const {scrollYProgress}=useScroll({target:ref,offset:["start 15%","end 15%"]});
//   const progress=useSpring(scrollYProgress,spring);
//   return <section className="ec-dark" id="ec-capabilities">
//     <div className="ec-shell ec-section">
//       <Heading label="What we build" first="Designed for shopping." last="Built for business."
//         body="From the customer-facing storefront to the workflows behind it, we scope the right digital features for your store."/>
//       <div ref={ref} className="ec-stack ec-pin-track">
//         {capabilities.map((item,i)=><Panel key={item.name} item={item} i={i} progress={progress} desktop={desktop}/>)}
//       </div>
//     </div>
//   </section>;
// }

// function JourneyBook({desktop}) {
//   const [active,setActive]=useState(0);
//   const [direction,setDirection]=useState(1);
//   const [closed,setClosed]=useState(false);
//   const {ref,reduced,raw}=usePinTrack();
//   const progress=useSpring(raw,spring);
//   const lastZone=useRef(0);
//   const page=bookPages[active];
//   const drift=useTransform(progress,[0,1],[8,-8]);
//   const select=index=>{
//     if(index<0||index>=bookPages.length)return;
//     setDirection(index>=active?1:-1);
//     setClosed(false);
//     setActive(index);
//   };
//   // Manual selection remains in control until a different scroll chapter begins.
//   useMotionValueEvent(raw,"change",value=>{
//     if(reduced)return;
//     const zone=Math.min(3,Math.floor(value*4));
//     if(zone!==lastZone.current){lastZone.current=zone;select(zone);}
//   });
//   const turnPage={
//     enter:d=>desktop?{rotateY:d>0?78:-82,opacity:.25}:{x:14*d,opacity:0},
//     read:{rotateY:0,x:0,opacity:1},
//     leave:d=>desktop?{rotateY:d>0?-85:75,opacity:0}:{x:-12*d,opacity:0},
//   };
//   return <section className="ec-shell ec-section ec-journey">
//     <Heading label="The customer journey" first="Every step matters." last="Turn the page."
//       body="Explore how an online store can support a customer from discovery through fulfilment."/>
//     <div ref={ref} className="ec-book-scroll ec-pin-track">
//       <div data-pin="" className="ec-pin">
//         <div className="ec-book" role="group" aria-label="Shopping experience book" onKeyDown={e=>{
//           if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();select(active+(e.key==="ArrowRight"?1:-1));}
//         }}>
//           <div className="ec-cloth">
//             <motion.div style={reduced||!desktop?{}:{y:drift}}>
//               <Kicker>Shopping experience</Kicker>
//               <h3>From browse<br/><em>to buy.</em></h3>
//               <div className="ec-chapters">
//                 {bookPages.map((b,i)=><button type="button" key={b.name} onClick={()=>select(i)} aria-current={i===active?"step":undefined}>
//                   <span>{num(i)}</span>{b.name}<ArrowRightOutlined/>
//                 </button>)}
//               </div>
//             </motion.div>
//           </div>
//           <div className="ec-leaves">
//             <AnimatePresence mode="wait" initial={false} custom={direction}>
//               <motion.div key={page.name} className="ec-page-sheet" aria-hidden={closed} custom={direction}
//                 variants={turnPage} initial={reduced?false:"enter"} animate="read" exit={reduced?undefined:"leave"}
//                 transition={{duration:reduced ? 0 : desktop ? .33 : .18,ease}}>
//                 <Kicker><page.icon/> {page.name}</Kicker>
//                 <h3>{page.heading}</h3><p>{page.desc}</p>
//                 <MiniScreen view={page.view}/>
//               </motion.div>
//             </AnimatePresence>
//             <motion.div className="ec-cover" aria-hidden="true" initial={false}
//               animate={{rotateY:desktop&&!reduced&&!closed?-178:0,opacity:closed?1:0}}
//               transition={{duration:reduced?0:desktop? .75:.22,ease,opacity:{duration:reduced?0:.2,delay:closed?0:desktop&&!reduced? .4:0}}}>
//               <Kicker>Studio · Commerce</Kicker><em>From browse<br/>to buy.</em><span>GFORNEX TECHNOLOGIES</span>
//             </motion.div>
//           </div>
//         </div>
//         <div className="ec-book-nav">
//           <button type="button" className="ec-text" onClick={()=>setClosed(v=>!v)}>{closed?"Open book":"Close book"}</button>
//           <div className="ec-arrows">
//             <button type="button" disabled={!active} aria-label="Previous journey page" onClick={()=>select(active-1)}><ArrowLeftOutlined/></button>
//             <span aria-live="polite">{num(active)} / 04</span>
//             <button type="button" disabled={active===3} aria-label="Next journey page" onClick={()=>select(active+1)}><ArrowRightOutlined/></button>
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>;
// }

// function PlatformSection({desktop}) {
//   const {ref,raw,reduced}=usePinTrack();
//   const progress=useSpring(raw,spring);
//   // The diagram follows the actual pin interval, including on touch screens.
//   const zoom=useTransform(progress,[0,.45,.68,1],[desktop ? .86:.965,1,1,.98]);
//   const artY=useTransform(progress,[0,1],[desktop?105:36,desktop?-105:-36]);
//   const artScale=useTransform(progress,[0,.5,1],[1,desktop?1.18:1.06,1.02]);
//   const frontY=useTransform(progress,[0,.5,1],desktop?[-24,0,24]:[-6,0,6]);
//   const engineY=useTransform(progress,[0,.5,1],desktop?[30,0,-24]:[6,0,-6]);
//   const copyY=useTransform(progress,[0,.5,1],desktop?[55,0,-43]:[8,0,-8]);
//   const haloX=useTransform(progress,[0,1],["-24%","24%"]);
//   const trace=useTransform(progress,[0,.32],[0,1]);
//   const branches=useTransform(progress,[.3,.74],[0,1]);
//   // Hold each label on a complete line between the two short rolls.
//   const step=useTransform(progress,[.2,.32,.58,.7],
//     ["0%","-33.333%","-33.333%","-66.666%"]);
//   return <section className="ec-platform ec-dark">
//     <div className="ec-shell ec-split">
//       <motion.div className="ec-platform-copy" style={reduced?{}:{y:copyY}}>
//         <Heading label="Commerce foundations" first="Connect your store." last="Simplify the operation."
//           body="We choose technologies and integrations based on product complexity, payment and delivery requirements, expected usage and long-term maintenance."/>
//         <div className="ec-tech">
//           {["React","WooCommerce","Payment APIs","Inventory systems","Google Analytics 4","Technical SEO"].map(t=><span key={t}>{t}</span>)}
//         </div>
//       </motion.div>
//       <div className="ec-network-track ec-pin-track" ref={ref}>
//       <div data-pin="" className="ec-network-lock">
//       <motion.div className="ec-network" style={reduced?{}:{scale:zoom}}>
//         <motion.div className="ec-halo" aria-hidden="true" style={reduced?{}:{x:haloX}}/>
//         <motion.div className="ec-network-art" style={reduced?{}:{y:artY,scale:artScale}}>
//           <ProductArt product={products[2]}/>
//         </motion.div>
//         <svg aria-hidden="true" viewBox="0 0 400 400" preserveAspectRatio="none">
//           {["M110 90 V165 Q110 200 145 200 H290 V240","M290 240 V300 H65 V360","M290 240 V300 H200 V360","M290 240 V300 H335 V360"].map((path,i)=>
//             <motion.path d={path} key={path} fill="none" stroke="#397EE9" strokeWidth="1.5" style={{pathLength:reduced?1:i===0?trace:branches}}/>)}
//         </svg>
//         <motion.div className="ec-node" style={reduced?{}:{y:frontY}}><ShopOutlined/><strong>Online storefront</strong><small>Product discovery and shopping</small></motion.div>
//         <motion.div className="ec-node ec-engine" style={reduced?{}:{y:engineY}}><ShoppingCartOutlined/><strong>Commerce application</strong><small>Cart, checkout and order workflow</small>
//           <div aria-hidden="true" className="ec-roll"><motion.div style={reduced?{}:{y:step}}>
//             <span>01 / Cart</span><span>02 / Checkout</span><span>03 / Orders</span>
//           </motion.div></div>
//         </motion.div>
//         <div className="ec-branches">{[[CreditCardOutlined,"Payments"],[DatabaseOutlined,"Inventory"],[TruckOutlined,"Delivery"]].map(([Icon,text])=>
//           <motion.div key={text} variants={lift} initial={reduced?false:"hidden"} whileInView="shown" viewport={viewport}><Icon/>{text}</motion.div>)}</div>
//       </motion.div>
//       </div>
//       </div>
//     </div>
//   </section>;
// }

// function Closing() {
//   const {ref,progress,reduced}=useScene(["start end","end end"]);
//   const wave=useTransform(progress,[0,1],["78%","0%"]);
//   const angle=useTransform(progress,[0,1],[-28,0]);
//   const textY=useTransform(progress,[0,.8],[48,0]);
//   return <section className="ec-closing" ref={ref}>
//     <motion.div className="ec-fill" aria-hidden="true" style={reduced?{}:{y:wave}}/>
//     <div className="ec-shell ec-split">
//       <motion.div style={reduced?{}:{y:textY}}>
//         <Heading label="Your next step" first="Let's build your" last="digital storefront."
//           body="Tell us what you sell, your customers and your business requirements. We'll help you plan the right e-commerce experience."/>
//         <motion.div className="ec-actions" variants={lift} initial={reduced?false:"hidden"} whileInView="shown" viewport={viewport}>
//           <Link to="/contact" className="ec-btn">Discuss your store <ArrowRightOutlined/></Link>
//           <a href="tel:+917397052527" className="ec-text">+91 73970 52527</a>
//         </motion.div>
//       </motion.div>
//       <motion.div className="ec-fan" aria-hidden="true" style={reduced?{}:{rotateY:angle,transformPerspective:1050}}>
//         {[1,2,0].map((i,j)=><motion.div key={i} initial={reduced?false:{rotate:0,x:0}} whileInView={{rotate:[-17,16,-3][j],x:["-45%","45%","0%"][j]}}
//           viewport={viewport} transition={{duration:1,ease}}>
//           <ProductArt product={products[i]}/>
//         </motion.div>)}
//       </motion.div>
//     </div>
//   </section>;
// }
// // Each article reveals once. A separate marker follows reading progress in both directions.
// function ReadingStep({children,index}) {
//   const {ref,progress,reduced}=useScene(["start 88%","end 47%"]);
//   const width=useTransform(progress,[0,1],[.035,1]);
//   return (
//     <article ref={ref} className="ec-reading-step">
//       <motion.span aria-hidden="true" className="ec-reading-line"
//         style={{scaleX:reduced ? 1 : width}}/>
//       <motion.div initial={reduced?false:"hidden"} whileInView="shown"
//         viewport={{once:true,amount:.06}}
//         variants={{hidden:{},shown:{transition:{staggerChildren:.085,delayChildren:(index%2)*.05}}}}>
//         {children}
//       </motion.div>
//     </article>
//   );
// }

// function LocalCommerce() {
//   return (
//     <section className="ec-shell ec-section ec-local" aria-labelledby="ec-local-heading">
//       <div className="ec-local-intro">
//         <Kicker>Gfornex Technologies · Madurai</Kicker>
//         <h2 id="ec-local-heading">E-commerce websites for <em>Madurai businesses</em></h2>
//         <p>
//           What do customers ask before they buy? A saree shopper may want to see
//           the border up close. A grocery customer may need to know whether you
//           deliver to their PIN code. At Gfornex Technologies, we use those
//           questions to plan your online store, from the first category page
//           to the final order summary.
//         </p>
//         <a className="ec-text" href="#ec-store-seo">Explore e-commerce SEO <ArrowDownOutlined/></a>
//       </div>
//       <div className="ec-examples">
//         <ReadingStep index={0}>
//           <motion.h3 variants={lift}>Online stores for textile shops and boutiques</motion.h3>
//           <motion.p variants={lift}>
//             A Madurai boutique selling cotton sarees can organise its catalogue
//             by fabric, occasion and price. Each product page can show the weave,
//             blouse piece, measurements and care instructions alongside close-up
//             photos. For ready-made garments, a size guide and stock by colour
//             help shoppers choose an available combination.
//           </motion.p>
//         </ReadingStep>
//         <ReadingStep index={1}>
//           <motion.h3 variants={lift}>Grocery ordering and local delivery</motion.h3>
//           <motion.p variants={lift}>
//             Customers buying groceries often compare pack sizes before adding
//             items to their basket. We can show the price for each weight,
//             support repeat orders and check delivery availability before
//             checkout. If you offer both home delivery and collection in
//             Madurai, shoppers can compare fees and pickup times before paying.
//           </motion.p>
//         </ReadingStep>
//         <ReadingStep index={2}>
//           <motion.h3 variants={lift}>Wholesale catalogues and bulk enquiries</motion.h3>
//           <motion.p variants={lift}>
//             A distributor may sell an item by the carton while a retailer sells
//             it by the piece. A B2B e-commerce site can display pack quantities,
//             minimum orders and trade prices for approved buyers. Where pricing
//             depends on volume or freight, customers can send a quote request
//             with product codes and quantities already filled in.
//           </motion.p>
//         </ReadingStep>
//       </div>
//     </section>
//   );
// }

// const searchSteps = [
//   [
//     "Category pages",
//     "We map the words customers use to the collections you actually sell. A shopper comparing cotton sarees needs a category page with relevant filters. Someone looking for a specific design needs the matching product page, with its price and availability.",
//   ],
//   [
//     "Product details",
//     "We plan descriptive product names, page titles, image alt text and links to related items. A title such as “Indigo cotton saree with woven border” gives a shopper more information than a stock code alone. Your team can keep the code for inventory and order handling.",
//   ],
//   [
//     "Technical SEO",
//     "We review how search engines can reach product pages through navigation and internal links. For catalogues with many filters, we identify which URLs should appear in search, plan canonical tags and check sitemap entries. Product structured data can reflect the prices and availability shown on each live page.",
//   ],
//   [
//     "Search and checkout analysis",
//     "With Google Search Console and Google Analytics 4 configured for your store, we can review which searches bring visitors to a collection and where shoppers leave checkout. If a category attracts clicks but few product views, we can examine its filters, stock and mobile layout before changing the page.",
//   ],
// ];

// function StoreSearch() {
//   return (
//     <section className="ec-search-guide" id="ec-store-seo" aria-labelledby="ec-search-heading">
//       <div className="ec-shell ec-section">
//         <Kicker>Product discovery and search</Kicker>
//         <h2 id="ec-search-heading">E-commerce SEO <em>in Madurai</em></h2>
//         <p>
//           A customer searching for a shop in Madurai has different questions
//           from someone ordering across India. We can make pickup locations,
//           delivery areas and shipping terms easy to find while keeping each
//           product page focused on the item for sale.
//         </p>
//         <div className="ec-search-grid">
//           {searchSteps.map(([title, copy], i) => (
//             <ReadingStep key={title} index={i}>
//               <motion.h3 variants={lift}><span aria-hidden="true">{num(i)}</span>{title}</motion.h3>
//               <motion.p variants={lift}>{copy}</motion.p>
//             </ReadingStep>
//           ))}
//         </div>
//         <div className="ec-actions">
//           <Link className="ec-text" to="/services/seo">Explore our SEO services <ArrowRightOutlined/></Link>
//           <Link className="ec-text" to="/services/digital-marketing">Plan your digital marketing <ArrowRightOutlined/></Link>
//         </div>
//       </div>
//     </section>
//   );
// }

// function StoreDrawer({panel,setPanel,product,onAdd,lines,count,total,modify}) {
//   const [variant,setVariant]=useState("");
//   const [delivery,setDelivery]=useState("Standard");
//   const [payment,setPayment]=useState("UPI");
//   const checkout=panel==="checkout";
//   const selected=variant || (product && choice(product));
//   useEffect(()=>setVariant(""),[product]);
//   return <Drawer rootClassName="ec-drawer" width="min(100vw, 440px)" open={!!panel} onClose={()=>setPanel(null)}
//     title={panel==="details"?"Product details":checkout?"Checkout preview":"Demo shopping cart ("+count+")"}>
//     <div className="ec-bag">
//       <Kicker>Studio. / Store concept</Kicker>
//       <p>Illustrative products and sample prices. No order or payment will be placed.</p>
//       {panel==="details" && product ? <>
//         <ProductArt product={product}/>
//         <div className="ec-row"><h3>{product.name}</h3><strong>{money(product.price)}</strong></div>
//         <p>{details[product.id][0]}</p>
//         <fieldset><legend>{details[product.id][1]}</legend>
//           {details[product.id][2].map(v=><button type="button" key={v} aria-pressed={selected===v} onClick={()=>setVariant(v)}>{v}</button>)}
//         </fieldset>
//         <button className="ec-btn" type="button" onClick={()=>onAdd(product,selected)}>Add to demo cart <PlusOutlined/></button>
//       </> : !count ? <p>Your demo cart is empty.</p> : <>
//         {lines.map(({p,option,qty,id})=>
//           <div className="ec-item" key={id}>
//             <ProductArt product={p} compact/>
//             <div>
//               <strong>{p.name}</strong><small>{option} · {money(p.price)} × {qty}</small>
//               {!checkout && <div className="ec-quantity">
//                 <button type="button" aria-label={"Decrease "+p.name+" quantity, "+option} onClick={()=>modify(id,-1)}><MinusOutlined/></button>
//                 <span>{qty}</span>
//                 <button type="button" aria-label={"Increase "+p.name+" quantity, "+option} onClick={()=>modify(id,1)}><PlusOutlined/></button>
//                 <button type="button" aria-label={"Remove "+p.name+", "+option} onClick={()=>modify(id,-qty)}><DeleteOutlined/></button>
//               </div>}
//             </div>
//             <strong>{money(p.price*qty)}</strong>
//           </div>)}
//         <div className="ec-row"><strong>Sample subtotal</strong><strong>{money(total)}</strong></div>
//         {checkout?<div className="ec-checkout">
//           <h3>Delivery</h3><p>Sample customer · Madurai, Tamil Nadu</p>
//           <fieldset><legend>Delivery option</legend>
//             {["Standard","Store pickup"].map(v=><button key={v} type="button" aria-pressed={delivery===v} onClick={()=>setDelivery(v)}>{v}</button>)}
//           </fieldset>
//           <fieldset><legend>Payment preview</legend>
//             {["UPI","Card"].map(v=><button key={v} type="button" aria-pressed={payment===v} onClick={()=>setPayment(v)}>{v}</button>)}
//           </fieldset>
//           <p aria-live="polite">{delivery} · {payment} · {money(total)}. Preview only. No payment details are collected.</p>
//           <button type="button" className="ec-btn" onClick={()=>setPanel("cart")}><ArrowLeftOutlined/> Back to cart</button>
//         </div>:<button type="button" className="ec-btn" onClick={()=>setPanel("checkout")}>Preview checkout <ArrowRightOutlined/></button>}
//       </>}
//       <button className="ec-text" type="button" onClick={()=>setPanel(null)}>Continue browsing</button>
//     </div>
//   </Drawer>;
// }

// export default function EcommerceDevelopment() {
//   useSeo();
//   const desktop=useDesktop();
//   const reduced=useReducedMotion();
//   const [cart,setCart]=useState({});
//   const [panel,setPanel]=useState(null);
//   const [product,setProduct]=useState(null);
//   const [announced,setAnnounced]=useState("");
//   const lines=Object.values(cart);
//   const count=lines.reduce((sum,line)=>sum+line.qty,0);
//   const total=lines.reduce((sum,line)=>sum+line.qty*line.p.price,0);
//   function add(p,option=choice(p)){
//     const id=p.id+"-"+option;
//     setCart(prev=>({...prev,[id]:{id,p,option,qty:(prev[id]?.qty||0)+1}}));
//     setAnnounced(p.name+" · "+option+" added to demo cart.");
//     setPanel("cart");
//   }
//   function modify(id,change){
//     setCart(prev=>{
//       if(!prev[id])return prev;
//       const next={...prev};
//       const qty=prev[id].qty+change;
//       if(qty<=0)delete next[id];
//       else next[id]={...prev[id],qty};
//       return next;
//     });
//   }
//   const store={onAdd:add,onOpen:()=>setPanel("cart"),count,onDetails:p=>{setProduct(p);setPanel("details");}};
//   return <MotionConfig reducedMotion="user">
//     <ConfigProvider theme={{algorithm:theme.defaultAlgorithm,token:{
//       colorPrimary:"#397EE9",colorText:"#0B1224",colorTextSecondary:"#64748B",colorBorder:"#DCE8FA",colorBgMask:"#0B122466",borderRadius:0,fontFamily:"Arial, sans-serif",motion:!reduced
//     }}}>
//       <div className="ec-page">
//         <style>{commerceStyles}</style>
//         <span className="sr-only" role="status" aria-live="polite">{announced}</span>
//         <Hero {...store}/>
//         <ProductRail {...store} desktop={desktop}/>
//         <Capabilities desktop={desktop}/>
//         <LocalCommerce/>
//         <JourneyBook desktop={desktop}/>
//         <PlatformSection desktop={desktop}/>
//         <StoreSearch/>
//         <section className="ec-shell ec-section ec-split ec-faq">
//           <Heading label="Questions answered" first="E-commerce website development" last="FAQs"/>
//           <Collapse accordion ghost expandIconPosition="end"
//             expandIcon={({isActive})=><ArrowRightOutlined rotate={isActive?90:0}/>}
//             items={faqs.map(([q,a],i)=>({
//               key:String(i),
//               forceRender:true,
//               label:<motion.h3 initial={reduced?false:{opacity:0,y:9}} whileInView={{opacity:1,y:0}} viewport={viewport}
//                 transition={{duration:.4,delay:i*.05}}>{q}</motion.h3>,
//               children:<p>{a}</p>
//             }))}/>
//         </section>
//         <section className="ec-shell ec-related">
//           <h2>Explore related services.</h2>
//           <div>{[["Web Development","web-development"],["Digital Marketing","digital-marketing"],["SEO Services","seo"]].map(([name,slug])=>
//             <Link key={slug} to={"/services/"+slug}>{name}<ArrowRightOutlined/></Link>)}</div>
//         </section>
//         <Closing/>
//         <StoreDrawer {...{panel,setPanel,product,lines,count,total,modify}} onAdd={add}/>
//       </div>
//     </ConfigProvider>
//   </MotionConfig>;
// }

// const commerceStyles = `
// .ec-gallery-frame{position:relative;isolation:isolate}
// .ec-gallery-panel{transform-origin:50% 22%;padding:1px 0 12px}
// .ec-gallery-panel:has(:focus-visible){transform:none!important}
// .ec-reading-step{position:relative}
// .ec-reading-line{position:absolute;left:0;top:-1px;width:100%;height:2px;background:#397EE9;transform-origin:left;pointer-events:none}
// .ec-platform{isolation:isolate}
// .ec-platform-copy{position:relative;z-index:1}
// .ec-halo{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 48%,#397EE94D,transparent 70%);pointer-events:none;z-index:-1}
// .ec-platform .ec-node,.ec-platform .ec-branches>div{border-radius:12px}
// .ec-platform .ec-network-art{box-shadow:0 25px 68px #0B122466}
// @media(prefers-reduced-motion:reduce){
//  .ec-gallery-panel,.ec-platform-copy,.ec-halo,.ec-network,.ec-node,.ec-network-art,.ec-reading-line{transform:none!important}
// }

// .ec-page .ec-local{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:8%;align-items:start}
// .ec-page :is(.ec-local,.ec-search-guide) h2{font-size:clamp(34px,4vw,64px);margin:18px 0 22px;line-height:1.1}
// .ec-local h2 em,.ec-search-guide h2 em{display:block}
// .ec-local-intro .ec-text{margin-top:18px;width:fit-content}
// .ec-page :is(.ec-local,.ec-search-guide) .ec-text{white-space:normal;text-align:left}
// .ec-examples article,.ec-search-grid article{border-top:1px solid var(--line);padding-top:24px}
// .ec-examples article+article{margin-top:28px}
// .ec-page :is(.ec-examples,.ec-search-grid) h3{display:flex;align-items:baseline;gap:14px;font:650 clamp(20px,1.6vw,25px)/1.3 var(--serif);letter-spacing:-.03em;margin-bottom:10px}
// .ec-search-grid h3 span{font:600 14px/1.5 Arial,sans-serif;color:var(--blue)}
// .ec-search-guide{background:linear-gradient(#EDF5FF,#FFFFFF);scroll-margin-top:84px}
// .ec-search-guide .ec-shell{padding-bottom:0}
// .ec-search-guide .ec-shell>p{max-width:72ch}
// .ec-search-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:36px 7%;margin-top:38px}
// .ec-search-grid p{max-width:62ch}
// .ec-page .ec-faq .ec-heading h2{font-size:clamp(34px,3.6vw,56px)}
// @media(min-width:960px) and (min-height:760px) and (prefers-reduced-motion:no-preference){
//  .ec-local-intro,.ec-faq>.ec-heading{position:sticky;top:100px}
// }
// @media(max-width:959px){
//  .ec-page .ec-local,.ec-search-grid{grid-template-columns:1fr;gap:26px}
//  .ec-page :is(.ec-local,.ec-search-guide) p{max-width:72ch}
//  .ec-search-guide .ec-actions{gap:5px 22px}
// }

// /* Editorial foundation. The portal drawer shares the page tokens. */
// .ec-page,.ec-bag{--navy:#0B1224;--blue:#397EE9;--paper:#FFFFFF;--line:#DCE8FA;--muted:#64748B;--serif:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:var(--navy);font:400 16px/1.5 "Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}
// .ec-page{--ec-header:84px;overflow-x:clip;background:var(--paper)}
// :is(.ec-page,.ec-bag) *{box-sizing:border-box;min-width:0}
// :is(.ec-page,.ec-bag) :where(h1,h2,h3,p,fieldset,legend){margin:0;padding:0;border:0}
// :is(.ec-page,.ec-bag) :where(a,button){color:inherit;background:none;font:inherit;border:0;text-decoration:none;padding:0;cursor:pointer;min-height:44px;touch-action:manipulation;transition:background .25s,color .25s,transform .2s}
// :is(.ec-page,.ec-bag) :is(a,button):active{transform:scale(.97)}
// :is(.ec-page,.ec-bag) :focus-visible{outline:3px solid #397EE9;outline-offset:2px}
// .ec-page button:disabled{opacity:.32;cursor:default}
// .ec-page .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
// .ec-shell{width:min(100%,1480px);margin:auto;padding-left:max(5vw,env(safe-area-inset-left));padding-right:max(5vw,env(safe-area-inset-right))}
// .ec-section{padding-block:clamp(68px,8vw,130px)}
// .ec-page :is(h1,h2,h3),.ec-bag h3,.ec-cover em{font:700 clamp(36px,4.4vw,72px)/1.075 var(--serif);letter-spacing:-.05em;text-wrap:balance}
// .ec-page em,.ec-accent{font-style:normal;color:var(--blue)}
// .ec-page p,.ec-bag p{color:var(--muted);font:400 clamp(15px,1.22vw,18px)/1.65 Arial,sans-serif;max-width:53ch}
// .ec-kicker,.ec-caption>span{font:600 10.5px/1.5 Arial,sans-serif;text-transform:uppercase;letter-spacing:.17em}
// .ec-kicker{color:var(--blue)}
// .ec-heading{margin-bottom:clamp(28px,4vw,56px)}
// .ec-heading h2{margin:19px 0;max-width:22ch}
// .ec-heading em{display:block}
// .ec-actions,.ec-row,.ec-foot,.ec-buy,.ec-store-nav,.ec-bottom,.ec-arrows,.ec-book-nav,.ec-text,.ec-btn,.ec-breadcrumb,.ec-categories,.ec-thumbs,.ec-quantity{display:flex;align-items:center;gap:12px}
// .ec-row,.ec-foot,.ec-buy,.ec-store-nav,.ec-bottom,.ec-book-nav,.ec-categories{justify-content:space-between}
// .ec-row{margin:14px 0}
// .ec-row small,.ec-bottom small,.ec-buy small,.ec-bag small{font-size:12px;line-height:1.45;color:var(--muted);display:block}
// .ec-btn,.ec-text{font-size:14px;font-weight:500;justify-content:center}
// .ec-btn{color:#FFFFFF!important;background:var(--navy)!important;min-height:50px;padding:0 21px;gap:14px;border-radius:10px}
// .ec-text{white-space:nowrap;text-decoration:underline!important;text-underline-offset:5px;text-decoration-thickness:1px!important}
// .ec-actions{gap:24px;flex-wrap:wrap;margin-top:30px}
// .ec-arrows button,.ec-quick,.ec-quantity button{width:44px;height:44px;border:1px solid var(--line);display:grid;place-items:center}
// .ec-arrows button,.ec-quick{border-radius:50%}
// .ec-split,.ec-hero-grid{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:7%}
// .ec-dark{background:#0B1224;color:#FFFFFF;--blue:#397EE9;--muted:#DCE8FA;--line:#397EE94D}
// .ec-dark .ec-heading h2{max-width:none}
// /* Storefront */
// .ec-depth{grid-row:2;grid-column:1;position:relative;overflow:hidden;transform-origin:center top}
// .ec-scene{position:absolute;inset:0}
// .ec-scene .ec-photo{padding-inline:clamp(35px,4vw,56px)}
// .ec-store-wrap{position:relative;max-width:600px;margin:auto}
// .ec-ready{position:absolute;right:6%;bottom:-17px;display:flex;align-items:center;gap:8px;padding:8px 14px;background:#FFFFFF;box-shadow:0 7px 20px #0B122419;border:1px solid #DCE8FA;border-radius:30px;font-size:12px;font-weight:600;pointer-events:none}
// .ec-ready .anticon,.ec-text .anticon,.ec-btn .anticon{color:#397EE9}
// .ec-btn:hover .anticon{color:white}
// .ec-store-nav button{background:#EDF5FF;border-radius:12px;padding-inline:12px}
// .ec-rail-card .ec-photo-link .ec-photo{position:absolute;inset:0}
// .ec-rail-card>div{border:1px solid var(--line);border-radius:16px;background:white;box-shadow:0 10px 24px -17px #0B122438}
// .ec-rail-card .ec-quick{border-radius:10px;background:#0B1224;color:#FFFFFF;display:flex;width:auto;gap:6px;padding:0 13px;font-size:14px;flex:none}
// .ec-rail-card .ec-quick:hover{background:#397EE9}
// .ec-rail-card .ec-buy{padding:16px;gap:8px}
// .ec-rail-card .ec-buy>button:first-child{font-weight:600}
// .ec-related .anticon{transition:transform .3s}
// .ec-panel-art .ec-mini{border-radius:12px;transition:transform .35s}
// .ec-panel-copy .ec-row .anticon{color:#397EE9}
// .ec-book,.ec-panel article{border-radius:16px}
// .ec-panel article{overflow:hidden}
// .ec-store .ec-bottom{padding:12px 4% 28px}
// @media(max-width:560px){
//  .ec-caption>span{letter-spacing:.09em;font-size:9px}
//  .ec-window .ec-arrows{inset-inline:1%}
//  .ec-rail-card .ec-buy{flex-wrap:wrap}
//  .ec-store .ec-bottom{padding-bottom:32px}
//  .ec-page .ec-store-nav>span{letter-spacing:.06em}
//  .ec-store-nav button{padding-inline:8px}
// }

// .ec-hero{background:linear-gradient(120deg,#FFFFFF 40%,#EDF5FF);padding-top:env(safe-area-inset-top);border-bottom:1px solid var(--line)}
// .ec-breadcrumb,.ec-foot{color:var(--muted);font-size:12px;flex-wrap:wrap}
// .ec-breadcrumb{padding-block:10px}
// .ec-breadcrumb a,.ec-foot a{display:inline-flex;align-items:center;gap:8px}
// .ec-hero-grid{padding:16px 0 52px;perspective:1250px;grid-template-columns:1.04fr 1fr;gap:5%}
// .ec-intro:focus-within{opacity:1!important}
// .ec-intro h1{font-size:clamp(58px,6.25vw,100px);line-height:1.01;margin:26px 0;letter-spacing:-.065em}
// .ec-line{display:block;overflow:hidden;padding:0 .05em .14em 0;margin-bottom:-.14em}
// .ec-line>span{display:inline-block;white-space:pre;max-width:100%}
// .ec-intro .ec-lead{color:var(--navy);font:500 clamp(18px,1.5vw,23px)/1.32 Arial,sans-serif;letter-spacing:-.03em;max-width:36ch;margin:34px 0 12px}
// .ec-intro p{max-width:46ch}
// .ec-foot{border-top:1px solid var(--line);padding:8px 0}
// .ec-store{position:relative;border:1px solid var(--line);border-radius:20px;overflow:hidden;max-width:600px;margin:auto;background:#FFFFFF;box-shadow:0 22px 50px -28px #0B122455}
// .ec-store-nav{padding:5px 4%;border-bottom:1px solid var(--line)}
// .ec-store-nav strong{font:800 23px/1 var(--serif);letter-spacing:-.05em}
// .ec-store-nav strong span{color:var(--blue)}
// .ec-store-nav>span{font-size:10px;text-transform:uppercase;letter-spacing:.16em}
// .ec-store-nav button{font-size:14px;display:flex;align-items:center;gap:7px}
// .ec-store-nav .anticon{font-size:21px}
// .ec-categories{padding:0 4%;font-size:13px;gap:6px}
// .ec-categories button{min-width:44px}
// .ec-categories button[aria-pressed=true]{box-shadow:inset 0 -2px var(--blue);color:var(--blue)}
// .ec-window{display:grid;grid-template-rows:auto minmax(0,1fr);height:clamp(370px,51svh,555px);position:relative;isolation:isolate;overflow:hidden;background:#EDF5FF}
// .ec-depth,.ec-scene{width:100%;height:100%}
// .ec-photo{display:block;width:100%;height:100%;overflow:hidden;position:relative;background:#EDF5FF}
// .ec-photo img{display:block;width:100%;height:100%;max-width:100%;object-fit:contain;object-position:center;transition:transform .65s cubic-bezier(.22,1,.36,1)}



// .ec-caption{padding:12px 4%;display:flex;align-items:center;justify-content:space-between;gap:8px;grid-row:1;grid-column:1;color:var(--navy);background:#FFFFFF}
// .ec-caption h2{font:600 clamp(13px,1.2vw,17px)/1.2 Arial,sans-serif;letter-spacing:-.03em}
// .ec-caption em{color:var(--blue)}
// .ec-window .ec-arrows{position:absolute;inset:calc(50% + 4px) 3% auto;justify-content:space-between;color:var(--navy);pointer-events:none}
// .ec-window .ec-arrows button{border-color:#DCE8FA;background:#FFFFFF;pointer-events:auto;box-shadow:0 4px 15px #0B122415}
// .ec-store .ec-buy{padding:12px 4%}
// .ec-buy>button:first-child{text-align:left;font-size:14px}
// .ec-buy strong{display:block;font-size:18px;font-weight:500;letter-spacing:-.035em}
// .ec-bottom{border-top:1px solid var(--line)}
// .ec-bottom small{text-align:right;font-size:11px}
// .ec-thumbs{gap:6px;flex:none}
// .ec-thumbs button{width:44px;height:48px;padding:2px;border:1px solid transparent}
// .ec-thumbs [aria-pressed=true]{border-color:var(--navy)}
// .ec-store .ec-btn{min-height:44px}
// /* Native, touch-scrollable lookbook */
// .ec-product-rail{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:31%;gap:2%;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;padding:14px 0 35px}
// .ec-product-rail::-webkit-scrollbar{display:none}
// .ec-rail-card{position:relative;scroll-snap-align:start}
// .ec-photo-link{position:relative;width:100%;aspect-ratio:4/5;display:block;overflow:hidden;border-radius:15px 15px 0 0;transition:transform .45s,box-shadow .4s}

// .ec-rail-card .ec-buy strong{font:650 clamp(19px,1.7vw,26px)/1.2 Arial,sans-serif;letter-spacing:-.04em;margin:6px 0}
// .ec-track{height:2px;background:var(--line)}
// .ec-track>div{height:100%;background:var(--blue);transform-origin:left}
// /* Capability panels */
// #ec-capabilities,#ec-products{scroll-margin-top:84px}
// .ec-stack{position:relative;isolation:isolate}
// .ec-panel{position:relative;z-index:var(--n);perspective:1100px}
// .ec-panel+.ec-panel{margin-top:44px}
// .ec-panel article{display:grid;grid-template-columns:1fr 1fr;align-items:stretch;transform-origin:top center;background:#EDF5FF;color:var(--navy);--muted:#64748B;--line:#DCE8FA;--blue:#397EE9}
// .ec-panel-copy{padding:clamp(24px,4.6vw,72px);display:flex;flex-direction:column;justify-content:center}
// .ec-panel-copy h3{font-size:clamp(37px,4vw,70px);margin:20px 0}
// .ec-panel-copy .anticon{font-size:24px}
// .ec-panel-art{position:relative;min-height:clamp(370px,34vw,540px);display:grid;align-items:end;padding:6%;overflow:hidden}
// .ec-panel-art>.ec-photo{position:absolute;inset:0}
// .ec-panel-art>div{transition:transform .4s; width:min(82%,340px);position:relative;box-shadow:0 12px 38px #0B122444}
// .ec-layout-1 article{background:#EDF5FF;grid-template-columns:45% 55%}
// .ec-layout-1 .ec-panel-art,.ec-layout-3 .ec-panel-art{order:-1;justify-items:end}
// .ec-layout-2 article{background:#EDF5FF;grid-template-columns:45% 55%}
// .ec-layout-2 .ec-panel-art{align-items:start}
// .ec-layout-3 article{background:#FFFFFF;grid-template-columns:55% 45%}
// .ec-layout-3 .ec-panel-art{align-items:center}
// .ec-mini{--muted:#64748B;--line:#DCE8FA;--blue:#397EE9}
// .ec-mini{background:white;border:1px solid #DCE8FA;border-radius:3px;overflow:hidden;color:var(--navy);min-width:0;text-align:left}
// .ec-mini-top{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10px;color:var(--muted);padding:10px 11px;border-bottom:1px solid var(--line)}
// .ec-mini-dots{display:flex;gap:3px}
// .ec-mini-dots i{width:5px;height:5px;border-radius:50%;background:#397EE9}
// .ec-mini-body{padding:12px}
// .ec-mini-search{padding:8px;border:1px solid #DCE8FA;border-radius:15px;display:flex;align-items:center;gap:7px;color:var(--muted);font-size:11px}
// .ec-mini-search .anticon:last-child:not(:first-child){margin-left:auto}
// .ec-mini-products{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:12px}
// .ec-mini-products>div{border:1px solid var(--line);padding:4px;border-radius:5px;min-width:0}
// .ec-mini-products strong{font-size:9px;display:block;margin-top:4px;line-height:1.3}
// .ec-mini-products .ec-photo{height:60px}
// .ec-mini-checkout{display:flex;justify-content:space-between;gap:8px;font-size:11px;font-weight:700;margin-bottom:10px}
// .ec-mini-checkout span:last-child{color:var(--blue);font-weight:500}
// .ec-mini-row{padding:10px 9px;background:#EDF5FF;border:1px solid var(--line);border-radius:7px;display:flex;align-items:center;gap:8px;font-size:11px;margin-bottom:6px}
// .ec-mini-row .anticon{color:var(--blue)}
// .ec-mini-row .anticon:last-child,.ec-mini-row span:last-child:not(.anticon){margin-left:auto}
// .ec-mini-result{display:grid;gap:6px;padding:10px;border:1px solid var(--line);border-radius:8px;margin:10px 0}
// .ec-mini-result small,.ec-mini-result span{font-size:10px;color:var(--muted)}
// .ec-mini-result strong{font-size:13px;color:var(--blue)}
// .ec-mini-product{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center}
// .ec-mini-product .ec-photo{height:100px}
// .ec-mini-product>div:last-child{display:grid;gap:6px}
// .ec-mini-product strong{font-size:12px}
// .ec-mini-swatches{display:flex;gap:4px}
// .ec-mini-swatches i{width:12px;height:12px;border-radius:50%;background:#397EE9}
// .ec-mini-swatches i:nth-child(2){background:#397EE9}
// .ec-mini-swatches i:nth-child(3){background:#0B1224}
// .ec-mini-pill{background:var(--navy);color:white;padding:5px;border-radius:4px;text-align:center;font-size:9px}

// /* Cloth binding and page block */
// .ec-pin{max-width:1050px;margin:auto}
// .ec-book{display:grid;grid-template-columns:43% 57%;background:#DCE8FA;padding:6px;border-radius:5px;box-shadow:0 25px 52px -28px #0B122470,0 6px 0 #DCE8FA}
// .ec-cloth,.ec-cover{color:#FFFFFF;--blue:#397EE9;background-color:#0B1224;background-image:repeating-linear-gradient(0deg,#FFFFFF0a 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,#0B122412 0 1px,transparent 1px 3px);box-shadow:inset -14px 0 18px -14px #0B1224cc}
// .ec-cloth{padding:clamp(22px,4vw,64px);display:grid;align-items:center}
// .ec-cloth h3{font-size:clamp(34px,4vw,62px);margin:18px 0 32px}
// .ec-chapters button{width:100%;display:flex;align-items:center;gap:16px;border-top:1px solid #FFFFFF45;padding:10px 0;color:#DCE8FA;text-align:left}
// .ec-chapters button>span:first-child{font:italic 17px var(--serif)}
// .ec-chapters button .anticon{margin-left:auto;opacity:0}
// .ec-chapters [aria-current=step]{color:#FFFFFF}
// .ec-chapters [aria-current=step] .anticon{opacity:1}
// .ec-leaves{position:relative;perspective:1350px;background:#DCE8FA}
// .ec-page-sheet{background:linear-gradient(90deg,#DCE8FA,#FFFFFF 7%,#FFFFFF);padding:clamp(26px,3.3vw,55px);transform-origin:left center;min-height:480px;height:100%;box-shadow:3px 2px #DCE8FA,5px 4px #DCE8FA;backface-visibility:hidden}
// .ec-page-sheet h3{font-size:clamp(32px,3vw,48px);margin:15px 0}
// .ec-page-sheet p{font-size:16px}
// .ec-page-sheet .ec-mini{margin-top:21px;max-width:390px}
// .ec-cover{position:absolute;inset:0;transform-origin:left center;display:grid;place-items:center;text-align:center;pointer-events:none;outline:1px solid #DCE8FA90;outline-offset:-16px}
// .ec-cover em{color:#FFFFFF;font-size:clamp(39px,4vw,61px)}
// .ec-cover>span{letter-spacing:.18em;font-size:10px}
// .ec-book-nav{margin-top:26px;font-size:13px}
// /* Integrations */
// .ec-platform .ec-split{padding-block:8vw}
// .ec-platform .ec-heading{margin-bottom:24px}
// .ec-tech{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}
// .ec-tech span{border-top:1px solid var(--line);padding:12px 0;font-size:14px}
// .ec-network{position:relative;isolation:isolate;height:clamp(385px,39vw,590px);background:none}
// .ec-network-art{position:absolute;inset:8% 13% 22% 20%;opacity:.55;border-radius:14px;overflow:hidden}
// .ec-network svg:not(.anticon svg){position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
// .ec-node,.ec-branches>div{padding:18px;background:#0B1224;border:1px solid #397EE94D;display:grid;gap:5px;box-shadow:0 10px 28px #0B122433}
// .ec-node{position:absolute;top:5%;left:0;width:60%;max-width:285px}
// .ec-node small{font-size:12px;color:#DCE8FA}
// .ec-node strong{font-size:15px}
// .ec-network .anticon{color:#397EE9;font-size:19px}
// .ec-engine{left:auto;right:0;top:38%;background:#EDF5FF;color:#0B1224}
// .ec-engine small{color:#64748B}
// .ec-roll{height:18px;overflow:hidden;font-size:11px;letter-spacing:.1em;text-transform:uppercase}
// .ec-roll span{display:block;line-height:18px}
// .ec-branches{position:absolute;bottom:0;left:0;right:0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
// .ec-branches>div{justify-items:center;font-size:13px;padding:15px 3px}
// /* Closing pages */
// .ec-faq{align-items:start;grid-template-columns:.8fr 1.2fr}
// .ec-faq .ant-collapse-item{border-top:1px solid var(--line)}
// .ec-faq .ant-collapse .ant-collapse-header{padding:22px 0;align-items:center}
// .ec-faq .ant-collapse .ant-collapse-content-box{padding:0 0 22px}
// .ec-faq h3{font:500 17px/1.4 Arial,sans-serif;letter-spacing:-.02em;text-wrap:initial;transition:color .2s}
// .ec-faq .anticon{transition:transform .3s}
// .ec-related{padding-bottom:8vw}
// .ec-related h2{font-size:36px}
// .ec-related>div{display:grid;grid-template-columns:repeat(3,1fr);gap:25px;margin-top:26px}
// .ec-related a{padding:18px 0;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center}
// .ec-closing{position:relative;isolation:isolate;overflow:hidden;padding:clamp(90px,12vw,192px) 0 calc(8vw + env(safe-area-inset-bottom))}
// .ec-fill{position:absolute;inset:3% -30% -60%;border-radius:50% 50% 0 0/28% 35% 0 0;background:#EDF5FF;z-index:-1}
// .ec-closing .ec-heading{margin-bottom:20px}
// .ec-fan{display:grid;place-items:center}
// .ec-fan>div{grid-area:1/1;aspect-ratio:4/5;width:45%;padding:6px;background:#FFFFFF;box-shadow:0 15px 36px #0B122430}
// /* Drawer */
// .ec-drawer .ant-drawer-body{padding-bottom:max(24px,env(safe-area-inset-bottom))}
// .ec-drawer .ant-drawer-close{min-width:44px;min-height:44px}
// .ec-bag p{font-size:14px;margin:12px 0 18px}
// .ec-bag>.ec-photo{width:min(100%,260px);aspect-ratio:4/5;height:auto;margin:auto}
// .ec-bag h3{font-size:28px}
// .ec-bag .ec-btn,.ec-bag .ec-text{width:100%;margin-top:14px}
// .ec-bag fieldset{margin:15px 0}
// .ec-bag legend{font-size:13px;margin-bottom:6px}
// .ec-bag fieldset button{border:1px solid var(--line);padding:0 13px;font-size:14px;margin:0 6px 6px 0}
// .ec-bag fieldset [aria-pressed=true]{background:#EDF5FF;border-color:var(--blue)}
// .ec-item{display:grid;grid-template-columns:62px 1fr auto;gap:10px;align-items:start;border-bottom:1px solid var(--line);padding:15px 0;font-size:14px}
// .ec-item .ec-photo{height:78px}
// .ec-quantity{margin-top:8px;gap:5px;flex-wrap:wrap}
// .ec-quantity button{border:0;background:#EDF5FF}
// .ec-quantity>span{min-width:16px;text-align:center}
// @media(hover:hover) and (pointer:fine){
//  .ec-btn:hover,.ec-window .ec-arrows button:hover{color:white!important;background:#397EE9!important}
//  .ec-quick:hover,.ec-arrows button:enabled:hover,.ec-related a:hover{background:#0B1224;color:white}
//  .ec-related a:hover .anticon{transform:translateX(-8px) rotate(-35deg)}
//  .ec-photo-link:hover img{transform:scale(1.035)}
//  .ec-photo-link:hover{transform:perspective(1000px) rotateX(2deg) rotateY(-2deg)}
//  .ec-panel-art:hover .ec-mini{transform:translateY(-6px) rotate(-1deg)}
//  .ec-text:hover,.ec-faq .ant-collapse-header:hover h3,.ec-breadcrumb a:hover{color:var(--blue)}
// }
// @media(max-width:959px){
//  .ec-hero-grid,.ec-split{grid-template-columns:1fr;gap:34px}
//  .ec-intro{max-width:680px}
//  .ec-intro h1{font-size:clamp(40px,12vw,72px);line-height:1.02}
//  .ec-intro .ec-lead{color:var(--navy);margin-top:26px}
//  .ec-window{height:clamp(350px,109vw,520px)}
//  .ec-store{position:relative;border:1px solid var(--line);border-radius:20px;overflow:hidden;max-width:540px}
//  .ec-product-rail{grid-auto-columns:44%}
//  .ec-foot{gap:6px 16px}
//  .ec-heading{margin-bottom:25px}
//  .ec-platform .ec-split{padding-block:65px}
//  .ec-network{max-width:580px;width:100%;margin:auto}
//  .ec-closing{padding-bottom:85px}
//  .ec-fan{max-width:420px;width:100%;margin:auto}
//  .ec-page-sheet{min-height:460px}
// }
// @media(max-width:720px){
//  .ec-breadcrumb{font-size:11px;gap:7px;padding:4px 0}
//  .ec-breadcrumb a{min-width:44px}
//  .ec-hero-grid{padding:14px 0 36px}
//  .ec-kicker,.ec-caption>span{font-size:9.5px;letter-spacing:.14em}
//  .ec-intro h1{font-size:clamp(40px,12vw,72px);line-height:1.02}
//  .ec-intro .ec-lead{color:var(--navy);font-size:18px}
//  .ec-actions{gap:12px;margin-top:19px}
//  .ec-actions .ec-btn,.ec-actions .ec-text{font-size:13px;gap:8px}
//  .ec-actions .ec-btn{padding-inline:12px}
//  .ec-store-nav>span{font-size:9px}
//  .ec-categories{font-size:12px}
//  .ec-bottom{flex-wrap:wrap;gap:7px}
//  .ec-bottom small{text-align:left;max-width:none}

//  .ec-foot{font-size:11px}
//  .ec-product-rail{grid-auto-columns:81%;gap:14px}
//  .ec-row{flex-wrap:wrap;gap:8px}
//  .ec-panel article{grid-template-columns:1fr}
//  .ec-panel .ec-panel-art{order:1;min-height:300px;justify-items:center;align-items:end;padding:16px}
//  .ec-panel-art>div{transition:transform .4s; width:95%}
//  .ec-panel-copy h3{margin:9px 0 13px;font-size:34px}
//  .ec-panel-copy .ec-row{margin:0 0 8px}
//  .ec-panel+.ec-panel{margin-top:22px}
//  .ec-book{grid-template-columns:1fr}
//  .ec-cloth{padding:20px}
//  .ec-cloth h3{font-size:30px;margin:9px 0 14px}
//  .ec-cloth br{display:none}
//  .ec-cloth em:before{content:" "}
//  .ec-chapters{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
//  .ec-chapters button{gap:6px;font-size:13px}
//  .ec-chapters button>span:first-child{font-size:13px}
//  .ec-page-sheet{padding:22px 16px;min-height:452px}
//  .ec-page-sheet p{font-size:14px}
//  .ec-page-sheet h3{font-size:30px}
//  .ec-mini-body{padding:9px}
//  .ec-node{padding:12px}
//  .ec-node strong{font-size:13px}
//  .ec-node small{font-size:11px}
//  .ec-faq{gap:0}
//  .ec-related>div{grid-template-columns:1fr;gap:0}
//  .ec-related{padding-bottom:44px}
//  .ec-closing{padding-top:115px}
//  .ec-bag .ec-row{gap:6px}
// }
// @media(prefers-reduced-motion:reduce){
//  :is(.ec-page,.ec-bag) *{transition:none!important;animation:none!important;scroll-behavior:auto!important}
//  .ec-page .ec-line{overflow:visible}
//  .ec-photo-link:hover,.ec-photo-link:hover img,.ec-panel-art:hover .ec-mini{transform:none}
// }
// /* Keep the campaign subject in frame on shorter screens. */

// @media(min-width:721px){.ec-bottom small{max-width:24ch}}
// .ec-mini-product span:not(.ec-photo,.ec-mini-pill){font-size:12px;color:var(--muted)}
// @media(max-width:959px),(pointer:coarse){
//  .ec-rail-card>div{transform:none!important}
//  .ec-book-scroll .ec-page-sheet{backface-visibility:visible}
// }

// /* The extra distance belongs to a sibling, never to the sticky child itself. */
// .ec-pin-track{position:relative;display:flow-root;overflow:visible}
// .ec-pin-track>[data-pin]{margin-block:0}
// .ec-network-track{width:100%}
// @media(prefers-reduced-motion:no-preference){
//  .ec-pin-track>[data-pin]{position:sticky;top:var(--ec-header)}
//  .ec-pin-track.ec-pin-fallback>[data-pin]{position:relative;top:0}
//  .ec-pin-track::after{content:"";display:block;height:var(--travel)}
//  .ec-gallery-track{--travel:clamp(360px,80svh,890px)}
//  .ec-book-scroll{--travel:clamp(860px,150svh,1800px)}
//  .ec-network-track{--travel:clamp(440px,90svh,1000px)}
//  .ec-stack{--travel:26svh}
//  .ec-stack .ec-panel+.ec-panel{margin-top:14svh}
//  .ec-gallery-track .ec-product-rail{scroll-snap-type:none;scroll-behavior:auto}
//  .ec-platform .ec-split{align-items:start;padding-block:72px}
//  .ec-platform-copy{align-self:start;position:sticky;top:var(--ec-header)}
//  .ec-platform .ec-network{height:clamp(386px,57svh,550px)}
//  .ec-network-track{align-self:start}
//  .ec-gallery-track .ec-product-rail{grid-auto-columns:clamp(26%,calc((100svh - 312px)*.8),31%)}
// }
// @media(max-width:959px) and (prefers-reduced-motion:no-preference){
//  .ec-page{--ec-header:72px}
//  .ec-platform-copy{position:relative;top:auto}
//  .ec-gallery-track .ec-product-rail{grid-auto-columns:min(55%,max(246px,calc((100svh - 290px)*.8)))}
//  .ec-gallery-track{--travel:115svh}
//  .ec-network-track{--travel:74svh}
//  .ec-stack .ec-panel+.ec-panel{margin-top:9svh}
// }
// @media(max-width:720px) and (prefers-reduced-motion:no-preference){
//  .ec-gallery-track .ec-product-rail{grid-auto-columns:min(82%,max(242px,calc((100svh - 278px)*.8)))}
//  .ec-gallery-track .ec-product-rail{padding:6px 0 16px}
//  .ec-gallery-panel>.ec-row{margin-block:6px}
//  .ec-page .ec-cloth{padding:14px 16px}
//  .ec-page .ec-cloth h3{font-size:24px;margin:6px 0 10px}
//  .ec-page .ec-cloth br{display:none}
//  .ec-page .ec-page-sheet{padding:16px;min-height:384px}
//  .ec-book-nav{margin-top:12px}
//  .ec-page-sheet .ec-mini{margin-top:12px}
//  .ec-page-sheet h3{font-size:26px;margin-block:8px}
//  .ec-panel .ec-panel-art{min-height:245px}
//  .ec-journey .ec-page-sheet p{line-height:1.45}
// }
// @media(max-width:720px) and (max-height:740px) and (prefers-reduced-motion:no-preference){
//  .ec-cloth .ec-kicker,.ec-chapters button .anticon{display:none}
//  .ec-page .ec-cloth h3{margin:0 0 6px;font-size:20px}
//  .ec-page .ec-cloth{padding:10px 14px}
//  .ec-chapters button{padding:0}
//  .ec-page .ec-page-sheet{min-height:362px}
//  .ec-page-sheet .ec-mini-top{display:none}
//  .ec-page .ec-panel-copy{padding:18px}
//  .ec-page .ec-panel-copy h3{font-size:29px}
// }


// `;

import React, {useEffect, useRef, useState} from "react";
import {Link} from "react-router-dom";
import {Collapse, ConfigProvider, Drawer, theme} from "antd";
import {
  ArrowRightOutlined, ArrowLeftOutlined, ArrowDownOutlined, ShoppingOutlined,
  ShoppingCartOutlined, SearchOutlined, AppstoreOutlined, CreditCardOutlined,
  TruckOutlined, CheckCircleOutlined, DatabaseOutlined, ShopOutlined,
  MinusOutlined, PlusOutlined, DeleteOutlined, HeartOutlined, TagsOutlined,
} from "@ant-design/icons";
import {
  motion, AnimatePresence, MotionConfig, useScroll, useTransform, useSpring,
  useReducedMotion, useMotionValueEvent, useMotionValue,
} from "motion/react";


const pageUrl = "https://gfornex.com/services/ecommerce-development";
const seoTitle =
  "E-commerce Website Development in Madurai | Gfornex Technologies";
const seoDescription =
  "Gfornex Technologies offers e-commerce website development in Madurai with mobile-friendly product catalogues, UPI checkout, delivery options and store SEO.";
const products = [
  {
    id: "tote",
    name: "Everyday tote",
    category: "Accessories",
    price: 799,
    art: "tote",
    color: "#dce8fa",
  },
  {
    id: "bottle",
    name: "Studio bottle",
    category: "Lifestyle",
    price: 649,
    art: "bottle",
    color: "#e4ebf5",
  },
  {
    id: "headphones",
    name: "Studio headphones",
    category: "Electronics",
    price: 1699,
    art: "headphones",
    color: "#dceafe",
  },
  {
    id: "box",
    name: "Essentials set",
    category: "Lifestyle",
    price: 999,
    art: "box",
    color: "#e9eefa",
  },
];
const capabilities = [
  {
    name: "Product catalogue",
    headline: "Make every product easy to find.",
    desc: "Organize products, categories, variations and search filters so customers can discover what they need quickly.",
    icon: AppstoreOutlined,
    view: "catalogue",
  },
  {
    name: "Shopping & checkout",
    headline: "A simpler journey from cart to order.",
    desc: "Create clear cart and checkout experiences with supported payment options and practical delivery rules.",
    icon: ShoppingCartOutlined,
    view: "checkout",
  },
  {
    name: "Store management",
    headline: "Manage the work behind the storefront.",
    desc: "Plan product management, order status, inventory and operational workflows around your business.",
    icon: DatabaseOutlined,
    view: "orders",
  },
  {
    name: "Product visibility",
    headline: "Help the right people discover your products.",
    desc: "Build useful product and category content, structured navigation, responsive layouts and measurement foundations.",
    icon: SearchOutlined,
    view: "search",
  },
];
const bookPages = [
  {
    name: "Discover",
    icon: SearchOutlined,
    heading: "Find the right product.",
    desc: "Categories, search and useful product details help customers understand the choices available.",
    view: "catalogue",
  },
  {
    name: "Choose",
    icon: HeartOutlined,
    heading: "Make the decision easier.",
    desc: "Clear options, product information and transparent pricing help shoppers choose what fits.",
    view: "product",
  },
  {
    name: "Checkout",
    icon: CreditCardOutlined,
    heading: "Make placing an order simple.",
    desc: "Give customers a clear order summary, supported payment methods and an understandable delivery flow.",
    view: "checkout",
  },
  {
    name: "Fulfil",
    icon: TruckOutlined,
    heading: "Keep the order moving.",
    desc: "Connect order information to practical business workflows, fulfilment and customer updates.",
    view: "orders",
  },
];
const faqs = [
  [
    "How much does an e-commerce website cost in Madurai?",
    "Pricing depends on the number of products, catalogue complexity, payment and delivery integrations, management features and design requirements. We provide a scoped proposal after understanding your business.",
  ],
  [
    "Can I manage products and orders myself?",
    "Product and order management can be included in the agreed project scope. We review your catalogue, inventory and staff workflows before deciding the right solution.",
  ],
  [
    "Can you integrate UPI and online payments?",
    "Payment gateway integration can be included using supported payment methods and an eligible merchant account. Availability depends on the selected provider and its approval process.",
  ],
  [
    "Will my online store work on mobile?",
    "Responsive storefront layouts are part of our approach. Mobile browsing, product selection and checkout journeys are tested as agreed in your project scope.",
  ],
  [
    "Do you help with SEO for online stores?",
    "Yes. We can build technical and on-page SEO foundations, including product content, category structure and useful internal links. Search positions and sales cannot be guaranteed.",
  ],
  [
    "What should I share with Gfornex Technologies for a website quotation?",
    "Send a sample product list, a few photos and the delivery areas you serve. Include one example of a typical order, from product selection to dispatch. If you use billing or inventory software, tell us its name so we can check integration options and separate launch requirements from later improvements.",
  ],
  [
    "Can my store offer pickup in Madurai and shipping across India?",
    "Yes, if your business supports both options. We can plan local pickup instructions, delivery PIN codes and shipping charges based on your courier arrangements. A customer can then see the available choices and estimated cost before choosing a payment method.",
  ],
  [
    "Should I choose WooCommerce or a custom React storefront?",
    "WooCommerce may suit a store with a standard catalogue and familiar order management needs. A custom React storefront may be useful if buyers need a product configurator, approval steps or a connection to an existing inventory system. We compare the setup work, ongoing maintenance and daily tasks your team will handle.",
  ],
  [
    "Can you redesign my existing e-commerce site and keep its product URLs?",
    "We can review the current catalogue and identify important product and category URLs before the redesign. Where a URL needs to change, we can map it to the closest relevant replacement, set up redirects and check internal links after launch. Search positions may still change during a migration.",
  ],
  [
    "How long does it take to launch an online store?",
    "The schedule depends on how much product information is ready and which integrations need testing. A shop with prepared images, prices and delivery rules has a different timeline from a wholesale portal with customer-specific pricing. We can outline design, catalogue setup, checkout testing and launch milestones after reviewing your requirements.",
  ],
  [
    "How can I check whether my e-commerce website is bringing in customers?",
    "Start with the actions that matter to your business. A retail store may track product views, additions to cart and completed purchases. A wholesaler may track qualified quote requests. We can plan these events alongside search reporting so you can compare visits with actual orders or enquiries.",
  ],
];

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
    script.id = "gfornex-ecommerce-service-schema";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: "E-commerce Website Development",
          serviceType: "E-commerce website development",
          "@id": pageUrl + "#service",
          url: pageUrl,
          description: seoDescription,
          provider: {
            "@type": "Organization",
            name: "Gfornex Technologies",
            telephone: "+917397052527",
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
              name: "E-commerce Development",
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
function Reveal({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function money(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

const details = {
  tote: ["A white canvas carryall with long shoulder straps.", "Size", ["Regular","Oversized"]],
  bottle: ["A stainless steel bottle with a carry loop.", "Capacity", ["500 ml","750 ml"]],
  headphones: ["Cushioned black over-ear headphones.", "Connection", ["Wireless","Wired"]],
  box: ["A set of ribboned gift boxes for keepsakes and small objects.", "Set size", ["Small","Large"]],
};
const ease = [.22,1,.36,1];
const spring = {stiffness:185,damping:29,mass:.7};
const pair = {hidden:{},shown:{transition:{staggerChildren:.085}}};
const lift = {hidden:{y:18,opacity:0},shown:{opacity:1,y:0,transition:{duration:.58,ease}}};
const turn = {hidden:{y:"112%"},shown:{y:"0%",transition:{duration:.84,ease}}};
const viewport = {once:true,amount:.08};
const num = i => String(i+1).padStart(2,"0");
const choice = p => details[p.id][2][0];

function useScene(offset=["start end","end start"]) {
  const ref=useRef(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset});
  const progress=useSpring(scrollYProgress,spring);
  return {ref,reduced,progress,raw:scrollYProgress};
}
// All pinned scenes share one passive listener. Measure the stationary track,
// never the animated child. Native sticky handles the common case.
const pinReaders = new Set();
let pendingPinFrame = 0;
function schedulePins() {
  if (pendingPinFrame) return;
  pendingPinFrame = requestAnimationFrame(() => {
    pendingPinFrame = 0;
    const updates = Array.from(pinReaders, read => read());
    updates.forEach(update => update?.());
  });
}

// Mobile browsers resize the window as the URL bar hides. Treat small changes
// as noise so pinned cards stop twitching mid-scroll on Android Chrome.
let viewportW = 0;
let viewportH = 0;
function readViewport() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w !== viewportW || !viewportH || Math.abs(h - viewportH) > 140) {
    viewportW = w;
    viewportH = h;
  }
  return viewportH;
}

function usePinTrack(stack = false) {
  const ref = useRef(null);
  const raw = useMotionValue(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    const track = ref.current;
    if (!track || reduced) return;
    const pins = Array.from(track.children).filter(node => node.hasAttribute("data-pin"));
    let fallback = false;
    let scroller = null;
    let width = window.innerWidth;

    function inspectParents() {
      const previous = scroller;
      fallback = false;
      scroller = null;
      for (let p = track.parentElement; p && p !== document.documentElement; p = p.parentElement) {
        const style = getComputedStyle(p);
        const mode = style.overflowY || style.overflow;
        if (p !== document.body && /hidden|auto|scroll|overlay/.test(mode)) {
          // A horizontal overflow wrapper can silently capture sticky positioning.
          fallback = true;
          if (/auto|scroll|overlay/.test(mode) && p.scrollHeight > p.clientHeight + 1) {
            scroller = p;
            break;
          }
        }
      }
      // Listen on the real scroller instead of capturing every nested scroll.
      if (previous !== scroller) {
        previous?.removeEventListener("scroll", schedulePins);
        scroller?.addEventListener("scroll", schedulePins, { passive: true });
      }
      track.classList.toggle("ec-pin-fallback", fallback);
      schedulePins();
    }

    function measure() {
      const rect = track.getBoundingClientRect();
      const bounds = scroller?.getBoundingClientRect();
      const screen = readViewport();
      const top = Math.max(0, bounds?.top ?? 0);
      const bottom = Math.min(screen, bounds?.bottom ?? screen);
      const available = bottom - top;
      const header = parseFloat(getComputedStyle(track).getPropertyValue("--ec-header")) || 0;
      const values = pins.map((node, i) => {
        const height = node.offsetHeight;
        // A stacked card taller than the screen cannot stack: it would pin on
        // top of its neighbours. Let that one scroll normally instead.
        const loose = stack && height > available - 24;
        // A tall card scrolls normally until its bottom is visible.
        const inset = Math.min(available - height - 12,
          stack ? header + i * 12 : Math.max(header, (available - height) / 2));
        const start = fallback ? node.offsetTop : 0;
        const distance = Math.max(0, rect.height - height - start);
        const shift = Math.min(distance, Math.max(0, top + inset - rect.top - start));
        return { node, loose, inset, shift, fraction: distance ? shift / distance : 0 };
      });
      return () => {
        values.forEach(({ node, loose, inset, shift }) => {
          const position = loose ? "relative" : "";
          const offset = loose ? "" : fallback ? "0px" : inset + "px";
          const y = fallback && !loose ? "translate3d(0," + shift + "px,0)" : "";
          if (node.style.position !== position) node.style.position = position;
          if (node.style.top !== offset) node.style.top = offset;
          if (node.style.transform !== y) node.style.transform = y;
        });
        if (!stack && values.length) raw.set(values[0].fraction);
      };
    }

    // Only a real resize (rotation, keyboard) should re-inspect the ancestors.
    function onResize() {
      if (window.innerWidth === width) { schedulePins(); return; }
      width = window.innerWidth;
      inspectParents();
    }

    pinReaders.add(measure);
    if (pinReaders.size === 1) {
      window.addEventListener("scroll", schedulePins, { passive: true });
    }
    inspectParents();
    const observer = new ResizeObserver(schedulePins);
    [track, ...pins, track.closest(".ec-page")].forEach(node => node && observer.observe(node));
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      scroller?.removeEventListener("scroll", schedulePins);
      pinReaders.delete(measure);
      if (!pinReaders.size) {
        window.removeEventListener("scroll", schedulePins);
        cancelAnimationFrame(pendingPinFrame);
        pendingPinFrame = 0;
      }
      track.classList.remove("ec-pin-fallback");
      pins.forEach(node => { node.style.position = ""; node.style.top = ""; node.style.transform = ""; });
    };
  }, [raw, reduced, stack]);
  return { ref, raw, reduced };
}

function useDesktop() {
  const [wide,setWide]=useState(false);
  useEffect(()=>{
    const mq=window.matchMedia("(min-width: 960px) and (min-height: 720px)");
    const sync=()=>setWide(mq.matches);
    sync();
    mq.addEventListener("change",sync);
    return ()=>mq.removeEventListener("change",sync);
  },[]);
  return wide;
}
function Kicker({children}) {
  return <div className="ec-kicker">{children}</div>;
}
function Heading({label,first,last,body}) {
  return <Reveal className="ec-heading">
    <Kicker>{label}</Kicker>
    <h2>{first} <em>{last}</em></h2>
    {body && <p>{body}</p>}
  </Reveal>;
}
// Unsplash photography credits and fixed CDN URLs.
const photos = {
  tote: "https://images.unsplash.com/photo-1548863227-3af567fc3b27", // Rahul Bhogal · lihCTIOP28U
  bottle: "https://images.unsplash.com/photo-1616170919057-5946e5f0c9f6", // Elias Kauerhof · 51HsL1iAknQ
  headphones: "https://images.unsplash.com/photo-1620360643011-62ca208f4148", // Billy Freeman · yk-jzxSIk90
  box: "https://images.unsplash.com/photo-1697719274531-5b647347a1ed", // Igor Omilaev · 7aozTzUb4yE
};

const photoAlt = {
  tote: "White printed canvas tote against a white brick wall",
  bottle: "Stainless steel bottle held against a blue sky",
  headphones: "Black over-ear headphones on a blue surface",
  box: "Dark gift boxes tied with blue ribbons",
};

function ProductArt({product,compact=false,priority=false}) {
  return (
    <span className={"ec-photo"+(compact?" ec-small":"")}>
      <img src={photos[product.id] + (compact ? "?auto=format&fit=max&w=240&q=80" : "?auto=format&fit=max&w=1200&q=85")}
        onError={event=>{
          const img = event.currentTarget;
          if (img.src.includes("?")) img.src = photos[product.id];
        }}
        alt={compact?"":photoAlt[product.id]}
        loading={priority?"eager":"lazy"} decoding="async"/>
    </span>
  );
}
function Arrows({move,previous,next}) {
  return <div className="ec-arrows">
    <button type="button" aria-label={previous} onClick={()=>move(-1)}><ArrowLeftOutlined/></button>
    <button type="button" aria-label={next} onClick={()=>move(1)}><ArrowRightOutlined/></button>
  </div>;
}

function StorePreview({onAdd,onOpen,onDetails,count,zoom}) {
  const [active,setActive]=useState(0);
  const [category,setCategory]=useState("All");
  const [direction,setDirection]=useState(1);
  const reduced=useReducedMotion();
  const list=category==="All"?products:products.filter(p=>p.category===category);
  const product=list[active] || list[0];
  const change=dir=>{
    setDirection(Math.sign(dir));
    setActive(i=>(i+dir+list.length)%list.length);
  };
  return <div className="ec-store" role="region" aria-label="Interactive illustrative online store">
    <div className="ec-store-nav">
      <strong>STUDIO<span>.</span></strong>
      <span>Demo storefront</span>
      <button type="button" onClick={onOpen} aria-label={"Open demo cart, "+count+" items"}><ShoppingOutlined/> ({count})</button>
    </div>
    <div className="ec-categories" role="group" aria-label="Product category">
      {["All","Accessories","Lifestyle","Electronics"].map(c=>
        <button type="button" key={c} aria-pressed={category===c} onClick={()=>{setActive(0);setCategory(c);}}>{c}</button>)}
    </div>
    <div className="ec-window">
      <motion.div className="ec-depth" style={reduced?{}:{scale:zoom}}>
        <AnimatePresence initial={false}>
          <motion.button type="button" key={product.id} className="ec-scene" onClick={()=>onDetails(product)}
            aria-label={"Details for "+product.name}
            initial={reduced?false:{opacity:0,x:direction*25,scale:1.04}} animate={{opacity:1,x:0,scale:1}}
            exit={reduced?undefined:{opacity:0}} transition={{duration:.45,ease}}>
            <ProductArt product={product} priority/>
          </motion.button>
        </AnimatePresence>
      </motion.div>
      <div className="ec-caption">
        <span>New collection &nbsp; / &nbsp; {num(products.indexOf(product))}</span>
        <h2>Made for <em>everyday.</em></h2>
      </div>
      {list.length>1 && <Arrows previous="Previous product" next="Next product" move={change}/>}
    </div>
    <div className="ec-buy">
      <button type="button" onClick={()=>onDetails(product)}><strong>{product.name}</strong><small>{money(product.price)} · {choice(product)} · Details ↗</small></button>
      <button className="ec-btn" type="button" onClick={()=>onAdd(product)} aria-label={"Add "+product.name+" to demo cart"}><PlusOutlined/> Add</button>
    </div>
    <div className="ec-bottom">
      <div className="ec-thumbs">
        {products.map((p,i)=><button type="button" key={p.id} aria-pressed={p===product} aria-label={"View "+p.name}
          onClick={()=>{setCategory("All");setDirection(i>products.indexOf(product)?1:-1);setActive(i);}}>
          <ProductArt product={p} compact/>
        </button>)}
      </div>
      <small>Illustrative products &amp; prices. No real orders or payments.</small>
    </div>
  </div>;
}

function Hero(props) {
  const {ref,reduced,progress}=useScene(["start start","end start"]);
  const y=useTransform(progress,[0,1],[0,-40]);
  const fade=useTransform(progress,[.16,.85],[1,.45]);
  const depth=useTransform(progress,[0,1],[1,1.045]);
  const scale=useTransform(progress,[0,1],[1,.94]);
  const drift=useTransform(progress,[0,1],[0,30]);
  const badge=useTransform(progress,[0,1],[0,-7]);
  return <section ref={ref} className="ec-hero">
    <div className="ec-shell">
      <nav className="ec-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/services">Services</Link> / <span aria-current="page">E-commerce Development</span>
      </nav>
      <div className="ec-hero-grid">
        <motion.div className="ec-intro" variants={pair} initial={reduced?false:"hidden"} animate="shown" style={reduced?{}:{y,opacity:fade}}>
          <Kicker>Gfornex Technologies · E-commerce</Kicker>
          <h1>{["E-commerce","website","development","in Madurai."].map((line,i)=>
            <motion.span key={line} className={"ec-line"+(i===3?" ec-accent":"")} variants={pair}>
              {line.split(" ").map(word=><motion.span key={word} variants={turn}>{word} </motion.span>)}{" "}
            </motion.span>)}</h1>
          <motion.p className="ec-lead" variants={lift}>Turn product discovery into a better shopping experience.</motion.p>
          <motion.p variants={lift}>Gfornex Technologies builds mobile-friendly e-commerce websites in Madurai. We design product catalogues, shopping carts and checkout flows around how your customers buy and how your team manages orders.</motion.p>
          <motion.div variants={lift} className="ec-actions">
            <Link to="/contact" className="ec-btn">Build your online store <ArrowRightOutlined/></Link>
            <a href="#ec-capabilities" className="ec-text">Explore features <ArrowDownOutlined/></a>
          </motion.div>
        </motion.div>
        <motion.div style={reduced?{}:{scale,y:drift}}>
          <motion.div className="ec-store-wrap" initial={reduced?false:{y:25,rotateX:5,opacity:0,scale:.97}} animate={{y:0,rotateX:0,opacity:1,scale:1}} transition={{duration:.85,ease}}>
            <StorePreview {...props} zoom={depth}/>
            <motion.span className="ec-ready" style={reduced?{}:{y:badge}}>
              <CheckCircleOutlined/> Mobile-ready
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
      <div className="ec-foot">
        <span>Responsive storefront</span><span>Catalogue · Checkout · Order management</span>
        <a href="#ec-capabilities">Explore the shopping experience <ArrowDownOutlined/></a>
      </div>
    </div>
  </section>;
}

function RailCard({p,index,onDetails,onAdd,track}) {
  const ref=useRef(null);
  const reduced=useReducedMotion();
  const {scrollXProgress}=useScroll({container:track,target:ref,axis:"x",offset:["start end","end start"]});
  const tilt=useTransform(scrollXProgress,[0,.36,.64,1],[5,0,0,-5]);

  return <article className="ec-rail-card" ref={ref}>
    <motion.div style={reduced?{}:{rotateY:tilt,transformPerspective:1100}}>
      <motion.div initial={reduced?false:{clipPath:"inset(0 0 88% 0)",y:10}} whileInView={{clipPath:"inset(0 0 0% 0)",y:0}}
        viewport={viewport} transition={{duration:.68,delay:index*.06,ease}}>
        <button className="ec-photo-link" type="button" aria-label={"Explore "+p.name} onClick={()=>onDetails(p)}>
          <ProductArt product={p}/>
          
        </button>
      </motion.div>
      <div className="ec-buy">
        <button type="button" onClick={()=>onDetails(p)}><small>{num(index)} / {p.category}</small><strong>{p.name}</strong>{money(p.price)}</button>
        <button className="ec-quick" type="button" aria-label={"Add "+p.name+" to demo cart"} onClick={()=>onAdd(p)}><PlusOutlined/> Add</button>
      </div>
    </motion.div>
  </article>;
}
function ProductRail({onAdd,onOpen,onDetails,count,desktop}) {
  const rail=useRef(null);
  const manual=useRef(false);
  const touchOrigin=useRef(null);
  const pin=usePinTrack();
  const takeControl=()=>{manual.current=true;};
  useMotionValueEvent(pin.raw,"change",position=>{
    const el=rail.current;
    if(!el || pin.reduced)return;
    const max=el.scrollWidth-el.clientWidth;
    if(!manual.current && max>0){
      const next=position*max;
      // Writing an identical value every frame fights Android momentum.
      if(Math.abs(el.scrollLeft-next)>1) el.scrollLeft=next;
    }
    if(position<=0 || position>=1) manual.current=false;
  });
  // Measure the stationary frame. The native horizontal scroller stays inside it.
  const {ref,progress,reduced}=useScene(["start end","start 28%"]);
  const pitch=useTransform(progress,[0,.78,1],[17,1,0]);
  const scale=useTransform(progress,[0,.9,1],[desktop ? .87 : .965,1,1]);
  const rise=useTransform(progress,[0,1],[desktop ? 54 : 18,0]);
  const {scrollXProgress}=useScroll({container:rail});
  const move=dir=>{
    takeControl();
    const el=rail.current;
    const max=el.scrollWidth-el.clientWidth;
    const step=el.children[1].getBoundingClientRect().left-el.children[0].getBoundingClientRect().left;
    const left=dir>0 && el.scrollLeft>=max-2?0:dir<0 && el.scrollLeft<2?max:el.scrollLeft+step*dir;
    el.scrollTo({left,behavior:reduced?"auto":"smooth"});
  };
  return <section className="ec-shell ec-section" id="ec-products">
    <Heading label="Product discovery" first="A storefront customers" last="want to explore." body="Showcase products in a way that helps customers browse, compare and choose."/>
    <div ref={ref} className="ec-gallery-frame">
      <div ref={pin.ref} className="ec-gallery-track ec-pin-track">
      <div data-pin="" className="ec-gallery-lock">
      <motion.div className="ec-gallery-panel" style={reduced ? {} : {
        y:rise,scale,rotateX:desktop ? pitch : 0,transformPerspective:1400
      }}>
    <div className="ec-row">
      <Kicker>Illustrative product rail</Kicker>
      <Arrows move={move} previous="Scroll products left" next="Scroll products right"/>
    </div>
    <div ref={rail} onKeyDown={takeControl}
      onTouchStart={e=>{
        const finger=e.touches[0];
        touchOrigin.current=[finger.clientX,finger.clientY];
      }}
      onTouchMove={e=>{
        if(!touchOrigin.current)return;
        const [x,y]=touchOrigin.current;
        const dx=Math.abs(e.touches[0].clientX-x);
        if(dx>6 && dx>Math.abs(e.touches[0].clientY-y))takeControl();
      }}
      onTouchEnd={()=>{touchOrigin.current=null;}}
      onWheel={e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey)takeControl();}}
      className="ec-product-rail" role="region" aria-label="Demo products" tabIndex={0}>
      {products.map((p,i)=><RailCard key={p.id} p={p} index={i} track={rail} onDetails={onDetails} onAdd={onAdd}/>)}
    </div>
    <div className="ec-track"><motion.div style={{scaleX:scrollXProgress}}/></div>
      </motion.div>
      </div>
      </div>
    </div>
    <div className="ec-row">
      <small>This is a design concept using illustrative products and sample prices.</small>
      <button type="button" className="ec-text" onClick={onOpen}>View demo cart ({count}) <ShoppingCartOutlined/></button>
    </div>
  </section>;
}

function MiniScreen({ view }) {
  return (
    <div className="ec-mini" aria-label={"Concept " + view + " interface"}>
      <div className="ec-mini-top">
        <span className="ec-mini-dots">
          <i />
          <i />
          <i />
        </span>
        <span>Store workspace</span>
        <ShoppingOutlined />
      </div>
      {view === "catalogue" && (
        <div className="ec-mini-body">
          <div className="ec-mini-search">
            <SearchOutlined /> Search products <TagsOutlined />
          </div>
          <div className="ec-mini-products">
            {products.slice(0, 3).map((p) => (
              <div key={p.id}>
                <ProductArt product={p} compact />
                <strong>{p.name}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
      {view === "product" && (
        <div className="ec-mini-body ec-mini-product">
          <ProductArt product={products[0]} compact />
          <div>
            <strong>Everyday tote</strong>
            <span className="ec-hint">
              Product details and variations
            </span>
            <div className="ec-mini-swatches">
              <i />
              <i />
              <i />
            </div>
            <span className="ec-mini-pill">Select option</span>
          </div>
        </div>
      )}
      {view === "checkout" && (
        <div className="ec-mini-body">
          <div className="ec-mini-checkout">
            <span>Order summary</span>
            <span>Sample amount</span>
          </div>
          {[
            [ShoppingCartOutlined, "Shopping cart"],
            [CreditCardOutlined, "Payment options"],
            [TruckOutlined, "Delivery details"],
          ].map(([Icon, label]) => (
            <div className="ec-mini-row" key={label}>
              <Icon />
              <strong>{label}</strong>
              <CheckCircleOutlined />
            </div>
          ))}
        </div>
      )}
      {view === "orders" && (
        <div className="ec-mini-body">
          <div className="ec-mini-checkout">
            <span>Order management</span>
            <span>Example status</span>
          </div>
          {[
            ["Order A", "Processing"],
            ["Order B", "Ready to ship"],
            ["Order C", "Complete"],
          ].map(([label, status]) => (
            <div className="ec-mini-row" key={label}>
              <strong>{label}</strong>
              <span>{status}</span>
            </div>
          ))}
        </div>
      )}
      {view === "search" && (
        <div className="ec-mini-body">
          <div className="ec-mini-search">
            <SearchOutlined /> everyday tote near me
          </div>
          <div className="ec-mini-result">
            <small>Example search listing</small>
            <strong>Everyday Tote · Online Store</strong>
            <span>Discover product details, options and prices.</span>
          </div>
          <div className="ec-mini-checkout">
            <span>Product content</span>
            <span>Category links</span>
          </div>
        </div>
      )}
    </div>
  );
}

function Panel({item,i,progress,desktop}) {
  const reduced=useReducedMotion();
  const scale=useTransform(progress,[i/4,i/4+.23],[1,.95]);
  const product=products[[0,1,3,2][i]];
  return <div data-pin="" className={"ec-panel ec-layout-"+i} style={{"--n":i}}>
    <motion.article style={desktop&&!reduced&&i<3?{scale}:{}}
      initial={reduced?false:"hidden"} variants={pair} whileInView="shown" viewport={viewport}>
      <motion.div className="ec-panel-copy" variants={pair}>
        <motion.div variants={lift} className="ec-row"><Kicker>{num(i)} / {item.name}</Kicker><item.icon/></motion.div>
        <motion.h3 variants={lift}>{item.headline}</motion.h3>
        <motion.p variants={lift}>{item.desc}</motion.p>
      </motion.div>
      <motion.div className="ec-panel-art" variants={{
        hidden:{clipPath:"inset(0 0 100% 0)",rotate:desktop?(i%2?3:-3):0,scale:.95},
        shown:{clipPath:"inset(0 0 0% 0)",rotate:0,scale:1,transition:{duration:.78,ease}}
      }}>
        <ProductArt product={product}/>
        <motion.div variants={lift}><MiniScreen view={item.view}/></motion.div>
      </motion.div>
    </motion.article>
  </div>;
}
function Capabilities({desktop}) {
  const {ref}=usePinTrack(true);
  const {scrollYProgress}=useScroll({target:ref,offset:["start 15%","end 15%"]});
  const progress=useSpring(scrollYProgress,spring);
  return <section className="ec-dark" id="ec-capabilities">
    <div className="ec-shell ec-section">
      <Heading label="What we build" first="Designed for shopping." last="Built for business."
        body="From the customer-facing storefront to the workflows behind it, we scope the right digital features for your store."/>
      <div ref={ref} className="ec-stack ec-pin-track">
        {capabilities.map((item,i)=><Panel key={item.name} item={item} i={i} progress={progress} desktop={desktop}/>)}
      </div>
    </div>
  </section>;
}

function JourneyBook({desktop}) {
  const [active,setActive]=useState(0);
  const [direction,setDirection]=useState(1);
  const [closed,setClosed]=useState(false);
  const {ref,reduced,raw}=usePinTrack();
  const progress=useSpring(raw,spring);
  const lastZone=useRef(0);
  const page=bookPages[active];
  const drift=useTransform(progress,[0,1],[8,-8]);
  const select=index=>{
    if(index<0||index>=bookPages.length)return;
    setDirection(index>=active?1:-1);
    setClosed(false);
    setActive(index);
  };
  // Manual selection remains in control until a different scroll chapter begins.
  useMotionValueEvent(raw,"change",value=>{
    if(reduced)return;
    const zone=Math.min(3,Math.floor(value*4));
    if(zone!==lastZone.current){lastZone.current=zone;select(zone);}
  });
  const turnPage={
    enter:d=>desktop?{rotateY:d>0?78:-82,opacity:.25}:{x:14*d,opacity:0},
    read:{rotateY:0,x:0,opacity:1},
    leave:d=>desktop?{rotateY:d>0?-85:75,opacity:0}:{x:-12*d,opacity:0},
  };
  return <section className="ec-shell ec-section ec-journey">
    <Heading label="The customer journey" first="Every step matters." last="Turn the page."
      body="Explore how an online store can support a customer from discovery through fulfilment."/>
    <div ref={ref} className="ec-book-scroll ec-pin-track">
      <div data-pin="" className="ec-pin">
        <div className="ec-book" role="group" aria-label="Shopping experience book" onKeyDown={e=>{
          if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();select(active+(e.key==="ArrowRight"?1:-1));}
        }}>
          <div className="ec-cloth">
            <motion.div style={reduced||!desktop?{}:{y:drift}}>
              <Kicker>Shopping experience</Kicker>
              <h3>From browse<br/><em>to buy.</em></h3>
              <div className="ec-chapters">
                {bookPages.map((b,i)=><button type="button" key={b.name} onClick={()=>select(i)} aria-current={i===active?"step":undefined}>
                  <span>{num(i)}</span>{b.name}<ArrowRightOutlined/>
                </button>)}
              </div>
            </motion.div>
          </div>
          <div className="ec-leaves">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div key={page.name} className="ec-page-sheet" aria-hidden={closed} custom={direction}
                variants={turnPage} initial={reduced?false:"enter"} animate="read" exit={reduced?undefined:"leave"}
                transition={{duration:reduced ? 0 : desktop ? .33 : .18,ease}}>
                <Kicker><page.icon/> {page.name}</Kicker>
                <h3>{page.heading}</h3><p>{page.desc}</p>
                <MiniScreen view={page.view}/>
              </motion.div>
            </AnimatePresence>
            <motion.div className="ec-cover" aria-hidden="true" initial={false}
              animate={{rotateY:desktop&&!reduced&&!closed?-178:0,opacity:closed?1:0}}
              transition={{duration:reduced?0:desktop? .75:.22,ease,opacity:{duration:reduced?0:.2,delay:closed?0:desktop&&!reduced? .4:0}}}>
              <Kicker>Studio · Commerce</Kicker><em>From browse<br/>to buy.</em><span>GFORNEX TECHNOLOGIES</span>
            </motion.div>
          </div>
        </div>
        <div className="ec-book-nav">
          <button type="button" className="ec-text" onClick={()=>setClosed(v=>!v)}>{closed?"Open book":"Close book"}</button>
          <div className="ec-arrows">
            <button type="button" disabled={!active} aria-label="Previous journey page" onClick={()=>select(active-1)}><ArrowLeftOutlined/></button>
            <span aria-live="polite">{num(active)} / 04</span>
            <button type="button" disabled={active===3} aria-label="Next journey page" onClick={()=>select(active+1)}><ArrowRightOutlined/></button>
          </div>
        </div>
      </div>
    </div>
  </section>;
}

function PlatformSection({desktop}) {
  const {ref,raw,reduced}=usePinTrack();
  const progress=useSpring(raw,spring);
  // The diagram follows the actual pin interval, including on touch screens.
  const zoom=useTransform(progress,[0,.45,.68,1],[desktop ? .86:.965,1,1,.98]);
  const artY=useTransform(progress,[0,1],[desktop?105:36,desktop?-105:-36]);
  const artScale=useTransform(progress,[0,.5,1],[1,desktop?1.18:1.06,1.02]);
  const frontY=useTransform(progress,[0,.5,1],desktop?[-24,0,24]:[-6,0,6]);
  const engineY=useTransform(progress,[0,.5,1],desktop?[30,0,-24]:[6,0,-6]);
  const copyY=useTransform(progress,[0,.5,1],desktop?[55,0,-43]:[8,0,-8]);
  const haloX=useTransform(progress,[0,1],["-24%","24%"]);
  const trace=useTransform(progress,[0,.32],[0,1]);
  const branches=useTransform(progress,[.3,.74],[0,1]);
  // Hold each label on a complete line between the two short rolls.
  const step=useTransform(progress,[.2,.32,.58,.7],
    ["0%","-33.333%","-33.333%","-66.666%"]);
  return <section className="ec-platform ec-dark">
    <div className="ec-shell ec-split">
      <motion.div className="ec-platform-copy" style={reduced?{}:{y:copyY}}>
        <Heading label="Commerce foundations" first="Connect your store." last="Simplify the operation."
          body="We choose technologies and integrations based on product complexity, payment and delivery requirements, expected usage and long-term maintenance."/>
        <div className="ec-tech">
          {["React","WooCommerce","Payment APIs","Inventory systems","Google Analytics 4","Technical SEO"].map(t=><span key={t}>{t}</span>)}
        </div>
      </motion.div>
      <div className="ec-network-track ec-pin-track" ref={ref}>
      <div data-pin="" className="ec-network-lock">
      <motion.div className="ec-network" style={reduced?{}:{scale:zoom}}>
        <motion.div className="ec-halo" aria-hidden="true" style={reduced?{}:{x:haloX}}/>
        <motion.div className="ec-network-art" style={reduced?{}:{y:artY,scale:artScale}}>
          <ProductArt product={products[2]}/>
        </motion.div>
        <svg aria-hidden="true" viewBox="0 0 400 400" preserveAspectRatio="none">
          {["M110 90 V165 Q110 200 145 200 H290 V240","M290 240 V300 H65 V360","M290 240 V300 H200 V360","M290 240 V300 H335 V360"].map((path,i)=>
            <motion.path d={path} key={path} fill="none" stroke="#397EE9" strokeWidth="1.5" style={{pathLength:reduced?1:i===0?trace:branches}}/>)}
        </svg>
        <motion.div className="ec-node" style={reduced?{}:{y:frontY}}><ShopOutlined/><strong>Online storefront</strong><small>Product discovery and shopping</small></motion.div>
        <motion.div className="ec-node ec-engine" style={reduced?{}:{y:engineY}}><ShoppingCartOutlined/><strong>Commerce application</strong><small>Cart, checkout and order workflow</small>
          <div aria-hidden="true" className="ec-roll"><motion.div style={reduced?{}:{y:step}}>
            <span>01 / Cart</span><span>02 / Checkout</span><span>03 / Orders</span>
          </motion.div></div>
        </motion.div>
        <div className="ec-branches">{[[CreditCardOutlined,"Payments"],[DatabaseOutlined,"Inventory"],[TruckOutlined,"Delivery"]].map(([Icon,text])=>
          <motion.div key={text} variants={lift} initial={reduced?false:"hidden"} whileInView="shown" viewport={viewport}><Icon/>{text}</motion.div>)}</div>
      </motion.div>
      </div>
      </div>
    </div>
  </section>;
}

function Closing() {
  const {ref,progress,reduced}=useScene(["start end","end end"]);
  const wave=useTransform(progress,[0,1],["78%","0%"]);
  const angle=useTransform(progress,[0,1],[-28,0]);
  const textY=useTransform(progress,[0,.8],[48,0]);
  return <section className="ec-closing" ref={ref}>
    <motion.div className="ec-fill" aria-hidden="true" style={reduced?{}:{y:wave}}/>
    <div className="ec-shell ec-split">
      <motion.div style={reduced?{}:{y:textY}}>
        <Heading label="Your next step" first="Let's build your" last="digital storefront."
          body="Tell us what you sell, your customers and your business requirements. We'll help you plan the right e-commerce experience."/>
        <motion.div className="ec-actions" variants={lift} initial={reduced?false:"hidden"} whileInView="shown" viewport={viewport}>
          <Link to="/contact" className="ec-btn">Discuss your store <ArrowRightOutlined/></Link>
          <a href="tel:+917397052527" className="ec-text">+91 73970 52527</a>
        </motion.div>
      </motion.div>
      <motion.div className="ec-fan" aria-hidden="true" style={reduced?{}:{rotateY:angle,transformPerspective:1050}}>
        {[1,2,0].map((i,j)=><motion.div key={i} initial={reduced?false:{rotate:0,x:0}} whileInView={{rotate:[-17,16,-3][j],x:["-45%","45%","0%"][j]}}
          viewport={viewport} transition={{duration:1,ease}}>
          <ProductArt product={products[i]}/>
        </motion.div>)}
      </motion.div>
    </div>
  </section>;
}
// Each article reveals once. A separate marker follows reading progress in both directions.
function ReadingStep({children,index}) {
  const {ref,progress,reduced}=useScene(["start 88%","end 47%"]);
  const width=useTransform(progress,[0,1],[.035,1]);
  return (
    <article ref={ref} className="ec-reading-step">
      <motion.span aria-hidden="true" className="ec-reading-line"
        style={{scaleX:reduced ? 1 : width}}/>
      <motion.div initial={reduced?false:"hidden"} whileInView="shown"
        viewport={{once:true,amount:.06}}
        variants={{hidden:{},shown:{transition:{staggerChildren:.085,delayChildren:(index%2)*.05}}}}>
        {children}
      </motion.div>
    </article>
  );
}

function LocalCommerce() {
  return (
    <section className="ec-shell ec-section ec-local" aria-labelledby="ec-local-heading">
      <div className="ec-local-intro">
        <div className="ec-local-pin">
          <Kicker>Gfornex Technologies · Madurai</Kicker>
          <h2 id="ec-local-heading">E-commerce websites for <em>Madurai businesses</em></h2>
        </div>
        <p>
          What do customers ask before they buy? A saree shopper may want to see
          the border up close. A grocery customer may need to know whether you
          deliver to their PIN code. At Gfornex Technologies, we use those
          questions to plan your online store, from the first category page
          to the final order summary.
        </p>
        <a className="ec-text" href="#ec-store-seo">Explore e-commerce SEO <ArrowDownOutlined/></a>
      </div>
      <div className="ec-examples">
        <ReadingStep index={0}>
          <motion.h3 variants={lift}>Online stores for textile shops and boutiques</motion.h3>
          <motion.p variants={lift}>
            A Madurai boutique selling cotton sarees can organise its catalogue
            by fabric, occasion and price. Each product page can show the weave,
            blouse piece, measurements and care instructions alongside close-up
            photos. For ready-made garments, a size guide and stock by colour
            help shoppers choose an available combination.
          </motion.p>
        </ReadingStep>
        <ReadingStep index={1}>
          <motion.h3 variants={lift}>Grocery ordering and local delivery</motion.h3>
          <motion.p variants={lift}>
            Customers buying groceries often compare pack sizes before adding
            items to their basket. We can show the price for each weight,
            support repeat orders and check delivery availability before
            checkout. If you offer both home delivery and collection in
            Madurai, shoppers can compare fees and pickup times before paying.
          </motion.p>
        </ReadingStep>
        <ReadingStep index={2}>
          <motion.h3 variants={lift}>Wholesale catalogues and bulk enquiries</motion.h3>
          <motion.p variants={lift}>
            A distributor may sell an item by the carton while a retailer sells
            it by the piece. A B2B e-commerce site can display pack quantities,
            minimum orders and trade prices for approved buyers. Where pricing
            depends on volume or freight, customers can send a quote request
            with product codes and quantities already filled in.
          </motion.p>
        </ReadingStep>
      </div>
    </section>
  );
}

const searchSteps = [
  [
    "Category pages",
    "We map the words customers use to the collections you actually sell. A shopper comparing cotton sarees needs a category page with relevant filters. Someone looking for a specific design needs the matching product page, with its price and availability.",
  ],
  [
    "Product details",
    "We plan descriptive product names, page titles, image alt text and links to related items. A title such as “Indigo cotton saree with woven border” gives a shopper more information than a stock code alone. Your team can keep the code for inventory and order handling.",
  ],
  [
    "Technical SEO",
    "We review how search engines can reach product pages through navigation and internal links. For catalogues with many filters, we identify which URLs should appear in search, plan canonical tags and check sitemap entries. Product structured data can reflect the prices and availability shown on each live page.",
  ],
  [
    "Search and checkout analysis",
    "With Google Search Console and Google Analytics 4 configured for your store, we can review which searches bring visitors to a collection and where shoppers leave checkout. If a category attracts clicks but few product views, we can examine its filters, stock and mobile layout before changing the page.",
  ],
];

function StoreSearch() {
  return (
    <section className="ec-search-guide" id="ec-store-seo" aria-labelledby="ec-search-heading">
      <div className="ec-shell ec-section">
        <Kicker>Product discovery and search</Kicker>
        <h2 id="ec-search-heading">E-commerce SEO <em>in Madurai</em></h2>
        <p>
          A customer searching for a shop in Madurai has different questions
          from someone ordering across India. We can make pickup locations,
          delivery areas and shipping terms easy to find while keeping each
          product page focused on the item for sale.
        </p>
        <div className="ec-search-grid">
          {searchSteps.map(([title, copy], i) => (
            <ReadingStep key={title} index={i}>
              <motion.h3 variants={lift}><span aria-hidden="true">{num(i)}</span>{title}</motion.h3>
              <motion.p variants={lift}>{copy}</motion.p>
            </ReadingStep>
          ))}
        </div>
        <div className="ec-actions">
          <Link className="ec-text" to="/services/seo">Explore our SEO services <ArrowRightOutlined/></Link>
          <Link className="ec-text" to="/services/digital-marketing">Plan your digital marketing <ArrowRightOutlined/></Link>
        </div>
      </div>
    </section>
  );
}

function StoreDrawer({panel,setPanel,product,onAdd,lines,count,total,modify}) {
  const [variant,setVariant]=useState("");
  const [delivery,setDelivery]=useState("Standard");
  const [payment,setPayment]=useState("UPI");
  const checkout=panel==="checkout";
  const selected=variant || (product && choice(product));
  useEffect(()=>setVariant(""),[product]);
  return <Drawer rootClassName="ec-drawer" width="min(100vw, 440px)" open={!!panel} onClose={()=>setPanel(null)}
    title={panel==="details"?"Product details":checkout?"Checkout preview":"Demo shopping cart ("+count+")"}>
    <div className="ec-bag">
      <Kicker>Studio. / Store concept</Kicker>
      <p>Illustrative products and sample prices. No order or payment will be placed.</p>
      {panel==="details" && product ? <>
        <ProductArt product={product}/>
        <div className="ec-row"><h3>{product.name}</h3><strong>{money(product.price)}</strong></div>
        <p>{details[product.id][0]}</p>
        <fieldset><legend>{details[product.id][1]}</legend>
          {details[product.id][2].map(v=><button type="button" key={v} aria-pressed={selected===v} onClick={()=>setVariant(v)}>{v}</button>)}
        </fieldset>
        <button className="ec-btn" type="button" onClick={()=>onAdd(product,selected)}>Add to demo cart <PlusOutlined/></button>
      </> : !count ? <p>Your demo cart is empty.</p> : <>
        {lines.map(({p,option,qty,id})=>
          <div className="ec-item" key={id}>
            <ProductArt product={p} compact/>
            <div>
              <strong>{p.name}</strong><small>{option} · {money(p.price)} × {qty}</small>
              {!checkout && <div className="ec-quantity">
                <button type="button" aria-label={"Decrease "+p.name+" quantity, "+option} onClick={()=>modify(id,-1)}><MinusOutlined/></button>
                <span>{qty}</span>
                <button type="button" aria-label={"Increase "+p.name+" quantity, "+option} onClick={()=>modify(id,1)}><PlusOutlined/></button>
                <button type="button" aria-label={"Remove "+p.name+", "+option} onClick={()=>modify(id,-qty)}><DeleteOutlined/></button>
              </div>}
            </div>
            <strong>{money(p.price*qty)}</strong>
          </div>)}
        <div className="ec-row"><strong>Sample subtotal</strong><strong>{money(total)}</strong></div>
        {checkout?<div className="ec-checkout">
          <h3>Delivery</h3><p>Sample customer · Madurai, Tamil Nadu</p>
          <fieldset><legend>Delivery option</legend>
            {["Standard","Store pickup"].map(v=><button key={v} type="button" aria-pressed={delivery===v} onClick={()=>setDelivery(v)}>{v}</button>)}
          </fieldset>
          <fieldset><legend>Payment preview</legend>
            {["UPI","Card"].map(v=><button key={v} type="button" aria-pressed={payment===v} onClick={()=>setPayment(v)}>{v}</button>)}
          </fieldset>
          <p aria-live="polite">{delivery} · {payment} · {money(total)}. Preview only. No payment details are collected.</p>
          <button type="button" className="ec-btn" onClick={()=>setPanel("cart")}><ArrowLeftOutlined/> Back to cart</button>
        </div>:<button type="button" className="ec-btn" onClick={()=>setPanel("checkout")}>Preview checkout <ArrowRightOutlined/></button>}
      </>}
      <button className="ec-text" type="button" onClick={()=>setPanel(null)}>Continue browsing</button>
    </div>
  </Drawer>;
}

export default function EcommerceDevelopment() {
  useSeo();
  const desktop=useDesktop();
  const reduced=useReducedMotion();
  const [cart,setCart]=useState({});
  const [panel,setPanel]=useState(null);
  const [product,setProduct]=useState(null);
  const [announced,setAnnounced]=useState("");
  const lines=Object.values(cart);
  const count=lines.reduce((sum,line)=>sum+line.qty,0);
  const total=lines.reduce((sum,line)=>sum+line.qty*line.p.price,0);
  function add(p,option=choice(p)){
    const id=p.id+"-"+option;
    setCart(prev=>({...prev,[id]:{id,p,option,qty:(prev[id]?.qty||0)+1}}));
    setAnnounced(p.name+" · "+option+" added to demo cart.");
    setPanel("cart");
  }
  function modify(id,change){
    setCart(prev=>{
      if(!prev[id])return prev;
      const next={...prev};
      const qty=prev[id].qty+change;
      if(qty<=0)delete next[id];
      else next[id]={...prev[id],qty};
      return next;
    });
  }
  const store={onAdd:add,onOpen:()=>setPanel("cart"),count,onDetails:p=>{setProduct(p);setPanel("details");}};
  return <MotionConfig reducedMotion="user">
    <ConfigProvider theme={{algorithm:theme.defaultAlgorithm,token:{
      colorPrimary:"#397EE9",colorText:"#0B1224",colorTextSecondary:"#64748B",colorBorder:"#DCE8FA",colorBgMask:"#0B122466",borderRadius:0,fontFamily:"Arial, sans-serif",motion:!reduced
    }}}>
      <div className="ec-page">
        <style>{commerceStyles}</style>
        <span className="sr-only" role="status" aria-live="polite">{announced}</span>
        <Hero {...store}/>
        <ProductRail {...store} desktop={desktop}/>
        <Capabilities desktop={desktop}/>
        <LocalCommerce/>
        <JourneyBook desktop={desktop}/>
        <PlatformSection desktop={desktop}/>
        <StoreSearch/>
        <section className="ec-shell ec-section ec-split ec-faq">
          <Heading label="Questions answered" first="E-commerce website development" last="FAQs"/>
          <Collapse accordion ghost expandIconPosition="end"
            expandIcon={({isActive})=><ArrowRightOutlined rotate={isActive?90:0}/>}
            items={faqs.map(([q,a],i)=>({
              key:String(i),
              forceRender:true,
              label:<motion.h3 initial={reduced?false:{opacity:0,y:9}} whileInView={{opacity:1,y:0}} viewport={viewport}
                transition={{duration:.4,delay:i*.05}}>{q}</motion.h3>,
              children:<p>{a}</p>
            }))}/>
        </section>
        <section className="ec-shell ec-related">
          <h2>Explore related services.</h2>
          <div>{[["Web Development","web-development"],["Digital Marketing","digital-marketing"],["SEO Services","seo"]].map(([name,slug])=>
            <Link key={slug} to={"/services/"+slug}>{name}<ArrowRightOutlined/></Link>)}</div>
        </section>
        <Closing/>
        <StoreDrawer {...{panel,setPanel,product,lines,count,total,modify}} onAdd={add}/>
      </div>
    </ConfigProvider>
  </MotionConfig>;
}

const commerceStyles = `
.ec-gallery-frame{position:relative;isolation:isolate}
.ec-gallery-panel{transform-origin:50% 22%;padding:1px 0 12px}
.ec-gallery-panel:has(:focus-visible){transform:none!important}
.ec-reading-step{position:relative}
.ec-reading-line{position:absolute;left:0;top:-1px;width:100%;height:2px;background:#397EE9;transform-origin:left;pointer-events:none}
.ec-platform{isolation:isolate}
.ec-platform-copy{position:relative;z-index:1}
.ec-halo{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 48%,#397EE94D,transparent 70%);pointer-events:none;z-index:-1}
.ec-platform .ec-node,.ec-platform .ec-branches>div{border-radius:12px}
.ec-platform .ec-network-art{box-shadow:0 25px 68px #0B122466}
@media(prefers-reduced-motion:reduce){
 .ec-gallery-panel,.ec-platform-copy,.ec-halo,.ec-network,.ec-node,.ec-network-art,.ec-reading-line{transform:none!important}
}

.ec-page .ec-local{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:8%;align-items:start}
.ec-page :is(.ec-local,.ec-search-guide) h2{font-size:clamp(34px,4vw,64px);margin:18px 0 22px;line-height:1.1}
.ec-local h2 em,.ec-search-guide h2 em{display:block}
.ec-local-intro .ec-text{margin-top:18px;width:fit-content}
.ec-page :is(.ec-local,.ec-search-guide) .ec-text{white-space:normal;text-align:left}
.ec-examples article,.ec-search-grid article{border-top:1px solid var(--line);padding-top:24px}
.ec-examples article+article{margin-top:28px}
.ec-page :is(.ec-examples,.ec-search-grid) h3{display:flex;align-items:baseline;gap:14px;font:650 clamp(20px,1.6vw,25px)/1.3 var(--serif);letter-spacing:-.03em;margin-bottom:10px}
.ec-search-grid h3 span{font:600 14px/1.5 Arial,sans-serif;color:var(--blue)}
.ec-search-guide{background:linear-gradient(#EDF5FF,#FFFFFF);scroll-margin-top:84px}
.ec-search-guide .ec-shell{padding-bottom:0}
.ec-search-guide .ec-shell>p{max-width:72ch}
.ec-search-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:36px 7%;margin-top:38px}
.ec-search-grid p{max-width:62ch}
.ec-page .ec-faq .ec-heading h2{font-size:clamp(34px,3.6vw,56px)}
@media(min-width:960px) and (min-height:760px) and (prefers-reduced-motion:no-preference){
 .ec-local-intro,.ec-faq>.ec-heading{position:sticky;top:100px}
}
@media(max-width:959px){
 .ec-page .ec-local,.ec-search-grid{grid-template-columns:1fr;gap:26px}
 .ec-page :is(.ec-local,.ec-search-guide) p{max-width:72ch}
 .ec-search-guide .ec-actions{gap:5px 22px}
}

/* Editorial foundation. The portal drawer shares the page tokens. */
.ec-page,.ec-bag{--navy:#0B1224;--blue:#397EE9;--paper:#FFFFFF;--line:#DCE8FA;--muted:#64748B;--serif:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:var(--navy);font:400 16px/1.5 "Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}
.ec-page{--ec-header:84px;overflow-x:clip;background:var(--paper)}
:is(.ec-page,.ec-bag) *{box-sizing:border-box;min-width:0}
:is(.ec-page,.ec-bag) :where(h1,h2,h3,p,fieldset,legend){margin:0;padding:0;border:0}
:is(.ec-page,.ec-bag) :where(a,button){color:inherit;background:none;font:inherit;border:0;text-decoration:none;padding:0;cursor:pointer;min-height:44px;touch-action:manipulation;transition:background .25s,color .25s,transform .2s}
:is(.ec-page,.ec-bag) :is(a,button):active{transform:scale(.97)}
:is(.ec-page,.ec-bag) :focus-visible{outline:3px solid #397EE9;outline-offset:2px}
.ec-page button:disabled{opacity:.32;cursor:default}
.ec-page .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.ec-shell{width:min(100%,1480px);margin:auto;padding-left:max(5vw,env(safe-area-inset-left));padding-right:max(5vw,env(safe-area-inset-right))}
.ec-section{padding-block:clamp(68px,8vw,130px)}
.ec-page :is(h1,h2,h3),.ec-bag h3,.ec-cover em{font:700 clamp(36px,4.4vw,72px)/1.075 var(--serif);letter-spacing:-.05em;text-wrap:balance}
.ec-page em,.ec-accent{font-style:normal;color:var(--blue)}
.ec-page p,.ec-bag p{color:var(--muted);font:400 clamp(15px,1.22vw,18px)/1.65 Arial,sans-serif;max-width:53ch}
.ec-kicker,.ec-caption>span{font:600 10.5px/1.5 Arial,sans-serif;text-transform:uppercase;letter-spacing:.17em}
.ec-kicker{color:var(--blue)}
.ec-heading{margin-bottom:clamp(28px,4vw,56px)}
.ec-heading h2{margin:19px 0;max-width:22ch}
.ec-heading em{display:block}
.ec-actions,.ec-row,.ec-foot,.ec-buy,.ec-store-nav,.ec-bottom,.ec-arrows,.ec-book-nav,.ec-text,.ec-btn,.ec-breadcrumb,.ec-categories,.ec-thumbs,.ec-quantity{display:flex;align-items:center;gap:12px}
.ec-row,.ec-foot,.ec-buy,.ec-store-nav,.ec-bottom,.ec-book-nav,.ec-categories{justify-content:space-between}
.ec-row{margin:14px 0}
.ec-row small,.ec-bottom small,.ec-buy small,.ec-bag small{font-size:12px;line-height:1.45;color:var(--muted);display:block}
.ec-btn,.ec-text{font-size:14px;font-weight:500;justify-content:center}
.ec-btn{color:#FFFFFF!important;background:var(--navy)!important;min-height:50px;padding:0 21px;gap:14px;border-radius:10px}
.ec-text{white-space:nowrap;text-decoration:underline!important;text-underline-offset:5px;text-decoration-thickness:1px!important}
.ec-actions{gap:24px;flex-wrap:wrap;margin-top:30px}
.ec-arrows button,.ec-quick,.ec-quantity button{width:44px;height:44px;border:1px solid var(--line);display:grid;place-items:center}
.ec-arrows button,.ec-quick{border-radius:50%}
.ec-split,.ec-hero-grid{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:7%}
.ec-dark{background:#0B1224;color:#FFFFFF;--blue:#397EE9;--muted:#DCE8FA;--line:#397EE94D}
.ec-dark .ec-heading h2{max-width:none}
/* Storefront */
.ec-depth{grid-row:2;grid-column:1;position:relative;overflow:hidden;transform-origin:center top}
.ec-scene{position:absolute;inset:0}
.ec-scene .ec-photo{padding-inline:clamp(35px,4vw,56px)}
.ec-store-wrap{position:relative;max-width:600px;margin:auto}
.ec-ready{position:absolute;right:6%;bottom:-17px;display:flex;align-items:center;gap:8px;padding:8px 14px;background:#FFFFFF;box-shadow:0 7px 20px #0B122419;border:1px solid #DCE8FA;border-radius:30px;font-size:12px;font-weight:600;pointer-events:none}
.ec-ready .anticon,.ec-text .anticon,.ec-btn .anticon{color:#397EE9}
.ec-btn:hover .anticon{color:white}
.ec-store-nav button{background:#EDF5FF;border-radius:12px;padding-inline:12px}
.ec-rail-card .ec-photo-link .ec-photo{position:absolute;inset:0}
.ec-rail-card>div{border:1px solid var(--line);border-radius:16px;background:white;box-shadow:0 10px 24px -17px #0B122438}
.ec-rail-card .ec-quick{border-radius:10px;background:#0B1224;color:#FFFFFF;display:flex;width:auto;gap:6px;padding:0 13px;font-size:14px;flex:none}
.ec-rail-card .ec-quick:hover{background:#397EE9}
.ec-rail-card .ec-buy{padding:16px;gap:8px}
.ec-rail-card .ec-buy>button:first-child{font-weight:600}
.ec-related .anticon{transition:transform .3s}
.ec-panel-art .ec-mini{border-radius:12px;transition:transform .35s}
.ec-panel-copy .ec-row .anticon{color:#397EE9}
.ec-book,.ec-panel article{border-radius:16px}
.ec-panel article{overflow:hidden}
.ec-store .ec-bottom{padding:12px 4% 28px}
@media(max-width:560px){
 .ec-caption>span{letter-spacing:.09em;font-size:9px}
 .ec-window .ec-arrows{inset-inline:1%}
 .ec-rail-card .ec-buy{flex-wrap:wrap}
 .ec-store .ec-bottom{padding-bottom:32px}
 .ec-page .ec-store-nav>span{letter-spacing:.06em}
 .ec-store-nav button{padding-inline:8px}
}

.ec-hero{background:linear-gradient(120deg,#FFFFFF 40%,#EDF5FF);padding-top:env(safe-area-inset-top);border-bottom:1px solid var(--line)}
.ec-breadcrumb,.ec-foot{color:var(--muted);font-size:12px;flex-wrap:wrap}
.ec-breadcrumb{padding-block:10px}
.ec-breadcrumb a,.ec-foot a{display:inline-flex;align-items:center;gap:8px}
.ec-hero-grid{padding:16px 0 52px;perspective:1250px;grid-template-columns:1.04fr 1fr;gap:5%}
.ec-intro:focus-within{opacity:1!important}
.ec-intro h1{font-size:clamp(58px,6.25vw,100px);line-height:1.01;margin:26px 0;letter-spacing:-.065em}
.ec-line{display:block;overflow:hidden;padding:0 .05em .14em 0;margin-bottom:-.14em}
.ec-line>span{display:inline-block;white-space:pre;max-width:100%}
.ec-intro .ec-lead{color:var(--navy);font:500 clamp(18px,1.5vw,23px)/1.32 Arial,sans-serif;letter-spacing:-.03em;max-width:36ch;margin:34px 0 12px}
.ec-intro p{max-width:46ch}
.ec-foot{border-top:1px solid var(--line);padding:8px 0}
.ec-store{position:relative;border:1px solid var(--line);border-radius:20px;overflow:hidden;max-width:600px;margin:auto;background:#FFFFFF;box-shadow:0 22px 50px -28px #0B122455}
.ec-store-nav{padding:5px 4%;border-bottom:1px solid var(--line)}
.ec-store-nav strong{font:800 23px/1 var(--serif);letter-spacing:-.05em}
.ec-store-nav strong span{color:var(--blue)}
.ec-store-nav>span{font-size:10px;text-transform:uppercase;letter-spacing:.16em}
.ec-store-nav button{font-size:14px;display:flex;align-items:center;gap:7px}
.ec-store-nav .anticon{font-size:21px}
.ec-categories{padding:0 4%;font-size:13px;gap:6px}
.ec-categories button{min-width:44px}
.ec-categories button[aria-pressed=true]{box-shadow:inset 0 -2px var(--blue);color:var(--blue)}
.ec-window{display:grid;grid-template-rows:auto minmax(0,1fr);height:clamp(370px,51svh,555px);position:relative;isolation:isolate;overflow:hidden;background:#EDF5FF}
.ec-depth,.ec-scene{width:100%;height:100%}
.ec-photo{display:block;width:100%;height:100%;overflow:hidden;position:relative;background:#EDF5FF}
.ec-photo img{display:block;width:100%;height:100%;max-width:100%;object-fit:contain;object-position:center;transition:transform .65s cubic-bezier(.22,1,.36,1)}



.ec-caption{padding:12px 4%;display:flex;align-items:center;justify-content:space-between;gap:8px;grid-row:1;grid-column:1;color:var(--navy);background:#FFFFFF}
.ec-caption h2{font:600 clamp(13px,1.2vw,17px)/1.2 Arial,sans-serif;letter-spacing:-.03em}
.ec-caption em{color:var(--blue)}
.ec-window .ec-arrows{position:absolute;inset:calc(50% + 4px) 3% auto;justify-content:space-between;color:var(--navy);pointer-events:none}
.ec-window .ec-arrows button{border-color:#DCE8FA;background:#FFFFFF;pointer-events:auto;box-shadow:0 4px 15px #0B122415}
.ec-store .ec-buy{padding:12px 4%}
.ec-buy>button:first-child{text-align:left;font-size:14px}
.ec-buy strong{display:block;font-size:18px;font-weight:500;letter-spacing:-.035em}
.ec-bottom{border-top:1px solid var(--line)}
.ec-bottom small{text-align:right;font-size:11px}
.ec-thumbs{gap:6px;flex:none}
.ec-thumbs button{width:44px;height:48px;padding:2px;border:1px solid transparent}
.ec-thumbs [aria-pressed=true]{border-color:var(--navy)}
.ec-store .ec-btn{min-height:44px}
/* Native, touch-scrollable lookbook */
.ec-product-rail{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:31%;gap:2%;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;padding:14px 0 35px}
.ec-product-rail::-webkit-scrollbar{display:none}
.ec-rail-card{position:relative;scroll-snap-align:start}
.ec-photo-link{position:relative;width:100%;aspect-ratio:4/5;display:block;overflow:hidden;border-radius:15px 15px 0 0;transition:transform .45s,box-shadow .4s}

.ec-rail-card .ec-buy strong{font:650 clamp(19px,1.7vw,26px)/1.2 Arial,sans-serif;letter-spacing:-.04em;margin:6px 0}
.ec-track{height:2px;background:var(--line)}
.ec-track>div{height:100%;background:var(--blue);transform-origin:left}
/* Capability panels */
#ec-capabilities,#ec-products{scroll-margin-top:84px}
.ec-stack{position:relative;isolation:isolate}
.ec-panel{position:relative;z-index:var(--n);perspective:1100px}
.ec-panel+.ec-panel{margin-top:44px}
.ec-panel article{display:grid;grid-template-columns:1fr 1fr;align-items:stretch;transform-origin:top center;background:#EDF5FF;color:var(--navy);--muted:#64748B;--line:#DCE8FA;--blue:#397EE9}
.ec-panel-copy{padding:clamp(24px,4.6vw,72px);display:flex;flex-direction:column;justify-content:center}
.ec-panel-copy h3{font-size:clamp(37px,4vw,70px);margin:20px 0}
.ec-panel-copy .anticon{font-size:24px}
.ec-panel-art{position:relative;min-height:clamp(370px,34vw,540px);display:grid;align-items:end;padding:6%;overflow:hidden}
.ec-panel-art>.ec-photo{position:absolute;inset:0}
.ec-panel-art>div{transition:transform .4s; width:min(82%,340px);position:relative;box-shadow:0 12px 38px #0B122444}
.ec-layout-1 article{background:#EDF5FF;grid-template-columns:45% 55%}
.ec-layout-1 .ec-panel-art,.ec-layout-3 .ec-panel-art{order:-1;justify-items:end}
.ec-layout-2 article{background:#EDF5FF;grid-template-columns:45% 55%}
.ec-layout-2 .ec-panel-art{align-items:start}
.ec-layout-3 article{background:#FFFFFF;grid-template-columns:55% 45%}
.ec-layout-3 .ec-panel-art{align-items:center}
.ec-mini{--muted:#64748B;--line:#DCE8FA;--blue:#397EE9}
.ec-mini{background:white;border:1px solid #DCE8FA;border-radius:3px;overflow:hidden;color:var(--navy);min-width:0;text-align:left}
.ec-mini-top{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10px;color:var(--muted);padding:10px 11px;border-bottom:1px solid var(--line)}
.ec-mini-dots{display:flex;gap:3px}
.ec-mini-dots i{width:5px;height:5px;border-radius:50%;background:#397EE9}
.ec-mini-body{padding:12px}
.ec-mini-search{padding:8px;border:1px solid #DCE8FA;border-radius:15px;display:flex;align-items:center;gap:7px;color:var(--muted);font-size:11px}
.ec-mini-search .anticon:last-child:not(:first-child){margin-left:auto}
.ec-mini-products{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:12px}
.ec-mini-products>div{border:1px solid var(--line);padding:4px;border-radius:5px;min-width:0}
.ec-mini-products strong{font-size:9px;display:block;margin-top:4px;line-height:1.3}
.ec-mini-products .ec-photo{height:60px}
.ec-mini-checkout{display:flex;justify-content:space-between;gap:8px;font-size:11px;font-weight:700;margin-bottom:10px}
.ec-mini-checkout span:last-child{color:var(--blue);font-weight:500}
.ec-mini-row{padding:10px 9px;background:#EDF5FF;border:1px solid var(--line);border-radius:7px;display:flex;align-items:center;gap:8px;font-size:11px;margin-bottom:6px}
.ec-mini-row .anticon{color:var(--blue)}
.ec-mini-row .anticon:last-child,.ec-mini-row span:last-child:not(.anticon){margin-left:auto}
.ec-mini-result{display:grid;gap:6px;padding:10px;border:1px solid var(--line);border-radius:8px;margin:10px 0}
.ec-mini-result small,.ec-mini-result span{font-size:10px;color:var(--muted)}
.ec-mini-result strong{font-size:13px;color:var(--blue)}
.ec-mini-product{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center}
.ec-mini-product .ec-photo{height:100px}
.ec-mini-product>div:last-child{display:grid;gap:6px}
.ec-mini-product strong{font-size:12px}
.ec-mini-swatches{display:flex;gap:4px}
.ec-mini-swatches i{width:12px;height:12px;border-radius:50%;background:#397EE9}
.ec-mini-swatches i:nth-child(2){background:#397EE9}
.ec-mini-swatches i:nth-child(3){background:#0B1224}
.ec-mini-pill{background:var(--navy);color:white;padding:5px;border-radius:4px;text-align:center;font-size:9px}

/* Cloth binding and page block */
.ec-pin{max-width:1050px;margin:auto}
.ec-book{display:grid;grid-template-columns:43% 57%;background:#DCE8FA;padding:6px;border-radius:5px;box-shadow:0 25px 52px -28px #0B122470,0 6px 0 #DCE8FA}
.ec-cloth,.ec-cover{color:#FFFFFF;--blue:#397EE9;background-color:#0B1224;background-image:repeating-linear-gradient(0deg,#FFFFFF0a 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,#0B122412 0 1px,transparent 1px 3px);box-shadow:inset -14px 0 18px -14px #0B1224cc}
.ec-cloth{padding:clamp(22px,4vw,64px);display:grid;align-items:center}
.ec-cloth h3{font-size:clamp(34px,4vw,62px);margin:18px 0 32px}
.ec-chapters button{width:100%;display:flex;align-items:center;gap:16px;border-top:1px solid #FFFFFF45;padding:10px 0;color:#DCE8FA;text-align:left}
.ec-chapters button>span:first-child{font:italic 17px var(--serif)}
.ec-chapters button .anticon{margin-left:auto;opacity:0}
.ec-chapters [aria-current=step]{color:#FFFFFF}
.ec-chapters [aria-current=step] .anticon{opacity:1}
.ec-leaves{position:relative;perspective:1350px;background:#DCE8FA}
.ec-page-sheet{background:linear-gradient(90deg,#DCE8FA,#FFFFFF 7%,#FFFFFF);padding:clamp(26px,3.3vw,55px);transform-origin:left center;min-height:480px;height:100%;box-shadow:3px 2px #DCE8FA,5px 4px #DCE8FA;backface-visibility:hidden}
.ec-page-sheet h3{font-size:clamp(32px,3vw,48px);margin:15px 0}
.ec-page-sheet p{font-size:16px}
.ec-page-sheet .ec-mini{margin-top:21px;max-width:390px}
.ec-cover{position:absolute;inset:0;transform-origin:left center;display:grid;place-items:center;text-align:center;pointer-events:none;outline:1px solid #DCE8FA90;outline-offset:-16px}
.ec-cover em{color:#FFFFFF;font-size:clamp(39px,4vw,61px)}
.ec-cover>span{letter-spacing:.18em;font-size:10px}
.ec-book-nav{margin-top:26px;font-size:13px}
/* Integrations */
.ec-platform .ec-split{padding-block:8vw}
.ec-platform .ec-heading{margin-bottom:24px}
.ec-tech{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}
.ec-tech span{border-top:1px solid var(--line);padding:12px 0;font-size:14px}
.ec-network{position:relative;isolation:isolate;height:clamp(385px,39vw,590px);background:none}
.ec-network-art{position:absolute;inset:8% 13% 22% 20%;opacity:.55;border-radius:14px;overflow:hidden}
.ec-network svg:not(.anticon svg){position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ec-node,.ec-branches>div{padding:18px;background:#0B1224;border:1px solid #397EE94D;display:grid;gap:5px;box-shadow:0 10px 28px #0B122433}
.ec-node{position:absolute;top:5%;left:0;width:60%;max-width:285px}
.ec-node small{font-size:12px;color:#DCE8FA}
.ec-node strong{font-size:15px}
.ec-network .anticon{color:#397EE9;font-size:19px}
.ec-engine{left:auto;right:0;top:38%;background:#EDF5FF;color:#0B1224}
.ec-engine small{color:#64748B}
.ec-roll{height:18px;overflow:hidden;font-size:11px;letter-spacing:.1em;text-transform:uppercase}
.ec-roll span{display:block;line-height:18px}
.ec-branches{position:absolute;bottom:0;left:0;right:0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.ec-branches>div{justify-items:center;font-size:13px;padding:15px 3px}
/* Closing pages */
.ec-faq{align-items:start;grid-template-columns:.8fr 1.2fr}
.ec-faq .ant-collapse-item{border-top:1px solid var(--line)}
.ec-faq .ant-collapse .ant-collapse-header{padding:22px 0;align-items:center}
.ec-faq .ant-collapse .ant-collapse-content-box{padding:0 0 22px}
.ec-faq h3{font:500 17px/1.4 Arial,sans-serif;letter-spacing:-.02em;text-wrap:initial;transition:color .2s}
.ec-faq .anticon{transition:transform .3s}
.ec-related{padding-bottom:8vw}
.ec-related h2{font-size:36px}
.ec-related>div{display:grid;grid-template-columns:repeat(3,1fr);gap:25px;margin-top:26px}
.ec-related a{padding:18px 0;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center}
.ec-closing{position:relative;isolation:isolate;overflow:hidden;padding:clamp(90px,12vw,192px) 0 calc(8vw + env(safe-area-inset-bottom))}
.ec-fill{position:absolute;inset:3% -30% -60%;border-radius:50% 50% 0 0/28% 35% 0 0;background:#EDF5FF;z-index:-1}
.ec-closing .ec-heading{margin-bottom:20px}
.ec-fan{display:grid;place-items:center}
.ec-fan>div{grid-area:1/1;aspect-ratio:4/5;width:45%;padding:6px;background:#FFFFFF;box-shadow:0 15px 36px #0B122430}
/* Drawer */
.ec-drawer .ant-drawer-body{padding-bottom:max(24px,env(safe-area-inset-bottom))}
.ec-drawer .ant-drawer-close{min-width:44px;min-height:44px}
.ec-bag p{font-size:14px;margin:12px 0 18px}
.ec-bag>.ec-photo{width:min(100%,260px);aspect-ratio:4/5;height:auto;margin:auto}
.ec-bag h3{font-size:28px}
.ec-bag .ec-btn,.ec-bag .ec-text{width:100%;margin-top:14px}
.ec-bag fieldset{margin:15px 0}
.ec-bag legend{font-size:13px;margin-bottom:6px}
.ec-bag fieldset button{border:1px solid var(--line);padding:0 13px;font-size:14px;margin:0 6px 6px 0}
.ec-bag fieldset [aria-pressed=true]{background:#EDF5FF;border-color:var(--blue)}
.ec-item{display:grid;grid-template-columns:62px 1fr auto;gap:10px;align-items:start;border-bottom:1px solid var(--line);padding:15px 0;font-size:14px}
.ec-item .ec-photo{height:78px}
.ec-quantity{margin-top:8px;gap:5px;flex-wrap:wrap}
.ec-quantity button{border:0;background:#EDF5FF}
.ec-quantity>span{min-width:16px;text-align:center}
@media(hover:hover) and (pointer:fine){
 .ec-btn:hover,.ec-window .ec-arrows button:hover{color:white!important;background:#397EE9!important}
 .ec-quick:hover,.ec-arrows button:enabled:hover,.ec-related a:hover{background:#0B1224;color:white}
 .ec-related a:hover .anticon{transform:translateX(-8px) rotate(-35deg)}
 .ec-photo-link:hover img{transform:scale(1.035)}
 .ec-photo-link:hover{transform:perspective(1000px) rotateX(2deg) rotateY(-2deg)}
 .ec-panel-art:hover .ec-mini{transform:translateY(-6px) rotate(-1deg)}
 .ec-text:hover,.ec-faq .ant-collapse-header:hover h3,.ec-breadcrumb a:hover{color:var(--blue)}
}
@media(max-width:959px){
 .ec-hero-grid,.ec-split{grid-template-columns:1fr;gap:34px}
 .ec-intro{max-width:680px}
 .ec-intro h1{font-size:clamp(40px,12vw,72px);line-height:1.02}
 .ec-intro .ec-lead{color:var(--navy);margin-top:26px}
 .ec-window{height:clamp(350px,109vw,520px)}
 .ec-store{position:relative;border:1px solid var(--line);border-radius:20px;overflow:hidden;max-width:540px}
 .ec-product-rail{grid-auto-columns:44%}
 .ec-foot{gap:6px 16px}
 .ec-heading{margin-bottom:25px}
 .ec-platform .ec-split{padding-block:65px}
 .ec-network{max-width:580px;width:100%;margin:auto}
 .ec-closing{padding-bottom:85px}
 .ec-fan{max-width:420px;width:100%;margin:auto}
 .ec-page-sheet{min-height:460px}
}
@media(max-width:720px){
 .ec-breadcrumb{font-size:11px;gap:7px;padding:4px 0}
 .ec-breadcrumb a{min-width:44px}
 .ec-hero-grid{padding:14px 0 36px}
 .ec-kicker,.ec-caption>span{font-size:9.5px;letter-spacing:.14em}
 .ec-intro h1{font-size:clamp(40px,12vw,72px);line-height:1.02}
 .ec-intro .ec-lead{color:var(--navy);font-size:18px}
 .ec-actions{gap:12px;margin-top:19px}
 .ec-actions .ec-btn,.ec-actions .ec-text{font-size:13px;gap:8px}
 .ec-actions .ec-btn{padding-inline:12px}
 .ec-store-nav>span{font-size:9px}
 .ec-categories{font-size:12px}
 .ec-bottom{flex-wrap:wrap;gap:7px}
 .ec-bottom small{text-align:left;max-width:none}

 .ec-foot{font-size:11px}
 .ec-product-rail{grid-auto-columns:81%;gap:14px}
 .ec-row{flex-wrap:wrap;gap:8px}
 .ec-panel article{grid-template-columns:1fr}
 .ec-panel .ec-panel-art{order:1;min-height:300px;justify-items:center;align-items:end;padding:16px}
 .ec-panel-art>div{transition:transform .4s; width:95%}
 .ec-panel-copy h3{margin:9px 0 13px;font-size:34px}
 .ec-panel-copy .ec-row{margin:0 0 8px}
 .ec-panel+.ec-panel{margin-top:22px}
 .ec-book{grid-template-columns:1fr}
 .ec-cloth{padding:20px}
 .ec-cloth h3{font-size:30px;margin:9px 0 14px}
 .ec-cloth br{display:none}
 .ec-cloth em:before{content:" "}
 .ec-chapters{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
 .ec-chapters button{gap:6px;font-size:13px}
 .ec-chapters button>span:first-child{font-size:13px}
 .ec-page-sheet{padding:22px 16px;min-height:452px}
 .ec-page-sheet p{font-size:14px}
 .ec-page-sheet h3{font-size:30px}
 .ec-mini-body{padding:9px}
 .ec-node{padding:12px}
 .ec-node strong{font-size:13px}
 .ec-node small{font-size:11px}
 .ec-faq{gap:0}
 .ec-related>div{grid-template-columns:1fr;gap:0}
 .ec-related{padding-bottom:44px}
 .ec-closing{padding-top:115px}
 .ec-bag .ec-row{gap:6px}
}
@media(prefers-reduced-motion:reduce){
 :is(.ec-page,.ec-bag) *{transition:none!important;animation:none!important;scroll-behavior:auto!important}
 .ec-page .ec-line{overflow:visible}
 .ec-photo-link:hover,.ec-photo-link:hover img,.ec-panel-art:hover .ec-mini{transform:none}
}
/* Keep the campaign subject in frame on shorter screens. */

@media(min-width:721px){.ec-bottom small{max-width:24ch}}
.ec-mini-product span:not(.ec-photo,.ec-mini-pill){font-size:12px;color:var(--muted)}
@media(max-width:959px),(pointer:coarse){
 .ec-rail-card>div{transform:none!important}
 .ec-book-scroll .ec-page-sheet{backface-visibility:visible}
}

/* The extra distance belongs to a sibling, never to the sticky child itself. */
.ec-pin-track{position:relative;display:flow-root;overflow:visible}
.ec-pin-track>[data-pin]{margin-block:0}
.ec-network-track{width:100%}
@media(prefers-reduced-motion:no-preference){
 .ec-pin-track>[data-pin]{position:sticky;top:var(--ec-header)}
 .ec-pin-track.ec-pin-fallback>[data-pin]{position:relative;top:0}
 .ec-pin-track::after{content:"";display:block;height:var(--travel)}
 .ec-gallery-track{--travel:clamp(360px,80svh,890px)}
 .ec-book-scroll{--travel:clamp(860px,150svh,1800px)}
 .ec-network-track{--travel:clamp(440px,90svh,1000px)}
 .ec-stack{--travel:26svh}
 .ec-stack .ec-panel+.ec-panel{margin-top:14svh}
 .ec-gallery-track .ec-product-rail{scroll-snap-type:none;scroll-behavior:auto}
 .ec-platform .ec-split{align-items:start;padding-block:72px}
 .ec-platform-copy{align-self:start;position:sticky;top:var(--ec-header)}
 .ec-platform .ec-network{height:clamp(386px,57svh,550px)}
 .ec-network-track{align-self:start}
 .ec-gallery-track .ec-product-rail{grid-auto-columns:clamp(26%,calc((100svh - 312px)*.8),31%)}
}
@media(max-width:959px) and (prefers-reduced-motion:no-preference){
 .ec-page{--ec-header:72px}
 .ec-platform-copy{position:relative;top:auto}
 .ec-gallery-track .ec-product-rail{grid-auto-columns:min(55%,max(246px,calc((100svh - 290px)*.8)))}
 .ec-gallery-track{--travel:115svh}
 .ec-network-track{--travel:74svh}
 .ec-stack .ec-panel+.ec-panel{margin-top:9svh}
}
@media(max-width:720px) and (prefers-reduced-motion:no-preference){
 .ec-gallery-track .ec-product-rail{grid-auto-columns:min(82%,max(242px,calc((100svh - 278px)*.8)))}
 .ec-gallery-track .ec-product-rail{padding:6px 0 16px}
 .ec-gallery-panel>.ec-row{margin-block:6px}
 .ec-page .ec-cloth{padding:14px 16px}
 .ec-page .ec-cloth h3{font-size:24px;margin:6px 0 10px}
 .ec-page .ec-cloth br{display:none}
 .ec-page .ec-page-sheet{padding:16px;min-height:384px}
 .ec-book-nav{margin-top:12px}
 .ec-page-sheet .ec-mini{margin-top:12px}
 .ec-page-sheet h3{font-size:26px;margin-block:8px}
 .ec-panel .ec-panel-art{min-height:245px}
 .ec-journey .ec-page-sheet p{line-height:1.45}
}
@media(max-width:720px) and (max-height:740px) and (prefers-reduced-motion:no-preference){
 .ec-cloth .ec-kicker,.ec-chapters button .anticon{display:none}
 .ec-page .ec-cloth h3{margin:0 0 6px;font-size:20px}
 .ec-page .ec-cloth{padding:10px 14px}
 .ec-chapters button{padding:0}
 .ec-page .ec-page-sheet{min-height:362px}
 .ec-page-sheet .ec-mini-top{display:none}
 .ec-page .ec-panel-copy{padding:18px}
 .ec-page .ec-panel-copy h3{font-size:29px}
}

/* ---- Mobile: heading pins, the reading column scrolls under it ----
   A sticky grid item is trapped inside its own row, so the stacked
   layout has to be block flow for the heading to travel at all. */
@media(max-width:959px) and (prefers-reduced-motion:no-preference){
 .ec-page .ec-local,.ec-page .ec-faq{display:block}
 .ec-local-intro{display:contents}
 .ec-local-pin,.ec-faq>.ec-heading{position:sticky;top:var(--ec-header);z-index:4;background:var(--paper);padding:12px 0 10px;margin:0;box-shadow:0 16px 14px -14px #0B12242e}
 .ec-local-pin::after,.ec-faq>.ec-heading::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--line)}
 .ec-page .ec-local h2,.ec-page .ec-faq .ec-heading h2{font-size:clamp(22px,5.9vw,30px);line-height:1.14;margin:7px 0 0;max-width:none}
 .ec-page .ec-local h2 em{display:inline}
 .ec-local-intro>p{margin-top:18px}
 .ec-local-intro>.ec-text{margin-top:14px}
 .ec-examples{margin-top:26px}
 .ec-examples article:first-child{border-top:0;padding-top:0}
 .ec-faq .ant-collapse{margin-top:4px}
 /* Pin lengths that suit a phone rather than a desktop viewport. */
 .ec-book-scroll{--travel:clamp(600px,104svh,900px)}
 .ec-stack{--travel:10svh}
}
@media(max-width:720px) and (prefers-reduced-motion:no-preference){
 .ec-book-scroll{--travel:clamp(520px,92svh,760px)}
 .ec-stack{--travel:6svh}
 .ec-stack .ec-panel+.ec-panel{margin-top:26px}
}
/* Short phones: drop the kicker so the pinned heading stays slim. */
@media(max-width:959px) and (max-height:700px) and (prefers-reduced-motion:no-preference){
 .ec-local-pin .ec-kicker,.ec-faq>.ec-heading .ec-kicker{display:none}
 .ec-page .ec-local h2,.ec-page .ec-faq .ec-heading h2{font-size:clamp(20px,5.2vw,26px)}
}
`;