
// import { motion } from "motion/react";
// import DesktopSitePreview from "./DesktopSitePreview";
// import MobileSitePreview from "./MobileSitePreview";

// export default function LaptopPhoneVisual() {
//   return (
//     <div className="relative mx-auto w-full max-w-[820px] px-1 pb-16 pt-5 sm:px-3 sm:pb-20">
//       <div className="pointer-events-none absolute left-1/2 top-1/2 h-[68%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/45 blur-[75px]" />

//       {/* Laptop */}
//       <motion.div
//         animate={{ y: [0, -5, 0] }}
//         transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//         className="relative z-10 mx-auto w-[91%]"
//       >
//         <div className="relative rounded-t-[15px] border-[5px] border-[#20242b] bg-[#171a20] p-[4px] shadow-[0_30px_65px_-28px_rgba(15,23,42,0.55)] sm:rounded-t-[22px] sm:border-[7px] sm:p-[6px]">
//           <span className="absolute left-1/2 top-[-4px] z-20 h-1 w-8 -translate-x-1/2 rounded-b-md bg-[#424852] sm:top-[-5px] sm:h-1.5 sm:w-10" />

//           <div className="relative aspect-[16/10] overflow-hidden rounded-t-[7px] bg-white sm:rounded-t-[11px]">
//             <DesktopSitePreview />
//           </div>
//         </div>

//         <div className="relative mx-auto h-[8px] w-[108%] -translate-x-[3.7%] rounded-b-[70%] bg-gradient-to-b from-[#e5e7eb] via-[#9ca3af] to-[#d1d5db] shadow-[0_10px_16px_-9px_rgba(15,23,42,0.65)] sm:h-[12px]">
//           <span className="absolute left-1/2 top-0 h-[3px] w-[18%] -translate-x-1/2 rounded-b-md bg-[#aeb4bd] sm:h-1" />
//         </div>
//       </motion.div>

//       {/* Phone */}
//       <motion.div
//         animate={{ y: [0, -7, 0] }}
//         transition={{
//           duration: 5,
//           repeat: Infinity,
//           ease: "easeInOut",
//           delay: 0.3,
//         }}
//         className="absolute bottom-0 right-[1%] z-20 w-[24%] min-w-[95px] max-w-[170px] rounded-[22px] border-[4px] border-[#171a20] bg-[#171a20] p-[3px] shadow-[0_25px_48px_-16px_rgba(15,23,42,0.6)] sm:right-[2%] sm:rounded-[29px] sm:border-[5px] sm:p-1"
//       >
//         <div className="relative aspect-[9/19.5] overflow-hidden rounded-[16px] bg-white sm:rounded-[22px]">
//           <span className="absolute left-1/2 top-0 z-20 h-[9px] w-[38%] -translate-x-1/2 rounded-b-lg bg-[#171a20] sm:h-[11px]" />
//           <MobileSitePreview />
//         </div>
//       </motion.div>
//     </div>
//   );
// }
import { motion, useReducedMotion } from "motion/react";
import DesktopSitePreview from "./DesktopSitePreview";
import MobileSitePreview from "./MobileSitePreview";

/* ------------------------------------------------------------------ *
 *  Sizing model
 *  The stage below is a CSS size container (`container-type: inline-size`),
 *  so every dimension written in `cqw` is a fraction of the stage width.
 *  Bezels, radii, stand and shadows keep identical proportions at any
 *  viewport size, with no breakpoint-specific values.
 * ------------------------------------------------------------------ */

/* Keep this at 16 / 10 so DesktopSitePreview keeps the aspect ratio it was
   built for (no cropping, no stretching). Change to "16 / 9" for a
   Studio-Display-style panel if the preview adapts to it. */
const SCREEN_ASPECT = "16 / 10";

/* ---------- Materials ---------- */
const FRAME_METAL = [
  "linear-gradient(90deg, rgba(255,255,255,.18) 0%, rgba(255,255,255,0) 12%, rgba(255,255,255,0) 88%, rgba(255,255,255,.14) 100%)",
  "linear-gradient(180deg, #50545b 0%, #1e2024 30%, #14161a 70%, #2b2e33 100%)",
].join(",");

const SCREEN_GLASS =
  "linear-gradient(115deg, rgba(255,255,255,.13) 0%, rgba(255,255,255,.04) 30%, rgba(255,255,255,0) 52%)";

const BRUSHED_ALUMINIUM =
  "linear-gradient(90deg, #8c9198 0%, #d3d7dc 16%, #f1f3f5 48%, #cdd1d6 80%, #878c93 100%)";

