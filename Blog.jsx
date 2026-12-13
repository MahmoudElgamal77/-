import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import usePosts from "../hooks/usePosts.js";
import PostCard from "../components/PostCard.jsx";
import Pagination from "../components/Pagination.jsx";
import Status from "../components/Status.jsx";
import { categoryMeta } from "../data/categories.js";

const PAGE_SIZE = 6;
const ALL = "جميع المقالات";

export default function Blog() {
  const { posts, loading, error } = usePosts();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);
  const category = params.get("category") || ALL;

  useEffect(() => setPage(1), [query, category]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(
      (p) => (category === ALL || p.category === category) && (!q || (p.title + p.excerpt).toLowerCase().includes(q))
    );
  }, [posts, query, category]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const setCategory = (c) => setParams(c === ALL ? {} : { category: c });
  const changePage = (n) => { setPage(n); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const chip = (active) => `rounded-lg border px-4 py-2 text-sm font-semibold transition ${active ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand hover:text-brand"}`;
  const viewBtn = (active) => `grid h-9 w-9 place-items-center rounded-md transition ${active ? "bg-brand text-white" : "text-ink/50 hover:text-brand"}`;

  return (
    <>
      <section className="grid-lines border-b border-line py-14 text-center">
        <h1 className="text-4xl font-extrabold md:text-5xl">استكشف <span className="text-brand">مقالاتنا</span></h1>
        <p className="mt-3 text-ink/60">اكتشف الدروس والرؤى وأفضل الممارسات للتصوير الحديث</p>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <i className="fa-solid fa-magnifying-glass pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ink/40" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث في المقالات..."
              className="w-full rounded-xl border border-line bg-white py-3 pe-4 ps-11 text-sm outline-none focus:border-brand" />
          </div>
          <div className="flex flex-wrap gap-2">
            {[ALL, ...Object.keys(categoryMeta)].map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={chip(category === c)}>{c}</button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-1 rounded-lg border border-line bg-white p-1">
            <button className={viewBtn(view === "grid")} onClick={() => setView("grid")} aria-label="عرض شبكي"><i className="fa-solid fa-table-cells-large" /></button>
            <button className={viewBtn(view === "list")} onClick={() => setView("list")} aria-label="عرض قائمة"><i className="fa-solid fa-list" /></button>
          </div>
          <p className="text-sm text-ink/55">عرض <b className="text-ink">{filtered.length.toLocaleString("ar-EG")}</b> مقالات</p>
        </div>

        <Status loading={loading} error={error} />
        {!loading && !error && filtered.length === 0 && (
          <div className="py-24 text-center text-ink/50">
            <i className="fa-regular fa-folder-open text-5xl" />
            <p className="mt-4 text-lg">لا توجد مقالات مطابقة لبحثك</p>
          </div>
        )}

        <div className={`mt-6 ${view === "grid" ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-5"}`}>
          {visible.map((p) => <PostCard key={p.id} post={p} view={view} />)}
        </div>

        <Pagination page={page} totalPages={totalPages} onChange={changePage} />
      </div>
    </>
  );
}
