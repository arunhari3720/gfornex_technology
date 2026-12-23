import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Download, RefreshCw } from "lucide-react";
import { useAuth } from "./_auth";
import { useQuery, useMutation } from "./_hooks";
import { withQuery, adminAPI } from "./_api";
import {
  PageHeader,
  Button,
  Status,
  Feedback,
  QueryError,
  Loading,
  Empty,
  Pagination,
  idOf,
  fmtDate,
  pretty,
  inputClass,
  tableClass,
  iconBtn,
  saveBlob,
} from "./_ui";
const statuses = [
  "pending",
  "reviewed",
  "shortlisted",
  "interview",
  "selected",
  "rejected",
];
export default function MasterApplications() {
  const { token } = useAuth(),
    [params] = useSearchParams(),
    [status, setStatus] = useState(""),
    [emailInput, setEmailInput] = useState(""),
    [email, setEmail] = useState(""),
    [page, setPage] = useState(1);
  const action = useMutation(),
    limit = 10,
    q = useQuery(
      withQuery("/applications", {
        page,
        limit,
        status,
        email,
        jobId: params.get("jobId") || "",
      }),
      token,
    );
  const rows = q.data?.data || [];
  async function download(item) {
    action.run(async () => {
      const blob = await adminAPI.resume(idOf(item), token);
      saveBlob(blob, item.resumeFileName || "resume-" + idOf(item) + ".pdf");
      return { message: "Resume downloaded." };
    });
  }
  return (
    <>
      <PageHeader
        title="Applications"
        description="Review candidates, update hiring status and download private resumes."
      />
      <Feedback error={action.error} notice={action.notice} />
      <section className="overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-end gap-3 border-b border-brand-100 p-5">
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-500">
            Status
            <select
              className={inputClass + " min-w-40"}
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All statuses</option>
              {statuses.map((x) => (
                <option key={x} value={x}>
                  {pretty(x)}
                </option>
              ))}
            </select>
          </label>
          <form
            className="flex flex-wrap items-end gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setEmail(emailInput.trim());
              setPage(1);
            }}
          >
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-500">
              Candidate email
              <input
                type="email"
                className={inputClass + " min-w-48"}
                placeholder="Exact email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
              />
            </label>
            <Button type="submit" variant="secondary">
              Search
            </Button>
            {email && (
              <Button
                variant="ghost"
                onClick={() => {
                  setEmail("");
                  setEmailInput("");
                  setPage(1);
                }}
              >
                Clear
              </Button>
            )}
          </form>
          <Button className="ml-auto" variant="secondary" onClick={q.reload}>
            <RefreshCw size={16} /> Refresh
          </Button>
        </div>
        <QueryError error={q.error} reload={q.reload} />
        {q.loading ? (
          <Loading />
        ) : !rows.length ? (
          <Empty
            title="No applications found"
            description="Candidate applications matching the filters will appear here."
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
                  <th>Greeting email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => (
                  <tr key={idOf(item)}>
                    <td>
                      <strong className="block">{item.name}</strong>
                      <small className="text-slate-500">{item.email}</small>
                    </td>
                    <td>{item.jobTitle}</td>
                    <td>{fmtDate(item.createdAt)}</td>
                    <td>
                      <Status value={item.status} />
                    </td>
                    <td>
                      <Status value={item.greetingEmailStatus} />
                    </td>
                    <td>
                      <div className="flex gap-1">
                        {item.resumeAvailable && (
                          <button
                            className={iconBtn}
                            aria-label={"Download resume for " + item.name}
                            title="Download resume"
                            disabled={action.busy}
                            onClick={() => download(item)}
                          >
                            <Download size={18} />
                          </button>
                        )}
                        <Link
                          className={iconBtn}
                          aria-label={"View " + item.name}
                          title="Review candidate"
                          to={"/master/applications/" + idOf(item)}
                        >
                          <ArrowRight size={19} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination
          page={page}
          setPage={setPage}
          total={q.data?.total || 0}
          totalPages={q.data?.totalPages}
          limit={limit}
        />
      </section>
    </>
  );
}