const TITANIUM_FRAME =
  "linear-gradient(135deg, #90949b 0%, #3b3e44 12%, #1b1d21 40%, #2b2e33 62%, #17191d 85%, #787c84 100%)";

/* ---------- Desktop monitor (panel + stand, nothing else) ---------- */
function Monitor() {
  return (
    <div className="flex flex-col items-center">
      {/* PANEL: graphite metal rim -> black glass bezel -> display */}
      <div
        className="relative z-10 w-full"
        style={{
          borderRadius: "1.7cqw",
          padding: "0.2cqw",
          background: FRAME_METAL,
          boxShadow:
            "0 0 0 0.5px rgba(0,0,0,.7), inset 0 0.5px 0 rgba(255,255,255,.35), 0 2.2cqw 3.4cqw -1.8cqw rgba(8,12,24,.45)",
        }}
      >
        <div
          className="relative"
          style={{
            borderRadius: "1.5cqw",
            background: "#040405",
            padding: "1.05cqw 0.85cqw 1.05cqw",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,.04)",
          }}
        >
          {/* webcam */}
          <span
            className="absolute left-1/2 -translate-x-1/2 rounded-full"
            style={{
              top: "0.38cqw",
              width: "0.42cqw",
              height: "0.42cqw",
              background:
                "radial-gradient(circle at 35% 35%, #3a4660 0%, #0c0f16 55%, #000 100%)",
              boxShadow: "0 0 0 0.1cqw #15171c",
            }}
          />

          {/* display */}
          <div
            className="relative overflow-hidden bg-white"
            style={{
              aspectRatio: SCREEN_ASPECT,
              borderRadius: "0.5cqw",
              boxShadow: "0 0 0 1px rgba(0,0,0,.6)",
            }}
          >
            <div className="absolute inset-0 overflow-hidden [&>*]:h-full [&>*]:w-full [&>*]:max-w-full">
              <DesktopSitePreview />
            </div>
            {/* glass reflection + faint top-edge light */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: SCREEN_GLASS }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0"
              style={{
                height: "1px",
                background: "rgba(255,255,255,.35)",
              }}
            />
          </div>
        </div>
      </div>

      {/* STAND NECK: machined aluminium arm, tucked behind the panel */}
      <div
        className="relative z-0 w-[15%]"
        style={{
          marginTop: "-1.2cqw",
          height: "10cqw",
          clipPath: "polygon(7% 0, 93% 0, 100% 100%, 0 100%)",
          background: BRUSHED_ALUMINIUM,
        }}
      >
        {/* shadow cast by the panel */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,.38) 0%, rgba(0,0,0,.08) 28%, rgba(0,0,0,0) 45%, rgba(0,0,0,.14) 100%)",
          }}
        />
      </div>

      {/* BASE: thin flat aluminium foot, top face + front edge */}
      <div className="relative z-[1] w-[32%]" style={{ marginTop: "-0.05cqw" }}>
        <div
          style={{
            height: "1.5cqw",
            clipPath: "polygon(3% 0, 97% 0, 100% 100%, 0 100%)",
            background:
              "linear-gradient(180deg, #9ea3aa 0%, #dfe2e6 45%, #f0f2f4 100%)",
          }}
        />
        <div
          style={{
            height: "0.5cqw",
            borderRadius: "0 0 0.5cqw 0.5cqw",
            background:
              "linear-gradient(180deg, #f4f5f7 0%, #b3b8bf 50%, #8b9097 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,.85)",
          }}
        />
      </div>
    </div>
  );
}

/* ---------- Smartphone ---------- */
const SIDE_BUTTONS = [
  { side: "left", top: "13%", height: "3.2%" }, // action button
  { side: "left", top: "19.5%", height: "6.2%" }, // volume up
  { side: "left", top: "27.5%", height: "6.2%" }, // volume down
  { side: "right", top: "23%", height: "9.5%" }, // power
];

