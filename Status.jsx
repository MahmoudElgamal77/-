export default function Status({ loading, error }) {
  if (loading) return <p className="py-24 text-center text-ink/50"><i className="fa-solid fa-spinner fa-spin ms-2" /> جارٍ تحميل المقالات...</p>;
  if (error) return <p className="py-24 text-center text-red-700">{error}</p>;
  return null;
}
