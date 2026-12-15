
// import { useEffect, useRef } from "react";
// import { motion, useReducedMotion } from "motion/react";
// import {
//   Activity,
//   BrainCircuit,
//   Cloud,
//   Code2,
//   Hand,
//   ShieldCheck,
// } from "lucide-react";

// function GlobeCanvas({ reduceMotion }) {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas?.getContext("2d");

//     if (!canvas || !ctx) return;

//     const TAU = Math.PI * 2;
//     const DEG = Math.PI / 180;
//     const BASE_TILT = 0.38;

//     let width = 0;
//     let height = 0;
//     let radius = 0;
//     let scale = 1;
//     let cx = 0;
//     let cy = 0;

//     let rotation = -1.2;
//     let tilt = BASE_TILT;
//     let targetTilt = BASE_TILT;
//     let velocity = 0;
//     let dragging = false;
//     let lastX = 0;
//     let raf;
//     let visible = true;

//     const resize = () => {
//       const dpr = Math.min(2, window.devicePixelRatio || 1);

//       width = canvas.clientWidth;
//       height = canvas.clientHeight;

//       if (!width || !height) return;

//       canvas.width = Math.round(width * dpr);
//       canvas.height = Math.round(height * dpr);

//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

//       radius = Math.min(width, height) * 0.34;
//       scale = Math.min(width / 600, 1.2);
//       cx = width / 2;
//       cy = height / 2;
//     };

//     const vector = (lat, lon) => [
//       Math.cos(lat) * Math.sin(lon),
//       Math.sin(lat),
//       Math.cos(lat) * Math.cos(lon),
//     ];

//     const project = (v, r = radius) => {
//       const X =
//         v[0] * Math.cos(rotation) +
//         v[2] * Math.sin(rotation);

//       const Z0 =
//         -v[0] * Math.sin(rotation) +
//         v[2] * Math.cos(rotation);

//       const Y =
//         v[1] * Math.cos(tilt) -
//         Z0 * Math.sin(tilt);

//       const Z =
//         v[1] * Math.sin(tilt) +
//         Z0 * Math.cos(tilt);

//       return [cx + X * r, cy - Y * r, Z];
//     };

//     /* Globe particles */
//     const dots = [];
//     const DOT_COUNT = 2400;

//     for (let i = 0; i < DOT_COUNT; i++) {
//       const lat = Math.asin(
//         1 - (2 * (i + 0.5)) / DOT_COUNT
//       );

//       const lon = (i * 2.399963) % TAU;

//       const a = lat / DEG;
//       const o = lon / DEG;

//       const highlighted =
//         Math.sin(a * 0.06 + o * 0.035) +
//           Math.sin(o * 0.08 - a * 0.03) +
//           Math.cos(a * 0.05 + o * 0.06) >
//         0.85;

//       dots.push({
//         position: vector(lat, lon),
//         highlighted,
//       });
//     }

//     /* Background stars */
//     const stars = Array.from({ length: 65 }, () => ({
//       x: Math.random(),
//       y: Math.random(),
//       r: Math.random() * 1.2 + 0.3,
//       phase: Math.random() * TAU,
//     }));

//     /* Illustrative global connection points */
//     const locations = [
//       [10, 78],
//       [51.5, -0.1],
//       [40.7, -74],
//       [37.8, -122.4],
//       [25.2, 55.3],
//       [1.35, 103.8],
//       [-33.9, 151.2],
//       [35.7, 139.7],
//       [-23.5, -46.6],
//       [30, 31],
//     ].map(([lat, lon]) =>
//       vector(lat * DEG, lon * DEG)
//     );

//     const connections = [
//       [0, 1], [0, 2], [0, 3],
//       [0, 4], [0, 5], [0, 6],
//       [0, 7], [0, 8], [0, 9],
//       [1, 2], [5, 7],
//     ];

//     const arcPoint = (a, b, t) => {
//       const point = [
//         a[0] + (b[0] - a[0]) * t,
//         a[1] + (b[1] - a[1]) * t,
//         a[2] + (b[2] - a[2]) * t,
//       ];

//       const len = Math.hypot(...point);

//       const h =
//         1 +
//         0.3 *
//           Math.sin(Math.PI * t) *
//           Math.min(
//             1,
//             1 -
//               (a[0] * b[0] +
//                 a[1] * b[1] +
//                 a[2] * b[2]) +
//               0.3
//           );

//       return point.map((v) => (v / len) * h);
//     };

//     const strokeFront = (points) => {
//       ctx.beginPath();

//       let drawing = false;

