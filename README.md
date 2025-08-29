# Open Same IDE

**IDE ويب مفتوح المصدر مستوحى من Same.new** 🚀

IDE ويب شامل مكتوب بـ Next.js يوفر تجربة تطوير كاملة في المتصفح مع دعم للغة العربية.

## ✨ الميزات

### 🖥️ محرر الكود المتقدم
- محرر Monaco Editor مع إبراز الأكواد
- دعم لغات البرمجة المتعددة (JavaScript, TypeScript, Python, وأكثر)
- تكملة تلقائية للكود وذكية
- تخصيص المظهر (فاتح/داكن)

### 📁 مستكشف الملفات
- واجهة سهلة لاستكشاف وإدارة الملفات
- إنشاء وحذف وتعديل الملفات
- دعم المجلدات والهيكل الشجري

### 🖼️ المعاينة المباشرة
- معاينة مباشرة للتطبيقات
- دعم HTML, CSS, JavaScript
- تحديث تلقائي عند تعديل الكود

### 💻 الطرفية المدمجة
- طرفية كاملة في المتصفح
- تنفيذ أوامر النظام
- دعم npm, git, وأدوات التطوير

### 🤖 الذكاء الاصطناعي المدمج
- شات ذكي لمساعدة المطورين
- اقتراحات للكود وحل المشاكل
- دعم الاستفسارات البرمجية

### 🌐 الخلفية والـ SDK
- API خلفية قوية
- SDK للتكامل مع أدوات أخرى
- دعم المكونات الإضافية

## 🚀 التشغيل السريع

### التشغيل المحلي

```bash
# استنساخ المشروع
git clone https://github.com/your-username/open-same-ide.git
cd open-same-ide

# تثبيت المتطلبات
bun install

# تشغيل خادم التطوير
bun run dev
```

افتح [http://localhost:3000](http://localhost:3000) في متصفحك لرؤية IDE.

### النشر على السحابة

#### Vercel (مُوصى به)
```bash
npm i -g vercel
vercel --prod
```

#### Netlify
```bash
npm run build
# رفع مجلد .next إلى Netlify
```

#### Docker
```bash
docker build -t open-same-ide .
docker run -p 3000:3000 open-same-ide
```

## 🛠️ تقنيات المشروع

- **Frontend**: Next.js 15, React 18, TypeScript
- **UI**: Tailwind CSS, Lucide React
- **محرر الكود**: Monaco Editor
- **أدوات التطوير**: ESLint, Biome, Turbopack
- **نشر**: Vercel, Netlify جاهز

## 📁 هيكل المشروع

```
open-same-ide/
├── src/
│   ├── app/
│   │   ├── page.tsx          # الصفحة الرئيسية للـ IDE
│   │   ├── layout.tsx        # تخطيط التطبيق
│   │   └── globals.css       # أنماط عامة
│   └── lib/
│       └── utils.ts          # دوال مساعدة
├── public/                   # ملفات عامة
├── package.json              # إعدادات المشروع
└── README.md                 # هذا الملف
```

## 🤝 المساهمة

نرحب بالمساهمات! إليك كيفية البدء:

1. Fork المشروع
2. إنشاء فرع للميزة الجديدة (`git checkout -b feature/AmazingFeature`)
3. Commit تغييراتك (`git commit -m 'Add some AmazingFeature'`)
4. Push للفرع (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## 📝 المهام القادمة

- [ ] تحسين مستكشف الملفات مع إمكانيات أكثر
- [ ] إضافة دعم Git مدمج
- [ ] تطوير الطرفية لتكون أكثر تفاعلية
- [ ] إضافة نظام المكونات الإضافية
- [ ] تحسين تكامل الذكاء الاصطناعي
- [ ] دعم العمل التعاوني المباشر
- [ ] إضافة قوالب مشاريع جاهزة

## 📄 الترخيص

هذا المشروع مرخص تحت ترخيص MIT - راجع ملف [LICENSE](LICENSE) للتفاصيل.

## 🌟 شكر خاص

- مستوحى من [Same.new](https://same.new) - منصة تطوير رائعة
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) لمحرر الكود القوي
- [Next.js](https://nextjs.org/) للإطار المتميز

---

<div align="center">
  <p>صُنع بـ ❤️ للمطورين العرب</p>
  <p>⭐ لا تنس إعطاء نجمة للمشروع إذا أعجبك!</p>
</div>
