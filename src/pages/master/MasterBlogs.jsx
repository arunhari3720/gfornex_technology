import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  FileText,
  RefreshCw,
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
  fmtDate,
  inputClass,
  iconBtn,
  tableClass,
} from "./_ui";
export default function MasterBlogs() {
  const { token } = useAuth(),
    [status, setStatus] = useState(""),
    [page, setPage] = useState(1),
    [confirm, setConfirm] = useState(null),
    action = useMutation(),
    limit = 10,
    q = useQuery(withQuery("/blogs/admin", { page, limit, status }), token);
  const rows = q.data?.data || [];
  return (
    <>
      <PageHeader
        title="Blog posts"
        description="Create articles, upload cover images and manage publication."
        action={
          <LinkButton to="/master/blogs/new">
            <Plus size={18} /> Create blog
          </LinkButton>
        }
      />
      <Feedback error={action.error} notice={action.notice} />
      <section className="overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-brand-100 p-5">
          <label className="flex items-center gap-3 text-sm font-semibold text-brand-950">
            Status
            <select
              className={inputClass + " w-36"}
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All blogs</option>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </label>
          <Button variant="secondary" onClick={q.reload}>
            <RefreshCw size={16} /> Refresh
          </Button>
        </div>
        <QueryError error={q.error} reload={q.reload} />
        {q.loading ? (
          <Loading />
        ) : !rows.length ? (
          <Empty
            title="No blog posts yet"
            action={<LinkButton to="/master/blogs/new">Write blog</LinkButton>}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className={tableClass}>
              <thead>
                <tr>
                  <th>Article</th>
                  <th>Category</th>
                  <th>Published</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => (
                  <tr key={idOf(item)}>
                    <td>
                      <div className="flex min-w-[200px] items-center gap-3">
                        <div className="grid h-12 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-brand-50 text-brand-500">
                          {item.coverImage?.url ? (
                            <img
                              src={item.coverImage.url}
                              alt={item.coverImage.alt || ""}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <FileText size={22} />
                          )}
                        </div>
                        <div>
                          <strong className="block max-w-xs">
                            {item.title}
                          </strong>
                          <small className="text-slate-500">
                            {item.author}
                          </small>
                        </div>
                      </div>
                    </td>
                    <td>{item.category || "—"}</td>
                    <td>{fmtDate(item.publishedAt)}</td>
                    <td>
                      <Status value={item.status} />
                    </td>
                    <td>
                      <div className="flex gap-1.5">
                        <Link
                          to={"/master/blogs/" + idOf(item) + "/edit"}
                          className={iconBtn}
                          aria-label={"Edit " + item.title}
                          title="Edit"
                        >
                          <Pencil size={18} />
                        </Link>
                        {item.status === "published" && (
                          <Link
                            to={"/blog/" + item.slug}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={iconBtn}
                            title="View published blog"
                          >
                            <ExternalLink size={17} />
                          </Link>
                        )}
                        <Button
                          variant={
                            item.status === "published" ? "secondary" : "blue"
                          }
                          disabled={action.busy}
                          onClick={() =>
                            action.run(
                              () =>
                                adminAPI.blogStatus(
                                  idOf(item),
                                  item.status === "published"
                                    ? "draft"
                                    : "published",
                                  token,
                                ),
                              q.reload,
                            )
                          }
                        >
                          {item.status === "published"
                            ? "Unpublish"
                            : "Publish"}
                        </Button>
                        <button
                          className={iconBtn + " text-rose-600"}
                          aria-label={"Delete " + item.title}
                          disabled={action.busy}
                          onClick={() => setConfirm(item)}
                        >
                          <Trash2 size={18} />
                        </button>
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
          title="Delete blog?"
          description={
            "“" +
            confirm.title +
            "” and its cover asset will be deleted. This action cannot be undone."
          }
          confirmLabel="Delete blog"
          busy={action.busy}
          error={action.error}
          onConfirm={() =>
            action.run(
              () => adminAPI.deleteBlog(idOf(confirm), token),
              (res) => {
                setConfirm(null);
                q.reload();
                if (res.mediaCleanupPending)
                  action.setError(
                    "Blog deleted, but Cloudinary cleanup needs attention.",
                  );
              },
            )
          }
          onClose={() => setConfirm(null)}
        />
      )}
    </>
  );
}
