import { useState, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  MapPin,
  Clock3,
  UsersRound,
  UploadCloud,
  CheckCircle2,
  LoaderCircle,
  CalendarDays,
} from "lucide-react";
import {
  usePublicQuery,
  publicAPI,
  usePageMeta,
  canonical,
  Reveal,
  Eyebrow,
  Loading,
  Empty,
  Field,
  Feedback,
  inputClass,
  buttonClass,
  pretty,
  dateText,
  idOf,
} from "./_public";
const initial = {
  name: "",
  email: "",
  phoneNo: "",
  experience: "",
  qualification: "",
  coverLetter: "",
};
function ApplyForm({ job }) {
  const [form, setForm] = useState(initial),
    [file, setFile] = useState(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [result, setResult] = useState(null),
    fileRef = useRef(null);
  const field = (k) => ({
    className: inputClass,
    value: form[k],
    onChange: (e) => setForm((v) => ({ ...v, [k]: e.target.value })),
  });
  function selectFile(e) {
    const f = e.target.files?.[0];
    setFile(null);
    if (!f) return;
    if (
      !/\.pdf$/i.test(f.name) ||
      f.size > 5 * 1024 * 1024 ||
      !["application/pdf", "", "application/octet-stream"].includes(f.type)
    ) {
      setError("Please choose a PDF resume no larger than 5 MB.");
      e.target.value = "";
      return;
    }
    setFile(f);
    setError("");
  }
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    if (!file) {
      setError("Please select a PDF resume.");
      return;
    }
    if (
      !/^\+?[\d() .-]+$/.test(form.phoneNo.trim()) ||
      form.phoneNo.replace(/\D/g, "").length < 7
    ) {
      setError("Enter a valid phone number.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const data = new FormData();
      data.append("jobId", idOf(job));
      for (const [key, value] of Object.entries(form))
        data.append(key, value.trim());
      data.append("resume", file);
      setResult(
        await publicAPI("/applications/apply", { method: "POST", body: data }),
      );
      setForm(initial);
      setFile(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  if (result)
    return (
      <div className="rounded-[1.75rem] border border-brand-100 bg-white p-7 text-center shadow-sm">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={34} />
        </span>
        <h2 className="mt-5 font-heading text-2xl font-bold text-brand-950">
          Application received!
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-500">
          Thank you for applying for {job.title}. Our recruitment team will
          review your application.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          {result.greetingEmailSent
            ? "Your confirmation email was sent."
            : "Your submission is saved. Confirmation email delivery is not confirmed yet."}
        </p>
        {result.applicationId && (
          <p className="mt-4 break-all rounded-xl bg-brand-50 p-3 text-xs text-brand-700">
            Reference: {result.applicationId}
          </p>
        )}
        <Link to="/careers" className={buttonClass + " mt-6"}>
          Back to careers
        </Link>
      </div>
    );
  return (
    <section
      id="apply"
      className="scroll-mt-28 rounded-[1.75rem] border border-brand-100 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-heading text-2xl font-bold text-brand-950">
        Apply for this role
      </h2>
      <p className="mb-6 mt-2 text-sm leading-6 text-slate-500">
        Submit your details and resume to the recruitment team.
      </p>
      <Feedback error={error} />
      <form onSubmit={submit} className="space-y-5">
        <Field label="Full name" required>
          <input
            {...field("name")}
            required
            maxLength={120}
            autoComplete="name"
          />
        </Field>
        <Field label="Email address" required>
          <input
            {...field("email")}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
          />
        </Field>
        <Field label="Phone number" required>
          <input
            {...field("phoneNo")}
            type="tel"
            required
            maxLength={30}
            autoComplete="tel"
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Experience">
            <input
              {...field("experience")}
              maxLength={100}
              placeholder="Fresher / 2 years"
            />
          </Field>
          <Field label="Qualification">
            <input {...field("qualification")} maxLength={200} />
          </Field>
        </div>
        <Field label="Cover letter">
          <textarea {...field("coverLetter")} maxLength={5000} rows={4} />
        </Field>
        <Field label="Resume (PDF)" required hint="Only PDF files, up to 5 MB.">
          <span className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed border-brand-300 bg-brand-50/40 p-5 text-center text-sm font-semibold text-brand-700">
            <UploadCloud size={28} />
            <span className="max-w-full break-all">
              {file ? file.name : "Click to upload resume"}
            </span>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,application/pdf"
              className="sr-only"
              onChange={selectFile}
            />
          </span>
        </Field>
        {file && (
          <button
            type="button"
            className="text-xs font-semibold text-brand-600"
            onClick={() => {
              setFile(null);
              if (fileRef.current) fileRef.current.value = "";
            }}
          >
            Remove selected file
          </button>
        )}
        <p className="text-xs leading-6 text-slate-500">
          Your resume is shared with authorized recruitment administrators
          through private storage.
        </p>
        <button
          type="submit"
          disabled={busy}
          className={buttonClass + " w-full"}
        >
          {busy ? (
            <LoaderCircle size={18} className="animate-spin" />
          ) : (
            <ArrowUpRight size={18} />
          )}{" "}
          {busy ? "Submitting…" : "Submit application"}
        </button>
      </form>
    </section>
  );
}
export default function CareerDetails() {
  const { slug } = useParams(),
    q = usePublicQuery("/jobs/" + encodeURIComponent(slug)),
    job = q.data?.data;
  usePageMeta({
    title: job?.title || "Career opportunity",
    description:
      job?.description?.slice(0, 150) ||
      "Explore this career opportunity at Gfornex Technologies.",
    url: canonical("/careers/" + slug),
  });
  return (
    <main className="min-h-screen bg-[#f5f6f8] px-5 pb-20 pt-32 sm:px-8 sm:pt-40">
      <div className="container-width">
        <Link
          to="/careers"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-600"
        >
          <ArrowLeft size={17} /> All careers
        </Link>
        {q.loading ? (
          <Loading />
        ) : q.error || !job ? (
          <Empty
            title="Vacancy unavailable"
            description={q.error || "This vacancy may no longer be open."}
            reload={q.reload}
          />
        ) : (
          <>
            <Reveal>
              <Eyebrow>{job.department || "Career opportunity"}</Eyebrow>
              <h1 className="mt-5 max-w-4xl font-heading text-5xl font-extrabold tracking-[-.055em] text-brand-950 sm:text-7xl">
                {job.title}
              </h1>
              <div className="my-6 flex flex-wrap gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <MapPin size={17} />
                  {job.location}
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 size={17} />
                  {pretty(job.employmentType)} · {pretty(job.workMode)}
                </span>
                {job.openings && (
                  <span className="flex items-center gap-2">
                    <UsersRound size={17} />
                    {job.openings} openings
                  </span>
                )}
                {job.deadline && (
                  <span className="flex items-center gap-2">
                    <CalendarDays size={17} />
                    Deadline {dateText(job.deadline)}
                  </span>
                )}
              </div>
            </Reveal>
            <div className="mt-7 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <section className="rounded-[1.75rem] border border-brand-100 bg-white p-7 sm:p-9">
                <div className="mb-7 flex flex-wrap gap-5 border-b border-brand-100 pb-6">
                  {[
                    ["Experience", job.experience],
                    ["Salary", job.salary],
                    ["Employment", pretty(job.employmentType)],
                  ]
                    .filter(([, v]) => v)
                    .map(([label, value]) => (
                      <div key={label}>
                        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                          {label}
                        </p>
                        <strong className="mt-2 block text-sm text-brand-950">
                          {value}
                        </strong>
                      </div>
                    ))}
                </div>
                {[
                  ["About the role", job.description],
                  ["Responsibilities", job.responsibilities],
                  ["Qualifications", job.qualifications],
                ]
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <div className="mb-8" key={label}>
                      <h2 className="font-heading text-2xl font-bold text-brand-950">
                        {label}
                      </h2>
                      <p className="mt-4 whitespace-pre-wrap break-words text-base leading-8 text-slate-600">
                        {value}
                      </p>
                    </div>
                  ))}
                {job.skills?.length > 0 && (
                  <>
                    <h2 className="font-heading text-2xl font-bold text-brand-950">
                      Skills
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </>
                )}
                <a href="#apply" className={buttonClass + " mt-8"}>
                  Apply now <ArrowUpRight size={18} />
                </a>
              </section>
              <ApplyForm key={idOf(job)} job={job} />
            </div>
          </>
        )}
      </div>
    </main>
  );
}
