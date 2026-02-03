# 🚀 تعليمات التشغيل السريعة

## خطوات التشغيل:

### 1️⃣ تثبيت المكتبات
```bash
npm install
```

### 2️⃣ تشغيل المشروع
```bash
npm run dev
```

سيفتح المشروع تلقائياً على: **http://localhost:3000** 🎉

---

## 📋 المميزات الموجودة:

✅ **الصفحة الرئيسية** - عرض أحدث 3 مقالات  
✅ **صفحة المدونة** - مع:
  - 🔍 البحث عن المقالات
  - 🏷️ الفلترة حسب التصنيف
  - 📄 Pagination (6 مقالات في كل صفحة)
  - 👁️ تبديل عرض Grid/List

✅ **صفحة تفاصيل المقال** - عرض المقال كامل مع مقالات مشابهة  
✅ **صفحة 404** - صفحة خطأ احترافية  
✅ **تصميم RTL** كامل للعربية  
✅ **Responsive** على جميع الأجهزة

---

## 🎨 التقنيات المستخدمة:

- React 18.2.0
- React Router DOM 6.20.0
- Vite 5.0.8
- Font Awesome 6.5.1

---

## 📁 هيكل المشروع:

```
adasa-blog-vite/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── HomePage.css
│   │   ├── BlogPage.jsx
│   │   ├── BlogPage.css
│   │   ├── BlogDetailsPage.jsx
│   │   ├── BlogDetailsPage.css
│   │   ├── NotFoundPage.jsx
│   │   └── NotFoundPage.css
│   ├── data/
│   │   └── posts.json (12 مقال)
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🎯 البيانات:

الملف `src/data/posts.json` يحتوي على **12 مقال** في مجالات:
- إضاءة
- بورتريه  
- طبيعة
- معالجة
- تصوير ليلي
- معدات
- تقنيات

---

## ⚡ أوامر مفيدة:

```bash
# تشغيل المشروع
npm run dev

# بناء المشروع للإنتاج
npm run build

# معاينة النسخة المبنية
npm run preview
```

---

## 📸 الصور:

المشروع يستخدم **Unsplash API** للصور التلقائية.  
لاستخدام صور محلية: ضعها في `public/` واستبدل الروابط في الكود.

---

## 🎨 تخصيص الألوان:

عدّل المتغيرات في `src/index.css`:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --accent-color: #f093fb;
}
```

---

## ✅ جاهز للاستخدام!

المشروع كامل وجاهز للتشغيل مباشرة 🚀

أي أسئلة؟ راجع `README.md` للمزيد من التفاصيل.