function Phone() {
  return (
    <div className="relative">
      {/* side buttons (rendered first so the frame paints over their inner edge) */}
      {SIDE_BUTTONS.map((b, i) => (
        <span
          key={i}
          className="absolute"
          style={{
            [b.side]: "-1.5%",
            top: b.top,
            height: b.height,
            width: "2.2%",
            borderRadius: b.side === "left" ? "2px 0 0 2px" : "0 2px 2px 0",
            background: `linear-gradient(${
              b.side === "left" ? "90deg" : "270deg"
            }, #5a5e65, #1d1f23)`,
          }}
        />
      ))}

      {/* titanium frame */}
      <div
        className="relative flex aspect-[9/19.5] flex-col p-[2.4%]"
        style={{
          borderRadius: "17% / 7.85%",
          background: TITANIUM_FRAME,
          boxShadow:
            "inset 0 0 0 0.5px rgba(255,255,255,.28), inset 0 0 0 1.5px rgba(0,0,0,.55), 0 2.2cqw 3.6cqw -1.6cqw rgba(8,12,24,.55), 0 0.6cqw 1.2cqw -0.4cqw rgba(8,12,24,.35)",
        }}
      >
        {/* black display bezel */}
        <div
          className="flex flex-1 flex-col bg-black p-[1.7%]"
          style={{ borderRadius: "15.3% / 6.9%" }}
        >
          {/* screen */}
          <div
            className="relative flex-1 overflow-hidden bg-white"
            style={{ borderRadius: "13.9% / 6.1%" }}
          >
            <div className="absolute inset-0 overflow-hidden [&>*]:h-full [&>*]:w-full [&>*]:max-w-full">
              <MobileSitePreview />
            </div>

            {/* dynamic island */}
            <span
              className="absolute left-1/2 z-30 -translate-x-1/2 bg-black"
              style={{
                top: "1.6%",
                width: "31%",
                aspectRatio: "3.4 / 1",
                borderRadius: "999px",
              }}
            >
              <i
                className="absolute rounded-full"
                style={{
                  right: "11%",
                  top: "50%",
                  width: "16%",
                  aspectRatio: "1",
                  transform: "translateY(-50%)",
                  background:
                    "radial-gradient(circle at 35% 35%, #2c3a58, #080a10 60%)",
                }}
              />
            </span>

            {/* glass reflection */}
            <div
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                background:
                  "linear-gradient(125deg, rgba(255,255,255,.14) 0%, rgba(255,255,255,0) 32%)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Composition ---------- */
export default function LaptopPhoneVisual() {
  const reduceMotion = useReducedMotion();

  const float = (distance, duration, delay = 0) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: {
            duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          },
        };

  // Shadows breathe in sync with the object above them.
  const shadowBreath = (duration, delay = 0) =>
    reduceMotion
      ? {}
      : {
          animate: { opacity: [1, 0.86, 1], scaleX: [1, 0.985, 1] },
          transition: {
            duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          },
        };

  return (
    <div className="mx-auto w-full max-w-[860px] overflow-x-clip px-1 pb-6 pt-4 sm:px-3">
      {/* size container: all `cqw` units below resolve against this width */}
      <div className="relative" style={{ containerType: "inline-size" }}>
        <div className="relative" style={{ paddingBottom: "4cqw" }}>
          {/* soft studio glow */}
          <div className="pointer-events-none absolute left-1/2 top-[40%] h-[60%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/40 blur-[75px]" />

          {/* MONITOR: dominant, centered */}
          <div className="relative mx-auto w-[88%]">
            {/* ambient + contact shadows under the foot (static; they only breathe) */}
            <motion.div
              className="pointer-events-none absolute"
              style={{
                left: "22%",
                width: "56%",
                bottom: "-1.8cqw",
                height: "3.2cqw",
                borderRadius: "50%",
                background: "rgba(15,23,42,.22)",
                filter: "blur(1.8cqw)",
              }}
              {...shadowBreath(7)}
            />
            <motion.div
              className="pointer-events-none absolute"
              style={{
                left: "30%",
                width: "40%",
                bottom: "-0.7cqw",
                height: "1.4cqw",
                borderRadius: "50%",
                background: "rgba(10,14,25,.55)",
                filter: "blur(0.6cqw)",
              }}
              {...shadowBreath(7)}
            />

            <motion.div className="relative z-10" {...float(3, 7)}>
              <Monitor />
            </motion.div>
          </div>

          {/* PHONE: in front of the monitor, overlapping its lower-right corner */}
          <div
            className="absolute z-20"
            style={{
              right: "2%",
              bottom: "0.4cqw",
              width: "clamp(88px, 16cqw, 150px)",
            }}
          >
            <motion.div
              className="pointer-events-none absolute"
              style={{
                left: "8%",
                right: "8%",
                bottom: "-0.9cqw",
                height: "1.8cqw",
                borderRadius: "50%",
                background: "rgba(10,14,25,.5)",
                filter: "blur(0.8cqw)",
              }}
              {...shadowBreath(5.5, 0.3)}
            />
            <motion.div className="relative" {...float(4, 5.5, 0.3)}>
              <Phone />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}