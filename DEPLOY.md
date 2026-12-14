# Deploy — Lab 2 Study Site

موقع ثابت بلا خطوة بناء. `index.html` ملف واحد مكتفٍ بذاته (CSS وJavaScript داخله، بلا CDN)، يعمل بفتحه مباشرة دون إنترنت.

## GitHub Pages (منشور فعلًا)

- **الرابط:** https://3mar-baha.github.io/lab2-study-site/
- **المستودع:** https://github.com/3mar-baha/lab2-study-site

الإعدادات: Settings → Pages → Source = «Deploy from a branch»، الفرع `main`، المجلد `/ (root)`.

## التحديث لاحقًا

```bash
git add -A
git commit -m "update content"
git push
```

ثم انتظر دقيقة到一个 دقيقتين؛ GitHub Pages يعيد النشر تلقائيًا.

## التحقق بعد النشر

```bash
node tools/verify.mjs
node tools/verify-msvc.mjs
```

وافتح الرابط على الهاتف: كل صفحة يجب أن تعمل، والبحث، وزر النسخ، وتتبع التقدم، والطباعة.

## استضافة ثابتة أخرى

ارفع `index.html` إلى جذر أي استضافة ثابتة (Netlify Drop، Cloudflare Pages، خادم عادي). لا متغيرات بيئة ولا أوامر بناء. المسارات نسبية والموقع بلا اعتماديات خارجية.

## ملاحظات

- التوجيه بالهاش (`#t1`، `#exam`، ...) يعمل على أي استضافة ثابتة بلا قواعد إعادة كتابة.
- تتبع التقدم محفوظ في `localStorage` على نفس المتصفح والجهاز، ومفاتيحه `lab2-*`.
- الطباعة تطبع كل الصفحات بأكواد فاتحة وتفتح الحلول المخفية.
