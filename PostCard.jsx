import { Link } from "react-router-dom";
import { formatDate, getMeta } from "../data/categories.js";

export function Cover({ category, className = "", iconSize = "text-5xl" }) {
  const { icon, gradient } = getMeta(category);
  return (
    <div className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${gradient} ${className}`}>
      <div className="grid-lines absolute inset-0 opacity-40" />
      <i className={`fa-solid ${icon} ${iconSize} relative text-white/90`} />
    </div>
  );
}

export function Author({ author }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-soft font-bold text-brand">{author.name[0]}</span>
      <span className="leading-tight">
        <span className="block text-sm font-bold">{author.name}</span>
        <span className="block text-xs text-ink/50">{author.role}</span>
      </span>
    </div>
  );
}

export default function PostCard({ post, view = "grid" }) {
  const isList = view === "list";
  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`group flex overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 ${isList ? "flex-col sm:flex-row" : "flex-col"}`}
    >
      <div className={`relative ${isList ? "sm:w-72 sm:shrink-0" : ""}`}>
        <Cover category={post.category} className={isList ? "h-48 sm:h-full" : "h-48"} />
        <span className="absolute start-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-white">{post.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-2 flex items-center gap-3 text-xs text-ink/50">
          <span><i className="fa-regular fa-clock" /> {post.readTime} دقائق للقراءة</span>
          <span>{formatDate(post.date)}</span>
        </p>
        <h3 className="text-lg font-extrabold leading-snug transition group-hover:text-brand">{post.title}</h3>
        <p className="mt-2 text-sm leading-7 text-ink/65">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <Author author={post.author} />
          <span className="grid h-8 w-8 place-items-center rounded-full border border-brand/30 text-brand transition group-hover:bg-brand group-hover:text-white">
            <i className="fa-solid fa-arrow-left text-xs" />
          </span>
        </div>
      </div>
    </Link>
  );
}