//       for (const p of points) {
//         if (p[2] > 0) {
//           if (drawing) {
//             ctx.lineTo(p[0], p[1]);
//           } else {
//             ctx.moveTo(p[0], p[1]);
//             drawing = true;
//           }
//         } else {
//           drawing = false;
//         }
//       }

//       ctx.stroke();
//     };

//     const draw = (time) => {
//       raf = requestAnimationFrame(draw);

//       if (!visible || !width || !height) return;

//       if (!dragging) {
//         velocity *= 0.94;
//         rotation += (reduceMotion ? 0 : 0.0022) + velocity;
//       }

//       tilt += (targetTilt - tilt) * 0.06;

//       ctx.clearRect(0, 0, width, height);

//       /* Stars */
//       stars.forEach((s) => {
//         const tw = reduceMotion
//           ? 0.7
//           : 0.35 + 0.65 * Math.abs(
//               Math.sin(time / 1400 + s.phase)
//             );

//         ctx.fillStyle = `rgba(170,210,255,${0.35 * tw})`;
//         ctx.beginPath();
//         ctx.arc(
//           s.x * width,
//           s.y * height,
//           s.r * scale,
//           0,
//           TAU
//         );
//         ctx.fill();
//       });

//       /* Outer atmosphere */
//       const atmo = ctx.createRadialGradient(
//         cx, cy, radius * 0.9,
//         cx, cy, radius * 1.55
//       );

//       atmo.addColorStop(0, "rgba(40,140,255,0.28)");
//       atmo.addColorStop(0.4, "rgba(30,100,220,0.10)");
//       atmo.addColorStop(1, "rgba(0,10,40,0)");

//       ctx.fillStyle = atmo;
//       ctx.beginPath();
//       ctx.arc(cx, cy, radius * 1.55, 0, TAU);
//       ctx.fill();

//       /* Globe body */
//       const body = ctx.createRadialGradient(
//         cx - radius * 0.35,
//         cy - radius * 0.4,
//         radius * 0.05,
//         cx,
//         cy,
//         radius
//       );

//       body.addColorStop(0, "#14437a");
//       body.addColorStop(0.6, "#08214a");
//       body.addColorStop(1, "#020a1f");

//       ctx.save();
//       ctx.shadowColor = "#168dff";
//       ctx.shadowBlur = 50 * scale;
//       ctx.fillStyle = body;
//       ctx.beginPath();
//       ctx.arc(cx, cy, radius, 0, TAU);
//       ctx.fill();
//       ctx.restore();

//       /* Latitude and longitude lines */
//       ctx.lineWidth = 0.8 * scale;
//       ctx.strokeStyle = "rgba(90,175,255,0.12)";

//       for (let lat = -60; lat <= 60; lat += 30) {
//         const points = [];

//         for (let lon = 0; lon <= 360; lon += 6) {
//           points.push(
//             project(vector(lat * DEG, lon * DEG))
//           );
//         }

//         strokeFront(points);
//       }

//       for (let lon = 0; lon < 360; lon += 30) {
//         const points = [];

//         for (let lat = -90; lat <= 90; lat += 6) {
//           points.push(
//             project(vector(lat * DEG, lon * DEG))
//           );
//         }

//         strokeFront(points);
//       }

//       /* Surface particles */
//       dots.forEach(({ position, highlighted }) => {
//         const p = project(position);

//         if (p[2] <= 0) return;

//         const r = (highlighted ? 2.5 : 1.5) * scale;

//         ctx.fillStyle = highlighted
//           ? `rgba(70,195,255,${0.45 + 0.55 * p[2]})`
//           : `rgba(47,177,255,${0.1 + 0.4 * p[2]})`;

//         ctx.fillRect(
//           p[0] - r / 2,
//           p[1] - r / 2,
//           r,
//           r
//         );
//       });

//       /* Global connection routes */
//       connections.forEach(([from, to], i) => {
//         const progress = reduceMotion
//           ? 0.5
//           : (time / 3600 + i * 0.29) % 1;

//         const tail = Math.max(0, progress - 0.5);

//         const alpha = progress > 0.85
//           ? (1 - progress) / 0.15
//           : 1;

//         const points = [];

//         for (let k = 0; k <= 24; k++) {
//           const t =
//             tail + ((progress - tail) * k) / 24;

//           points.push(
//             project(
//               arcPoint(
//                 locations[from],
//                 locations[to],
//                 t
//               )
//             )
//           );
//         }

//         ctx.strokeStyle =
//           `rgba(255,150,50,${0.9 * alpha})`;

//         ctx.lineWidth = 1.8 * scale;
//         ctx.shadowColor = "#ff8a1f";
//         ctx.shadowBlur = 10 * scale;

//         strokeFront(points);

//         ctx.shadowBlur = 0;

