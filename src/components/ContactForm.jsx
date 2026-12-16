// // import { useState } from "react";
// // import { services } from "../data";
// // import { SectionHeading } from "./Shared";

// // export default function ContactForm() {
// //   const [selected, setSelected] = useState([]);
// //   const [form, setForm] = useState({ name: "", email: "", message: "" });
// //   const toggleService = (name) => setSelected((old) => old.includes(name) ? old.filter((x) => x !== name) : [...old, name]);

// //   const submitForm = (e) => {
// //     e.preventDefault();
// //     const body = `Name: ${form.name}\nEmail: ${form.email}\nServices: ${selected.join(", ") || "Not specified"}\n\n${form.message}`;
// //     window.location.href = `mailto:gfornex.official@gmail.com?subject=${encodeURIComponent(`New project enquiry from ${form.name}`)}&body=${encodeURIComponent(body)}`;
// //   };
// //   const field = "mt-2 w-full rounded-xl border border-brand-200 bg-brand-50/60 px-4 py-3 font-normal outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

// //   return (
// //     <section id="contact" className="bg-brand-50/70 py-24 sm:py-28">
// //       <div className="container-width grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
// //         <div>
// //           <SectionHeading eyebrow="Start a conversation" title="Let’s discuss your project." desc="Tell us what you’re planning. We’ll get back to you with questions and suggested next steps." />
// //           <a href="mailto:gfornex.official@gmail.com" className="inline-flex items-center gap-3 text-base font-bold text-brand-700 hover:text-brand-900"><span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-100">✉</span>gfornex.official@gmail.com</a>
// //           <p className="mt-5 text-sm text-slate-500">Madurai, Tamil Nadu, India</p>
// //         </div>
// //         <form onSubmit={submitForm} className="rounded-3xl border border-brand-100 bg-white p-6 shadow-xl shadow-brand-100 sm:p-8">
// //           <div className="grid gap-5 sm:grid-cols-2">
// //             <label className="text-sm font-bold text-brand-900">Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} placeholder="Enter your name" /></label>
// //             <label className="text-sm font-bold text-brand-900">Your email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} placeholder="you@example.com" /></label>
// //           </div>
// //           <div className="mt-6"><p className="mb-3 text-sm font-bold">What do you need?</p><div className="flex flex-wrap gap-2">{services.map((s) => <button type="button" key={s.title} onClick={() => toggleService(s.title)} className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${selected.includes(s.title) ? "border-brand-700 bg-brand-700 text-white" : "border-brand-200 bg-white text-slate-600 hover:border-brand-400 hover:bg-brand-50"}`}>{s.title}</button>)}</div></div>
// //           <label className="mt-6 block text-sm font-bold text-brand-900">Tell us about your project<textarea required rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} resize-y`} placeholder="A little about your idea, goals and timeline..." /></label>
// //           <button type="submit" className="mt-6 inline-flex items-center rounded-full bg-brand-700 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-200 transition hover:bg-brand-800">Send enquiry</button>
// //           <p className="mt-3 text-xs text-slate-400">This opens your default email app with your enquiry prepared.</p>
// //         </form>
// //       </div>
// //     </section>
// //   );
// // }

// import { useState } from "react";
// import { services } from "../data";
// import { SectionHeading } from "./Shared";

// export default function ContactForm() {
//   const [selected, setSelected] = useState([]);
//   const [submitted, setSubmitted] = useState(false);
//   const [errors, setErrors] = useState({});

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const fieldClass =
//     "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     setErrors((prev) => ({
//       ...prev,
//       [name]: "",
//     }));
//   };

//   const toggleService = (service) => {
//     setSelected((prev) =>
//       prev.includes(service)
//         ? prev.filter((item) => item !== service)
//         : [...prev, service]
//     );

