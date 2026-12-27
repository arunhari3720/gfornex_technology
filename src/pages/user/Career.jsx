
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  MapPin,
  Clock3,
  UsersRound,
  CalendarDays,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import {
  usePublicQuery,
  withQuery,
  canonical,
  usePageMeta,
  Reveal,
  Eyebrow,
  Loading,
  Empty,
  Pagination,
  pretty,
  dateText,
  inputClass,
  idOf,
} from "./_public";

export default function Career() {
  const [page, setPage] = useState(1);
  const [employmentType, setEmploymentType] = useState("");
  const [departmentInput, setDepartmentInput] = useState("");
  const [department, setDepartment] = useState("");

  const limit = 9;

  const q = usePublicQuery(
    withQuery("/jobs", {
      page,
      limit,
      employmentType,
      department,
    }),
  );

  const jobs = q.data?.data || [];
  const total = q.data?.total || 0;

  const hasFilters = Boolean(employmentType || department);

usePageMeta({
  title: "Technology Jobs & Careers in Madurai",
  description:
    "Explore career opportunities at Gfornex Technologies in Madurai. Discover job openings and apply for roles that match your skills and interests.",
  url: canonical("/careers"),
});

  const clearFilters = () => {
    setEmploymentType("");
    setDepartment("");
    setDepartmentInput("");
    setPage(1);
  };

  return (
    <main className="min-h-screen bg-[#f5f6f8] text-brand-950">
      <section className="relative overflow-hidden border-b border-brand-100 bg-white px-5 pb-8 pt-28 sm:px-8 sm:pb-10 sm:pt-32">
        <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-brand-100/50 blur-[100px]" />

        <div className="container-width relative">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <Eyebrow>
                  Careers at Gfornex Technologies
                </Eyebrow>

                <h1 className="mt-3 font-heading text-3xl font-bold leading-tight tracking-tight text-brand-950 sm:text-4xl lg:text-5xl">
                                    Build your{" "}
                    <span className="text-brand-500">
                      technology career in Madurai.
                    </span> 
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                  Explore career opportunities at Gfornex Technologies
                    in Madurai. Join a collaborative team focused on
                    technology, innovation and professional growth.
                </p>
              </div>

              <div className="flex w-fit shrink-0 items-center gap-3 rounded-xl border border-brand-100 bg-brand-50/60 px-4 py-3">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-white text-brand-600">
                  <BriefcaseBusiness size={21} />
                </span>

                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {hasFilters
                      ? "Matching positions"
                      : "Current openings"}
                  </p>

                  <p className="mt-0.5 font-heading text-2xl font-bold text-brand-950">
                    {q.loading || q.error
                      ? "—"
                      : String(total).padStart(2, "0")}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="open-positions"
        className="scroll-mt-24 px-5 py-8 sm:px-8 sm:py-10"
      >
        <div className="container-width">
          <Reveal>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-brand-950 sm:text-3xl">
               Current{" "}
                    <span className="text-brand-500">
                      Job Openings
                    </span>
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Find a role that matches your skills and interests.
                </p>
              </div>

              <span className="rounded-full border border-brand-100 bg-white px-3 py-1.5 text-xs font-semibold text-brand-700">
                {q.loading
                  ? "Loading..."
                  : q.error
                    ? "Openings unavailable"
                    : `${total} ${
                        total === 1 ? "position" : "positions"
                      } available`}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mb-6 rounded-xl border border-brand-100 bg-white p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-brand-950">
                  <SlidersHorizontal
                    size={16}
                    className="text-brand-500"
                  />
                  Filter opportunities
                </div>

                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="flex items-center gap-1 text-xs font-semibold text-brand-600 transition hover:text-brand-950"
                  >
                    <X size={14} />
                    Clear filters
                  </button>
                )}
              </div>

              <form
                className="grid grid-cols-1 items-end gap-3 sm:grid-cols-[220px_1fr_auto]"
                onSubmit={(e) => {
                  e.preventDefault();
                  setDepartment(departmentInput.trim());
                  setPage(1);
                }}
              >
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-slate-500">
                    Employment type
                  </span>

                  <select
                    className={inputClass + " w-full"}
                    value={employmentType}
                    onChange={(e) => {
                      setEmploymentType(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="">
                      All employment types
                    </option>

                    {[
                      "full-time",
                      "part-time",
                      "internship",
                      "contract",
                      "freelance",
                    ].map((type) => (
                      <option key={type} value={type}>
                        {pretty(type)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-slate-500">
                    Department
                  </span>

                  <input
                    type="text"
                    className={inputClass + " w-full"}
                    placeholder="e.g. Development, Marketing, Design"
                    value={departmentInput}
                    onChange={(e) =>
                      setDepartmentInput(e.target.value)
                    }
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-700"
                >
                  <Search size={16} />
                  Search jobs
                </button>
              </form>
            </div>
          </Reveal>

          {q.loading ? (
            <Loading />
          ) : q.error ? (
            <Empty
              title="Unable to load vacancies"
              description={q.error}
              reload={q.reload}
            />
          ) : jobs.length === 0 ? (
            <Empty
              title={
                hasFilters
                  ? "No matching positions"
                  : "No open positions"
              }
              description={
                hasFilters
                  ? "Try changing your filters to explore other opportunities."
                  : "There aren't any vacancies at the moment. Check back for new opportunities."
              }
              icon={BriefcaseBusiness}
            />
          ) : (
            <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job, i) => (
                <Reveal
                  key={idOf(job)}
                  delay={Math.min(i * 0.05, 0.2)}
                  className="h-full"
                >
                  <article className="group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl sm:p-6">
                    <div className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand-500 transition-transform duration-500 group-hover:scale-x-100" />

                    <div className="flex items-center justify-between gap-3">
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-brand-100 bg-brand-50 text-brand-600 transition-all duration-300 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                        <BriefcaseBusiness
                          size={23}
                          strokeWidth={1.7}
                        />
                      </div>

                      {job.employmentType && (
                        <span className="rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700">
                          {pretty(job.employmentType)}
                        </span>
                      )}
                    </div>

                    <div className="mt-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-500">
                        {job.department ||
                          "Career opportunity"}
                      </p>

                      <h3 className="mt-2 break-words font-heading text-xl font-bold leading-snug text-brand-950">
                        <Link
                          to={"/careers/" + job.slug}
                          className="transition-colors hover:text-brand-600"
                        >
                          {job.title}
                        </Link>
                      </h3>
                    </div>

                    <div className="mt-4 grid gap-3 text-sm text-slate-500">
                      {job.location && (
                        <div className="flex items-center gap-2.5">
                          <MapPin
                            size={16}
                            strokeWidth={1.8}
                            className="shrink-0 text-brand-500"
                          />

                          <span>{job.location}</span>
                        </div>
                      )}

                      {job.workMode && (
                        <div className="flex items-center gap-2.5">
                          <Clock3
                            size={16}
                            strokeWidth={1.8}
                            className="shrink-0 text-brand-500"
                          />

                          <span>
                            {pretty(job.workMode)}
                          </span>
                        </div>
                      )}

                      {job.openings > 0 && (
                        <div className="flex items-center gap-2.5">
                          <UsersRound
                            size={16}
                            strokeWidth={1.8}
                            className="shrink-0 text-brand-500"
                          />

                          <span>
                            {job.openings}{" "}
                            {job.openings === 1
                              ? "opening"
                              : "openings"}
                          </span>
                        </div>
                      )}

                      {job.deadline && (
                        <div className="flex items-center gap-2.5">
                          <CalendarDays
                            size={16}
                            strokeWidth={1.8}
                            className="shrink-0 text-brand-500"
                          />

                          <span>
                            Apply by {dateText(job.deadline)}
                          </span>
                        </div>
                      )}
                    </div>

                    {job.skills?.length > 0 && (
                      <div className="mt-5">
                        <p className="mb-2 text-xs font-semibold text-slate-500">
                          Required skills
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {job.skills
                            .slice(0, 5)
                            .map((skill, index) => (
                              <span
                                key={`${skill}-${index}`}
                                className="break-words rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
                              >
                                {skill}
                              </span>
                            ))}

                          {job.skills.length > 5 && (
                            <span className="rounded-md bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-600">
                              +{job.skills.length - 5} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="mt-auto pt-5">
                      <div className="border-t border-slate-100 pt-4">
                        <Link
                          to={"/careers/" + job.slug}
                          className="flex w-full items-center justify-between rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700 transition-all duration-300 hover:bg-brand-600 hover:text-white"
                        >
                          View role

                          <ArrowUpRight
                            size={18}
                            strokeWidth={1.8}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {!q.loading && !q.error && total > limit && (
            <div className="mt-8">
              <Pagination
                page={page}
                setPage={setPage}
                limit={limit}
                total={total}
                totalPages={q.data?.totalPages}
              />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}