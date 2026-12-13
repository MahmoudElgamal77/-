import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/blog", label: "المدونة" },
  { to: "/about", label: "من نحن" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pill = ({ isActive }) =>
    `rounded-full px-5 py-2 text-sm font-semibold transition ${isActive ? "bg-brand text-white" : "text-ink/70 hover:text-brand"}`;

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-lg text-white"><i className="fa-solid fa-camera-retro" /></span>
          <span className="leading-tight">
            <span className="block text-xl font-extrabold">عدسة</span>
            <span className="block text-xs text-brand">عالم التصوير الفوتوغرافي</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-line bg-white p-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={pill}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/blog" aria-label="بحث" className="hidden text-ink/60 hover:text-brand md:block"><i className="fa-solid fa-magnifying-glass" /></Link>
          <Link to="/blog" className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand md:block">ابدأ القراءة</Link>
          <button className="rounded-lg border border-line px-3 py-2 md:hidden" onClick={() => setOpen(!open)} aria-label="القائمة" aria-expanded={open}>
            <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line px-5 py-3 md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={pill} onClick={() => setOpen(false)}>{l.label}</NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
