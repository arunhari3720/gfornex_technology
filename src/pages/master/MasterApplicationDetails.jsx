import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Download, FileText, Mail, Trash2, UserRound } from "lucide-react";
import { useAuth } from "./_auth";
import { useMutation, useQuery } from "./_hooks";
import { adminAPI } from "./_api";
import {
  PageHeader,
  Loading,
  QueryError,
  Feedback,
  Field,
  Button,
  Status,
  ConfirmDialog,
  cardClass,
  inputClass,
  fmtDate,
  pretty,
  saveBlob,
} from "./_ui";
const statuses = [
    "pending",
    "reviewed",
    "shortlisted",
    "interview",
    "selected",
    "rejected",
  ],
  emailStatuses = ["shortlisted", "interview", "selected", "rejected"];
export default function MasterApplicationDetails() {
  const { id } = useParams(),
    { token } = useAuth(),
    navigate = useNavigate(),
    q = useQuery("/applications/" + id, token),
    action = useMutation();
  const item = q.data?.data;
  const [form, setForm] = useState({
      status: "pending",
      notes: "",
      sendEmail: false,
    }),
    [confirm, setConfirm] = useState(false);
  useEffect(() => {
    if (item)
      setForm({
        status: item.status,
        notes: item.notes || "",
        sendEmail: false,
      });
  }, [item]);
  function save(e) {
    e.preventDefault();
    action.run(
      () =>
        adminAPI.updateApplication(
          id,
          {
            ...form,
            sendEmail: form.sendEmail && emailStatuses.includes(form.status),
          },
          token,
        ),
      (res) => {
        setForm((v) => ({ ...v, sendEmail: false }));
        q.reload();
        if (res.data?.statusEmailStatus === "failed")
          action.setError(
            "Status saved, but email delivery failed. Retry by choosing Send status email.",
          );
      },
    );
  }
  async function download() {
    action.run(async () => {
      const blob = await adminAPI.resume(id, token);
      saveBlob(blob, item.resumeFileName || "resume-" + id + ".pdf");
      return { message: "Resume downloaded." };
    });
  }
  function retry() {
    action.run(
      () => adminAPI.retryGreeting(id, token),
      (res) => {
        q.reload();
        if (res.greetingEmailStatus === "failed")
          action.setError(
            "Greeting email could not be sent. Check Brevo configuration.",
          );
      },
    );
  }
  return (
    <>
      <PageHeader
        title={item?.name || "Application details"}
        description={
          item?.jobTitle || "Candidate information and hiring workflow."
        }
        back="/master/applications"
        action={
          item && (
            <Button variant="danger" onClick={() => setConfirm(true)}>
              <Trash2 size={17} /> Delete application
            </Button>
          )
        }
      />
      <QueryError error={q.error} reload={q.reload} />
      <Feedback error={action.error} notice={action.notice} />
      {q.loading && !item ? (
        <Loading />
      ) : !item ? null : (
        <div className="grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
          <section className={cardClass}>
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <UserRound size={23} />
              </span>
              <div>
                <h2 className="font-heading text-xl font-bold text-brand-950">
                  {item.name}
                </h2>
                <p className="text-sm text-slate-500">
                  Applied {fmtDate(item.createdAt)}
                </p>
              </div>
              <div className="ml-auto">
                <Status value={item.status} />
              </div>
            </div>
            <dl className="grid gap-5 border-t border-brand-100 pt-5 sm:grid-cols-2">
              {[
                ["Email", item.email],
                ["Phone", item.phoneNo],
                ["Experience", item.experience],
                ["Qualification", item.qualification],
                ["Vacancy", item.jobTitle],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs font-semibold text-slate-500">
                    {label}
                  </dt>
                  <dd className="mt-1 break-words text-sm font-medium text-brand-950">
                    {value || "—"}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 border-t border-brand-100 pt-5">
              <h3 className="font-heading font-bold text-brand-950">
                Cover letter
              </h3>
              <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
                {item.coverLetter || "No cover letter provided."}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50/40 p-4">
              <FileText size={24} className="text-brand-600" />
              <div className="min-w-0 flex-1">
                <strong className="block truncate text-sm">
                  {item.resumeFileName || "Candidate resume"}
                </strong>
                <small className="text-xs text-slate-500">
                  {item.resumeBytes
                    ? Math.round(item.resumeBytes / 1024) + " KB · PDF"
                    : "Protected document"}
                </small>
              </div>
              <Button
                variant="blue"
                disabled={!item.resumeAvailable || action.busy}
                onClick={download}
              >
                <Download size={16} /> Download PDF
              </Button>
            </div>
          </section>
          <div className="space-y-5">
            <section className={cardClass}>
              <h2 className="mb-5 font-heading text-xl font-bold text-brand-950">
                Update status
              </h2>
              <form className="space-y-5" onSubmit={save}>
                <Field label="Application status">
                  <select
                    className={inputClass}
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value,
                        sendEmail: false,
                      })
                    }
                  >
                    {statuses.map((x) => (
                      <option key={x} value={x}>
                        {pretty(x)}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Internal notes">
                  <textarea
                    className={inputClass}
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    maxLength={5000}
                    rows={5}
                    placeholder="Recruitment team notes…"
                  />
                </Field>
                <label className="flex items-start gap-3 text-sm text-slate-600">
                  <input
                    className="mt-1 accent-brand-600"
                    type="checkbox"
                    disabled={!emailStatuses.includes(form.status)}
                    checked={form.sendEmail}
                    onChange={(e) =>
                      setForm({ ...form, sendEmail: e.target.checked })
                    }
                  />
                  <span>
                    Send candidate a status update email
                    <small className="block text-xs text-slate-500">
                      Available for shortlist, interview, selected and rejected.
                    </small>
                  </span>
                </label>
                <Button type="submit" busy={action.busy} className="w-full">
                  Save status
                </Button>
              </form>
            </section>
            <section className={cardClass}>
              <h2 className="mb-4 flex items-center gap-2 font-heading text-lg font-bold">
                <Mail size={20} className="text-brand-600" /> Email delivery
              </h2>
              <div className="mb-3 flex justify-between gap-3 text-sm">
                <span>Greeting</span>
                <Status value={item.greetingEmailStatus} />
              </div>
              <div className="mb-5 flex justify-between gap-3 text-sm">
                <span>Status update</span>
                <Status value={item.statusEmailStatus} />
              </div>
              {["failed", "pending", "sending"].includes(
                item.greetingEmailStatus,
              ) && (
                <Button variant="secondary" onClick={retry} busy={action.busy}>
                  Retry greeting
                </Button>
              )}
            </section>
          </div>
        </div>
      )}
      {confirm && (
        <ConfirmDialog
          title="Delete application?"
          description="This permanently deletes the candidate application and its Cloudinary resume. This action cannot be undone."
          confirmLabel="Delete application"
          busy={action.busy}
          error={action.error}
          onConfirm={() =>
            action.run(
              () => adminAPI.deleteApplication(id, token),
              () => navigate("/master/applications"),
            )
          }
          onClose={() => setConfirm(false)}
        />
      )}
    </>
  );
}
