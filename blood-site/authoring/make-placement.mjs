import { readFileSync, writeFileSync } from 'node:fs';
const { ideas } = JSON.parse(readFileSync('resolved.json','utf8'));
let out = '# جدول الموضع سؤالًا بسؤال — 30 ديسمبر 2026\n\n';
out += 'الدور: **نمط 1** = السؤال الأصلي الحرفي للدراسة؛ **نمط 2** = سؤال مؤلف مشابه غير محلول؛ **نمط 3** = نصيب الفكرة في الامتحان الشامل. اللاب = أعلى لاب يختبره السؤال وفق PLACEMENT-MAP.md، والمتطلبات السابقة مرتبطة داخل صفحة الفكرة.\n\n';
out += '| # | الفكرة/المعرف | الملف والسؤال | اللاب/التصنيف | النمط 1 (أصلي) | النمط 2 (مؤلف) | النمط 3 | الصعوبة |\n|---|---|---|---|---|---|---|---|\n';
for (const x of ideas) out += `| ${x.num} | ${x.title} (\`${x.id}\`) | ${x.p1.source} | ${x.lab} | ${x.p1.title} | ${x.p2.title} | ${x.p3.title} | ${x.difficulty} |\n`;
out += `\nعدد الصفوف: ${ideas.length}.\n\n`;
out += '## Testbank.pdf بالفكرة\n\n| الصفحة | الفكرة | الربط | الحالة |\n|---|---|---|---|\n';
out += '| 2 | أكبر ثلاثة أعداد بـif و&& بلا else | `max3` | مغطى بالنص نفسه |\n';
out += '| 3 | z=2x²+3y ثم فروع الطباعة وswitch | `quiz8-piecewise` | مغطى بمثال مختلف |\n';
out += '| 5 | مجموعة x!/(2x+3) وهرم أرقام وشكل X | `series-m` | مغطى |\n';
out += '| 6 | MIDEXAM: قائمة r (اسم، تعديل n، count/max/sum، شكل Rows) | `testbank-p6-midterm` | محوّل بثلاثية كاملة |\n';
out += '| 7 | MIDEXAM: قطع، متسلسلة، أصغر سالب، ساعة رملية | `testbank-p7-mid` | محوّل بثلاثية كاملة |\n';
out += '| 9 | حزمة دوال لمصفوفة 25 int و6 char | `testbank-p9-toolkit` | محوّل بثلاثية كاملة |\n';
out += '| 12–13 | نهائي 5×5: Fill وProduct وعدّ الأقطار وTotal وCountelements | `testbank-p12-final` | محوّل بثلاثية كاملة |\n';
out += '| 14 | نهائي Form 2: double 6×6، حدود، كسور، إشارات، Product، عدّ | `testbank-p14-final` | محوّل بثلاثية كاملة |\n';
out += '| 10 | 5×5 وأقطار في Y[9] ومتوسط الزوجي وعدّ تحت القطر | `testbank-p10-diagonals` | محوّل بثلاثية كاملة |\n';
out += '| 15–18 | خمس دوال float وقائمة while/switch | `testbank-p15-functions` | محوّل بثلاثية كاملة |\n';
out += '| 4، 8، 11 | برامج متعددة أو نصوص صغيرة غير مقروءة | ثلاثيات جزئية | غير محوّل كبرنامج كامل؛ التفاصيل في TESTBANK-MAP.md |\n';
out += '| 19 | روابط QR فقط | — | لا سؤال |\n\n';
out += '## ما لم يوضع بعد\n\n- Testbank.pdf: الصفحات 4 و8 و11 لم تُحوّل كبرنامج كامل؛ الشكل في 4 غير واضح تحت العلامة المائية، وصورة العرض في 8 ضبابية، وفروع 11 متعددة مع رسم صغير وصياغة ملتبسة. الصفحات 2 و3 و5 مغطاة فكريًا بثلاثيات قائمة، والتفاصيل في TESTBANK-MAP.md.\n- فاينل 1 Q1 (إنشاء المشروع) مغطى مفهوميًا بـLab1 وليس له صف منفصل.\n';
writeFileSync('D:/Downloads/lab2-study-site/lab2-study-site/PLACEMENT-TABLE.md', out, 'utf8');
console.log('rows', ideas.length);





