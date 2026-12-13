import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");

  const submit = (e) => {
    e.preventDefault();
    setState(/^\S+@\S+\.\S+$/.test(email) ? "done" : "error");
  };

  return (
    <section className="mx-auto mt-24 max-w-3xl px-5">
      <div className="rounded-3xl border border-line bg-white p-8 text-center shadow-sm md:p-12">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand text-2xl text-white"><i className="fa-regular fa-envelope" /></span>
        <h2 className="mt-5 text-3xl font-extrabold">اشترك في <span className="text-brand">نشرتنا الإخبارية</span></h2>
        <p className="mt-2 text-ink/60">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
        {state === "done" ? (
          <p className="mt-8 rounded-xl bg-soft py-4 font-semibold text-brand-dark"><i className="fa-solid fa-circle-check ms-2" />شكراً لاشتراكك! سنراسلك قريباً.</p>
        ) : (
          <form onSubmit={submit} className="mt-8 flex flex-col gap-3 sm:flex-row" noValidate>
            <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} placeholder="أدخل بريدك الإلكتروني"
              className="flex-1 rounded-xl border border-line bg-paper px-5 py-3.5 outline-none focus:border-brand" />
            <button className="rounded-xl bg-brand px-8 py-3.5 font-bold text-white transition hover:bg-brand-dark">اشترك الآن</button>
          </form>
        )}
        {state === "error" && <p className="mt-3 text-sm text-red-700">من فضلك أدخل بريداً إلكترونياً صحيحاً.</p>}
        <p className="mt-5 text-xs text-ink/45">بدون إزعاج · إلغاء الاشتراك في أي وقت</p>
      </div>
    </section>
  );
}
