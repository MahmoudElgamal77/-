import { Link } from "react-router-dom";
import { categoryMeta } from "../data/categories.js";

const socials = ["youtube", "linkedin-in", "github", "x-twitter"];

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="mb-4 flex items-center gap-3 text-white">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand"><i className="fa-solid fa-camera-retro" /></span>
            <span className="text-xl font-extrabold">عدسة</span>
          </div>
          <p className="text-sm leading-7">مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p>
          <div className="mt-5 flex gap-2">
            {socials.map((s) => (
              <a key={s} href="#" onClick={(e) => e.preventDefault()} aria-label={s} className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 transition hover:bg-brand hover:text-white">
                <i className={`fa-brands fa-${s}`} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">استكشف</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">الرئيسية</Link></li>
            <li><Link to="/blog" className="hover:text-white">المدونة</Link></li>
            <li><Link to="/about" className="hover:text-white">من نحن</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">التصنيفات</h3>
          <ul className="space-y-2 text-sm">
            {Object.keys(categoryMeta).map((c) => (
              <li key={c}><Link to={`/blog?category=${encodeURIComponent(c)}`} className="hover:text-white">{c}</Link></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-5 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} عدسة. صُنع بـ <i className="fa-solid fa-heart text-rose-400" /> جميع الحقوق محفوظة</p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-white">سياسة الخصوصية</Link>
            <Link to="/terms" className="hover:text-white">شروط الخدمة</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
