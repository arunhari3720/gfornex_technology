// // import FAQ from "../components/FAQ";
// // import { PageIntro } from "../components/Shared";

// // export default function FAQPage() {
// //   return (
// //     <>
// //       <PageIntro
// //         eyebrow="Frequently asked questions"
// //         title="Answers before we get started."
// //         description="A few useful details about timelines, pricing, ownership and ongoing support."
// //       />
// //       <FAQ />
// //     </>
// //   );
// // }
// import { useEffect } from "react";
// import FAQ from "../components/FAQ";
// import { PageIntro } from "../components/Shared";

// export default function FAQPage() {
//   useEffect(() => {
//     // Page Title
//     document.title = "FAQs | GFORNEX Technologies";

//     // Meta Description
//     const description =
//       "Find answers to common questions about GFORNEX Technologies, including website development timelines, pricing, project ownership, and ongoing support.";

//     let metaDescription = document.querySelector(
//       'meta[name="description"]'
//     );

//     if (!metaDescription) {
//       metaDescription = document.createElement("meta");
//       metaDescription.setAttribute("name", "description");
//       document.head.appendChild(metaDescription);
//     }

//     metaDescription.setAttribute("content", description);

//     // Canonical URL
//     let canonical = document.querySelector(
//       'link[rel="canonical"]'
//     );

//     if (!canonical) {
//       canonical = document.createElement("link");
//       canonical.setAttribute("rel", "canonical");
//       document.head.appendChild(canonical);
//     }

//     canonical.setAttribute(
//       "href",
//       "https://gfornex.com/faq"
//     );
//   }, []);

//   return (
//     <>
//       <PageIntro
//         eyebrow="Frequently asked questions"
//         title="Answers before we get started."
//         description="A few useful details about timelines, pricing, ownership and ongoing support."
//       />
//       <FAQ />
//     </>
//   );
// }
import { useEffect } from "react";
import FAQ from "../components/FAQ";
import { PageIntro } from "../components/Shared";

const SEO = {
  title: "Website Development FAQs: Pricing & Timelines | GFORNEX",
  description:
    "Get answers about GFORNEX website development timelines, pricing, project ownership and ongoing support before you start your project.",
  url: "https://gfornex.com/faq",
};

// Creates the tag if it is missing, then sets its attributes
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

export default function FAQPage() {
  useEffect(() => {
    document.title = SEO.title;

    setMeta("name", "description", SEO.description);
    setMeta("name", "robots", "index, follow");
    setHeadTag('link[rel="canonical"]', "link", {
      rel: "canonical",
      href: SEO.url,
    });

    // Open Graph (Facebook, LinkedIn, WhatsApp)
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "GFORNEX Technologies");
    setMeta("property", "og:title", SEO.title);
    setMeta("property", "og:description", SEO.description);
    setMeta("property", "og:url", SEO.url);

    // Twitter / X
    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", SEO.title);
    setMeta("name", "twitter:description", SEO.description);
  }, []);

  return (
    <>
      <PageIntro
        eyebrow="Frequently asked questions"
        title="Website development FAQs."
        description="Answers about project timelines, pricing, ownership and ongoing support, before we get started."
      />
      <FAQ />
    </>
  );
}