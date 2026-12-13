import { Link } from "react-router-dom";
import usePosts from "../hooks/usePosts.js";
import PostCard from "../components/PostCard.jsx";
import Status from "../components/Status.jsx";
import Newsletter from "../components/Newsletter.jsx";
import { categoryMeta } from "../data/categories.js";

export default function Home() {
  const { posts, loading, error } = usePosts();
  const featured = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const authors = new Set(posts.map((p) => p.author.name)).size;
  const count = (c) => posts.filter((p) => p.category === c).length;

  const stats = [
    ["fa-pen-nib", authors, "كاتب"],
    ["fa-folder-open", Object.keys(categoryMeta).length, "تصنيفات"],
    ["fa-users", "+10 آلاف", "قارئ"],
    ["fa-newspaper", posts.length, "مقالة"],
  ];

  return (
    <>
      <section className="grid-lines border-b border-line">
        <div className="mx-auto max-w-4xl px-5 pb-16 pt-20 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-soft px-4 py-1.5 text-sm font-semibold text-brand-dark">
            <span className="h-2 w-2 rounded-full bg-brand" /> مرحباً بك في عدسة
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-7xl">
            اكتشف <span className="text-brand">فن</span><br />التصوير الفوتوغرافي
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-ink/65">انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/blog" className="rounded-full bg-brand px-8 py-3.5 font-bold text-white transition hover:bg-brand-dark">استكشف المقالات <i className="fa-solid fa-arrow-left ms-2" /></Link>
            <Link to="/about" className="rounded-full border border-ink/20 bg-white px-8 py-3.5 font-bold transition hover:border-brand hover:text-brand"><i className="fa-solid fa-circle-info ms-2" />اعرف المزيد</Link>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map(([icon, value, label]) => (
              <div key={label} className="rounded-2xl border border-line bg-white p-5">
                <i className={`fa-solid ${icon} text-xl text-brand`} />
                <p className="mt-2 text-2xl font-extrabold">{typeof value === "number" ? value.toLocaleString("ar-EG") : value}</p>
                <p className="text-sm text-ink/50">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="text-center">
          <span className="text-sm font-bold text-brand">التصنيفات</span>
          <h2 className="mt-2 text-4xl font-extrabold">استكشف حسب الموضوع</h2>
          <p className="mt-2 text-ink/60">اعثر على محتوى مصمم حسب اهتماماتك</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {Object.entries(categoryMeta).map(([name, { icon }]) => (
            <Link key={name} to={`/blog?category=${encodeURIComponent(name)}`} className="rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand hover:shadow-lg hover:shadow-brand/10">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-soft text-brand"><i className={`fa-solid ${icon}`} /></span>
              <h3 className="mt-4 font-extrabold">{name}</h3>
              <p className="text-sm text-ink/50">{count(name).toLocaleString("ar-EG")} مقالة</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="text-sm font-bold text-brand">جديدنا</span>
            <h2 className="text-4xl font-extrabold">مقالات مختارة</h2>
          </div>
          <Link to="/blog" className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-brand-dark">عرض الكل</Link>
        </div>
        <Status loading={loading} error={error} />
        <div className="flex flex-col gap-5">
          {featured.map((p) => <PostCard key={p.id} post={p} view="list" />)}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
