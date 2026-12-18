// import ContactForm from "../components/ContactForm";
// import { PageIntro } from "../components/Shared";

// export default function Contact() {
//   return (
//     <>
//       <PageIntro
//         eyebrow="Start a conversation"
//         title="Let’s discuss your project."
//         description="Tell us what you are planning. We’ll get back to you with questions and suggested next steps."
//       />
//       <ContactForm />
//     </>
//   );
// }
import { useEffect } from "react";
import ContactForm from "../components/ContactForm";
import { PageIntro } from "../components/Shared";

export default function Contact() {
useEffect(() => {
  // Page Title
  document.title =
    "Contact Gfornex Technologies | Web Development & SEO in Madurai";

  // Meta Description
  const setMeta = (name, content) => {
    let tag = document.querySelector(`meta[name="${name}"]`);

    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", name);
      document.head.appendChild(tag);
    }

    tag.setAttribute("content", content);
  };

  // Open Graph Metadata
  const setPropertyMeta = (property, content) => {
    let tag = document.querySelector(
      `meta[property="${property}"]`
    );

    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("property", property);
      document.head.appendChild(tag);
    }

    tag.setAttribute("content", content);
  };

  setMeta(
    "description",
    "Contact Gfornex Technologies, a Madurai-based web development and digital solutions company, for website development, custom software, mobile apps, SEO and digital marketing services."
  );

  // Meta Keywords (Google does not use this tag for ranking)
  setMeta(
    "keywords",
    "contact Gfornex Technologies, web development company Madurai, website development Madurai, software development Madurai, custom web applications, mobile app development, SEO services Madurai, digital marketing agency Madurai"
  );

  // Robots
  setMeta("robots", "index, follow");

  // Open Graph
  setPropertyMeta(
    "og:title",
    "Contact Gfornex Technologies | Web Development in Madurai"
  );

  setPropertyMeta(
    "og:description",
    "Get in touch with Gfornex Technologies for website development, custom software, mobile apps, SEO and digital marketing solutions."
  );

  setPropertyMeta("og:type", "website");

  setPropertyMeta(
    "og:url",
    "https://gfornex.com/contact"
  );

  // Canonical URL
  let canonical = document.querySelector(
    'link[rel="canonical"]'
  );

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }

  canonical.setAttribute(
    "href",
    "https://gfornex.com/contact"
  );
}, []);

  return (
    <>
      <PageIntro
        eyebrow="Start a conversation"
        title="Let’s discuss your project."
        description="Tell us what you are planning. We’ll get back to you with questions and suggested next steps."
      />
      <ContactForm />
    </>
  );
}