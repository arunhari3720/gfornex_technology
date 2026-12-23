import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ImagePlus,
  Save,
  Bold,
  Italic,
  List,
  Heading2,
  Eye,
  Pencil,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useAuth } from "./_auth";
import { useMutation, useQuery } from "./_hooks";
import { adminAPI } from "./_api";
import {
  PageHeader,
  Button,
  LinkButton,
  Field,
  Feedback,
  Loading,
  QueryError,
  inputClass,
  cardClass,
  iconBtn,
} from "./_ui";
const initial = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  category: "General",
  tags: "",
  author: "",
  seoTitle: "",
  metaDescription: "",
  canonicalUrl: "",
  coverAlt: "",
  status: "draft",
};
const previewClass =
  "space-y-4 break-words text-sm leading-7 text-slate-600 [&_h1]:font-heading [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-brand-950 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brand-950 [&_h3]:font-bold [&_h3]:text-brand-950 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-brand-600 [&_a]:underline [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-brand-950 [&_pre]:p-4 [&_pre]:text-white [&_img]:rounded-xl [&_table]:w-full [&_td]:border [&_td]:border-brand-100 [&_td]:p-2 [&_th]:border [&_th]:border-brand-100 [&_th]:p-2";
export default function MasterBlogForm() {
  const { id } = useParams(),
    { token, master } = useAuth(),
    navigate = useNavigate(),
    q = useQuery(id ? "/blogs/admin/" + id : null, token),
    action = useMutation();
  const [form, setForm] = useState({ ...initial, author: master?.name || "" }),
    [file, setFile] = useState(null),
    [existing, setExisting] = useState(""),
    [removeCover, setRemoveCover] = useState(false),
    [preview, setPreview] = useState(""),
    [mode, setMode] = useState("write");
  const textarea = useRef(null),
    fileInput = useRef(null);
  useEffect(() => {
    const blog = q.data?.data;
    if (id && blog) {
      setForm({
        ...initial,
        ...Object.fromEntries(
          Object.keys(initial)
            .filter((k) => blog[k] !== undefined && blog[k] !== null)
            .map((k) => [k, blog[k]]),
        ),
        tags: (blog.tags || []).join(", "),
        coverAlt: blog.coverImage?.alt || "",
      });
      setExisting(blog.coverImage?.url || "");
      setFile(null);
      setRemoveCover(false);
    } else if (!id) {
      setForm({ ...initial, author: master?.name || "" });
      setFile(null);
      setExisting("");
      setRemoveCover(false);
    }
  }, [id, q.data, master?.name]);
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const field = (key) => ({
    className: inputClass,
    value: form[key] ?? "",
    onChange: (e) => setForm((prev) => ({ ...prev, [key]: e.target.value })),
  });
  function selectFile(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(f.type) ||
      f.size > 5 * 1024 * 1024
    ) {
      action.setError("Choose a JPEG, PNG or WebP image up to 5 MB.");
      e.target.value = "";
      return;
    }
    action.setError("");
    setFile(f);
    setRemoveCover(false);
  }
  function clearCover() {
    setFile(null);
    if (existing) setRemoveCover(true);
    if (fileInput.current) fileInput.current.value = "";
  }
  function format(before, after = "") {
    const el = textarea.current;
    if (!el) {
      setMode("write");
      return;
    }
    const start = el.selectionStart,
      end = el.selectionEnd,
      selected = form.content.slice(start, end) || "Text";
    setForm((v) => ({
      ...v,
      content:
        v.content.slice(0, start) +
        before +
        selected +
        after +
        v.content.slice(end),
    }));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(
        start + before.length,
        start + before.length + selected.length,
      );
    });
  }
  function submit(e) {
    e.preventDefault();
    if (!form.content.trim()) {
      action.setError("Blog content is required.");
      return;
    }
    const payload = {
      ...form,
      tags: form.tags
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
      removeCoverImage: removeCover,
    };
    if (!payload.slug.trim()) delete payload.slug;
    let body = payload;
    if (file) {
      body = new FormData();
      for (const [key, value] of Object.entries(payload))
        body.append(
          key,
          Array.isArray(value) ? JSON.stringify(value) : String(value),
        );
      body.append("coverImage", file);
    }
    action.run(
      () => adminAPI.saveBlog(id, body, token),
      (res) =>
        navigate("/master/blogs", {
          state: {
            notice: res.mediaCleanupPending
              ? "Saved; old media cleanup needs attention."
              : "Blog saved.",
          },
        }),
    );
  }
  return (
    <>
      <PageHeader
        title={id ? "Edit blog" : "Create blog"}
        description="Write your article, add a cover and configure its SEO metadata."
        back="/master/blogs"
      />
      <QueryError error={q.error} reload={q.reload} />
      {id && q.loading && !q.data ? (
        <Loading />
      ) : id && !q.data ? null : (
        <form className="space-y-5" onSubmit={submit}>
          <Feedback error={action.error} notice={action.notice} />
          <div className="grid gap-5 xl:grid-cols-[1.4fr_.8fr]">
            <div className="space-y-5">
              <section className={cardClass + " space-y-5"}>
                <Field label="Blog title" required>
                  <input
                    {...field("title")}
                    required
                    maxLength={160}
                    placeholder="Enter article title"
                  />
                </Field>
                <Field
                  label="Excerpt"
                  hint="Short summary displayed on your website."
                >
                  <textarea {...field("excerpt")} maxLength={500} rows={3} />
                </Field>
                <div>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-brand-950">
                      Article content *
                    </span>
                    <div className="flex gap-1">
                      <Button
                        variant={mode === "write" ? "primary" : "secondary"}
                        onClick={() => setMode("write")}
                      >
                        <Pencil size={15} /> Write
                      </Button>
                      <Button
                        variant={mode === "preview" ? "primary" : "secondary"}
                        onClick={() => setMode("preview")}
                      >
                        <Eye size={15} /> Preview
                      </Button>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-brand-100">
                    <div className="flex items-center gap-1 border-b border-brand-100 bg-[#f5f6f8] px-2 py-1">
                      {[
                        [Bold, "Bold", "**", "**"],
                        [Italic, "Italic", "*", "*"],
                        [Heading2, "Heading", "\n## ", ""],
                        [List, "List", "\n- ", ""],
                      ].map(([Icon, label, before, after]) => (
                        <button
                          type="button"
                          className={iconBtn}
                          key={label}
                          aria-label={label}
                          disabled={mode !== "write"}
                          onClick={() => format(before, after)}
                        >
                          <Icon size={17} />
                        </button>
                      ))}
                    </div>
                    {mode === "write" ? (
                      <textarea
                        ref={textarea}
                        className="min-h-[390px] w-full resize-y p-4 text-sm leading-7 text-brand-950 outline-none"
                        value={form.content}
                        onChange={(e) =>
                          setForm((v) => ({ ...v, content: e.target.value }))
                        }
                        placeholder="Write your article in Markdown…"
                        rows={16}
                        maxLength={150000}
                      />
                    ) : (
                      <div className={"min-h-[390px] p-5 " + previewClass}>
                        <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
                          {form.content || "Nothing to preview yet."}
                        </ReactMarkdown>
                      </div>
                    )}
                  </div>
                  <small className="mt-2 block text-xs text-slate-500">
                    Markdown supported. Raw HTML is disabled on public pages for
                    safety.
                  </small>
                </div>
              </section>
              <section className={cardClass + " space-y-5"}>
                <h2 className="font-heading text-xl font-bold text-brand-950">
                  SEO settings
                </h2>
                <Field
                  label="URL slug"
                  hint="Optional; auto-generated from the title."
                >
                  <input {...field("slug")} maxLength={140} />
                </Field>
                <Field label="SEO title">
                  <input {...field("seoTitle")} maxLength={160} />
                </Field>
                <Field label="Meta description">
                  <textarea
                    {...field("metaDescription")}
                    maxLength={320}
                    rows={3}
                  />
                </Field>
                <Field label="Canonical URL">
                  <input
                    {...field("canonicalUrl")}
                    type="url"
                    placeholder="https://gfornex.com/blog/article"
                  />
                </Field>
              </section>
            </div>
            <div className="space-y-5">
              <section className={cardClass + " space-y-5"}>
                <h2 className="font-heading text-xl font-bold text-brand-950">
                  Cover image
                </h2>
                {(preview || (!removeCover && existing)) && (
                  <img
                    src={preview || existing}
                    alt={form.coverAlt || "Cover preview"}
                    className="aspect-[16/10] w-full rounded-2xl object-cover"
                  />
                )}
                <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed border-brand-300 bg-brand-50/40 p-5 text-center text-sm font-semibold text-brand-700">
                  <ImagePlus size={28} />
                  {file ? "Replace selected image" : "Choose cover image"}
                  <small className="font-normal text-slate-500">
                    JPEG, PNG, WebP · Max 5 MB
                  </small>
                  <input
                    ref={fileInput}
                    className="sr-only"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={selectFile}
                  />
                </label>
                {(file || (!removeCover && existing)) && (
                  <Button variant="secondary" onClick={clearCover}>
                    Remove cover
                  </Button>
                )}
                <Field label="Image alt text">
                  <input {...field("coverAlt")} maxLength={200} />
                </Field>
              </section>
              <section className={cardClass + " space-y-5"}>
                <h2 className="font-heading text-xl font-bold text-brand-950">
                  Publishing
                </h2>
                <Field label="Author">
                  <input {...field("author")} maxLength={120} />
                </Field>
                <Field label="Category">
                  <input {...field("category")} maxLength={100} />
                </Field>
                <Field label="Tags" hint="Comma-separated.">
                  <input
                    {...field("tags")}
                    placeholder="Web, Technology, SEO"
                  />
                </Field>
                <Field label="Status">
                  <select {...field("status")}>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </Field>
                <Button type="submit" busy={action.busy} className="w-full">
                  <Save size={17} />{" "}
                  {form.status === "published"
                    ? "Save & publish"
                    : "Save draft"}
                </Button>
                <LinkButton
                  variant="secondary"
                  to="/master/blogs"
                  className="w-full"
                >
                  Cancel
                </LinkButton>
              </section>
            </div>
          </div>
        </form>
      )}
    </>
  );
}
