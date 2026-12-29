// // import { motion } from "motion/react";

// // // const LOGO_URL =
// // //   "https://res.cloudinary.com/ypkrlgno/image/upload/v1796132002/fornex-mark-light_1.svg";

// // // export default function App() {
// // //   return (
// // //     <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-brand-900 px-5 py-10 text-center text-white">
// // //       {/* background glows */}
// // //       <motion.div
// // //         className="pointer-events-none absolute -left-32 -top-32 h-[480px] w-[480px] rounded-full bg-brand-700 opacity-40 blur-[120px]"
// // //         animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
// // //         transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
// // //       />
// // //       <motion.div
// // //         className="pointer-events-none absolute -bottom-40 -right-32 h-[480px] w-[480px] rounded-full bg-brand-800 opacity-60 blur-[120px]"
// // //         animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
// // //         transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
// // //       />

// // //       {/* subtle grid */}
// // //       <div
// // //         className="pointer-events-none absolute inset-0 opacity-[0.06]"
// // //         style={{
// // //           backgroundImage:
// // //             "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
// // //           backgroundSize: "48px 48px",
// // //           maskImage:
// // //             "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
// // //           WebkitMaskImage:
// // //             "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
// // //         }}
// // //       />

// // //       {/* content */}
// // //       <motion.main
// // //         initial={{ opacity: 0, y: 24 }}
// // //         animate={{ opacity: 1, y: 0 }}
// // //         transition={{ duration: 0.8, ease: "easeOut" }}
// // //         className="relative z-10 flex max-w-2xl flex-col items-center gap-6"
// // //       >
// // //         <img
// // //           src={LOGO_URL}
// // //           alt="Fornex Technologies"
// // //           className="h-14 w-auto sm:h-16"
// // //         />

// // //         <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/80">
// // //           <span className="relative flex h-2 w-2">
// // //             <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
// // //             <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
// // //           </span>
// // //           Coming Soon
// // //         </span>

// // //         <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
// // //           Something <span className="gradient-text">powerful</span>
// // //           <br />
// // //           is on its way.
// // //         </h1>

// // //         <p className="max-w-lg text-base leading-relaxed text-white/60 sm:text-lg">
// // //           Fornex Technologies is getting ready to launch. Connecting
// // //           Technology. Creating Growth.
// // //         </p>

// // //         <div className="h-1 w-56 overflow-hidden rounded-full bg-white/10">
// // //           <motion.div
// // //             className="h-full w-2/5 rounded-full bg-white/80"
// // //             animate={{ x: ["-100%", "260%"] }}
// // //             transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
// // //           />
// // //         </div>
// // //       </motion.main>

// // //       <footer className="absolute bottom-5 text-xs text-white/40">
// // //         © {new Date().getFullYear()} Fornex Technologies
// // //       </footer>
// // //     </div>
// // //   );
// // // }






// // import { useEffect } from "react";
// // import { Route, Routes, useLocation } from "react-router-dom";
// // import Header from "./components/Header";
// // import Footer from "./components/Footer";
// // import Home from "./pages/Home";
// // import About from "./pages/About";
// // import Services from "./pages/Services";
// // import Process from "./pages/Process";
// // import Portfolio from "./pages/Portfolio";
// // import FAQPage from "./pages/FAQPage";
// // import Contact from "./pages/Contact";
// // import NotFound from "./pages/NotFound";
// // import AIAssistant from "./components/AIAssitant";

// // function ScrollToTop() {
// //   const { pathname } = useLocation();

// //   useEffect(() => {
// //     window.scrollTo(0, 0);
// //   }, [pathname]);

// //   return null;
// // }

// // export default function App() {
// //   return (
// //     <div className="min-h-screen overflow-x-clip bg-white text-brand-900">
// //       <ScrollToTop />
// //       <Header />

// //       <main>
// //         <Routes>
// //           <Route path="/" element={<Home />} />
// //           <Route path="/about" element={<About />} />
// //           <Route path="/services" element={<Services />} />
// //           <Route path="/process" element={<Process />} />
// //           <Route path="/portfolio" element={<Portfolio />} />
// //           <Route path="/faq" element={<FAQPage />} />
// //           <Route path="/contact" element={<Contact />} />
// //           <Route path="*" element={<NotFound />} />
// //         </Routes>
// //       </main>
// //       <AIAssistant />

// //       <Footer />
// //     </div>
// //   );
// // }
// import { useEffect } from "react";
// import {
//   Route,
//   Routes,
//   Outlet,
//   Navigate,
//   useLocation,
// } from "react-router-dom";

// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import AIAssistant from "./components/AIAssitant";

// import Home from "./pages/Home";
// import About from "./pages/About";
// import Services from "./pages/Services";
// import Process from "./pages/Process";
// import Portfolio from "./pages/Portfolio";
// import FAQPage from "./pages/FAQPage";
// import Contact from "./pages/Contact";
// import NotFound from "./pages/NotFound";

