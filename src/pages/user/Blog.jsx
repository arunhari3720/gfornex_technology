
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  FileText,
  Search,
  CalendarDays,
  SlidersHorizontal,
  BookOpen,
  UserRound,
  X,
} from "lucide-react";

import {
  usePublicQuery,
  withQuery,
  usePageMeta,
  canonical,
  Reveal,
  Eyebrow,
  Loading,
  Empty,
  Pagination,
  dateText,
  inputClass,
  idOf,
} from "./_public";

export default function Blog() {
  const [page, setPage] = useState(1);
  const [categoryInput, setCategoryInput] = useState("");
  const [category, setCategory] = useState("");

  const limit = 9;

  const q = usePublicQuery(
    withQuery("/blogs", {
      page,
      limit,
      category,
    }),
  );

  const blogs = q.data?.data || [];
  const total = q.data?.total || 0;

 usePageMeta({
  title: "Web Development, SEO & Digital Marketing Blog",
  description:
    "Explore expert insights, practical guides and articles from Gfornex Technologies on website development, software, SEO and digital marketing.",
  url: canonical("/blog"),
});

  const clearFilters = () => {
    setCategoryInput("");
    setCategory("");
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
                  Gfornex Technologies · Blog
                </Eyebrow>

                <h1 className="mt-3 font-heading text-3xl font-bold leading-tight tracking-tight text-brand-950 sm:text-4xl lg:text-5xl">
                                  Technology &{" "}
                  <span className="text-brand-500">
                    Digital Marketing Insights
                  </span>
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                  Explore practical guides, industry insights and the
latest trends in website development, custom software,
SEO and digital marketing from Gfornex Technologies.
                </p>
              </div>

              <div className="flex w-fit shrink-0 items-center gap-3 rounded-xl border border-brand-100 bg-brand-50/60 px-4 py-3">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-white text-brand-600">
                  <BookOpen size={21} />
                </span>

                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {category
                      ? "Matching articles"
                      : "Published articles"}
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
        id="latest-articles"
        className="scroll-mt-24 px-5 py-8 sm:px-8 sm:py-10"
      >
        <div className="container-width">
          <Reveal>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-brand-950 sm:text-3xl">
                  Latest{" "}
                  <span className="text-brand-500">
                    articles
                  </span>
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Discover fresh perspectives and practical
                  knowledge from our team.
                </p>
              </div>

              <span className="rounded-full border border-brand-100 bg-white px-3 py-1.5 text-xs font-semibold text-brand-700">
                {q.loading
                  ? "Loading..."
                  : q.error
                    ? "Articles unavailable"
                    : `${total} ${
                        total === 1 ? "article" : "articles"
                      } available`}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mb-6 rounded-xl border border-brand-100 bg-white p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setCategory(categoryInput.trim());
                  setPage(1);
                }}
                className="flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <div className="flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-950">
                  <SlidersHorizontal
                    size={17}
                    className="text-brand-500"
                  />
                  Filter articles
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row">
                  <div className="relative min-w-0 flex-1">
                    <Search
                      size={17}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      aria-label="Filter articles by category"
                      value={categoryInput}
                      onChange={(e) =>
                        setCategoryInput(e.target.value)
                      }
                      className={
                        inputClass + " w-full !pl-10"
                      }
                      placeholder="e.g. Development, SEO, Marketing"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-700"
                  >
                    <Search size={16} />
                    Filter
                  </button>

                  {(category || categoryInput) && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
                    >
                      <X size={15} />
                      Clear
                    </button>
                  )}
                </div>
              </form>
            </div>
          </Reveal>

          {category && (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500">
                Active category:
              </span>

              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700"
              >
                {category}
                <X size={13} />
              </button>
            </div>
          )}

          {q.loading ? (
            <Loading />
          ) : q.error ? (
            <Empty
              title="Unable to load articles"
              description={q.error}
              reload={q.reload}
            />
          ) : blogs.length === 0 ? (
            <Empty
              title={
                category
                  ? "No matching articles"
                  : "No published articles"
              }
              description={
                category
                  ? "Try another category to explore more articles."
                  : "New insights will appear here once published."
              }
              icon={FileText}
            />
          ) : (
            <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog, i) => (
                <Reveal
                  key={idOf(blog)}
                  delay={Math.min(i * 0.05, 0.2)}
                  className="h-full"
                >
                  <article className="h-full">
                    <Link
                      to={"/blog/" + blog.slug}
                      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-brand-950">
                        {blog.coverImage?.url ? (
                          <img
                            src={blog.coverImage.url}
                            alt={
                              blog.coverImage.alt ||
                              blog.title
                            }
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="relative flex h-full flex-col items-center justify-center overflow-hidden p-6 text-center text-white">
                            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-500/30 blur-[65px]" />

                            <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-brand-600/30 blur-[65px]" />

                            <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/10">
                              <FileText
                                size={28}
                                strokeWidth={1.5}
                                className="text-brand-400"
                              />
                            </div>

                            <span className="relative mt-3 font-heading text-lg font-bold tracking-tight">
                              Gfornex{" "}
                              <span className="text-brand-400">
                                Insights.
                              </span>
                            </span>
                          </div>
                        )}

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                        <span className="absolute left-3 top-3 max-w-[calc(100%-4rem)] truncate rounded-md bg-white px-3 py-1.5 text-[11px] font-bold text-brand-700 shadow-sm">
                          {blog.category || "General"}
                        </span>

                        <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-brand-600">
                          <ArrowUpRight size={16} />
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
                          {blog.publishedAt && (
                            <span className="inline-flex items-center gap-1.5">
                              <CalendarDays
                                size={14}
                                className="text-brand-500"
                              />

                              <time
                                dateTime={blog.publishedAt}
                              >
                                {dateText(blog.publishedAt)}
                              </time>
                            </span>
                          )}
                        </div>

                        <h3 className="break-words font-heading text-lg font-bold leading-snug tracking-tight text-brand-950 transition-colors duration-300 group-hover:text-brand-600 sm:text-xl">
                          {blog.title}
                        </h3>

                        {blog.excerpt && (
                          <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                            {blog.excerpt}
                          </p>
                        )}

                        <div className="mt-auto pt-5">
                          <div className="flex items-center gap-2.5 border-t border-slate-100 pt-4">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                              <UserRound size={15} />
                            </span>

                            <div className="min-w-0">
                              <p className="text-[10px] font-medium text-slate-400">
                                Written by
                              </p>

                              <p className="truncate text-xs font-semibold text-brand-950">
                                {blog.author ||
                                  "Gfornex Technologies"}
                              </p>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white">
                            <span>Read article</span>

                            <ArrowUpRight
                              size={17}
                              strokeWidth={1.8}
                              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-brand-500 transition-transform duration-500 group-hover:scale-x-100" />
                    </Link>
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