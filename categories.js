export const categoryMeta = {
  "إضاءة": { icon: "fa-sun", gradient: "from-amber-400 to-orange-600" },
  "بورتريه": { icon: "fa-user", gradient: "from-rose-400 to-pink-700" },
  "مناظر طبيعية": { icon: "fa-mountain-sun", gradient: "from-teal-500 to-emerald-800" },
  "تقنيات": { icon: "fa-sliders", gradient: "from-sky-500 to-indigo-700" },
  "معدات": { icon: "fa-camera", gradient: "from-slate-500 to-slate-800" },
};

export const getMeta = (category) =>
  categoryMeta[category] ?? { icon: "fa-image", gradient: "from-stone-400 to-stone-700" };

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });
