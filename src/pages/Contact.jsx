// // // import ContactForm from "../components/ContactForm";
// // // import { PageIntro } from "../components/Shared";

// // // export default function Contact() {
// // //   return (
// // //     <>
// // //       <PageIntro
// // //         eyebrow="Start a conversation"
// // //         title="Let’s discuss your project."
// // //         description="Tell us what you are planning. We’ll get back to you with questions and suggested next steps."
// // //       />
// // //       <ContactForm />
// // //     </>
// // //   );
// // // }
// // import { useEffect } from "react";
// // import ContactForm from "../components/ContactForm";
// // import { PageIntro } from "../components/Shared";

// // export default function Contact() {
// // useEffect(() => {
// //   // Page Title
// //   document.title =
// //     "Contact Gfornex Technologies | Web Development & SEO in Madurai";

// //   // Meta Description
// //   const setMeta = (name, content) => {
// //     let tag = document.querySelector(`meta[name="${name}"]`);

// //     if (!tag) {
// //       tag = document.createElement("meta");
// //       tag.setAttribute("name", name);
// //       document.head.appendChild(tag);
// //     }

// //     tag.setAttribute("content", content);
// //   };

// //   // Open Graph Metadata
// //   const setPropertyMeta = (property, content) => {
// //     let tag = document.querySelector(
// //       `meta[property="${property}"]`
// //     );

// //     if (!tag) {
// //       tag = document.createElement("meta");
// //       tag.setAttribute("property", property);
// //       document.head.appendChild(tag);
// //     }

// //     tag.setAttribute("content", content);
// //   };

// //   setMeta(
// //     "description",
// //     "Contact Gfornex Technologies, a Madurai-based web development and digital solutions company, for website development, custom software, mobile apps, SEO and digital marketing services."
// //   );

// //   // Meta Keywords (Google does not use this tag for ranking)
// //   setMeta(
// //     "keywords",
// //     "contact Gfornex Technologies, web development company Madurai, website development Madurai, software development Madurai, custom web applications, mobile app development, SEO services Madurai, digital marketing agency Madurai"
// //   );

// //   // Robots
// //   setMeta("robots", "index, follow");

// //   // Open Graph
// //   setPropertyMeta(
// //     "og:title",
// //     "Contact Gfornex Technologies | Web Development in Madurai"
// //   );

// //   setPropertyMeta(
// //     "og:description",
// //     "Get in touch with Gfornex Technologies for website development, custom software, mobile apps, SEO and digital marketing solutions."
// //   );

// //   setPropertyMeta("og:type", "website");

// //   setPropertyMeta(
// //     "og:url",
// //     "https://gfornex.com/contact"
// //   );

// //   // Canonical URL
// //   let canonical = document.querySelector(
// //     'link[rel="canonical"]'
// //   );

// //   if (!canonical) {
// //     canonical = document.createElement("link");
// //     canonical.setAttribute("rel", "canonical");
// //     document.head.appendChild(canonical);
// //   }

// //   canonical.setAttribute(
// //     "href",
// //     "https://gfornex.com/contact"
// //   );
// // }, []);

// //   return (
// //     <>
// //       <PageIntro
// //         eyebrow="Start a conversation"
// //         title="Let’s discuss your project."
// //         description="Tell us what you are planning. We’ll get back to you with questions and suggested next steps."
// //       />
// //       <ContactForm />
// //     </>
// //   );
// // }

// import { useEffect } from "react";
// import ContactForm from "../components/ContactForm";
// import { PageIntro } from "../components/Shared";

// const SEO = {
//   title: "Contact Gfornex Technologies | Web Development & SEO in Madurai",
//   description:
//     "Contact Gfornex Technologies in Madurai for website development, custom software, mobile apps, SEO and digital marketing services.",
//   url: "https://gfornex.com/contact",
// };

// const GOOGLE_PROFILE_URL = "https://share.google/bjjkaGy2rPHwIA286";

// // Better: replace with the src from Google Maps > Share > Embed a map
// const MAP_EMBED_URL =
//   "https://www.google.com/maps?q=Gfornex+Technologies+Madurai&output=embed";

// function setHeadTag(selector, tagName, attributes) {
//   let element = document.head.querySelector(selector);

//   if (!element) {
//     element = document.createElement(tagName);
//     document.head.appendChild(element);
//   }

//   Object.entries(attributes).forEach(([key, value]) => {
//     element.setAttribute(key, value);
//   });
// }

// const setMeta = (attr, key, content) =>
//   setHeadTag(`meta[${attr}="${key}"]`, "meta", { [attr]: key, content });

// function GoogleBusinessProfile() {
//   return (
//     <section
//       aria-labelledby="google-profile-heading"
//       style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 20px" }}
//     >
//       <h2 id="google-profile-heading">Find us on Google</h2>
//       <p>
//         Gfornex Technologies, Madurai. See our business profile, hours and
//         reviews on Google.
//       </p>

//       <iframe
//         title="Gfornex Technologies on Google Maps"
//         src={MAP_EMBED_URL}
//         width="100%"
//         height="360"
//         style={{ border: 0, borderRadius: 12 }}
//         loading="lazy"
//         referrerPolicy="no-referrer-when-downgrade"
//         allowFullScreen
//       />

//       <p>
//         <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer">
//           View our Google Business Profile
//         </a>
//       </p>
//     </section>
//   );
// }

// export default function Contact() {
//   useEffect(() => {
//     document.title = SEO.title;

//     setMeta("name", "description", SEO.description);
//     setMeta("name", "robots", "index, follow");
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

//     // Local business structured data
//     const schema = document.createElement("script");
//     schema.type = "application/ld+json";
//     schema.textContent = JSON.stringify({
//       "@context": "https://schema.org",
//       "@type": "ProfessionalService",
//       name: "Gfornex Technologies",
//       url: "https://gfornex.com/",
//       areaServed: "Madurai",
//       sameAs: [GOOGLE_PROFILE_URL],
//     });
//     document.head.appendChild(schema);

//     return () => schema.remove();
//   }, []);

//   return (
//     <>
//       <PageIntro
//         eyebrow="Start a conversation"
//         title="Let’s discuss your project."
//         description="Tell us what you are planning. We’ll get back to you with questions and suggested next steps."
//       />
//       <ContactForm />
//       <GoogleBusinessProfile />
//     </>
//   );
// }
import { useEffect } from "react";
import ContactForm from "../components/ContactForm";
import { PageIntro } from "../components/Shared";

const SEO = {
  title: "Contact Gfornex Technologies | Web Development & SEO in Madurai",
  description:
    "Contact Gfornex Technologies in Madurai for website development, custom software, mobile apps, SEO and digital marketing services.",
  url: "https://gfornex.com/contact",
};

const GOOGLE_PROFILE_URL = "https://share.google/bjjkaGy2rPHwIA286";

// Card photo: put your banner in /public and set e.g. "/google-profile.jpg"
const PHOTO_URL = "https://res.cloudinary.com/t8rmmuib/image/upload/v1796910512/fornex-logo-original-colours-transparent.png";

// Copied from the Google profile. Update these when Google changes.
const PROFILE = {
  name: "Gfornex Technologies",
  category: "Software company",
  area: "Madurai",
  rating: "5.0",
  reviews: "1 Google review",
};

// Mon-Fri, 10 AM to 5 PM, India time
function getHoursStatus() {
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
  );
  const day = now.getDay();
  const hour = now.getHours();
  const weekday = day >= 1 && day <= 5;

  if (weekday && hour >= 10 && hour < 17) {
    return { open: true, note: "Closes 5 PM" };
  }
  if (weekday && hour < 10) return { open: false, note: "Opens 10 AM" };

  const next = day >= 1 && day <= 4
    ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri"][day + 1]
    : "Mon";
  return { open: false, note: `Opens 10 AM ${next}` };
}

function setHeadTag(selector, tagName, attributes) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement(tagName);
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

const setMeta = (attr, key, content) =>
  setHeadTag(`meta[${attr}="${key}"]`, "meta", { [attr]: key, content });

const buttonStyle = {
  padding: "10px 20px",
  border: "1px solid #dadce0",
  borderRadius: 999,
  color: "#1a0dab",
  textDecoration: "none",
};

function GoogleBusinessProfile() {
  const hours = getHoursStatus();

  return (
    <section aria-label="Google Business Profile" style={{ padding: "48px 20px" }}>
      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          background: "#fff",
          color: "#202124",
          border: "1px solid #dadce0",
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        {PHOTO_URL && (
          <img
            src={PHOTO_URL}
            alt="Gfornex Technologies software services"
            loading="lazy"
            style={{ display: "block", width: "100%", height: 140, objectFit: "contain" }}
          />
        )}

        <div style={{ padding: 24 }}>
          <h2 style={{ margin: 0, color: "#202124" }}>{PROFILE.name}</h2>
          <p style={{ margin: "8px 0 0" }}>
            {PROFILE.rating}{" "}
            <span aria-hidden="true" style={{ color: "#fbbc04" }}>★★★★★</span>{" "}
            <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#1a0dab" }}>
              {PROFILE.reviews}
            </a>
          </p>
          <p style={{ margin: "4px 0", color: "#5f6368" }}>
            {PROFILE.category} in {PROFILE.area}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, margin: "16px 0" }}>
            <a href="https://gfornex.com/" style={buttonStyle}>Website</a>
            <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" style={buttonStyle}>
              View on Google
            </a>
          </div>

          <p style={{ margin: 0, paddingTop: 16, borderTop: "1px solid #dadce0" }}>
            <strong>Hours: </strong>
            <span style={{ color: hours.open ? "#188038" : "#d93025" }}>
              {hours.open ? "Open" : "Closed"}
            </span>
            {" · "}{hours.note}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  useEffect(() => {
    document.title = SEO.title;

    setMeta("name", "description", SEO.description);
    setMeta("name", "robots", "index, follow");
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

    // Local business structured data
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Gfornex Technologies",
      url: "https://gfornex.com/",
      areaServed: "Madurai",
      sameAs: [GOOGLE_PROFILE_URL],
    });
    document.head.appendChild(schema);

    return () => schema.remove();
  }, []);

  return (
    <>
      <PageIntro
        eyebrow="Start a conversation"
        title="Let’s discuss your project."
        description="Tell us what you are planning. We’ll get back to you with questions and suggested next steps."
      />
      <ContactForm />
      <GoogleBusinessProfile />
    </>
  );
}