// import Career from "./pages/user/Career";
// import CareerDetails from "./pages/user/CareerDetails";
// import Blog from "./pages/user/Blog";
// import BlogDetails from "./pages/user/BlogDetails";

// import MasterRoutes from "./pages/master/MasterRoutes";

// function ScrollToTop() {
//   const { pathname } = useLocation();

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [pathname]);

//   return null;
// }

// function PublicLayout() {
//   return (
//     <>
//       <Header />

//       <main>
//         <Outlet />
//       </main>

//       <AIAssistant />

//       <Footer />
//     </>
//   );
// }

// export default function App() {
//   return (
//     <div className="min-h-screen overflow-x-clip bg-white text-brand-900">
//       <ScrollToTop />

//       <Routes>
//         <Route element={<PublicLayout />}>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/services" element={<Services />} />
//           <Route path="/process" element={<Process />} />
//           <Route path="/portfolio" element={<Portfolio />} />
//           <Route path="/faq" element={<FAQPage />} />
//           <Route path="/contact" element={<Contact />} />

//           <Route path="/careers" element={<Career />} />
//           <Route path="/careers/:slug" element={<CareerDetails />} />

//           <Route path="/blog" element={<Blog />} />
//           <Route path="/blog/:slug" element={<BlogDetails />} />

//           <Route
//             path="/career"
//             element={<Navigate to="/careers" replace />}
//           />

//           <Route path="*" element={<NotFound />} />
//         </Route>

//         <Route path="/master/*" element={<MasterRoutes />} />
//       </Routes>
//     </div>
//   );
// }
import { useEffect } from "react";
import {
  Route,
  Routes,
  Outlet,
  Navigate,
  useLocation,
} from "react-router-dom";

import { ConfigProvider, theme } from "antd";

import Header from "./components/Header";
import Footer from "./components/Footer";
import AIAssistant from "./components/AIAssitant";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Process from "./pages/Process";
import Portfolio from "./pages/Portfolio";
import FAQPage from "./pages/FAQPage";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import WebDevelopment from "./pages/services/WebDevelopment";
import DigitalMarketing from "./pages/services/DigitalMarketing";
import SEO from "./pages/services/SEO";
import MobileAppDevelopment from "./pages/services/MobileAppDevelopment";
import CustomSoftware from "./pages/services/CustomSoftware";
import EcommerceDevelopment from "./pages/services/EcommerceDevelopment";
import GoogleBusinessProfile from "./pages/services/GoogleBusinessProfile";
import UIUXDesign from "./pages/services/UIUXDesign";

import Career from "./pages/user/Career";
import CareerDetails from "./pages/user/CareerDetails";
import Blog from "./pages/user/Blog";
import BlogDetails from "./pages/user/BlogDetails";

import MasterRoutes from "./pages/master/MasterRoutes";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function PublicLayout() {
  return (
    <>
      <Header />

      <main>
        <Outlet />
      </main>

      <AIAssistant />

      <Footer />
    </>
  );
}

function ServiceThemeLayout() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: "#67ddfa",
          colorText: "#f2f7ff",
          colorBgContainer: "#101e30",
          colorBorder: "#293a4d",
          borderRadius: 9,
          fontFamily: "inherit",
        },
        components: {
          Button: {
            primaryColor: "#07111f",
          },
          Collapse: {
            headerBg: "#101e30",
            contentBg: "#101e30",
          },
        },
      }}
    >
      <Outlet />
    </ConfigProvider>
  );
}

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-brand-900">
      <ScrollToTop />

      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/process" element={<Process />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<Contact />} />

          <Route
            path="/services"
            element={<ServiceThemeLayout />}
          >
            <Route
              path="web-development"
              element={<WebDevelopment />}
            />

            <Route
              path="digital-marketing"
              element={<DigitalMarketing />}
            />

            <Route
              path="seo"
              element={<SEO />}
            />

            <Route
              path="mobile-app-development"
              element={<MobileAppDevelopment />}
            />

            <Route
              path="custom-software"
              element={<CustomSoftware />}
            />

            <Route
              path="ecommerce-development"
              element={<EcommerceDevelopment />}
            />

            <Route
              path="google-business-profile"
              element={<GoogleBusinessProfile />}
            />

            <Route
              path="ui-ux-design"
              element={<UIUXDesign />}
            />
          </Route>

          <Route path="/careers" element={<Career />} />

          <Route
            path="/careers/:slug"
            element={<CareerDetails />}
          />

          <Route path="/blog" element={<Blog />} />

          <Route
            path="/blog/:slug"
            element={<BlogDetails />}
          />

          <Route
            path="/career"
            element={<Navigate to="/careers" replace />}
          />

          <Route path="*" element={<NotFound />} />
        </Route>

        <Route
          path="/master/*"
          element={<MasterRoutes />}
        />
      </Routes>
    </div>
  );
}