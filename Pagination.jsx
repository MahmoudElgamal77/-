export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const btn = "grid h-10 min-w-10 place-items-center rounded-lg border border-line px-3 text-sm font-semibold transition disabled:opacity-40";
  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="التنقل بين الصفحات">
      <button className={`${btn} bg-white hover:border-brand`} disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="السابق">
        <i className="fa-solid fa-chevron-right" />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button key={n} onClick={() => onChange(n)} aria-current={n === page ? "page" : undefined}
          className={`${btn} ${n === page ? "border-brand bg-brand text-white" : "bg-white hover:border-brand"}`}>
          {n.toLocaleString("ar-EG")}
        </button>
      ))}
      <button className={`${btn} bg-white hover:border-brand`} disabled={page === totalPages} onClick={() => onChange(page + 1)} aria-label="التالي">
        <i className="fa-solid fa-chevron-left" />
      </button>
    </nav>
  );
}
