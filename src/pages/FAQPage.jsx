// import FAQ from "../components/FAQ";
// import { PageIntro } from "../components/Shared";

// export default function FAQPage() {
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

export default function FAQPage() {
  useEffect(() => {
    // Page Title
    document.title = "FAQs | GFORNEX Technologies";

    // Meta Description
    const description =
      "Find answers to common questions about GFORNEX Technologies, including website development timelines, pricing, project ownership, and ongoing support.";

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
      "https://gfornex.com/faq"
    );
  }, []);

  return (
    <>
      <PageIntro
        eyebrow="Frequently asked questions"
        title="Answers before we get started."
        description="A few useful details about timelines, pricing, ownership and ongoing support."
      />
      <FAQ />
    </>
  );
}