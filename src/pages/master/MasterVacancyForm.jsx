import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save } from "lucide-react";
import { useAuth } from "./_auth";
import { useMutation, useQuery } from "./_hooks";
import { adminAPI } from "./_api";
import {
  PageHeader,
  Button,
  LinkButton,
  Field,
  inputClass,
  cardClass,
  Loading,
  QueryError,
  Feedback,
  dateInput,
  pretty,
} from "./_ui";
const initial = {
  title: "",
  slug: "",
  department: "",
  location: "Madurai, Tamil Nadu",
  employmentType: "full-time",
  workMode: "onsite",
  experience: "",
  salary: "",
  openings: "1",
  skills: "",
  description: "",
  responsibilities: "",
  qualifications: "",
  deadline: "",
  status: "draft",
};
export default function MasterVacancyForm() {
  const { id } = useParams(),
    { token } = useAuth(),
    navigate = useNavigate(),
    q = useQuery(id ? "/jobs/admin/" + id : null, token),
    action = useMutation();
  const [form, setForm] = useState(initial);
  useEffect(() => {
    if (!id) {
      setForm(initial);
      return;
    }
    const j = q.data?.data;
    if (j)
      setForm({
        ...initial,
        ...Object.fromEntries(
          Object.keys(initial)
            .filter((k) => j[k] !== undefined && j[k] !== null)
            .map((k) => [k, j[k]]),
        ),
        skills: (j.skills || []).join(", "),
        openings: String(j.openings || 1),
        deadline: dateInput(j.deadline),
      });
  }, [id, q.data]);
  const field = (key) => ({
    className: inputClass,
    value: form[key] ?? "",
    onChange: (e) => setForm((prev) => ({ ...prev, [key]: e.target.value })),
  });
  function save(status) {
    const payload = {
      ...form,
      status,
      openings: Number(form.openings),
      skills: form.skills
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
      deadline: form.deadline || null,
    };
    if (!payload.slug.trim()) delete payload.slug;
    action.run(
      () => adminAPI.saveJob(id, payload, token),
      () => navigate("/master/jobs", { state: { notice: "Vacancy saved." } }),
    );
  }
  return (
    <>
      <PageHeader
        title={id ? "Edit vacancy" : "Create vacancy"}
        description="Set hiring details and choose when the vacancy is published."
        back="/master/jobs"
      />
      <QueryError error={q.error} reload={q.reload} />
      {id && q.loading && !q.data ? (
        <Loading />
      ) : id && !q.data ? null : (
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            save(form.status);
          }}
        >
          <Feedback error={action.error} notice={action.notice} />
          <section className={cardClass}>
            <h2 className="mb-5 font-heading text-xl font-bold text-brand-950">
              Role information
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Job title" required>
                <input
                  {...field("title")}
                  required
                  maxLength={160}
                  placeholder="Frontend Developer"
                />
              </Field>
              <Field label="Department">
                <input
                  {...field("department")}
                  maxLength={120}
                  placeholder="Engineering"
                />
              </Field>
              <Field label="Location" required>
                <input {...field("location")} required maxLength={150} />
              </Field>
              <Field label="Employment type">
                <select {...field("employmentType")}>
                  {[
                    "full-time",
                    "part-time",
                    "internship",
                    "contract",
                    "freelance",
                  ].map((x) => (
                    <option key={x} value={x}>
                      {pretty(x)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Work mode">
                <select {...field("workMode")}>
                  {["onsite", "remote", "hybrid"].map((x) => (
                    <option key={x} value={x}>
                      {pretty(x)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Experience">
                <input
                  {...field("experience")}
                  maxLength={100}
                  placeholder="0–2 years"
                />
              </Field>
              <Field label="Salary">
                <input
                  {...field("salary")}
                  maxLength={100}
                  placeholder="Based on experience"
                />
              </Field>
              <Field label="Number of openings" required>
                <input
                  {...field("openings")}
                  type="number"
                  min="1"
                  max="1000"
                  required
                />
              </Field>
              <Field
                label="Application deadline"
                hint="Optional; dates close at end of day in India."
              >
                <input {...field("deadline")} type="date" />
              </Field>
              <Field
                label="URL slug"
                hint="Leave blank to generate from job title."
              >
                <input
                  {...field("slug")}
                  maxLength={140}
                  placeholder="frontend-developer"
                />
              </Field>
              <Field
                className="sm:col-span-2"
                label="Skills"
                hint="Comma-separated values."
              >
                <input
                  {...field("skills")}
                  placeholder="React, JavaScript, Tailwind CSS"
                />
              </Field>
            </div>
          </section>
          <section className={cardClass}>
            <h2 className="mb-5 font-heading text-xl font-bold text-brand-950">
              Job information
            </h2>
            <div className="space-y-5">
              <Field label="Job description" required>
                <textarea
                  {...field("description")}
                  required
                  maxLength={20000}
                  rows={6}
                  placeholder="Describe the role…"
                />
              </Field>
              <Field label="Responsibilities">
                <textarea
                  {...field("responsibilities")}
                  maxLength={20000}
                  rows={5}
                />
              </Field>
              <Field label="Qualifications">
                <textarea
                  {...field("qualifications")}
                  maxLength={20000}
                  rows={5}
                />
              </Field>
              <Field label="Status">
                <select {...field("status")}>
                  {["draft", "active", "closed", "archived"].map((x) => (
                    <option key={x} value={x}>
                      {pretty(x)}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </section>
          <div className="flex flex-wrap justify-end gap-3">
            <LinkButton variant="secondary" to="/master/jobs">
              Cancel
            </LinkButton>
            <Button type="submit" busy={action.busy}>
              <Save size={18} /> {id ? "Save vacancy" : "Create vacancy"}
            </Button>
          </div>
        </form>
      )}
    </>
  );
}