//         const head = project(
//           arcPoint(
//             locations[from],
//             locations[to],
//             progress
//           )
//         );

//         if (head[2] > 0) {
//           ctx.fillStyle = "#ffb060";
//           ctx.shadowColor = "#ff8a1f";
//           ctx.shadowBlur = 14 * scale;

//           ctx.beginPath();
//           ctx.arc(
//             head[0],
//             head[1],
//             3 * scale,
//             0,
//             TAU
//           );
//           ctx.fill();

//           ctx.shadowBlur = 0;
//         }
//       });

//       /* Location nodes and pulses */
//       locations.forEach((loc, i) => {
//         const p = project(loc);

//         if (p[2] <= 0) return;

//         const phase = reduceMotion
//           ? 0.5
//           : (time / 1800 + i * 0.2) % 1;

//         const origin = i === 0;

//         ctx.strokeStyle = origin
//           ? `rgba(255,150,50,${0.7 * (1 - phase)})`
//           : `rgba(47,177,255,${0.7 * (1 - phase)})`;

//         ctx.lineWidth = 1.6 * scale;
//         ctx.beginPath();

//         ctx.arc(
//           p[0],
//           p[1],
//           (origin ? 6 : 4) * scale +
//             phase * 18 * scale,
//           0,
//           TAU
//         );

//         ctx.stroke();

//         ctx.fillStyle = origin ? "#ffa04a" : "#35c0ff";

//         ctx.beginPath();
//         ctx.arc(
//           p[0],
//           p[1],
//           (origin ? 6 : 3.5) * scale,
//           0,
//           TAU
//         );
//         ctx.fill();

//         if (origin) {
//           ctx.fillStyle = "#ffffff";
//           ctx.font = `600 ${12 * scale}px sans-serif`;

//           ctx.fillText(
//             "Your business",
//             p[0] + 12 * scale,
//             p[1] - 12 * scale
//           );
//         }
//       });

//       /* Glass rim light */
//       const rim = ctx.createRadialGradient(
//         cx, cy, radius * 0.82,
//         cx, cy, radius * 1.02
//       );

//       rim.addColorStop(0, "rgba(80,180,255,0)");
//       rim.addColorStop(0.85, "rgba(90,190,255,0.22)");
//       rim.addColorStop(1, "rgba(160,225,255,0.55)");

//       ctx.fillStyle = rim;
//       ctx.beginPath();
//       ctx.arc(cx, cy, radius * 1.02, 0, TAU);
//       ctx.fill();
//     };

//     /* Drag interaction */
//     const onDown = (e) => {
//       dragging = true;
//       lastX = e.clientX;
//       canvas.setPointerCapture?.(e.pointerId);
//       canvas.style.cursor = "grabbing";
//     };

//     const onMove = (e) => {
//       const rect = canvas.getBoundingClientRect();
//       const my = (e.clientY - rect.top) / rect.height;

//       targetTilt = BASE_TILT + (my - 0.5) * 0.3;

//       if (!dragging) return;

//       const dx = e.clientX - lastX;
//       lastX = e.clientX;

//       rotation += dx * 0.006;
//       velocity = dx * 0.0035;
//     };

//     const onUp = (e) => {
//       dragging = false;
//       canvas.releasePointerCapture?.(e.pointerId);
//       canvas.style.cursor = "grab";
//     };

//     const onLeave = () => {
//       targetTilt = BASE_TILT;
//     };

//     canvas.addEventListener("pointerdown", onDown);
//     canvas.addEventListener("pointermove", onMove);
//     canvas.addEventListener("pointerup", onUp);
//     canvas.addEventListener("pointercancel", onUp);
//     canvas.addEventListener("pointerleave", onLeave);

//     const io = new IntersectionObserver(([entry]) => {
//       visible = entry.isIntersecting;
//     });

//     io.observe(canvas);

//     const ro = new ResizeObserver(resize);
//     ro.observe(canvas);

//     resize();
//     raf = requestAnimationFrame(draw);

//     return () => {
//       cancelAnimationFrame(raf);
//       io.disconnect();
//       ro.disconnect();

//       canvas.removeEventListener("pointerdown", onDown);
//       canvas.removeEventListener("pointermove", onMove);
//       canvas.removeEventListener("pointerup", onUp);
//       canvas.removeEventListener("pointercancel", onUp);
//       canvas.removeEventListener("pointerleave", onLeave);
//     };
//   }, [reduceMotion]);

//   return (
//     <canvas
//       ref={canvasRef}
//       role="img"
//       aria-label="Interactive digital globe showing illustrative global network connections. Drag to rotate."
//       className="absolute inset-0 z-10 h-full w-full cursor-grab"
//       style={{ touchAction: "pan-y" }}
//     />
//   );
// }

