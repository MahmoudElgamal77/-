import usePosts from "../hooks/usePosts.js";
import { categoryMeta } from "../data/categories.js";

const values = [
  ["fa-bullseye", "الجودة أولاً", "محتوى مدروس ومكتوب بخبرة"],
  ["fa-bolt", "تركيز عملي", "أمثلة واقعية يمكنك تطبيقها اليوم"],
  ["fa-handshake", "المجتمع", "تعلم مع آلاف المصورين"],
  ["fa-rotate", "دائماً محدث", "أحدث الاتجاهات وأفضل الممارسات"],
];

export default function About() {
  const { posts } = usePosts();
  const team = [...new Map(posts.map((p) => [p.author.name, p.author])).values()];
  const stats = [
    ["fa-newspaper", posts.length, "مقالة منشورة"],
    ["fa-pen-nib", team.length, "كاتب خبير"],
    ["fa-folder-open", Object.keys(categoryMeta).length, "تصنيفات"],
  ];

  return (
    <>
      <section className="grid-lines border-b border-line py-16 text-center">
        <div className="mx-auto max-w-3xl px-5">
          <span className="rounded-full bg-soft px-4 py-1.5 text-sm font-bold text-brand-dark">من نحن</span>
          <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">مهمتنا هي <span className="text-brand">الإعلام والإلهام</span></h1>
          <p className="mt-5 leading-8 text-ink/65">مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم، ونساعد المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.</p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {stats.map(([icon, v, l]) => (
              <div key={l} className="rounded-2xl border border-line bg-white p-5">
                <i className={`fa-solid ${icon} text-brand`} />
                <p className="mt-2 text-2xl font-extrabold">{v.toLocaleString("ar-EG")}+</p>
                <p className="text-sm text-ink/50">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-3xl font-extrabold">قيمنا</h2>
        <p className="mt-2 text-center text-ink/55">المبادئ التي توجه كل ما نقوم بإنشائه</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([icon, title, text]) => (
            <div key={title} className="rounded-2xl border border-line bg-white p-6 text-center">
              <i className={`fa-solid ${icon} text-3xl text-brand`} />
              <h3 className="mt-4 font-extrabold">{title}</h3>
              <p className="mt-1 text-sm text-ink/55">{text}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-20 text-center text-3xl font-extrabold">تعرف على كتابنا</h2>
        <p className="mt-2 text-center text-ink/55">فريق من المصورين والكتّاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((a) => (
            <div key={a.name} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-xl font-bold text-white">{a.name[0]}</span>
              <div><h3 className="font-extrabold">{a.name}</h3><p className="text-sm text-ink/55">{a.role}</p></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
