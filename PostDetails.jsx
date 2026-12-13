import { Link, useParams } from "react-router-dom";
import usePosts from "../hooks/usePosts.js";
import Status from "../components/Status.jsx";
import PostCard, { Author, Cover } from "../components/PostCard.jsx";
import NotFound from "./NotFound.jsx";
import { formatDate } from "../data/categories.js";

export default function PostDetails() {
  const { slug } = useParams();
  const { posts, loading, error } = usePosts();
  if (loading || error) return <Status loading={loading} error={error} />;

  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  const related = posts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 2);

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 py-10">
        <Link to="/blog" className="text-sm font-bold text-brand hover:underline"><i className="fa-solid fa-arrow-right ms-2" />العودة إلى المدونة</Link>
        <Cover category={post.category} className="mt-6 h-64 rounded-3xl md:h-80" iconSize="text-7xl" />
        <span className="mt-8 inline-block rounded-full bg-soft px-4 py-1 text-sm font-bold text-brand-dark">{post.category}</span>
        <h1 className="mt-4 text-3xl font-extrabold leading-snug md:text-5xl">{post.title}</h1>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
          <Author author={post.author} />
          <p className="text-sm text-ink/55"><i className="fa-regular fa-calendar ms-1" /> {formatDate(post.date)} · <i className="fa-regular fa-clock ms-1" /> {post.readTime} دقائق للقراءة</p>
        </div>
        <p className="mt-8 text-xl font-semibold leading-9 text-ink/80">{post.excerpt}</p>
        <div className="mt-6 space-y-6 text-lg leading-9 text-ink/80">
          {post.content.map((para, i) => <p key={i}>{para}</p>)}
        </div>
      </article>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-8">
          <h2 className="mb-6 text-2xl font-extrabold">مقالات ذات صلة</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {related.map((p) => <PostCard key={p.id} post={p} />)}
          </div>
        </section>
      )}
    </>
  );
}
