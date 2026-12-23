// import { Link } from "react-router-dom";
// import { Brand } from "./Header";

// const footerLinks = [
//   ["About", "/about"],
//   ["Services", "/services"],
//   ["Portfolio", "/portfolio"],
//   ["Contact", "/contact"],
// ];

// export default function Footer() {
//   return (
//     <footer className="bg-brand-950 py-10 text-white">
//       <div className="container-width flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
//         <div>
//           <Brand />
//           <p className="mt-3 text-xs text-brand-200/65">
//             Technology that moves your business forward.
//           </p>
//         </div>

//         <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer navigation">
//           {footerLinks.map(([label, to]) => (
//             <Link key={to} to={to} className="text-xs font-semibold text-brand-100/70 transition hover:text-white">
//               {label}
//             </Link>
//           ))}
//         </nav>

//         <div className="text-xs text-brand-200/65">
//           © {new Date().getFullYear()} Fornex. All rights reserved. Madurai, Tamil Nadu
//         </div>
//       </div>
//     </footer>
//   );
// }

import { Link } from "react-router-dom";
import { Brand } from "./Header";

const footerLinks = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Portfolio", "/portfolio"],
  ["Careers", "/careers"],
  ["Contact", "/contact"],
  ["Blogs", "/blog"],
];

const socialLinks = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/gfornex/",
    icon: "instagram",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61597423020016",
    icon: "facebook",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@GfornexTechnologies",
    icon: "youtube",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/gfornex-technologies",
    icon: "linkedin",
  },
];

function SocialIcon({ type }) {
  const common = "h-5 w-5";

  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" className={common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="18" cy="6" r="1" fill="currentColor" />
      </svg>
    );
  }

  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={common}>
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={common}>
        <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.1 0H13v1.6h.1A4.1 4.1 0 0 1 16.8 8c4 0 4.7 2.6 4.7 5.9V21h-3.8v-6.3c0-1.5 0-3.5-2.1-3.5s-2.4 1.6-2.4 3.4V21H9.4V9Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={common}>
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.7V8.3l6.2 3.7-6.2 3.7Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brand-950 py-12 text-white">
      <div className="container-width">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-sm leading-6 text-brand-200/65">
              Technology that moves your business forward.
              Building smart digital solutions for modern businesses.
            </p>

            <div className="mt-6 flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit our ${social.name}`}
                  title={social.name}
                  className="text-brand-200/65 transition hover:-translate-y-1 hover:text-white"
                >
                  <SocialIcon type={social.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider">
              Quick Links
            </h3>

            <nav className="flex flex-col gap-3">
              {footerLinks.map(([label, to]) => (
                <Link
                  key={to}
                  to={to}
                  className="text-sm text-brand-100/70 transition hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider">
              Contact Us
            </h3>

            <div className="flex flex-col gap-4 text-sm text-brand-200/70">

              <div className="flex items-start gap-3">
                <span className="text-lg">📍</span>
                <p className="leading-6">
                  Rajan Nagar, Thiruppalai,
                  Madurai, Tamil Nadu, India.
                </p>
              </div>
                  <a
                    href="mailto:gfornextechnologies@gmail.com"
                    className="flex items-center gap-3 transition hover:text-white"
                  >
                    <span>✉️</span>
                     gfornextechnologies@gmail.com             
                     </a>
              <a
                href="tel:+917092532613"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <span>📞</span>
                +91 70925 32613
              </a>

              <a
                href="tel:+917397052527"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <span>📞</span>
                +91 73970 52527
              </a>

            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider">
              Our Services
            </h3>

            <div className="flex flex-col gap-3 text-sm text-brand-100/70">
              <span>Web Development</span>
              <span>Mobile App Development</span>
              <span>Digital Marketing</span>
              <span>IT Consulting</span>
            </div>
          </div>

        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-center text-xs text-brand-200/55">
            © {new Date().getFullYear()} Gfornex Technologies.
            All rights reserved. | Madurai, Tamil Nadu
          </p>
        </div>

      </div>
    </footer>
  );
}