// /* Floating technology chips */

// function Chip({ icon: Icon, label, sub, className = "", delay = 0 }) {
//   const reduce = useReducedMotion();

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.85 }}
//       whileInView={{ opacity: 1, scale: 1 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.8, delay: 0.5 + delay }}
//       className={`pointer-events-none absolute z-30 ${className}`}
//     >
//       <motion.div
//         animate={reduce ? undefined : { y: [0, -10, 0] }}
//         transition={{
//           duration: 5 + delay * 2,
//           repeat: Infinity,
//           ease: "easeInOut",
//           delay,
//         }}
//         className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-3.5 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:px-4"
//       >
//         <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400/30 to-blue-500/20 text-brand-200">
//           <Icon size={17} />
//         </span>

//         <span className="hidden sm:block">
//           <span className="block text-xs font-bold text-white">
//             {label}
//           </span>
//           <span className="block text-[10px] text-brand-100/50">
//             {sub}
//           </span>
//         </span>
//       </motion.div>
//     </motion.div>
//   );
// }

// /* Complete globe visual */

// export default function DigitalGlobe() {
//   const reduce = useReducedMotion();

//   return (
//     <div className="relative mx-auto h-full min-h-[260px] w-full overflow-hidden sm:min-h-[380px] lg:min-h-[460px]">

//       {/* Atmospheric glow */}
//       <div className="absolute inset-[14%] rounded-full bg-blue-500/25 blur-[90px]" />

//       {/* Orbit rings */}
//       <motion.div
//         animate={reduce ? undefined : { rotate: 360 }}
//         transition={{
//           duration: 45,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="absolute inset-[6%] rounded-full border border-dashed border-brand-300/20"
//       >
//         <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-brand-300 shadow-[0_0_16px_#93c5fd]" />
//       </motion.div>

//       <motion.div
//         animate={reduce ? undefined : { rotate: -360 }}
//         transition={{
//           duration: 60,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="absolute inset-[12%] rounded-full border border-white/10"
//       >
//         <span className="absolute -right-1 top-1/2 h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_16px_#fb923c]" />
//       </motion.div>

//       <div className="absolute inset-[18%] rounded-full border border-white/[0.06]" />

//       {/* Interactive globe */}
//       <GlobeCanvas reduceMotion={reduce} />

//       {/* Floating technology cards */}
//       <Chip
//         icon={Code2}
//         label="Web & Apps"
//         sub="Design to deployment"
//         className="left-[2%] top-[18%]"
//       />

//       <Chip
//         icon={Cloud}
//         label="Cloud & DevOps"
//         sub="Scalable systems"
//         className="right-[0%] top-[30%]"
//         delay={0.6}
//       />

//       <Chip
//         icon={BrainCircuit}
//         label="AI & Automation"
//         sub="Smarter workflows"
//         className="left-[0%] bottom-[24%]"
//         delay={1.2}
//       />

//       <Chip
//         icon={ShieldCheck}
//         label="Cybersecurity"
//         sub="Secure by design"
//         className="right-[4%] bottom-[14%]"
//         delay={1.8}
//       />

//       {/* Bottom status */}
//       <div className="absolute bottom-[1%] left-1/2 z-30 -translate-x-1/2">
//         <div className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[9px] font-bold tracking-[0.2em] text-brand-100/70 backdrop-blur-xl">
//           <span className="relative flex h-2 w-2">
//             <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
//             <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
//           </span>

//           <Activity size={12} />
//           DIGITAL GROWTH ECOSYSTEM
//         </div>
//       </div>

//       {/* Drag hint */}
//       <div className="absolute right-[2%] top-[4%] z-30 hidden items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-brand-100/40 sm:flex">
//         <Hand size={12} />
//         Drag to rotate
//       </div>

//     </div>
//   );
// }



import { useEffect, useRef } from "react";
import * as THREE from "three";

const EARTH_TEXTURE =
  "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg";

const EARTH_NORMAL =
  "https://threejs.org/examples/textures/planets/earth_normal_2048.jpg";

const LOCATIONS = [
  { name: "India", flag: "IN", lat: 20.59, lon: 78.96 },
  { name: "United Kingdom", flag: "GB", lat: 51.5, lon: -0.12 },
  { name: "United States", flag: "US", lat: 40.71, lon: -74.0 },
  { name: "UAE", flag: "AE", lat: 25.2, lon: 55.27 },
  { name: "Singapore", flag: "SG", lat: 1.35, lon: 103.8 },
  { name: "Australia", flag: "AU", lat: -33.86, lon: 151.2 },
];