//     setErrors((prev) => ({
//       ...prev,
//       services: "",
//     }));
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!form.name.trim()) {
//       newErrors.name = "Please enter your name.";
//     } else if (form.name.trim().length < 2) {
//       newErrors.name = "Name must contain at least 2 characters.";
//     }

//     if (!form.email.trim()) {
//       newErrors.email = "Please enter your email address.";
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
//       newErrors.email = "Please enter a valid email address.";
//     }

//     if (selected.length === 0) {
//       newErrors.services = "Please select at least one service.";
//     }

//     if (!form.message.trim()) {
//       newErrors.message = "Please enter your project details.";
//     } else if (form.message.trim().length < 10) {
//       newErrors.message = "Message must contain at least 10 characters.";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!validateForm()) return;

//     setSubmitted(true);
//   };

//   const resetForm = () => {
//     setForm({ name: "", email: "", message: "" });
//     setSelected([]);
//     setErrors({});
//     setSubmitted(false);
//   };

//   return (
//     <section id="contact" className="bg-slate-50 py-20 sm:py-28">
//       <div className="container-width">

//         <SectionHeading
//           eyebrow="GET IN TOUCH"
//           title="Let's discuss your project."
//           desc="Have an idea or a project in mind? Tell us about it. Our team will get back to you soon."
//         />

//         <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

//           {/* Contact Information */}
//           <div className="rounded-3xl bg-[#101d3a] p-8 text-white sm:p-10">
//             <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
//               Contact Information
//             </p>

//             <h3 className="mt-5 text-3xl font-bold leading-tight">
//               Let's build something great together.
//             </h3>

//             <p className="mt-4 leading-7 text-slate-300">
//               Whether you need a website, custom software or digital
//               marketing, we're ready to help turn your ideas into reality.
//             </p>

//             <div className="mt-10 space-y-7">

//               <div className="flex items-start gap-4">
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
//                   ✉
//                 </div>
//                 <div>
//                   <p className="text-sm text-slate-400">Email us</p>
//                   <a
//                     href="mailto:gfornextechnologies@gmail.com"
//                     className="mt-1 block break-all font-semibold text-white hover:text-blue-300"
//                   >
//                     gfornextechnologies@gmail.com
//                   </a>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4">
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
//                   ☎
//                 </div>
//                 <div>
//                   <p className="text-sm text-slate-400">Call us</p>
//                   <a href="tel:+917092532613" className="mt-1 block font-semibold text-white hover:text-blue-300">
//                     +91 70925 32613
//                   </a>
//                   <a href="tel:+917397052527" className="mt-1 block font-semibold text-white hover:text-blue-300">
//                     +91 73970 52527
//                   </a>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4">
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
//                   📍
//                 </div>
//                 <div>
//                   <p className="text-sm text-slate-400">Our location</p>
//                   <p className="mt-1 font-semibold text-white">
//                     Rajan Nagar, Thiruppalai,
//                     <br />
//                     Madurai, Tamil Nadu, India.
//                   </p>
//                 </div>
//               </div>

//             </div>

//             <div className="mt-12 border-t border-white/15 pt-6">
//               <p className="text-sm text-slate-400">
//                 We are ready to discuss your next big idea.
//               </p>
//             </div>
//           </div>

//           {/* Contact Form */}
//           <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50 sm:p-10">

//             {submitted ? (
//               <div className="flex min-h-[500px] flex-col items-center justify-center text-center">

//                 <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
//                   ✓
//                 </div>

//                 <h3 className="mt-6 text-2xl font-bold text-slate-900">
//                   Enquiry Submitted Successfully!
//                 </h3>

//                 <p className="mt-3 max-w-md leading-7 text-slate-600">
//                   Thank you for reaching out to Gfornex Technologies.
//                   We appreciate your interest. Our team will contact you soon!
//                 </p>

//                 <button
//                   type="button"
//                   onClick={resetForm}
//                   className="mt-8 rounded-full bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800"
//                 >
//                   Send Another Enquiry
//                 </button>

//               </div>
//             ) : (
//               <form onSubmit={handleSubmit} noValidate>

//                 <div className="mb-8">
//                   <h3 className="text-2xl font-bold text-slate-900">
//                     Send us a message
//                   </h3>
//                   <p className="mt-2 text-sm leading-6 text-slate-500">
//                     Fill in the details below and we'll get in touch with you.
//                   </p>
//                 </div>

//                 {/* Name and Email */}
//                 <div className="grid gap-6 sm:grid-cols-2">

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-800">
//                       Your Name <span className="text-red-500">*</span>
//                     </label>
//                     <input
//                       type="text"
//                       name="name"
//                       value={form.name}
//                       onChange={handleChange}
//                       placeholder="Enter your full name"
//                       className={fieldClass}
//                     />
//                     {errors.name && (
//                       <p className="mt-2 text-sm text-red-600">{errors.name}</p>
//                     )}
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-800">
//                       Email Address <span className="text-red-500">*</span>
//                     </label>
//                     <input
//                       type="email"
//                       name="email"
//                       value={form.email}
//                       onChange={handleChange}
//                       placeholder="you@example.com"
//                       className={fieldClass}
//                     />
//                     {errors.email && (
//                       <p className="mt-2 text-sm text-red-600">{errors.email}</p>
//                     )}
//                   </div>

//                 </div>

//                 {/* Services */}
//                 <div className="mt-7">
//                   <label className="block text-sm font-semibold text-slate-800">
//                     What services are you interested in?
//                     <span className="text-red-500"> *</span>
//                   </label>

//                   <p className="mt-1 text-sm text-slate-500">
//                     Select one or more services.
//                   </p>

//                   <div className="mt-4 grid gap-3 sm:grid-cols-2">
//                     {services.map((service, index) => {
//                       const serviceName =
//                         typeof service === "string"
//                           ? service
//                           : service.title;

//                       const active = selected.includes(serviceName);

//                       return (
//                         <button
//                           type="button"
//                           key={index}
//                           onClick={() => toggleService(serviceName)}
//                           className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition ${
//                             active
//                               ? "border-blue-600 bg-blue-50 text-blue-800"
//                               : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50"
//                           }`}
//                         >
//                           <span
//                             className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs ${
//                               active
//                                 ? "border-blue-600 bg-blue-600 text-white"
//                                 : "border-slate-300 bg-white text-transparent"
//                             }`}
//                           >
//                             ✓
//                           </span>
//                           {serviceName}
//                         </button>
//                       );
//                     })}
//                   </div>

//                   {errors.services && (
//                     <p className="mt-2 text-sm text-red-600">
//                       {errors.services}
//                     </p>
//                   )}
//                 </div>

//                 {/* Message */}
//                 <div className="mt-7">
//                   <label className="block text-sm font-semibold text-slate-800">
//                     Tell us about your project
//                     <span className="text-red-500"> *</span>
//                   </label>

//                   <textarea
//                     name="message"
//                     value={form.message}
//                     onChange={handleChange}
//                     rows={5}
//                     placeholder="Describe your project, requirements and goals..."
//                     className={`${fieldClass} resize-y`}
//                   />

//                   {errors.message && (
//                     <p className="mt-2 text-sm text-red-600">
//                       {errors.message}
//                     </p>
//                   )}
//                 </div>

//                 {/* Submit */}
//                 <button
//                   type="submit"
//                   className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-800"
//                 >
//                   Submit Enquiry
//                   <span>→</span>
//                 </button>

//                 <p className="mt-4 text-center text-xs text-slate-400">
//                   * All fields are required.
//                 </p>

//               </form>
//             )}
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }

import { useState } from "react";
import { services } from "../data";
import { SectionHeading } from "./Shared";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ContactForm() {
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [confirmationEmailSent, setConfirmationEmailSent] = useState(true);
  const [apiError, setApiError] = useState("");
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const fieldClass =
    "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setApiError("");
  };

  const toggleService = (service) => {
    setSelected((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );

    setErrors((prev) => ({
      ...prev,
      services: "",
    }));

    setApiError("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (form.name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (selected.length === 0) {
      newErrors.services = "Please select at least one service.";
    }

    if (!form.message.trim()) {
      newErrors.message = "Please enter your project details.";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit enquiry to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || !validateForm()) return;

    setLoading(true);
    setApiError("");

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          services: selected,
          message: form.message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to submit your enquiry. Please try again."
        );
      }

      setConfirmationEmailSent(data.confirmationEmailSent !== false);
      setSubmitted(true);
    } catch (error) {
      console.error("Contact form submission error:", error);

      setApiError(
        error.message ||
          "Something went wrong. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      message: "",
    });

    setSelected([]);
    setErrors({});
    setApiError("");
    setConfirmationEmailSent(true);
    setSubmitted(false);
  };

  return (
    <section id="contact" className="bg-slate-50 py-20 sm:py-28">
      <div className="container-width">

        <SectionHeading
          eyebrow="GET IN TOUCH"
          title="Let's discuss your project."
          desc="Have an idea or a project in mind? Tell us about it. Our team will get back to you soon."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Contact Information */}
          <div className="rounded-3xl bg-[#101d3a] p-8 text-white sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
              Contact Information
            </p>

            <h3 className="mt-5 text-3xl font-bold leading-tight">
              Let's build something great together.
            </h3>

            <p className="mt-4 leading-7 text-slate-300">
              Whether you need a website, custom software or digital
              marketing, we're ready to help turn your ideas into reality.
            </p>

            <div className="mt-10 space-y-7">

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
                  ✉
                </div>

                <div>
                  <p className="text-sm text-slate-400">Email us</p>
                  <a
                    href="mailto:gfornextechnologies@gmail.com"
                    className="mt-1 block break-all font-semibold text-white hover:text-blue-300"
                  >
                    gfornextechnologies@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
                  ☎
                </div>

                <div>
                  <p className="text-sm text-slate-400">Call us</p>

                  <a
                    href="tel:+917092532613"
                    className="mt-1 block font-semibold text-white hover:text-blue-300"
                  >
                    +91 70925 32613
                  </a>

                  <a
                    href="tel:+917397052527"
                    className="mt-1 block font-semibold text-white hover:text-blue-300"
                  >
                    +91 73970 52527
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
                  📍
                </div>

                <div>
                  <p className="text-sm text-slate-400">Our location</p>
                  <p className="mt-1 font-semibold text-white">
                    Rajan Nagar, Thiruppalai,
                    <br />
                    Madurai, Tamil Nadu, India.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-12 border-t border-white/15 pt-6">
              <p className="text-sm text-slate-400">
                We are ready to discuss your next big idea.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50 sm:p-10">

            {submitted ? (
              <div className="flex min-h-[500px] flex-col items-center justify-center text-center">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
                  ✓
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  Enquiry Submitted Successfully!
                </h3>

                <p className="mt-3 max-w-md leading-7 text-slate-600">
                  Thank you for reaching out to Gfornex Technologies.
                  We appreciate your interest. Our team will review your
                  enquiry and get back to you soon!
                </p>

                {confirmationEmailSent ? (
                  <div className="mt-5 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
                    <span>✓</span>
                    A confirmation email has been sent to your inbox.
                  </div>
                ) : (
                  <div className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-700">
                    Your enquiry reached our team, but the confirmation
                    email could not be sent. Please check your email later.
                  </div>
                )}

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-8 rounded-full bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800"
                >
                  Send Another Enquiry
                </button>

              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-900">
                    Send us a message
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Fill in the details below and we'll get in touch with you.
                  </p>
                </div>

                {/* Name and Email */}
                <div className="grid gap-6 sm:grid-cols-2">

                  <div>
                    <label className="block text-sm font-semibold text-slate-800">
                      Your Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      maxLength={100}
                      required
                      className={fieldClass}
                    />

                    {errors.name && (
                      <p className="mt-2 text-sm text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800">
                      Email Address <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      maxLength={254}
                      required
                      className={fieldClass}
                    />

                    {errors.email && (
                      <p className="mt-2 text-sm text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                </div>

                {/* Services */}
                <div className="mt-7">
                  <label className="block text-sm font-semibold text-slate-800">
                    What services are you interested in?
                    <span className="text-red-500"> *</span>
                  </label>

                  <p className="mt-1 text-sm text-slate-500">
                    Select one or more services.
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {services.map((service, index) => {
                      const serviceName =
                        typeof service === "string"
                          ? service
                          : service.title;

                      const active = selected.includes(serviceName);

                      return (
                        <button
                          type="button"
                          key={index}
                          onClick={() => toggleService(serviceName)}
                          aria-pressed={active}
                          className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition ${
                            active
                              ? "border-blue-600 bg-blue-50 text-blue-800"
                              : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50"
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs ${
                              active
                                ? "border-blue-600 bg-blue-600 text-white"
                                : "border-slate-300 bg-white text-transparent"
                            }`}
                          >
                            ✓
                          </span>

                          {serviceName}
                        </button>
                      );
                    })}
                  </div>

                  {errors.services && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.services}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="mt-7">
                  <label className="block text-sm font-semibold text-slate-800">
                    Tell us about your project
                    <span className="text-red-500"> *</span>
                  </label>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    minLength={10}
                    maxLength={5000}
                    required
                    placeholder="Describe your project, requirements and goals..."
                    className={`${fieldClass} resize-y`}
                  />

                  {errors.message && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* API Error */}
                {apiError && (
                  <div
                    role="alert"
                    className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {apiError}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <svg
                        className="h-5 w-5 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                      <span>→</span>
                    </>
                  )}
                </button>

                <p className="mt-4 text-center text-xs text-slate-400">
                  * All fields are required.
                </p>

                <p className="mt-2 text-center text-xs text-slate-400">
                  Your information is used only to respond to your enquiry.
                </p>

              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
