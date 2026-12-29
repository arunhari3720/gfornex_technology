import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Collapse, ConfigProvider, Drawer, theme } from "antd";
import {
  ArrowRightOutlined,
  ArrowLeftOutlined,
  ArrowDownOutlined,
  ShoppingOutlined,
  ShoppingCartOutlined,
  SearchOutlined,
  AppstoreOutlined,
  CreditCardOutlined,
  TruckOutlined,
  CheckCircleOutlined,
  DatabaseOutlined,
  MobileOutlined,
  ShopOutlined,
  LockOutlined,
  MinusOutlined,
  PlusOutlined,
  DeleteOutlined,
  HeartOutlined,
  BarChartOutlined,
  ApiOutlined,
  TagsOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

const navy = "#0b1224";
const blue = "#397ee9";
const pageUrl = "https://gfornex.com/services/ecommerce-development";
const seoTitle =
  "E-commerce Website Development in Madurai | Gfornex Technologies";
const seoDescription =
  "Gfornex Technologies develops responsive e-commerce websites in Madurai, including product catalogues, shopping carts, checkout and business integrations.";
const type = {
  hero: "text-[clamp(2.8rem,5.8vw,5.9rem)] font-extrabold leading-[0.99] tracking-[-0.065em] text-[#0b1224]",
  heading:
    "text-[clamp(2rem,4vw,3.65rem)] font-extrabold leading-[1.08] tracking-[-0.045em]",
  subheading:
    "text-[clamp(1.2rem,2.1vw,1.7rem)] font-bold leading-tight tracking-[-0.03em]",
  paragraph: "text-base leading-[1.75] text-slate-500",
  kicker: "text-[10px] font-bold tracking-[0.17em] uppercase text-[#397ee9]",
};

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
          serviceType: "E-commerce development",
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
function Kicker({ children }) {
  return (
    <div className={"ec-kicker " + type.kicker}>
      <span />
      {children}
    </div>
  );
}
function money(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}
function ProductArt({ product, compact = false }) {
  return (
    <div
      className={
        "ec-art ec-art-" + product.art + (compact ? " ec-art-small" : "")
      }
      style={{ background: product.color }}
      aria-hidden="true"
    >
      <div className="ec-art-stage">
        {product.art === "tote" && (
          <div className="ec-tote">
            <div className="ec-tote-handle" />
            <div className="ec-tote-body">
              <span>everyday.</span>
            </div>
          </div>
        )}
        {product.art === "bottle" && (
          <div className="ec-bottle">
            <div className="ec-bottle-cap" />
            <div className="ec-bottle-body">
              <span>studio.</span>
            </div>
          </div>
        )}
        {product.art === "headphones" && (
          <div className="ec-headphones">
            <div className="ec-headband" />
            <div className="ec-ear ec-ear-left" />
            <div className="ec-ear ec-ear-right" />
          </div>
        )}
        {product.art === "box" && (
          <div className="ec-boxes">
            <div className="ec-box ec-box-one">
              <span>essentials.</span>
            </div>
            <div className="ec-box ec-box-two">
              <span>studio.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StorePreview({ onAdd, onOpen, count }) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();
  const product = products[active];
  const change = (index, dir) => {
    setDirection(dir);
    setActive((index + products.length) % products.length);
  };
  return (
    <div
      className="ec-store"
      aria-label="Interactive illustrative online store"
    >
      <div className="ec-store-nav">
        <span className="ec-store-brand">
          studio<span>.</span>
        </span>
        <span className="ec-demo-note">Store concept</span>
        <button
          className="ec-cart-trigger"
          type="button"
          onClick={onOpen}
          aria-label={"Open demo cart, " + count + " items"}
        >
          <ShoppingCartOutlined />
          {count > 0 && <span>{count}</span>}
        </button>
      </div>
      <div className="ec-store-body">
        <div className="ec-product-top">
          <div>
            <span className="text-[10px] font-semibold text-[#397ee9] uppercase tracking-wider">
              New collection
            </span>
            <h2 className="text-lg font-extrabold tracking-tight">
              Made for everyday.
            </h2>
          </div>
          <div className="ec-store-arrows">
            <button
              type="button"
              aria-label="Previous product"
              onClick={() => change(active - 1, -1)}
            >
              <ArrowLeftOutlined />
            </button>
            <button
              type="button"
              aria-label="Next product"
              onClick={() => change(active + 1, 1)}
            >
              <ArrowRightOutlined />
            </button>
          </div>
        </div>
        <div className="ec-product-perspective">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={product.id}
              className="ec-hero-product-card"
              initial={
                reduced
                  ? false
                  : { opacity: 0, x: direction * 20, rotateY: direction * 16 }
              }
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={
                reduced
                  ? undefined
                  : { opacity: 0, x: -direction * 20, rotateY: direction * -12 }
              }
              transition={{ duration: 0.25 }}
            >
              <ProductArt product={product} />
              <div className="ec-product-info">
                <div>
                  <p className="text-[10px] text-slate-500">
                    {product.category}
                  </p>
                  <h3 className="text-[15px] font-bold">{product.name}</h3>
                  <strong className="text-sm">{money(product.price)}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => onAdd(product)}
                  aria-label={"Add " + product.name + " to demo cart"}
                  className="ec-add"
                >
                  <PlusOutlined /> Add
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="ec-product-thumbs">
          {products.map((p, i) => (
            <button
              type="button"
              aria-label={"View " + p.name}
              aria-pressed={i === active}
              key={p.id}
              onClick={() => change(i, i > active ? 1 : -1)}
            >
              <ProductArt product={p} compact />
            </button>
          ))}
        </div>
        <p className="text-[10px] text-slate-500 mt-3">
          Interactive demo only · No real orders or payments.
        </p>
      </div>
    </div>
  );
}

function Hero({ onAdd, onOpen, count }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 0]);
  return (
    <section ref={ref} className="ec-hero">
      <div className="ec-shell">
        <nav className="ec-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/services">Services</Link>
          <span>/</span>
          <span aria-current="page">E-commerce Development</span>
        </nav>
        <div className="ec-hero-grid">
          <div>
            <Kicker>GFORNEX TECHNOLOGIES · E-COMMERCE</Kicker>
            <h1 className={type.hero}>
              {["E-commerce", "website development", "in Madurai."].map(
                (line, i) => (
                  <span
                    key={line}
                    className={"ec-line " + (i > 0 ? "text-[#397ee9]" : "")}
                  >
                    <motion.span
                      initial={reduce ? false : { y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.78,
                        delay: i * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ),
              )}
            </h1>
            <p className="mt-6 text-[clamp(1.15rem,2vw,1.4rem)] font-semibold leading-relaxed">
              Turn product discovery into a better shopping experience.
            </p>
            <p className={"mt-3 max-w-[580px] " + type.paragraph}>
              We build responsive e-commerce websites, product catalogues,
              shopping carts and store management solutions designed around your
              business.
            </p>
            <div className="ec-actions">
              <Link
                to="/contact"
                className="ec-btn ec-btn-dark text-sm font-semibold rounded-full"
              >
                Build your online store <ArrowRightOutlined />
              </Link>
              <a
                href="#ec-capabilities"
                className="ec-btn ec-btn-outline text-sm font-semibold rounded-full"
              >
                Explore features <ArrowDownOutlined />
              </a>
            </div>
          </div>
          <motion.div className="ec-hero-art" style={reduce ? {} : { y }}>
            <div className="ec-art-grid" aria-hidden="true" />
            <motion.div
              className="ec-hero-store"
              style={reduce ? {} : { rotate }}
            >
              <StorePreview onAdd={onAdd} onOpen={onOpen} count={count} />
            </motion.div>
            <div className="ec-hero-label">
              <span>
                <MobileOutlined />
              </span>
              <div>
                <strong>Mobile-ready</strong>
                <small>Responsive storefront</small>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="ec-hero-foot">
          <span>Catalogue · Checkout · Order management</span>
          <a href="#ec-capabilities">
            Explore the shopping experience <ArrowDownOutlined />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductRail({ onAdd, onOpen }) {
  const rail = useRef(null);
  const reduced = useReducedMotion();
  const move = (dir) =>
    rail.current?.scrollBy({
      left: dir * Math.min(rail.current.clientWidth * 0.75, 390),
      behavior: reduced ? "auto" : "smooth",
    });
  return (
    <section className="ec-rail-section ec-shell">
      <Reveal className="ec-section-head">
        <Kicker>PRODUCT DISCOVERY</Kicker>
        <h2 className={type.heading}>
          A storefront customers
          <br />
          <span className="text-[#397ee9]">want to explore.</span>
        </h2>
        <p className={"mt-4 " + type.paragraph}>
          Showcase products in a way that helps customers browse, compare and
          choose.
        </p>
      </Reveal>
      <div className="ec-rail-header">
        <span className="text-xs font-semibold text-slate-500">
          Illustrative product rail
        </span>
        <div className="ec-rail-controls">
          <button
            type="button"
            aria-label="Scroll products left"
            onClick={() => move(-1)}
          >
            <ArrowLeftOutlined />
          </button>
          <button
            type="button"
            aria-label="Scroll products right"
            onClick={() => move(1)}
          >
            <ArrowRightOutlined />
          </button>
        </div>
      </div>
      <div ref={rail} className="ec-product-rail" aria-label="Demo products">
        {products.map((product, i) => (
          <motion.article
            key={product.id}
            className="ec-rail-card"
            initial={reduced ? false : { opacity: 0, rotateY: -18, y: 28 }}
            whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.52, delay: i * 0.08 }}
          >
            <ProductArt product={product} />
            <div className="ec-rail-copy">
              <span className="text-xs text-slate-500">{product.category}</span>
              <h3 className="text-lg font-bold tracking-tight">
                {product.name}
              </h3>
              <div className="ec-rail-price">
                <strong>{money(product.price)}</strong>
                <button
                  className="ec-rail-add"
                  type="button"
                  onClick={() => onAdd(product)}
                  aria-label={"Add " + product.name + " to demo cart"}
                >
                  <PlusOutlined />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="ec-rail-foot">
        <p className="text-xs text-slate-500">
          This is a design concept using illustrative products and sample
          prices.
        </p>
        <button className="ec-text-btn" type="button" onClick={onOpen}>
          View demo cart <ShoppingCartOutlined />
        </button>
      </div>
    </section>
  );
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
            <span className="text-xs text-slate-500">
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

function Capabilities() {
  const reduce = useReducedMotion();
  return (
    <section className="ec-capabilities" id="ec-capabilities">
      <div className="ec-shell ec-section">
        <Reveal className="ec-section-head">
          <Kicker>WHAT WE BUILD</Kicker>
          <h2 className={type.heading}>
            Designed for shopping.
            <br />
            <span className="text-[#397ee9]">Built for business.</span>
          </h2>
          <p className={"mt-4 " + type.paragraph}>
            From the customer-facing storefront to the workflows behind it, we
            scope the right digital features for your store.
          </p>
        </Reveal>
        <div className="ec-domino-grid">
          {capabilities.map((item, i) => (
            <motion.article
              key={item.name}
              className="ec-cap-card"
              initial={
                reduce ? false : { opacity: 0, y: 35, rotateX: 10, scale: 0.97 }
              }
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{
                duration: 0.55,
                delay: (i % 2) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="ec-cap-visual">
                <MiniScreen view={item.view} />
              </div>
              <div className="ec-cap-copy">
                <item.icon />
                <span className="text-xs font-bold uppercase tracking-wider text-[#397ee9]">
                  {item.name}
                </span>
                <h3 className={type.subheading}>{item.headline}</h3>
                <p className={"mt-2 " + type.paragraph}>{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneyBook() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();
  const page = bookPages[active];
  const change = (index, dir) => {
    setDirection(dir);
    setActive(index);
  };
  return (
    <section className="ec-shell ec-section">
      <Reveal className="ec-section-head">
        <Kicker>THE CUSTOMER JOURNEY</Kicker>
        <h2 className={type.heading}>
          Every step matters.
          <br />
          <span className="text-[#397ee9]">Turn the page.</span>
        </h2>
        <p className={"mt-4 " + type.paragraph}>
          Explore how an online store can support a customer from discovery
          through fulfilment.
        </p>
      </Reveal>
      <div
        className="ec-book"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" && active < bookPages.length - 1) {
            e.preventDefault();
            change(active + 1, 1);
          } else if (e.key === "ArrowLeft" && active > 0) {
            e.preventDefault();
            change(active - 1, -1);
          }
        }}
      >
        <div className="ec-book-left">
          <div className="ec-book-spine" />
          <div className="ec-book-index">
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200">
              Shopping experience
            </span>
            <h3 className="text-[clamp(1.6rem,3.2vw,2.75rem)] font-bold leading-tight tracking-tight text-white">
              From browse
              <br />
              to buy.
            </h3>
            <div className="ec-book-nav">
              {bookPages.map((p, i) => (
                <button
                  type="button"
                  key={p.name}
                  className={active === i ? "ec-book-current" : ""}
                  aria-current={active === i ? "step" : undefined}
                  onClick={() => change(i, i > active ? 1 : -1)}
                >
                  <p.icon />
                  {p.name}
                  <ArrowRightOutlined />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="ec-book-right">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="ec-book-page"
              key={page.name}
              initial={
                reduced ? false : { rotateY: direction * -62, opacity: 0.1 }
              }
              animate={{ rotateY: 0, opacity: 1 }}
              exit={
                reduced ? undefined : { rotateY: direction * 54, opacity: 0.1 }
              }
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center" }}
            >
              <Kicker>{page.name}</Kicker>
              <h3 className={type.subheading}>{page.heading}</h3>
              <p className={"mt-3 " + type.paragraph}>{page.desc}</p>
              <div className="ec-book-visual">
                <MiniScreen view={page.view} />
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="ec-book-controls">
            <button
              type="button"
              disabled={active === 0}
              onClick={() => change(active - 1, -1)}
              aria-label="Previous journey page"
            >
              <ArrowLeftOutlined />
            </button>
            <span
              className="text-xs text-slate-500 tabular-nums"
              aria-live="polite"
            >
              {active + 1} / {bookPages.length}
            </span>
            <button
              type="button"
              disabled={active === bookPages.length - 1}
              onClick={() => change(active + 1, 1)}
              aria-label="Next journey page"
            >
              <ArrowRightOutlined />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlatformSection() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const zoom = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 1.035]);
  return (
    <section ref={ref} className="ec-platform">
      <div className="ec-shell ec-platform-grid">
        <Reveal>
          <Kicker>COMMERCE FOUNDATIONS</Kicker>
          <h2 className={type.heading}>
            Connect your store.
            <br />
            <span className="text-[#397ee9]">Simplify the operation.</span>
          </h2>
          <p className={"mt-5 " + type.paragraph}>
            We choose technologies and integrations based on product complexity,
            payment and delivery requirements, expected usage and long-term
            maintenance.
          </p>
          <div className="ec-platform-pills">
            {[
              "React",
              "WooCommerce",
              "Payment APIs",
              "Inventory systems",
              "Google Analytics 4",
              "Technical SEO",
            ].map((t) => (
              <span key={t} className="text-sm font-semibold">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
        <motion.div
          className="ec-platform-diagram"
          style={reduced ? {} : { scale: zoom }}
        >
          <div className="ec-platform-main">
            <ShopOutlined />
            <div>
              <strong>Online storefront</strong>
              <small>Product discovery and shopping</small>
            </div>
          </div>
          <span className="ec-platform-line" />
          <div className="ec-platform-main">
            <ShoppingCartOutlined />
            <div>
              <strong>Commerce application</strong>
              <small>Cart, checkout and order workflow</small>
            </div>
          </div>
          <span className="ec-platform-line" />
          <div className="ec-platform-branches">
            {[
              [CreditCardOutlined, "Payments"],
              [DatabaseOutlined, "Inventory"],
              [TruckOutlined, "Delivery"],
            ].map(([Icon, label]) => (
              <div key={label}>
                <Icon />
                <strong>{label}</strong>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function EcommerceDevelopment() {
  useSeo();
  const [cart, setCart] = useState({});
  const [open, setOpen] = useState(false);
  const [announced, setAnnounced] = useState("");
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = products.reduce(
    (sum, p) => sum + (cart[p.id] || 0) * p.price,
    0,
  );
  const add = (p) => {
    setCart((prev) => ({ ...prev, [p.id]: (prev[p.id] || 0) + 1 }));
    setAnnounced(p.name + " added to demo cart.");
  };
  const modify = (id, amount) =>
    setCart((prev) => {
      const next = { ...prev };
      const n = Math.max(0, (next[id] || 0) + amount);
      if (n === 0) delete next[id];
      else next[id] = n;
      return next;
    });
  const remove = (id) =>
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: blue,
          colorText: navy,
          colorTextSecondary: "#64748b",
          colorBorder: "#dce5ef",
          borderRadius: 12,
          fontFamily: "inherit",
        },
        components: { Collapse: { headerBg: "#f4f7fc", contentBg: "#fff" } },
      }}
    >
      <div className="ec-page">
        <style>{styles}</style>
        <span className="sr-only" role="status" aria-live="polite">
          {announced}
        </span>
        <Hero onAdd={add} onOpen={() => setOpen(true)} count={count} />
        <ProductRail onAdd={add} onOpen={() => setOpen(true)} />
        <Capabilities />
        <JourneyBook />
        <PlatformSection />
        <section className="ec-shell ec-section ec-faq">
          <Reveal>
            <Kicker>QUESTIONS ANSWERED</Kicker>
            <h2 className={type.heading}>
              Before we
              <br />
              get started.
            </h2>
          </Reveal>
          <Collapse
            accordion
            items={faqs.map(([q, a], i) => ({
              key: String(i),
              label: (
                <h3 className="text-[15px] font-semibold leading-snug text-[#0b1224]">
                  {q}
                </h3>
              ),
              children: (
                <p className="text-sm leading-relaxed text-slate-500">{a}</p>
              ),
            }))}
          />
        </section>
        <section className="ec-shell ec-related">
          <h2 className="text-[clamp(1.65rem,3vw,2.5rem)] font-bold leading-tight tracking-tight">
            Explore related services.
          </h2>
          <div>
            {[
              ["Web Development", "web-development"],
              ["Digital Marketing", "digital-marketing"],
              ["SEO Services", "seo"],
            ].map(([name, slug]) => (
              <Link
                key={slug}
                to={"/services/" + slug}
                className="text-sm font-semibold"
              >
                {name}
                <ArrowRightOutlined />
              </Link>
            ))}
          </div>
        </section>
        <section className="ec-closing">
          <div className="ec-shell ec-closing-grid">
            <Reveal>
              <Kicker>YOUR NEXT STEP</Kicker>
              <h2 className={type.heading}>
                Let's build your
                <br />
                digital storefront.
              </h2>
              <p className={"mt-4 " + type.paragraph}>
                Tell us what you sell, your customers and your business
                requirements. We'll help you plan the right e-commerce
                experience.
              </p>
              <div className="ec-actions">
                <Link
                  to="/contact"
                  className="ec-btn ec-btn-dark text-sm font-semibold rounded-full"
                >
                  Discuss your store <ArrowRightOutlined />
                </Link>
                <a
                  href="tel:+917397052527"
                  className="ec-btn ec-btn-outline text-sm font-semibold rounded-full"
                >
                  +91 73970 52527
                </a>
              </div>
            </Reveal>
            <div className="ec-closing-art" aria-hidden="true">
              <ShoppingOutlined />
              <span />
              <span />
              <span />
            </div>
          </div>
        </section>
        <Drawer
          title={"Demo shopping cart (" + count + ")"}
          open={open}
          onClose={() => setOpen(false)}
          width={380}
          styles={{ body: { padding: 20 } }}
        >
          <p className="mb-4 text-sm leading-relaxed text-slate-500">
            This is an illustrative storefront. No order or payment will be
            placed.
          </p>
          {count === 0 ? (
            <div className="rounded-xl border border-slate-200 p-6 text-center text-slate-500">
              <ShoppingOutlined className="mb-2 text-3xl text-blue-500" />
              <p>Your demo cart is empty.</p>
            </div>
          ) : (
            <>
              <div className="grid gap-3">
                {products
                  .filter((p) => cart[p.id])
                  .map((p) => (
                    <div
                      key={p.id}
                      className="grid grid-cols-[72px_1fr] items-center gap-3 rounded-xl border border-slate-200 p-3"
                    >
                      <ProductArt product={p} compact />
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <strong className="text-sm">{p.name}</strong>
                            <p className="text-xs text-slate-500">
                              {money(p.price)}
                            </p>
                          </div>
                          <button
                            aria-label={"Remove " + p.name}
                            type="button"
                            onClick={() => remove(p.id)}
                            className="p-1 text-slate-500 hover:text-red-600"
                          >
                            <DeleteOutlined />
                          </button>
                        </div>
                        <div className="mt-2 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => modify(p.id, -1)}
                            aria-label={"Decrease " + p.name + " quantity"}
                            className="rounded border border-slate-200 px-2 py-1"
                          >
                            <MinusOutlined />
                          </button>
                          <span className="text-sm tabular-nums">
                            {cart[p.id]}
                          </span>
                          <button
                            type="button"
                            onClick={() => modify(p.id, 1)}
                            aria-label={"Increase " + p.name + " quantity"}
                            className="rounded border border-slate-200 px-2 py-1"
                          >
                            <PlusOutlined />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
              <div className="mt-5 flex justify-between border-t border-slate-200 pt-4 font-bold">
                <span>Sample subtotal</span>
                <span>{money(total)}</span>
              </div>
            </>
          )}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-5 w-full rounded-full bg-[#0b1224] px-5 py-3 text-sm font-semibold text-white hover:bg-[#397ee9]"
          >
            Continue browsing
          </button>
        </Drawer>
      </div>
    </ConfigProvider>
  );
}

const styles = `
.ec-page{--navy:#0b1224;--blue:#397ee9;--line:#dce5ef;--muted:#64748b;color:var(--navy);background:white;overflow-x:clip;font-family:inherit}
.ec-page *{box-sizing:border-box}:where(.ec-page h1,.ec-page h2,.ec-page h3,.ec-page p){margin:0}.ec-page a{text-decoration:none}.ec-page button:focus-visible,.ec-page a:focus-visible{outline:3px solid #8ebcff;outline-offset:4px}.ec-shell{max-width:1260px;padding-inline:40px;margin:auto}.ec-section{padding-block:88px;scroll-margin-top:90px}.ec-section-head{max-width:780px;margin-bottom:32px}.ec-kicker{display:flex;gap:10px;align-items:center;margin-bottom:20px}.ec-kicker>span{height:1px;width:28px;background:currentColor;flex:none}.ec-breadcrumb{display:flex;gap:10px;flex-wrap:wrap;color:var(--muted);font-size:12px;padding:24px 0 42px}.ec-breadcrumb a:hover{color:var(--blue)}
.ec-hero{background:radial-gradient(ellipse at 90% 20%,#edf4ff,white 62%);border-bottom:1px solid var(--line)}.ec-hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:55px;align-items:center;padding:12px 0 72px}.ec-line{display:block;overflow:hidden;padding:.06em 0 .12em}.ec-line>span{display:block}.ec-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}.ec-btn{display:inline-flex;gap:12px;min-height:49px;padding:13px 20px;align-items:center;justify-content:center;text-align:center;border:1px solid var(--navy);transition:background .22s,color .22s,transform .16s}.ec-btn-dark{background:var(--navy);color:white}.ec-btn-dark:hover{background:white;color:var(--navy)}.ec-btn-outline{background:transparent;color:var(--navy)}.ec-btn-outline:hover{background:var(--navy);color:white}.ec-btn:active{transform:scale(.97)}
.ec-hero-art{position:relative;background:radial-gradient(ellipse at 30% 20%,#e9f1ff,#b7d4ff 88%);border:1px solid #cbdcf2;border-radius:24px;min-height:455px;display:grid;place-items:center;isolation:isolate;padding:30px;overflow:hidden}.ec-art-grid{position:absolute;inset:0;z-index:-1;background-image:linear-gradient(#2b5d9914 1px,transparent 1px),linear-gradient(90deg,#2b5d9914 1px,transparent 1px);background-size:27px 27px;mask-image:radial-gradient(ellipse,#000,transparent 78%)}.ec-hero-store{width:100%;max-width:345px;box-shadow:0 25px 55px #0b12242c;border-radius:17px}.ec-hero-label{position:absolute;bottom:14%;right:4%;display:flex;gap:9px;align-items:center;background:white;border:1px solid var(--line);border-radius:12px;padding:10px 12px;box-shadow:0 12px 25px #0b122415}.ec-hero-label>span{display:grid;place-items:center;width:30px;height:30px;background:#e7f0ff;color:var(--blue);border-radius:8px}.ec-hero-label strong,.ec-hero-label small{display:block;font-size:11px}.ec-hero-label small{font-size:9px;color:var(--muted)}.ec-hero-foot{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding:18px 0 23px;font-size:12px;color:var(--muted)}.ec-hero-foot a{font-weight:600;color:var(--navy);display:flex;gap:8px;align-items:center}
.ec-store{background:#fff;border:1px solid #d2e0f2;border-radius:17px;overflow:hidden;min-width:0}.ec-store-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;border-bottom:1px solid var(--line)}.ec-store-brand{font-size:22px;font-weight:800;letter-spacing:-.07em}.ec-store-brand>span{color:var(--blue)}.ec-demo-note{font-size:9px;color:var(--muted)}.ec-cart-trigger{position:relative;border:0;background:#ecf3ff;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;border-radius:50%;color:var(--navy);font-size:17px}.ec-cart-trigger>span{position:absolute;top:-4px;right:-4px;border-radius:50%;min-width:15px;height:15px;display:grid;place-items:center;background:var(--blue);color:#fff;font-size:9px;font-weight:700}
.ec-store-body{padding:14px}.ec-product-top{display:flex;align-items:end;justify-content:space-between;gap:8px;margin-bottom:12px}.ec-store-arrows,.ec-rail-controls,.ec-book-controls{display:flex;gap:7px;align-items:center}.ec-store-arrows button,.ec-rail-controls button,.ec-book-controls button{display:grid;place-items:center;border:1px solid var(--line);background:white;color:var(--navy);border-radius:50%;width:34px;height:34px;cursor:pointer;transition:background .2s,color .2s,transform .15s}.ec-store-arrows button:hover,.ec-rail-controls button:hover,.ec-book-controls button:not(:disabled):hover{background:var(--navy);color:white}.ec-store-arrows button:active,.ec-rail-controls button:active,.ec-book-controls button:active{transform:scale(.95)}.ec-product-perspective{perspective:700px}.ec-hero-product-card{border:1px solid var(--line);border-radius:12px;overflow:hidden}.ec-hero-product-card .ec-art{height:180px}.ec-product-info{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px}.ec-add{display:flex;align-items:center;gap:5px;background:var(--navy);color:white;font-size:11px;font-weight:600;padding:8px 11px;border:0;border-radius:20px;cursor:pointer;transition:transform .15s}.ec-add:active{transform:scale(.95)}.ec-product-thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:12px}.ec-product-thumbs button{background:none;cursor:pointer;padding:2px;border:1px solid transparent;border-radius:8px}.ec-product-thumbs button[aria-pressed=true]{border-color:var(--blue)}.ec-product-thumbs .ec-art{height:44px;border-radius:5px}
.ec-art{position:relative;height:230px;display:grid;place-items:center;overflow:hidden;isolation:isolate}.ec-art-stage{position:relative;width:150px;height:150px;display:grid;place-items:center;filter:drop-shadow(8px 15px 9px #11274a30)}.ec-art::after{content:"";position:absolute;z-index:-1;width:65%;height:18px;border-radius:50%;bottom:13%;background:#0b122423;filter:blur(9px)}.ec-art-small{height:77px;border-radius:6px}.ec-art-small .ec-art-stage{transform:scale(.44);transform-origin:center;position:absolute}.ec-product-thumbs .ec-art-stage{transform:scale(.25)}
.ec-tote{width:108px;height:125px;position:relative;transform:rotate(-5deg)}.ec-tote-handle{position:absolute;left:30px;top:-4px;width:50px;height:50px;border:8px solid #a69e90;border-bottom:0;border-radius:40px 40px 0 0}.ec-tote-body{position:absolute;inset:31px 0 0;border-radius:4px 4px 17px 17px;background:linear-gradient(125deg,#e9e2d6,#c1b6a7);border:1px solid #bbb0a1;display:grid;place-items:center;box-shadow:inset 5px 0 6px #fff7,inset -7px 0 10px #887c6b40}.ec-tote-body span{font-size:14px;letter-spacing:-.07em;font-weight:800;color:#71685c}
.ec-bottle{height:136px;width:56px;position:relative;transform:rotate(8deg)}.ec-bottle-cap{height:26px;width:40px;background:linear-gradient(90deg,#15233a,#43607b,#0b1224);border-radius:7px 7px 2px 2px;margin:auto}.ec-bottle-body{height:110px;border-radius:15px 15px 20px 20px;background:linear-gradient(90deg,#91a8c9,#d7e5f6 47%,#93a9c9);display:grid;place-items:center;border:1px solid #9db0ca}.ec-bottle-body span{font-size:15px;writing-mode:vertical-rl;color:#344f75;font-weight:800}
.ec-headphones{width:128px;height:139px;position:relative;transform:rotate(-12deg)}.ec-headband{position:absolute;inset:5px 11px 38px;border:13px solid #203652;border-bottom:0;border-radius:80px 80px 0 0;box-shadow:inset 0 5px 6px #0b122440}.ec-ear{position:absolute;bottom:6px;width:35px;height:68px;border-radius:17px;background:linear-gradient(90deg,#111e34,#405979,#101b30);border:1px solid #243d62}.ec-ear-left{left:1px;transform:rotate(6deg)}.ec-ear-right{right:1px;transform:rotate(-6deg)}
.ec-boxes{width:135px;height:120px;position:relative;transform:rotate(-7deg)}.ec-box{position:absolute;width:63px;border-radius:3px;display:grid;place-items:center;box-shadow:inset -7px 0 0 #0b122414,8px 8px 0 #93aacc55}.ec-box-one{height:106px;left:10px;top:2px;background:linear-gradient(130deg,#d9e8ff,#9bb9e9);border:1px solid #9bb6e2}.ec-box-two{height:72px;right:8px;bottom:0;background:linear-gradient(130deg,#f9fafe,#c8d7ef);border:1px solid #c8d6eb}.ec-box span{font-size:12px;font-weight:800;color:#234471;writing-mode:vertical-rl}
.ec-rail-section{padding-block:80px}.ec-rail-header{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:17px}.ec-product-rail{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(260px,1fr);gap:15px;overflow-x:auto;overscroll-behavior-inline:contain;scroll-snap-type:x mandatory;padding:3px 3px 12px;perspective:1000px;scrollbar-width:thin;scrollbar-color:#a8bfdf transparent}.ec-rail-card{border:1px solid var(--line);border-radius:15px;overflow:hidden;background:white;scroll-snap-align:start}.ec-rail-card .ec-art{height:215px;transition:background .3s}.ec-rail-card .ec-art-stage{transition:transform .35s}.ec-rail-card:hover .ec-art-stage{transform:scale(1.1) rotate(3deg)}.ec-rail-copy{padding:16px}.ec-rail-price{display:flex;justify-content:space-between;align-items:center;margin-top:10px}.ec-rail-add{display:grid;place-items:center;border-radius:50%;width:34px;height:34px;border:1px solid var(--navy);background:white;color:var(--navy);cursor:pointer;transition:background .2s,color .2s,transform .15s}.ec-rail-add:hover{background:var(--navy);color:white}.ec-rail-add:active{transform:scale(.95)}.ec-rail-foot{display:flex;justify-content:space-between;gap:15px;align-items:center;margin-top:15px}.ec-text-btn{background:none;border:0;padding:0;color:var(--blue);font-size:13px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:7px;white-space:nowrap}
.ec-capabilities{background:#f3f7fc;border-block:1px solid var(--line);scroll-margin-top:90px}.ec-domino-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;perspective:1000px}.ec-cap-card{background:white;border:1px solid var(--line);border-radius:18px;overflow:hidden;transform-origin:bottom center}.ec-cap-visual{background:radial-gradient(ellipse,#e3eeff,#ccdfff);padding:26px 26px 0;height:215px;overflow:hidden}.ec-cap-visual .ec-mini{max-width:420px;margin:auto;box-shadow:0 15px 30px #0b12241f}.ec-cap-copy{padding:23px}.ec-cap-copy>.anticon{font-size:22px;color:var(--blue);display:block;margin-bottom:12px}.ec-cap-copy h3{margin-top:8px}
.ec-mini{background:white;border:1px solid #cddcf0;border-radius:10px;overflow:hidden;color:var(--navy);min-width:0;text-align:left}.ec-mini-top{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10px;color:var(--muted);padding:10px 11px;border-bottom:1px solid var(--line)}.ec-mini-dots{display:flex;gap:3px}.ec-mini-dots i{width:5px;height:5px;border-radius:50%;background:#9bb4d9}.ec-mini-body{padding:12px}.ec-mini-search{padding:8px;border:1px solid #dce5ef;border-radius:15px;display:flex;align-items:center;gap:7px;color:var(--muted);font-size:11px}.ec-mini-search .anticon:last-child:not(:first-child){margin-left:auto}.ec-mini-products{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:12px}.ec-mini-products>div{border:1px solid var(--line);padding:4px;border-radius:5px;min-width:0}.ec-mini-products strong{font-size:9px;display:block;margin-top:4px;line-height:1.3}.ec-mini-products .ec-art{height:60px}.ec-mini-checkout{display:flex;justify-content:space-between;gap:8px;font-size:11px;font-weight:700;margin-bottom:10px}.ec-mini-checkout span:last-child{color:var(--blue);font-weight:500}.ec-mini-row{padding:10px 9px;background:#f3f7fc;border:1px solid var(--line);border-radius:7px;display:flex;align-items:center;gap:8px;font-size:11px;margin-bottom:6px}.ec-mini-row .anticon{color:var(--blue)}.ec-mini-row .anticon:last-child,.ec-mini-row span:last-child:not(.anticon){margin-left:auto}.ec-mini-result{display:grid;gap:6px;padding:10px;border:1px solid var(--line);border-radius:8px;margin:10px 0}.ec-mini-result small,.ec-mini-result span{font-size:10px;color:var(--muted)}.ec-mini-result strong{font-size:13px;color:var(--blue)}.ec-mini-product{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center}.ec-mini-product .ec-art{height:100px}.ec-mini-product>div:last-child{display:grid;gap:6px}.ec-mini-product strong{font-size:12px}.ec-mini-swatches{display:flex;gap:4px}.ec-mini-swatches i{width:12px;height:12px;border-radius:50%;background:#b4cbed}.ec-mini-swatches i:nth-child(2){background:#9ba7b4}.ec-mini-swatches i:nth-child(3){background:#1a2a43}.ec-mini-pill{background:var(--navy);color:white;padding:5px;border-radius:4px;text-align:center;font-size:9px}
.ec-book{display:grid;grid-template-columns:.85fr 1.15fr;position:relative;border:1px solid #c8d9ec;border-radius:18px;background:#eef3fa;box-shadow:0 18px 48px #0b122418;perspective:1100px;overflow:hidden}.ec-book-left{position:relative;background:linear-gradient(130deg,#0b1224,#1f3d68);color:#fff;min-height:430px;padding:35px;display:grid;align-items:center;overflow:hidden}.ec-book-left::before{content:"";position:absolute;inset:0;background-image:repeating-linear-gradient(80deg,#ffffff05 0,#ffffff05 1px,transparent 1px,transparent 3px),repeating-linear-gradient(0deg,#ffffff05 0,#ffffff05 1px,transparent 1px,transparent 3px);pointer-events:none}.ec-book-spine{position:absolute;right:0;top:0;height:100%;width:14px;background:linear-gradient(90deg,transparent,#0005)}.ec-book-index{position:relative}.ec-book-index h3{margin-top:17px}.ec-book-nav{display:grid;gap:8px;margin-top:25px}.ec-book-nav button{display:flex;gap:12px;align-items:center;padding:11px 12px;background:#ffffff09;border:1px solid #ffffff1f;border-radius:8px;text-align:left;color:#bfd3f2;cursor:pointer;font-size:13px;font-weight:600}.ec-book-nav button .anticon:last-child{margin-left:auto;font-size:11px}.ec-book-nav .ec-book-current{color:white;background:#397ee9;border-color:#397ee9}.ec-book-right{padding:20px;display:flex;flex-direction:column;min-width:0;perspective:900px}.ec-book-page{background:#fff;border:1px solid #d6e2ef;border-radius:3px 12px 12px 3px;padding:23px;min-height:345px;box-shadow:3px 4px 0 #d7e1ee;transform-style:preserve-3d;flex:1}.ec-book-page .ec-kicker{margin-bottom:10px}.ec-book-visual{padding:13px;background:#edf3fb;border-radius:10px;margin-top:16px}.ec-book-controls{justify-content:flex-end;padding-top:14px;gap:12px}.ec-book-controls button:disabled{opacity:.35;cursor:not-allowed}
.ec-platform{padding:68px 0;background:#f3f7fc;border-block:1px solid var(--line);overflow:hidden}.ec-platform-grid{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:52px}.ec-platform-pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:23px}.ec-platform-pills>span{padding:8px 12px;border-radius:9px;border:1px solid #d2deed;background:white}.ec-platform-diagram{background:radial-gradient(ellipse at 50% 0%,#234574,#0b1224);padding:22px;border-radius:18px;color:white;display:grid;justify-items:center;box-shadow:0 20px 40px #0b122416}.ec-platform-main{width:100%;padding:15px;border-radius:10px;background:#172b47;border:1px solid #395782;display:flex;align-items:center;gap:13px}.ec-platform-main .anticon{font-size:25px;color:#b0d0ff}.ec-platform-main strong,.ec-platform-main small{display:block}.ec-platform-main strong{font-size:14px}.ec-platform-main small{font-size:11px;color:#b4c9e6}.ec-platform-line{height:19px;border-left:1px dashed #9ac2ff}.ec-platform-branches{width:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ec-platform-branches>div{display:grid;justify-items:center;gap:9px;padding:12px 5px;border:1px solid #395782;border-radius:9px;background:#172b47}.ec-platform-branches .anticon{font-size:21px;color:#91bfff}.ec-platform-branches strong{font-size:11px}
.ec-faq{display:grid;grid-template-columns:.85fr 1.15fr;gap:50px}.ec-related{padding-bottom:65px}.ec-related>div{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}.ec-related a{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:18px;border:1px solid var(--line);color:var(--navy);border-radius:10px;transition:background .2s,color .2s}.ec-related a:hover{background:var(--navy);color:white}.ec-related a:active{transform:scale(.98)}
.ec-closing{padding:65px 0;background:linear-gradient(130deg,#edf4ff,white);border-top:1px solid var(--line);overflow:hidden}.ec-closing-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:35px;align-items:center}.ec-closing-art{position:relative;display:grid;place-items:center;min-height:245px;isolation:isolate}.ec-closing-art>.anticon{font-size:88px;color:var(--blue);background:white;border:1px solid #cddff8;border-radius:35px;width:160px;height:160px;display:grid;place-items:center;box-shadow:0 20px 45px #0b122421;transform:rotate(-10deg)}.ec-closing-art>span{position:absolute;z-index:-1;width:240px;height:240px;border:1px solid #bad1f1;border-radius:50%}.ec-closing-art>span:nth-child(3){width:290px;height:290px;border-style:dashed}.ec-closing-art>span:nth-child(4){width:340px;height:340px;opacity:.5}
@media(max-width:1023px){.ec-shell{padding-inline:26px}.ec-section,.ec-rail-section{padding-block:60px}.ec-hero-grid,.ec-platform-grid,.ec-faq,.ec-closing-grid{grid-template-columns:1fr;gap:30px}.ec-hero-grid{padding-bottom:43px}.ec-hero-art{max-width:650px;width:100%;transform:none!important}.ec-book-left{padding:22px;min-height:0}.ec-book-page{padding:17px}.ec-related{padding-bottom:48px}}
@media(max-width:650px){.ec-shell{padding-inline:16px}.ec-breadcrumb{padding-bottom:24px}.ec-section,.ec-rail-section{padding-block:45px}.ec-hero-art{min-height:390px;padding:18px}.ec-hero-store{transform:none!important}.ec-hero-label{right:2%;bottom:8%}.ec-actions{gap:8px}.ec-btn{width:100%}.ec-hero-foot,.ec-rail-foot{flex-direction:column;align-items:flex-start;gap:9px}.ec-product-rail{grid-auto-columns:minmax(220px,78vw)}.ec-domino-grid,.ec-book,.ec-related>div{grid-template-columns:1fr}.ec-cap-visual{height:185px;padding:18px 18px 0}.ec-cap-copy{padding:19px}.ec-book-left{padding:22px}.ec-book-spine{display:none}.ec-book-nav{grid-template-columns:1fr 1fr}.ec-book-right{padding:11px}.ec-book-page{min-height:300px}.ec-platform{padding:45px 0}.ec-platform-diagram{padding:15px}.ec-closing{padding:45px 0}.ec-closing-art{min-height:200px}.ec-hero-foot{font-size:11px}}
@media(prefers-reduced-motion:reduce){.ec-page *{scroll-behavior:auto!important;animation-duration:.001ms!important;transition-duration:.001ms!important}}
`;
