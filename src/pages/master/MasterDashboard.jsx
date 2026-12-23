import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  UsersRound,
  FileText,
  MailWarning,
  Plus,
  FilePlus2,
} from "lucide-react";
import { useAuth } from "./_auth";
import { useQuery } from "./_hooks";
import {
  fmtDate,
  idOf,
  Status,
  PageHeader,
  Loading,
  QueryError,
  Empty,
  LinkButton,
  pretty,
  cardClass,
  tableClass,
  iconBtn,
} from "./_ui";
const totalOf = (obj) =>
  Object.values(obj || {}).reduce((a, b) => a + Number(b || 0), 0);
const statuses = [
  "pending",
  "reviewed",
  "shortlisted",
  "interview",
  "selected",
  "rejected",
];
export default function MasterDashboard() {
  const { token, master } = useAuth(),
    dashboard = useQuery("/auth/master/dashboard", token),
    recent = useQuery("/applications?page=1&limit=5", token),
    reduce = useReducedMotion();
  const d = dashboard.data?.data,
    total = d ? totalOf(d.applications) : 0;
  const metrics = [
    ["Active vacancies", d?.activeVacancies, BriefcaseBusiness, "/master/jobs"],
    [
      "Total applications",
      d ? totalOf(d.applications) : null,
      UsersRound,
      "/master/applications",
    ],
    [
      "Published blogs",
      d ? d.blogs?.published || 0 : null,
      FileText,
      "/master/blogs",
    ],
    [
      "Failed greeting emails",
      d?.failedGreetingEmails,
      MailWarning,
      "/master/applications",
    ],
  ];
  return (
    <>
      <PageHeader
        title={"Welcome, " + String(master?.name || "Master").split(" ")[0]}
        description="Monitor hiring activity and website content."
        action={
          <LinkButton to="/master/jobs/new">
            <Plus size={18} /> New vacancy
          </LinkButton>
        }
      />
      <QueryError error={dashboard.error} reload={dashboard.reload} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([label, value, Icon, path], i) => (
          <motion.div
            key={label}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.05 }}
          >
            <Link
              to={path}
              className="group block rounded-[1.5rem] border border-brand-100 bg-white p-5 shadow-sm transition hover:border-brand-400"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon size={22} />
                </span>
                <ArrowUpRight
                  size={19}
                  className="text-slate-400 transition group-hover:text-brand-600"
                />
              </div>
              <strong className="font-heading text-4xl font-extrabold tracking-tight text-brand-950">
                {value ?? "—"}
              </strong>
              <p className="mt-2 text-sm font-medium text-slate-500">{label}</p>
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.3fr_1fr]">
        <section className={cardClass}>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-brand-950">
              Application pipeline
            </h2>
            <span className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">
              {total} total
            </span>
          </div>
          {dashboard.loading && !d ? (
            <Loading />
          ) : (
            <div className="space-y-4">
              {statuses.map((status) => {
                const count = d?.applications?.[status] || 0;
                return (
                  <div
                    key={status}
                    className="grid grid-cols-[90px_1fr_24px] items-center gap-3 text-xs font-medium text-slate-500"
                  >
                    <span>{pretty(status)}</span>
                    <div className="h-2.5 overflow-hidden rounded-full bg-brand-50">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: total ? (count / total) * 100 + "%" : "0%",
                        }}
                        transition={{ duration: reduce ? 0 : 0.65 }}
                        className="h-full rounded-full bg-brand-500"
                      />
                    </div>
                    <strong className="text-right text-brand-950">
                      {count}
                    </strong>
                  </div>
                );
              })}
            </div>
          )}
        </section>
        <section className={cardClass}>
          <h2 className="mb-4 font-heading text-xl font-bold text-brand-950">
            Quick actions
          </h2>
          {[
            [BriefcaseBusiness, "Create vacancy", "/master/jobs/new"],
            [FilePlus2, "Write article", "/master/blogs/new"],
            [UsersRound, "Review applications", "/master/applications"],
          ].map(([Icon, label, path]) => (
            <Link
              key={path}
              to={path}
              className="mb-3 flex items-center gap-3 rounded-2xl border border-brand-100 p-3 transition hover:bg-brand-50"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon size={20} />
              </span>
              <strong className="flex-1 text-sm text-brand-950">{label}</strong>
              <ArrowRight size={17} className="text-brand-500" />
            </Link>
          ))}
        </section>
      </div>
      <section className="mt-5 overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
          <h2 className="font-heading text-xl font-bold text-brand-950">
            Recent applications
          </h2>
          <Link
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-600"
            to="/master/applications"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <QueryError error={recent.error} reload={recent.reload} />
        {recent.loading && !recent.data ? (
          <Loading />
        ) : !recent.data?.data?.length ? (
          <Empty
            title="No applications yet"
            description="New candidate submissions will appear here."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className={tableClass}>
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Vacancy</th>
                  <th>Applied</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {recent.data.data.map((a) => (
                  <tr key={idOf(a)}>
                    <td>
                      <strong className="block">{a.name}</strong>
                      <small className="text-slate-500">{a.email}</small>
                    </td>
                    <td>{a.jobTitle}</td>
                    <td>{fmtDate(a.createdAt)}</td>
                    <td>
                      <Status value={a.status} />
                    </td>
                    <td>
                      <Link
                        aria-label={"View " + a.name}
                        className={iconBtn}
                        to={"/master/applications/" + idOf(a)}
                      >
                        <ArrowRight size={18} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