const DEG = Math.PI / 180;

// Geographic coordinates to 3D position
function latLngToVector(lat, lon, radius = 1) {
  const phi = (90 - lat) * DEG;
  const theta = (lon + 180) * DEG;

  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Correct Vector3 spherical interpolation
function sphericalInterpolate(start, end, t) {
  const dot = THREE.MathUtils.clamp(
    start.dot(end),
    -1,
    1
  );

  const angle = Math.acos(dot);

  if (angle < 0.0001) {
    return start.clone().lerp(end, t).normalize();
  }

  const sinAngle = Math.sin(angle);

  if (Math.abs(sinAngle) < 0.0001) {
    return start.clone().lerp(end, t).normalize();
  }

  const a = Math.sin((1 - t) * angle) / sinAngle;
  const b = Math.sin(t * angle) / sinAngle;

  return start
    .clone()
    .multiplyScalar(a)
    .add(end.clone().multiplyScalar(b))
    .normalize();
}

// Draw actual country flags using Canvas
function createFlagTexture(country) {
  const canvas = document.createElement("canvas");
  canvas.width = 192;
  canvas.height = 192;

  const ctx = canvas.getContext("2d");

  const x = 25;
  const y = 60;
  const w = 142;
  const h = 88;

  // White circular badge
  ctx.shadowColor = "rgba(15,23,42,0.22)";
  ctx.shadowBlur = 14;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(96, 96, 88, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 7);
  ctx.clip();

  const horizontal = (colors) => {
    colors.forEach((color, index) => {
      ctx.fillStyle = color;
      ctx.fillRect(
        x,
        y + (h / colors.length) * index,
        w,
        h / colors.length + 1
      );
    });
  };

  if (country === "IN") {
    horizontal(["#FF9933", "#FFFFFF", "#138808"]);

    ctx.strokeStyle = "#000080";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(96, 104, 13, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 24; i++) {
      const angle = (i * Math.PI * 2) / 24;
      ctx.beginPath();
      ctx.moveTo(
        96 + Math.cos(angle) * 2,
        104 + Math.sin(angle) * 2
      );
      ctx.lineTo(
        96 + Math.cos(angle) * 12,
        104 + Math.sin(angle) * 12
      );
      ctx.stroke();
    }
  }

  if (country === "GB") {
    ctx.fillStyle = "#012169";
    ctx.fillRect(x, y, w, h);

    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y + h);
    ctx.moveTo(x + w, y);
    ctx.lineTo(x, y + h);
    ctx.stroke();

    ctx.strokeStyle = "#C8102E";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y + h);
    ctx.moveTo(x + w, y);
    ctx.lineTo(x, y + h);
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(x + 57, y, 28, h);
    ctx.fillRect(x, y + 30, w, 28);

    ctx.fillStyle = "#C8102E";
    ctx.fillRect(x + 64, y, 14, h);
    ctx.fillRect(x, y + 37, w, 14);
  }

  if (country === "US") {
    for (let i = 0; i < 13; i++) {
      ctx.fillStyle =
        i % 2 === 0 ? "#B22234" : "#FFFFFF";

      ctx.fillRect(
        x,
        y + (h / 13) * i,
        w,
        h / 13 + 1
      );
    }

    ctx.fillStyle = "#3C3B6E";
    ctx.fillRect(x, y, 63, 47);

    ctx.fillStyle = "#FFFFFF";

    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 6; col++) {
        ctx.beginPath();
        ctx.arc(
          x + 7 + col * 10 + (row % 2) * 4,
          y + 6 + row * 8,
          1.7,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }
  }

  if (country === "AE") {
    horizontal(["#00732F", "#FFFFFF", "#000000"]);
    ctx.fillStyle = "#FF0000";
    ctx.fillRect(x, y, 32, h);
  }

  if (country === "SG") {
    ctx.fillStyle = "#EF3340";
    ctx.fillRect(x, y, w, h / 2);

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(x, y + h / 2, w, h / 2);

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(x + 37, y + 25, 17, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#EF3340";
    ctx.beginPath();
    ctx.arc(x + 44, y + 21, 16, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 5; i++) {
      const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;

      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(
        x + 62 + Math.cos(angle) * 12,
        y + 12 + Math.sin(angle) * 12,
        2.5,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }

  if (country === "AU") {
    ctx.fillStyle = "#012169";
    ctx.fillRect(x, y, w, h);

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(x, y, 57, 39);

    ctx.strokeStyle = "#C8102E";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 57, y + 39);
    ctx.moveTo(x + 57, y);
    ctx.lineTo(x, y + 39);
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(x + 23, y, 11, 39);
    ctx.fillRect(x, y + 14, 57, 11);

    ctx.fillStyle = "#C8102E";
    ctx.fillRect(x + 26, y, 5, 39);
    ctx.fillRect(x, y + 17, 57, 5);

    const stars = [
      [104, 17],
      [121, 42],
      [93, 55],
      [126, 68],
      [75, 39],
    ];

    stars.forEach(([sx, sy]) => {
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(
        x + sx - 45,
        y + sy - 15,
        3,
        0,
        Math.PI * 2
      );
      ctx.fill();
    });
  }

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  return texture;
}

export default function DigitalGlobe() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationId;
    let isDragging = false;
    let previousX = 0;
    let rotationVelocity = 0;

    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      width / height,
      0.1,
      100
    );

    camera.position.z = 3.7;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 2)
    );

    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.appendChild(renderer.domElement);

    // Main globe group
    const globeGroup = new THREE.Group();

    // India facing the initial camera view
    globeGroup.rotation.y = Math.PI;

    scene.add(globeGroup);

    // Lighting
    scene.add(
      new THREE.AmbientLight(0xffffff, 2)
    );

    const sunlight = new THREE.DirectionalLight(
      0xffffff,
      3
    );

    sunlight.position.set(4, 2, 5);
    scene.add(sunlight);

    const blueLight = new THREE.PointLight(
      0x60a5fa,
      8,
      8
    );

    blueLight.position.set(-3, 1, -2);
    scene.add(blueLight);

    // Earth textures
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    const earthTexture = loader.load(EARTH_TEXTURE);
    earthTexture.colorSpace = THREE.SRGBColorSpace;

    const normalTexture = loader.load(EARTH_NORMAL);

    // Earth
    const earthGeometry = new THREE.SphereGeometry(
      1,
      128,
      128
    );

    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthTexture,
      normalMap: normalTexture,
      shininess: 8,
      specular: new THREE.Color(0x243b65),
    });

    const earth = new THREE.Mesh(
      earthGeometry,
      earthMaterial
    );

    globeGroup.add(earth);

    // Atmosphere
    const atmosphereGeometry = new THREE.SphereGeometry(
      1.055,
      64,
      64
    );

    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;

        void main() {
          vNormal = normalize(normalMatrix * normal);

          vec4 mvPosition =
            modelViewMatrix * vec4(position, 1.0);

          vPosition = -mvPosition.xyz;

          gl_Position =
            projectionMatrix * mvPosition;
        }
      `,

      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;

        void main() {
          float intensity = pow(
            0.65 - dot(
              normalize(vNormal),
              normalize(vPosition)
            ),
            3.0
          );

          gl_FragColor = vec4(
            0.22,
            0.55,
            1.0,
            intensity * 0.48
          );
        }
      `,

      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });

    globeGroup.add(
      new THREE.Mesh(
        atmosphereGeometry,
        atmosphereMaterial
      )
    );

    // Country flags and nodes
    const pulseAnimations = [];

    LOCATIONS.forEach((location, index) => {
      const flagTexture = createFlagTexture(
        location.flag
      );

      const flag = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: flagTexture,
          transparent: true,
          depthTest: true,
          depthWrite: false,
          sizeAttenuation: true,
          toneMapped: false,
        })
      );

      flag.position.copy(
        latLngToVector(
          location.lat,
          location.lon,
          1.045
        )
      );

      flag.scale.set(0.19, 0.19, 1);
      flag.renderOrder = 10;

      globeGroup.add(flag);

      const node = new THREE.Mesh(
        new THREE.SphereGeometry(
          index === 0 ? 0.019 : 0.014,
          24,
          24
        ),
        new THREE.MeshBasicMaterial({
          color: index === 0 ? 0xff8a32 : 0x168bff,
          toneMapped: false,
        })
      );

      node.position.copy(
        latLngToVector(
          location.lat,
          location.lon,
          1.027
        )
      );

      globeGroup.add(node);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(
          0.034,
          0.0028,
          8,
          48
        ),
        new THREE.MeshBasicMaterial({
          color: index === 0 ? 0xff8a32 : 0x168bff,
          transparent: true,
          opacity: 0.8,
          depthWrite: false,
          toneMapped: false,
        })
      );

      ring.position.copy(node.position);

      ring.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 0, 1),
        node.position.clone().normalize()
      );

      globeGroup.add(ring);

      pulseAnimations.push({
        ring,
        node,
        index,
      });
    });

    // Curved international connection routes
    const connectionAnimations = [];

    LOCATIONS.slice(1).forEach((location, index) => {
      const startDirection = latLngToVector(
        LOCATIONS[0].lat,
        LOCATIONS[0].lon,
        1
      ).normalize();

      const endDirection = latLngToVector(
        location.lat,
        location.lon,
        1
      ).normalize();

      const angle = startDirection.angleTo(
        endDirection
      );

      const arcPoints = [];
      const segments = 120;

      for (let i = 0; i <= segments; i++) {
        const t = i / segments;

        // Correct Vector3 spherical interpolation
        const direction = sphericalInterpolate(
          startDirection,
          endDirection,
          t
        );

        const elevation =
          1.026 +
          Math.sin(Math.PI * t) *
            (0.12 + angle * 0.055);

        arcPoints.push(
          direction.multiplyScalar(elevation)
        );
      }

      const curve = new THREE.CatmullRomCurve3(
        arcPoints,
        false,
        "centripetal"
      );

      // Outer blue glow
      const glowLine = new THREE.Mesh(
        new THREE.TubeGeometry(
          curve,
          120,
          0.008,
          8,
          false
        ),
        new THREE.MeshBasicMaterial({
          color: 0x60a5fa,
          transparent: true,
          opacity: 0.3,
          depthTest: true,
          depthWrite: false,
          toneMapped: false,
        })
      );

      globeGroup.add(glowLine);

      // Main blue route
      const coreLine = new THREE.Mesh(
        new THREE.TubeGeometry(
          curve,
          120,
          0.0028,
          8,
          false
        ),
        new THREE.MeshBasicMaterial({
          color: 0x168bff,
          transparent: true,
          opacity: 0.95,
          depthTest: true,
          depthWrite: false,
          toneMapped: false,
        })
      );

      globeGroup.add(coreLine);

      // Orange moving data dot
      const movingDot = new THREE.Mesh(
        new THREE.SphereGeometry(0.013, 20, 20),
        new THREE.MeshBasicMaterial({
          color: 0xff8a32,
          toneMapped: false,
        })
      );

      globeGroup.add(movingDot);

      // Orange dot glow
      const movingGlow = new THREE.Mesh(
        new THREE.SphereGeometry(0.027, 16, 16),
        new THREE.MeshBasicMaterial({
          color: 0xff8a32,
          transparent: true,
          opacity: 0.3,
          depthWrite: false,
          toneMapped: false,
        })
      );

      globeGroup.add(movingGlow);

      // Secondary cyan dot
      const secondaryDot = new THREE.Mesh(
        new THREE.SphereGeometry(0.008, 16, 16),
        new THREE.MeshBasicMaterial({
          color: 0x7dd3fc,
          toneMapped: false,
        })
      );

      globeGroup.add(secondaryDot);

      connectionAnimations.push({
        curve,
        movingDot,
        movingGlow,
        secondaryDot,
        offset: index * 0.17,
      });
    });

    // Pointer drag interaction
    const canvas = renderer.domElement;

    const onPointerDown = (event) => {
      isDragging = true;
      previousX = event.clientX;
      rotationVelocity = 0;

      canvas.setPointerCapture?.(event.pointerId);
      canvas.style.cursor = "grabbing";
    };

    const onPointerMove = (event) => {
      if (!isDragging) return;

      const delta = event.clientX - previousX;
      previousX = event.clientX;

      globeGroup.rotation.y += delta * 0.005;
      rotationVelocity = delta * 0.0005;
    };

    const onPointerUp = (event) => {
      isDragging = false;

      if (canvas.hasPointerCapture?.(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }

      canvas.style.cursor = "grab";
    };

    canvas.style.cursor = "grab";
    canvas.style.touchAction = "pan-y";

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    // Responsive canvas
    const resizeObserver = new ResizeObserver(() => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;

      if (!newWidth || !newHeight) return;

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(newWidth, newHeight);
    });

    resizeObserver.observe(container);

    // Animation loop
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      if (!isDragging) {
        globeGroup.rotation.y +=
          0.0015 + rotationVelocity;

        rotationVelocity *= 0.96;
      }

      // Moving connection dots
      connectionAnimations.forEach((connection) => {
        const progress =
          (elapsed * 0.13 + connection.offset) % 1;

        const position = connection.curve.getPointAt(
          progress
        );

        connection.movingDot.position.copy(position);
        connection.movingGlow.position.copy(position);

        const secondProgress =
          (progress + 0.45) % 1;

        connection.secondaryDot.position.copy(
          connection.curve.getPointAt(secondProgress)
        );

        const glowScale =
          1 +
          Math.sin(
            elapsed * 6 + connection.offset * 10
          ) * 0.3;

        connection.movingGlow.scale.setScalar(
          glowScale
        );
      });

      // Country pulse animation
      pulseAnimations.forEach(({ ring, node, index }) => {
        const pulse =
          (elapsed * 0.65 + index * 0.16) % 1;

        ring.scale.setScalar(1 + pulse * 1.5);
        ring.material.opacity = 0.8 * (1 - pulse);

        const nodePulse =
          1 + Math.sin(elapsed * 4 + index) * 0.15;

        node.scale.setScalar(nodePulse);
      });

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();

      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);

      scene.traverse((object) => {
        object.geometry?.dispose();

        if (object.material) {
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => {
            if (material.map) material.map.dispose();
            if (material.normalMap) material.normalMap.dispose();
            material.dispose();
          });
        }
      });

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="relative isolate w-full overflow-hidden bg-white">
      {/* Three.js globe canvas */}
      <div
        ref={containerRef}
        className="relative z-10 h-[390px] w-full overflow-hidden sm:h-[500px] lg:h-[580px]"
      />

      {/* Floating information layer */}
      <div className="pointer-events-none absolute inset-0 z-20">
        {/* Top label */}
        <div className="absolute left-1/2 top-3 -translate-x-1/2 sm:top-5">
          <div className="flex items-center gap-2 whitespace-nowrap rounded-full border border-blue-100 bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur-md sm:px-4 sm:py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
            </span>
            <span className="text-[9px] font-bold tracking-[0.18em] text-slate-700 sm:text-[10px]">
              GLOBAL TECHNOLOGY PARTNER
            </span>
          </div>
        </div>

        {/* Left service cards */}
        <div className="absolute left-2 top-[29%] hidden -translate-y-1/2 sm:left-4 sm:block lg:left-8">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2.5 shadow-lg shadow-slate-200/50 backdrop-blur-md lg:px-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
                <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>
              <span className="block text-[11px] font-semibold text-slate-800">Web Development</span>
              <span className="block text-[9px] text-slate-500">Digital experiences</span>
            </span>
          </div>
        </div>

        <div className="absolute bottom-[31%] left-2 hidden sm:left-4 sm:block lg:left-8">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2.5 shadow-lg shadow-slate-200/50 backdrop-blur-md lg:px-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
                <rect x="5" y="3" width="14" height="18" rx="2.5" />
                <path d="M9 7h6M10 17h4" strokeLinecap="round" />
              </svg>
            </span>
            <span>
              <span className="block text-[11px] font-semibold text-slate-800">App Development</span>
              <span className="block text-[9px] text-slate-500">Mobile-first solutions</span>
            </span>
          </div>
        </div>

        {/* Right service cards */}
        <div className="absolute right-2 top-[29%] hidden -translate-y-1/2 sm:right-4 sm:block lg:right-8">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2.5 shadow-lg shadow-slate-200/50 backdrop-blur-md lg:px-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 3 4 7v5c0 5 3.4 7.8 8 9 4.6-1.2 8-4 8-9V7l-8-4Z" strokeLinejoin="round" />
                <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>
              <span className="block text-[11px] font-semibold text-slate-800">Cloud Solutions</span>
              <span className="block text-[9px] text-slate-500">Scalable infrastructure</span>
            </span>
          </div>
        </div>

        <div className="absolute bottom-[31%] right-2 hidden sm:right-4 sm:block lg:right-8">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2.5 shadow-lg shadow-slate-200/50 backdrop-blur-md lg:px-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 19V5M4 19h17M7 15l4-4 3 2 6-7" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 6h4v4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>
              <span className="block text-[11px] font-semibold text-slate-800">Digital Marketing</span>
              <span className="block text-[9px] text-slate-500">Growth without limits</span>
            </span>
          </div>
        </div>

        {/* Small-screen service strip */}
        <div className="absolute bottom-[17%] left-1/2 flex w-[calc(100%-24px)] max-w-[340px] -translate-x-1/2 flex-wrap justify-center gap-1.5 sm:hidden">
          {["Web Development", "App Development", "Cloud Solutions", "Digital Marketing"].map((service) => (
            <span key={service} className="rounded-full border border-slate-200 bg-white/90 px-2.5 py-1 text-[9px] font-medium text-slate-600 shadow-sm backdrop-blur-md">
              {service}
            </span>
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="absolute bottom-3 left-1/2 w-full -translate-x-1/2 px-3 text-center sm:bottom-4">
          <p className="text-[11px] font-semibold tracking-[0.04em] text-slate-700 sm:text-sm">
            One Partner. <span className="text-blue-600">Worldwide Possibilities.</span>
          </p>
          <p className="mt-1 text-[8px] font-medium tracking-[0.16em] text-slate-400 sm:text-[9px]">
            INNOVATION WITHOUT BOUNDARIES
          </p>
        </div>
      </div>
    </div>
  );
}
