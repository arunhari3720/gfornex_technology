// import { Link, useParams } from "react-router-dom";
// import { ArrowLeft, CalendarDays, UserRound, FileText } from "lucide-react";
// import ReactMarkdown from "react-markdown";
// import remarkGfm from "remark-gfm";
// import {
//   usePublicQuery,
//   usePageMeta,
//   canonical,
//   Reveal,
//   Eyebrow,
//   Loading,
//   Empty,
//   dateText,
//   proseClass,
//   buttonClass,
// } from "./_public";
// export default function BlogDetails() {
//   const { slug } = useParams(),
//     q = usePublicQuery("/blogs/" + encodeURIComponent(slug)),
//     blog = q.data?.data;
//   usePageMeta({
//     title: blog?.seoTitle || blog?.title || "Blog article",
//     description:
//       blog?.metaDescription ||
//       blog?.excerpt ||
//       "Technology insights from Gfornex Technologies.",
//     url: blog?.canonicalUrl || canonical("/blog/" + slug),
//     image: blog?.coverImage?.url,
//   });
//   return (
//     <main className="min-h-screen bg-white px-5 pb-20 pt-32 sm:px-8 sm:pt-40">
//       <div className="container-width">
//         <Link
//           to="/blog"
//           className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-600"
//         >
//           <ArrowLeft size={17} /> All articles
//         </Link>
//         {q.loading ? (
//           <Loading />
//         ) : q.error || !blog ? (
//           <Empty
//             title="Article unavailable"
//             description={q.error || "The article may no longer be published."}
//             reload={q.reload}
//             icon={FileText}
//           />
//         ) : (
//           <article>
//             <Reveal>
//               <div className="mx-auto max-w-4xl">
//                 <Eyebrow>{blog.category || "Gfornex Insights"}</Eyebrow>
//                 <h1 className="mt-6 font-heading text-[clamp(2.75rem,6.5vw,6rem)] font-extrabold leading-[1.03] tracking-[-.055em] text-brand-950">
//                   {blog.title}
//                 </h1>
//                 {blog.excerpt && (
//                   <p className="mt-6 text-lg leading-8 text-slate-500">
//                     {blog.excerpt}
//                   </p>
//                 )}
//                 <div className="mt-6 flex flex-wrap items-center gap-5 border-b border-brand-100 pb-7 text-sm text-slate-500">
//                   <span className="flex items-center gap-2">
//                     <UserRound size={18} className="text-brand-500" />
//                     {blog.author || "Gfornex Technologies"}
//                   </span>
//                   {blog.publishedAt && (
//                     <span className="flex items-center gap-2">
//                       <CalendarDays size={17} className="text-brand-500" />
//                       {dateText(blog.publishedAt)}
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </Reveal>
//             {blog.coverImage?.url && (
//               <Reveal className="mx-auto my-9 max-w-5xl">
//                 <img
//                   src={blog.coverImage.url}
//                   alt={blog.coverImage.alt || blog.title}
//                   className="max-h-[530px] w-full rounded-[2rem] object-cover"
//                 />
//               </Reveal>
//             )}
//             <div className="mx-auto mt-10 max-w-3xl">
//               <div className={proseClass}>
//                 <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
//                   {blog.content || ""}
//                 </ReactMarkdown>
//               </div>
//               {blog.tags?.length > 0 && (
//                 <div className="mt-10 flex flex-wrap gap-2 border-t border-brand-100 pt-6">
//                   {blog.tags.map((tag) => (
//                     <span
//                       key={tag}
//                       className="rounded-full bg-brand-50 px-4 py-2 text-xs font-semibold text-brand-700"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               )}
//               <Link to="/blog" className={buttonClass + " mt-9"}>
//                 <ArrowLeft size={17} /> Back to all articles
//               </Link>
//             </div>
//           </article>
//         )}
//       </div>
//     </main>
//   );
// }
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, UserRound, FileText } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  usePublicQuery,
  usePageMeta,
  canonical,
  Reveal,
  Eyebrow,
  Loading,
  Empty,
  dateText,
  proseClass,
  buttonClass,
} from "./_public";
export default function BlogDetails() {
  const { slug } = useParams(),
    q = usePublicQuery("/blogs/" + encodeURIComponent(slug)),
    blog = q.data?.data;
  usePageMeta({
    title: blog?.seoTitle || blog?.title || "Blog article",
    description:
      blog?.metaDescription ||
      blog?.excerpt ||
      "Technology insights from Gfornex Technologies.",
    url: canonical("/blog/" + encodeURIComponent(slug)),
    image: blog?.coverImage?.url,
  });
  return (
    <main className="min-h-screen bg-white px-5 pb-20 pt-32 sm:px-8 sm:pt-40">
      <div className="container-width">
        <Link
          to="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-600"
        >
          <ArrowLeft size={17} /> All articles
        </Link>
        {q.loading ? (
          <Loading />
        ) : q.error || !blog ? (
          <Empty
            title="Article unavailable"
            description={q.error || "The article may no longer be published."}
            reload={q.reload}
            icon={FileText}
          />
        ) : (
          <article>
            <Reveal>
              <div className="mx-auto max-w-4xl">
                <Eyebrow>{blog.category || "Gfornex Insights"}</Eyebrow>
                <h1 className="mt-6 font-heading text-[clamp(2.75rem,6.5vw,6rem)] font-extrabold leading-[1.03] tracking-[-.055em] text-brand-950">
                  {blog.title}
                </h1>
                {blog.excerpt && (
                  <p className="mt-6 text-lg leading-8 text-slate-500">
                    {blog.excerpt}
                  </p>
                )}
                <div className="mt-6 flex flex-wrap items-center gap-5 border-b border-brand-100 pb-7 text-sm text-slate-500">
                  <span className="flex items-center gap-2">
                    <UserRound size={18} className="text-brand-500" />
                    {blog.author || "Gfornex Technologies"}
                  </span>
                  {blog.publishedAt && (
                    <span className="flex items-center gap-2">
                      <CalendarDays size={17} className="text-brand-500" />
                      {dateText(blog.publishedAt)}
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
            {blog.coverImage?.url && (
              <Reveal className="mx-auto my-9 max-w-5xl">
                <img
                  src={blog.coverImage.url}
                  alt={blog.coverImage.alt || blog.title}
                  className="max-h-[530px] w-full rounded-[2rem] object-cover"
                />
              </Reveal>
            )}
            <div className="mx-auto mt-10 max-w-3xl">
              <div className={proseClass}>
                <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
                  {blog.content || ""}
                </ReactMarkdown>
              </div>
              {blog.tags?.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-2 border-t border-brand-100 pt-6">
                  {blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-brand-50 px-4 py-2 text-xs font-semibold text-brand-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <Link to="/blog" className={buttonClass + " mt-9"}>
                <ArrowLeft size={17} /> Back to all articles
              </Link>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
