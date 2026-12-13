function LegalPage({ title, sections }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-14">
      <h1 className="text-4xl font-extrabold">{title}</h1>
      <p className="mt-2 text-sm text-ink/50">آخر تحديث: ديسمبر ٢٠٢٦</p>
      <div className="mt-8 space-y-8">
        {sections.map(([h, t]) => (
          <div key={h}>
            <h2 className="text-xl font-extrabold text-brand-dark">{h}</h2>
            <p className="mt-2 leading-8 text-ink/75">{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export const Privacy = () => (
  <LegalPage title="سياسة الخصوصية" sections={[
    ["ما الذي نجمعه", "لا نطلب إنشاء حساب لقراءة المدونة. نجمع فقط إحصاءات زيارة مجهولة لنعرف المقالات الأكثر قراءة."],
    ["ملفات الكوكيز", "لا نستخدم ملفات تعريف ارتباط إعلانية، وقد نستخدم تخزيناً بسيطاً لتذكر تفضيلاتك."],
    ["حقوقك", "يحق لك في أي وقت أن تسألنا عن بياناتك أو تطلب حذفها."],
  ]} />
);

export const Terms = () => (
  <LegalPage title="شروط الخدمة" sections={[
    ["استخدام الموقع", "يمكنك قراءة المقالات ومشاركة روابطها بحرية، ويرجى عدم نسخ المقالات كاملة دون إذن."],
    ["المحتوى", "المقالات تعبر عن آراء كتابها وهي للمعلومات العامة فقط."],
    ["التعديلات", "قد نحدّث هذه الشروط من وقت لآخر، واستمرارك في استخدام الموقع يعني موافقتك على النسخة المحدثة."],
  ]} />
);
