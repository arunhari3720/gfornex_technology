import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Pencil,
  Archive,
  ExternalLink,
  RefreshCw,
  UsersRound,
} from "lucide-react";
import { useAuth } from "./_auth";
import { useMutation, useQuery } from "./_hooks";
import { adminAPI, withQuery } from "./_api";
import {
  PageHeader,
  LinkButton,
  Button,
  Status,
  Feedback,
  QueryError,
  Loading,
  Empty,
  Pagination,
  ConfirmDialog,
  idOf,
  pretty,
  fmtDate,
  inputClass,
  tableClass,
  iconBtn,
} from "./_ui";
export default function MasterVacancies() {
  const { token } = useAuth(),
    [status, setStatus] = useState(""),
    [page, setPage] = useState(1),
    [confirm, setConfirm] = useState(null);
  const limit = 10,
    q = useQuery(withQuery("/jobs/admin", { page, limit, status }), token),
    action = useMutation();
  const rows = q.data?.data || [];
  function change(item, next) {
    action.run(() => adminAPI.jobStatus(idOf(item), next, token), q.reload);
  }
  function archive() {
    action.run(
      () => adminAPI.archiveJob(idOf(confirm), token),
      () => {
        setConfirm(null);
        q.reload();
      },
    );
  }
  return (
    <>
      <PageHeader
        title="Vacancies"
        description="Create, publish and manage career opportunities."
        action={
          <LinkButton to="/master/jobs/new">
            <Plus size={18} /> Add vacancy
          </LinkButton>
        }
      />
      <Feedback error={action.error} notice={action.notice} />
      <section className="overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-100 p-5">
          <div className="flex items-center gap-3">
            <label
              className="text-sm font-semibold text-brand-950"
              htmlFor="vacancy-filter"
            >
              Status
            </label>
            <select
              id="vacancy-filter"
              className={inputClass + " w-40"}
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All vacancies</option>
              {["draft", "active", "closed", "archived"].map((s) => (
                <option key={s} value={s}>
                  {pretty(s)}
                </option>
              ))}
            </select>
          </div>
          <Button variant="secondary" onClick={q.reload}>
            <RefreshCw size={16} /> Refresh
          </Button>
        </div>
        <QueryError error={q.error} reload={q.reload} />
        {q.loading ? (
          <Loading />
        ) : !rows.length ? (
          <Empty
            title="No vacancies found"
            description="Create a vacancy or change the status filter."
            action={<LinkButton to="/master/jobs/new">Add vacancy</LinkButton>}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className={tableClass}>
              <thead>
                <tr>
                  <th>Vacancy</th>
                  <th>Employment</th>
                  <th>Openings</th>
                  <th>Deadline</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => (
                  <tr key={idOf(item)}>
                    <td>
                      <strong className="block">{item.title}</strong>
                      <small className="text-slate-500">
                        {item.location}
                        {item.department ? " · " + item.department : ""}
                      </small>
                    </td>
                    <td>
                      {pretty(item.employmentType)}
                      <small className="block text-slate-500">
                        {pretty(item.workMode)}
                      </small>
                    </td>
                    <td>{item.openings ?? 1}</td>
                    <td>{fmtDate(item.deadline)}</td>
                    <td>
                      <Status value={item.status} />
                    </td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <Link
                          to={"/master/jobs/" + idOf(item) + "/edit"}
                          className={iconBtn}
                          title="Edit"
                          aria-label={"Edit " + item.title}
                        >
                          <Pencil size={17} />
                        </Link>
                        <Link
                          to={"/master/applications?jobId=" + idOf(item)}
                          className={iconBtn}
                          title="View applicants"
                          aria-label={"View applicants for " + item.title}
                        >
                          <UsersRound size={17} />
                        </Link>
                        {item.status === "active" && (
                          <Link
                            to={"/careers/" + item.slug}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={iconBtn}
                            title="View vacancy"
                          >
                            <ExternalLink size={17} />
                          </Link>
                        )}
                        {item.status === "active" ? (
                          <Button
                            variant="secondary"
                            disabled={action.busy}
                            onClick={() => change(item, "closed")}
                          >
                            Close
                          </Button>
                        ) : item.status !== "archived" ? (
                          <Button
                            variant="blue"
                            disabled={action.busy}
                            onClick={() => change(item, "active")}
                          >
                            Publish
                          </Button>
                        ) : (
                          <Button
                            variant="secondary"
                            disabled={action.busy}
                            onClick={() => change(item, "draft")}
                          >
                            Restore draft
                          </Button>
                        )}
                        {item.status !== "archived" && (
                          <button
                            className={iconBtn + " text-rose-600"}
                            aria-label={"Archive " + item.title}
                            title="Archive"
                            disabled={action.busy}
                            onClick={() => setConfirm(item)}
                          >
                            <Archive size={18} />
                          </button>
                        )}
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
          limit={limit}
          total={q.data?.total || 0}
          totalPages={q.data?.totalPages}
        />
      </section>
      {confirm && (
        <ConfirmDialog
          title="Archive vacancy?"
          description={
            "“" +
            confirm.title +
            "” will be removed from public careers. Existing candidate applications are retained."
          }
          confirmLabel="Archive vacancy"
          busy={action.busy}
          error={action.error}
          onConfirm={archive}
          onClose={() => setConfirm(null)}
        />
      )}
    </>
  );
}
