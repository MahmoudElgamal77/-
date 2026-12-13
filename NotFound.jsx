import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="grid-lines mx-auto my-16 max-w-xl rounded-3xl px-5 py-20 text-center">
      <p className="text-8xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-3xl font-extrabold">الصفحة غير موجودة</h1>
      <p className="mt-3 text-ink/65">يبدو أن اللقطة التي تبحث عنها خرجت من الإطار. الصفحة غير موجودة أو تم نقلها.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-brand px-8 py-3 font-bold text-white hover:bg-brand-dark"><i className="fa-solid fa-house ms-2" />العودة للرئيسية</Link>
    </section>
  );
}
