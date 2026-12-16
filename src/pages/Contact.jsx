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
    document.title = "Contact Us | GFORNEX Technologies";

    // Meta Description
    const description =
      "Contact GFORNEX Technologies to discuss your website development, web application, SEO, and digital marketing projects.";

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }

    metaDescription.setAttribute("content", description);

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