// Authored data for the 36 end-of-topic test questions.
// Each test gets: a requirements box, a real demo program (compiled and run to
// produce the console sample), the model answer, an explanation and specific
// common mistakes. `stdin` is piped input for the demo; `session` (optional) is
// the typed lines for the console transcript (defaults to stdin split by \n).
export default {
  t1q1: {
    req: {
      inputs: ['الكود المعطى: `int x = 5; double y = 2;` ثم التعبيران `x / 2` و`x / y` مطبوعين على سطر واحد.'],
      outputs: ['اكتب في الصندوق الناتج المطبوع: الرقمان مفصولان بمسافة واحدة، الأول ناتج `x / 2` والثاني `x / y`.'],
      constraints: ['أجب بلا تشغيل: حدّد نوعَي طرفَي كل قسمة قبل الناتج.'],
      libs: ['`<iostream>` (الكود المعطى).'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int x = 5;
    double y = 2;
    cout << x / 2 << " " << x / y << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '2 2.5',
    explain: '`x / 2` قسمة صحيحة لأن الطرفين int فتُقصّ الكسرة (2)، و`x / y` فيها double فيصير الناتج عشريًا (2.5).',
    mistakes: ['كتابة 2.5 للناتج الأول (نسيان أن الطرفين int).', 'كتابة 2 للناتج الثاني.'],
  },
  t1q2: {
    req: {
      inputs: ['الكود المعطى: `char c = "A";` وطباعة `c`.'],
      outputs: ['اكتب في الصندوق: صح أم خطأ، ثم سطر التعريف الصحيح إذا كان خطأ، ثم ما يُطبع.'],
      constraints: ['أجب بجملة قصيرة: الحكم + الصيغة الصحيحة + سبب واحد يتعلق بنوعي char و string.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    char c = 'A';
    cout << c << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: 'خطأ. `char` يقبل حرفًا واحدًا بين علامتي تنصيص مفردتين: `char c = \'A\';`، والمزدوجتان للنصوص `string`. النسخة الخاطئة لا تترجم أصلًا.',
    explain: 'الشاشة أدناه تشغّل النسخة المصححة وتطبع A؛ ليس للنسخة الخاطئة ناتج لأنه لا يوجد ملف تنفيذي.',
    mistakes: ['الاكتفاء بـ«خطأ» بلا الصيغة الصحيحة.', 'اعتبار `"A"` حرفًا في ++C.'],
  },
  t1q3: {
    req: {
      inputs: ['الكود المعطى: `int total;` ثم محاولة طباعته مباشرة دون إسناد.'],
      outputs: ['اكتب في الصندوق: ما قيمة total؟ ثم التصحيح الذي يجعل الاستعمال آمنًا.'],
      constraints: ['أجب بجملة واحدة: وصف القيمة الحالية + التهيئة الصحيحة.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int total = 0;
    total += 5;
    cout << total << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: 'قيمته غير معروفة (undefined)؛ لا تقرأه قبل إسناد قيمة. التصحيح: `int total = 0;` ثم الاستعمال.',
    explain: 'المتغير المحلي غير المهيأ يحمل قيمة قديمة عشوائية من الذاكرة. الشاشة تشغّل النسخة المهيأة فتطبع 5.',
    mistakes: ['القول «دائمًا 0» (قد يقودك المُصرِّف إلى 0 لكنه ليس قاعدة).', 'القول إن التصحيح هو `int total = 1;` بلا سبب.'],
  },
  t1q4: {
    req: {
      inputs: ['المطلوب قراءة عمر ومعدل من لوحة المفاتيح؛ لا قيم ثابتة في السؤال.'],
      outputs: ['اكتب في الصندوق السطر (أو السطرين) الذي يعرّف متغيرين مناسبين ثم يقرأهما بأمر `cin` واحد.'],
      constraints: ['اختر نوعًا مناسبًا لكل قيمة: العمر صحيح والمعدل عشري.', 'رتّب المتغيرين في cin بنفس ترتيب الإدخال.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int age;
    double gpa;
    cout << "Enter age and gpa: ";
    cin >> age >> gpa;
    cout << "Age: " << age << " GPA: " << gpa << endl;
    return 0;
}`,
      stdin: '20 3.5',
    },
    answer: '`int age; double gpa; cin >> age >> gpa;`',
    explain: 'النوعان يطابقان القيمتين: العمر int والمعدل double، و`cin` المتسلسل يقرأهما بالترتيب.',
    mistakes: ['تعريف العمر `double` أو المعدل `int` فيُقصّ الكسر.', 'نسيان الفاصلة المنقوطة في نهاية السطر.'],
  },
  t1q5: {
    req: {
      inputs: ['الكود المعطى: `bool b = false;` ثم `cout << b;`.'],
      outputs: ['اكتب في الصندوق الرقم الذي يُطبع.'],
      constraints: ['أجب برقم واحد.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    bool b = false;
    cout << b << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '0',
    explain: 'افتراضيًا يطبع `cout` قيمة `bool` على شكل 1 للصحيح و0 للخاطئ؛ لا يطبع الكلمتين true/false إلا مع boolalpha.',
    mistakes: ['كتابة false.', 'الاعتقاد أن bool لا يُطبع.'],
  },
  t1q6: {
    req: {
      inputs: ['الأسماء المعطاة للفحص: `2ndMark` و`my_mark` و`int` و`Mark2`.'],
      outputs: ['اكتب في الصندوق الأسماء الصالحة فقط مفصولة بفاصلة (أو واو)، ثم سبب استبعاد كل اسم غير صالح.'],
      constraints: ['طبّق قاعدتي الاسم: كيف يبدأ؟ وهل هو كلمة محجوزة؟'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int my_mark = 90;
    int Mark2 = 95;
    cout << my_mark << " " << Mark2 << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: 'الصالحان: `my_mark` و`Mark2`. `2ndMark` يبدأ برقم، و`int` كلمة محجوزة في اللغة.',
    explain: 'الشاشة تبرهن أن الاسمين الصالحين يترجمان ويُستعملان في متغيرين.',
    mistakes: ['اعتبار `Mark2` خطأ لأن فيه رقمًا (الرقم ممنوع في البداية فقط).', 'اعتبار `int` اسمًا صالحًا لأنه كلمة قصيرة.'],
  },
  t2q1: {
    req: {
      inputs: ['الكود المعطى: `int x = 5;` ثم طباعة `x++` ثم `++x` ثم `x` (كل واحدة في سطر).'],
      outputs: ['اكتب في الصندوق ثلاثة أسطر: قيمة كل طباعة بالترتيب.'],
      constraints: ['أجب بلا تشغيل: حدّد لكل تعبير هل تُقرأ القيمة قبل الزيادة أم بعدها.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int x = 5;
    cout << x++ << endl;
    cout << ++x << endl;
    cout << x << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '5 ثم 7 ثم 7 (ثلاثة أسطر).',
    explain: '`x++` تطبع القيمة القديمة 5 ثم تصبح x=6، و`++x` تزيد أولًا فتصبح 7 وتطبعها، ثم تطبع x وهي 7.',
    mistakes: ['كتابة 6 في أول سطر (الزيادة البعدية تطبع القديم).', 'نسيان أن x صارت 7 بعد ++x.'],
  },
  t2q2: {
    req: {
      inputs: ['الكود المعطى: `cout << 7/2 << " " << 7.0/2 << " " << 7%2;`'],
      outputs: ['اكتب في الصندوق السطر المطبوع حرفيًا (مع المسافات بين القيم).'],
      constraints: ['أجب بلا تشغيل: انتبه إلى نوع كل طرف في كل عملية.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    cout << 7/2 << " " << 7.0/2 << " " << 7%2 << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '3 3.5 1',
    explain: '`7/2` قسمة صحيحة (3)، `7.0/2` قسمة حقيقية لأن 7.0 من نوع double (3.5)، `7%2` باقي القسمة (1).',
    mistakes: ['كتابة 3.5 للمرة الأولى.', 'نسيان المسافات فتتصل الأرقام.'],
  },
  t2q3: {
    req: {
      inputs: ['التعبير المعطى: `19 + (5/2) + 4%2 - 6*3`.'],
      outputs: ['اكتب في الصندوق الرقم النهائي فقط.'],
      constraints: ['أجب بلا تشغيل: طبّق الأولوية خطوة خطوة (أقواس، ثم * / %، ثم + -).'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    cout << 19 + (5 / 2) + 4 % 2 - 6 * 3 << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '3',
    explain: 'الأقواس: 5/2=2؛ ثم `%` و`*`: 4%2=0 و6*3=18؛ ثم الجمع والطرح: 19+2+0−18=3.',
    mistakes: ['حساب 5/2 = 2.5 (قسمة صحيحة).', 'حساب 4%2 = 2.'],
  },
  t2q4: {
    req: {
      inputs: ['الكود المعطى: `int a = 10;` ثم `cout << ((a<100)&&(a%2==0)) << ((a<10)||(a%2==0)) << (!(a%2==0));` بلا endl ولا مسافات.'],
      outputs: ['اكتب في الصندوق سلسلة الأصفار والآحاد المطبوعة بالترتيب دون مسافات.'],
      constraints: ['أجب بلا تشغيل: قيّم كل قوس لوحده أولًا.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int a = 10;
    cout << ((a < 100) && (a % 2 == 0)) << ((a < 10) || (a % 2 == 0)) << (!(a % 2 == 0)) << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '110',
    explain: 'الأول: 1 && 1 = 1. الثاني: 0 || 1 = 1. الثالث: !1 = 0. وبلا مسافات تُطبع متلاصقة 110.',
    mistakes: ['وضع مسافات بين القيم.', 'الاعتقاد أن || تحتاج الطرفين صحيحين.'],
  },
  t2q5: {
    req: {
      inputs: ['الكود الخاطئ: `if (x = 5) cout << "five";`'],
      outputs: ['اكتب في الصندوق السطر المصحح، ثم سببًا من جملة واحدة.'],
      constraints: ['لا تغيّر النية: الشرط أن يساوي x العدد 5.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int x = 0;
    if (x == 5) cout << "five";
    else cout << "not five";
    cout << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '`if (x == 5) cout << "five";`؛ فالصيغة الأصلية تُسند 5 إلى x فيكون الشرط 5 (صحيحًا دائمًا).',
    explain: 'الشاشة تشغّل النسخة المصححة مع x=0 فتطبع not five (لأن x لا يساوي 5)؛ ومع x=5 تطبع five. الإسناد `=` قيمة، والمقارنة `==` شرط.',
    mistakes: ['قول «التركيب صحيح» دون تصحيح `=` إلى `==`.', 'الاعتقاد أن `if (5)` خطأ تجميع.'],
  },
  t2q6: {
    req: {
      inputs: ['الكود المعطى: `int x = 10; x /= 3; cout << x;`'],
      outputs: ['اكتب في الصندوق الرقم المطبوع، ثم السبب في جملة.'],
      constraints: ['أجب بلا تشغيل: انظر إلى نوع المتغير x.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int x = 10;
    x /= 3;
    cout << x << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '3؛ لأن x من نوع `int` فالقسمة صحيحة تقصّ الكسرة.',
    explain: '`x /= 3` تعني `x = x / 3`، والقسمة هنا بين عددين صحيحين فتكون النتيجة 3.',
    mistakes: ['كتابة 3.33 لأن `/= ` تعمل حسب نوع x لا حسب الشكل العشري.'],
  },
  t3q1: {
    req: {
      inputs: ['الكود المعطى: `int num = 8, total = 0;` ثم الشرط المركّب `num >= 0 && num <= 10` مع `total += num; num = num - 2;` ثم طباعة `total` و`num` بمسافة.'],
      outputs: ['اكتب في الصندوق الرقمين المطبوعين مفصولين بمسافة.'],
      constraints: ['تتبّع يدوي: هل يدخل الشرط؟ وماذا يصبح num بعده؟'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int num = 8, total = 0;
    if (num >= 0 && num <= 10) {
        total += num;
        num = num - 2;
    }
    cout << total << " " << num << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '8 6',
    explain: '8 يقع داخل 0–10 فيُجمع إلى total فيصبح 8، ثم ينقص num بمقدار 2 فيصبح 6.',
    mistakes: ['كتابة 8 8 (نسيان num = num - 2).', 'كتابة 0 8 (الاعتقاد أن الشرط خاطئ).'],
  },
  t3q2: {
    req: {
      inputs: ['المعطى: `char mark = \'C\';` وسلسلة حالات: A ← Excellent!، B وC ← Well done! (B بلا كود وC بلا break بينهما)، default ← Invalid mark.'],
      outputs: ['اكتب في الصندوق النص المطبوع بالضبط.'],
      constraints: ['أجب بلا تشغيل: لاحظ الحالتين B وC المتجاورتين.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    char mark = 'C';
    switch (mark) {
        case 'A': cout << "Excellent!" << endl; break;
        case 'B':
        case 'C': cout << "Well done!" << endl; break;
        default: cout << "Invalid mark" << endl;
    }
    return 0;
}`,
      stdin: '',
    },
    answer: 'Well done!',
    explain: 'C حالة مستقلة تنفّذ الكود المشترك مع B (Well done!) ثم break.',
    mistakes: ['كتابة Invalid mark لأن C ليست حالة مستقلة في الكود.', 'كتابة Excellent!'],
  },
  t3q3: {
    req: {
      inputs: ['المعطى: حالة A بلا break قبل الحالة B/C، ثم default؛ ودخل المستخدم الحرف A.'],
      outputs: ['اكتب في الصندوق الأسطر المطبوعة بالترتيب.'],
      constraints: ['أجب بلا تشغيل: تذكّر أن غياب break يكمل التنفيذ للحالة التالية دون فحص شرطها.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    char mark = 'A';
    switch (mark) {
        case 'A': cout << "Excellent!" << endl;
        case 'B':
        case 'C': cout << "Well done!" << endl; break;
        default: cout << "Invalid mark" << endl;
    }
    return 0;
}`,
      stdin: '',
    },
    answer: 'يطبع `Excellent!` ثم `Well done!` (fall-through من A إلى B ثم C).',
    explain: 'بعد تنفيذ كود A بلا break يكمل التنفيذ إلى كود الحالة التالية (Well done!) ثم يتوقف عند break.',
    mistakes: ['كتابة Excellent! فقط.', 'الاعتقاد أن switch يعيد فحص الشرط عند الانتقال.'],
  },
  t3q4: {
    req: {
      inputs: ['المطلوب شرط C++ يعبّر عن: العدد بين 1 و100 (شاملًا الطرفين) ومضاعف للعدد 5.'],
      outputs: ['اكتب في الصندوق التعبير فقط (الذي يوضع داخل `if (...)`)، بلا `if` ولا طباعة.'],
      constraints: ['استعمل `&&` و`%`.'],
      libs: ['لا تحتاج ترويسة.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    cout << (15 >= 1 && 15 <= 100 && 15 % 5 == 0) << endl;
    cout << (0 >= 1 && 0 <= 100 && 0 % 5 == 0) << endl;
    cout << (105 >= 1 && 105 <= 100 && 105 % 5 == 0) << endl;
    cout << (30 >= 1 && 30 <= 100 && 30 % 5 == 0) << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '`n >= 1 && n <= 100 && n % 5 == 0`',
    explain: 'الشاشة تختبر ثلاث قيم: 15 (تنطبق)، 0 (لا)، 105 (لا)، و30 (تنطبق).',
    mistakes: ['كتابة `n % 5 = 0` بعلامة إسناد واحدة.', 'ترك الحد الأعلى أو السفلي.', 'استعمال `||` بدل `&&`.'],
  },
  t3q5: {
    req: {
      inputs: ['السؤال: لماذا لا تصلح `switch` لتصنيف مجالات مثل 90–100 و80–89؟ والشاشة تشغّل الحل البديل `switch (mark / 10)`.'],
      outputs: ['اكتب في الصندوق: ما الذي يقبله switch من قيم، ثم الحل البديل بجملة.'],
      constraints: ['أجب بجملتين كحد أقصى.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int mark = 95;
    switch (mark / 10) {
        case 10:
        case 9: cout << "A" << endl; break;
        case 8: cout << "B" << endl; break;
        case 7: cout << "C" << endl; break;
        case 6: cout << "D" << endl; break;
        default: cout << "F" << endl;
    }
    return 0;
}`,
      stdin: '',
    },
    answer: '`switch` تقارن قيمًا ثابتة منفصلة لا مجالات، فلا يمكن كتابة `case 90..100`. المجالات تُكتب بـ `if/else if`، أو بقسمة صحيحة `mark / 10` ثم `switch` على القيم 10 و9 و8 و7 و6.',
    explain: 'الشاشة تشغّل الحل البديل: 95 / 10 = 9 فتقع في case 9 (المشتركة مع 10) وتطبع A.',
    mistakes: ['الاعتقاد أن switch يقبل مدى مثل `case 90-100`.', 'نسيان أن القسمة الصحيحة تلغي الفاصلة العشرية.'],
  },
  t3q6: {
    req: {
      inputs: ['الكود المعطى: `int n = -3; if (n > 0) cout << "pos"; cout << "done";`'],
      outputs: ['اكتب في الصندوق الناتج بالضبط.'],
      constraints: ['تتبّع يدوي: أي عبارة داخل if وأيها خارجها؟'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int n = -3;
    if (n > 0) cout << "pos";
    cout << "done" << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: 'done',
    explain: 'الشرط خاطئ فلا تُطبع pos، وسطر done خارج if فيُنفَّذ دائمًا.',
    mistakes: ['كتابة posdone.', 'الاعتقاد أن بلا أقواس كل السطور التالية داخل if.'],
  },
  t4q1: {
    req: {
      inputs: ['الكود المعطى: `int s = 0; for (int i = 2; i <= 10; i += 2) s += i; cout << s;`'],
      outputs: ['اكتب في الصندوق الرقم المطبوع.'],
      constraints: ['تتبّع يدوي: اكتب قيم i ثم المجموع.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int s = 0;
    for (int i = 2; i <= 10; i += 2) s += i;
    cout << s << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '30',
    explain: 'قيم i هي 2 و4 و6 و8 و10 ومجموعها 30.',
    mistakes: ['حساب 1+3+5+7+9 (خطوة 2 من 1).', 'إسقاط 10 بسبب الشرط `< 10`.'],
  },
  t4q2: {
    req: {
      inputs: ['الكود المعطى: `int i = 10; do { cout << i << " "; i++; } while (i < 5);`'],
      outputs: ['اكتب في الصندوق ما يُطبع بالضبط (لاحظ المسافة بعد الرقم).'],
      constraints: ['تتبّع يدوي: متى يُفحص الشرط في do-while؟'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int i = 10;
    do {
        cout << i << " ";
        i++;
    } while (i < 5);
    cout << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '`10 ` (يطبع 10 مرة واحدة ثم يتوقف).',
    explain: 'في do-while يُفحص الشرط بعد التنفيذ فتُنفَّذ الحلقة مرة على الأقل؛ ثم i=11 فيكون الشرط خاطئًا.',
    mistakes: ['كتابة «لا شيء» لأن الشرط خاطئ.', 'تكرار الرقم خمس مرات.'],
  },
  t4q3: {
    req: {
      inputs: ['الكود المعطى: `for (int i = 10; i >= 1; i--) cout << i << " ";`'],
      outputs: ['اكتب في الصندوق: أول قيمة تُطبع، ثم آخر قيمة، ثم عدد القيم.'],
      constraints: ['تتبّع يدوي: اتجاه التحديث وشرط التوقف.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    for (int i = 10; i >= 1; i--) cout << i << " ";
    cout << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: 'أولها 10 وآخرها 1، والعدد عشر قيم.',
    explain: 'تبدأ i من 10 وتنقص بواحد وشرط البقاء i >= 1 فتنتهي عند 1.',
    mistakes: ['الاكتفاء بذكر الرقمين دون العدد.', 'اعتبار أن آخرها 0.'],
  },
  t4q4: {
    req: {
      inputs: ['السؤال: لماذا يبدأ المضروب من 1 والمجموع من 0؟ والشاشة تشغّل أربع حالات: مجموع من 0، مجموع من 1، مضروب من 1، مضروب من 0.'],
      outputs: ['اكتب في الصندوق: العنصر المحايد لكل عملية، وماذا يحدث لو بدأت من القيمة الخاطئة، مع الاستشهاد بأرقام الشاشة إن شئت.'],
      constraints: ['اذكر دور الرقم 0 في الضرب والرقم 1 في الجمع.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int sum = 0;
    for (int i = 1; i <= 10; i++) sum += i;
    cout << "sum from 0 = " << sum << endl;
    int badSum = 1;
    for (int i = 1; i <= 10; i++) badSum += i;
    cout << "sum from 1 = " << badSum << endl;
    int fact = 1;
    for (int i = 1; i <= 5; i++) fact *= i;
    cout << "fact from 1 = " << fact << endl;
    int badFact = 0;
    for (int i = 1; i <= 5; i++) badFact *= i;
    cout << "fact from 0 = " << badFact << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: 'المجموع يبدأ من 0 (العنصر المحايد للجمع) والمضروب من 1 (العنصر المحايد للضرب)؛ بدء المضروب من 0 يصفّر الناتج (الشاشة: fact from 0 = 0)، وبدء المجموع من 1 يضيف واحدًا زائدًا (sum from 1 = 56 بدل 55).',
    explain: 'العنصر المحايد هو الذي لا يغيّر الناتج عند بدء التراكم منه: 0 للجمع و1 للضرب.',
    mistakes: ['قول «تقليد» بدل ذكر العنصر المحايد.', 'تهيئة المضروب من 0.'],
  },
  t4q5: {
    req: {
      inputs: ['الكود المعطى: `int i = 1; while (i <= 5) { cout << i; }` (حلقة لا نهائية لأن i لا تتغير).'],
      outputs: ['اكتب في الصندوق السطر المصحح.'],
      constraints: ['أبقِ `while` ولا تغيّر الناتج المطلوب (الأعداد من 1 إلى 5).'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int i = 1;
    while (i <= 5) {
        cout << i << " ";
        i++;
    }
    cout << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: 'أضف `i++;` داخل الجسم: `while (i <= 5) { cout << i << " "; i++; }`',
    explain: 'الشرط يعتمد على i فلا بد أن يتغير داخل الحلقة؛ وإلا بقي i=1 إلى الأبد.',
    mistakes: ['وضع i++ بعد الحلقة أو خارجها.', 'تغيير الشرط إلى true بلا تحديث للـ i.'],
  },
  t4q6: {
    req: {
      inputs: ['المطلوب: طباعة مضاعفات 3 من 3 إلى 30.'],
      outputs: ['اكتب في الصندوق حلقة `for` واحدة تطبع الأعداد مفصولة بفراغ.'],
      constraints: ['استعمل `for` بخطوة `i += 3`.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    for (int i = 3; i <= 30; i += 3) cout << i << " ";
    cout << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '`for (int i = 3; i <= 30; i += 3) cout << i << " ";`',
    explain: 'البدء من 3 والخطوة 3 والشرط `<= 30` يطبع 3 و6 ... و30.',
    mistakes: ['الشرط `i < 30` فتسقط 30.', 'البدء من 1 مع `% 3` بدل استخدام الخطوة.'],
  },
  t5q1: {
    req: {
      inputs: ['السؤال: هرم وسطي، الصف i فيه (n − i) فراغًا ثم (2i − 1) نجمة. والشاشة تشغّل الهرم بـ n = 6.'],
      outputs: ['اكتب في الصندوق: عدد نجوم الصف الرابع، ثم عدد فراغاته إذا n = 6.'],
      constraints: ['احسب من المعادلتين 2i−1 وn−i، ويمكنك التحقق من الشاشة.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int n = 6;
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) cout << " ";
        for (int j = 1; j <= 2 * i - 1; j++) cout << "*";
        cout << endl;
    }
    return 0;
}`,
      stdin: '',
    },
    answer: 'النجوم: 2×4−1 = 7. الفراغات: 6−4 = 2.',
    explain: 'الصف الرابع في الشاشة يبدأ بفراغين ثم 7 نجوم.',
    mistakes: ['حساب 2i = 8 نجوم.', 'عدّ 3 فراغات بدل 2.'],
  },
  t5q2: {
    req: {
      inputs: ['الكود المعطى: حلقتان من 1 إلى 5؛ الأولى تتوقف عند 3 بـ break والثانية تتخطى 3 بـ continue (كل قيمة تليها فراغ).'],
      outputs: ['اكتب في الصندوق: ما تطبعه الحلقة الأولى، ثم ما تطبعه الثانية.'],
      constraints: ['تتبّع يدوي: الفرق بين الخروج من الحلقة وتخطي الدورة.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    for (int i = 1; i <= 5; i++) { if (i == 3) break; cout << i << " "; }
    cout << endl;
    for (int i = 1; i <= 5; i++) { if (i == 3) continue; cout << i << " "; }
    cout << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: 'مع break: 1 ثم 2 (يتوقف). مع continue: 1 ثم 2 ثم 4 ثم 5 (يتخطى 3).',
    explain: 'break تخرج من الحلقة كلها، وcontinue تتجاوز بقية الدورة الحالية فقط.',
    mistakes: ['قول إن break تتخطى 3 فقط وتكمل.', 'نسيان 4 و5 في ناتج continue.'],
  },
  t5q3: {
    req: {
      inputs: ['السؤال: المربع المفرّغ، الصف i والعمود j وضلع n.'],
      outputs: ['اكتب في الصندوق الشرط الذي يكون صحيحًا عند النجمة فقط.'],
      constraints: ['استعمل `==` و`||`.'],
      libs: ['لا تحتاج ترويسة.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int n = 4;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            if (i == 1 || i == n || j == 1 || j == n) cout << "*";
            else cout << " ";
        }
        cout << endl;
    }
    return 0;
}`,
      stdin: '',
    },
    answer: '`i == 1 || i == n || j == 1 || j == n`',
    explain: 'النجمة على الحدود: الصف الأول أو الأخير أو العمود الأول أو الأخير.',
    mistakes: ['نسيان الجانبين (العمود الأول أو الأخير).', 'استعمال `&&` بين الشروط فلا تتحقق إلا في الزوايا.'],
  },
  t5q4: {
    req: {
      inputs: ['السؤال: شبكة n×n مرسومة بقطرين.'],
      outputs: ['اكتب في الصندوق الشرطين اللذين يحددان نجمة X.'],
      constraints: ['استعمل `||` بين الشرطين.'],
      libs: ['لا تحتاج ترويسة.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int n = 5;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            if (j == i || j == n + 1 - i) cout << "X";
            else cout << " ";
        }
        cout << endl;
    }
    return 0;
}`,
      stdin: '',
    },
    answer: '`j == i` للقطر الرئيسي و`j == n + 1 - i` للقطر الثاني.',
    explain: 'في الصف i نضع X في العمود الذي يساوي i (القطر الرئيسي) وفي العمود المقابل له من الطرف الآخر.',
    mistakes: ['كتابة `j == n - i` فينزاح القطر.', 'استعمال `&&` فلا يظهر إلا موضع التقاطع.'],
  },
  t5q5: {
    req: {
      inputs: ['السؤال: حلقة خارجية من 4 دورات وداخلية حدّها i (من 1 إلى i).'],
      outputs: ['اكتب في الصندوق عدد مرات تنفيذ جسم الحلقة الداخلية، مع كتابة المجموع.'],
      constraints: ['اجمع على i من 1 إلى 4.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int count = 0;
    for (int i = 1; i <= 4; i++)
        for (int j = 1; j <= i; j++) count++;
    cout << count << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '1+2+3+4 = 10 مرات.',
    explain: 'في كل دورة خارجية تُنفَّذ الداخلية i مرة؛ الشاشة تعدّها وتطبع 10.',
    mistakes: ['ضرب 4×4 = 16.', 'حساب 1+2+3 فقط.'],
  },
  t5q6: {
    req: {
      inputs: ['السؤال: حلقات while متداخلة، لماذا نعيد `j = 1` داخل كل صف؟ والشاشة تشغّل جدول 3×3.'],
      outputs: ['اكتب في الصندوق جملة تشرح ما يحدث لو حذفت `j = 1`، مع القيمة التي تصل إليها j.'],
      constraints: ['أجب بجملة واحدة.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int main() {
    int i = 1;
    while (i <= 3) {
        int j = 1;
        while (j <= 3) { cout << i * j << " "; j++; }
        cout << endl;
        i++;
    }
    return 0;
}`,
      stdin: '',
    },
    answer: 'لأن j تصل إلى 4 بعد الصف الأول؛ وبدون `j = 1` في بداية كل صف يكون الشرط `j <= 3` خاطئًا فلا تُنفَّذ الحلقة الداخلية في الصفوف التالية.',
    explain: 'الشاشة تطبع الجدول 3×3 لأن j تُهيَّأ من جديد في كل دورة خارجية.',
    mistakes: ['قول «لإعادة الضبط» بلا ذكر قيمة j النهائية (4).', 'الاعتقاد أن j تعود صفرًا تلقائيًا.'],
  },
  t6q1: {
    req: {
      inputs: ['القيم: `floor(10.25)` و`ceil(10.25)` و`fabs(-3.5)`.'],
      outputs: ['اكتب في الصندوق القيم الثلاث بالترتيب مفصولة بمسافات.'],
      constraints: ['تذكّر الفرق بين floor (لأسفل) وceil (لأعلى) مع الكسر.'],
      libs: ['`<iostream>` و`<cmath>`.'],
    },
    demo: {
      code: `#include <iostream>
#include <cmath>
using namespace std;
int main() {
    cout << floor(10.25) << " " << ceil(10.25) << " " << fabs(-3.5) << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '10 11 3.5',
    explain: 'floor(10.25)=10، وceil(10.25)=11، وfabs(-3.5)=3.5.',
    mistakes: ['كتابة fabs(-3.5) = -3.5.', 'عكس الناتجين الأولين.'],
  },
  t6q2: {
    req: {
      inputs: ['السؤال: لماذا تتكرر الأعداد دون srand؟ والشاشة تشغّل `srand(1)` ثم قيمتين من `rand()`.'],
      outputs: ['اكتب في الصندوق: سبب التكرار، وكيف تجعل العشوائية مختلفة في كل تشغيل.'],
      constraints: ['اذكر أن البذرة الافتراضية = 1، واسم الدالة التي تغيّرها.'],
      libs: ['`<iostream>` و`<cstdlib>` و`<ctime>` (للحل).'],
    },
    demo: {
      code: `#include <iostream>
#include <cstdlib>
using namespace std;
int main() {
    srand(1);
    cout << rand() << " " << rand() << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: 'لأن البذرة الافتراضية ثابتة (1) فتتكرر السلسلة نفسها في كل تشغيل. الحل: `srand(time(0));` مرة واحدة قبل الاستعمال مع `#include <ctime>`.',
    explain: 'الشاشة تزرع البذرة 1 صراحة؛ وستجد نفس القيمتين (41 و18467 على Visual Studio 2022) بلا srand لأن الافتراضي هو 1. القيم تختلف بحسب المترجم.',
    mistakes: ['وضع `srand` داخل الحلقة.', 'نسيان `#include <ctime>`.'],
  },
  t6q3: {
    req: {
      inputs: ['المطلوب: عدد عشوائي ضمن المجال المغلق [5، 15].'],
      outputs: ['اكتب في الصندوق الصيغة الكاملة (تعبير C++) التي تنتج عددًا بين 5 و15.'],
      constraints: ['استعمل `rand()` و`%`.'],
      libs: ['`<iostream>` و`<cstdlib>`.'],
    },
    demo: {
      code: `#include <iostream>
#include <cstdlib>
using namespace std;
int main() {
    for (int i = 0; i < 5; i++)
        cout << rand() % (15 + 1 - 5) + 5 << " ";
    cout << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: '`rand() % (15 + 1 - 5) + 5` أي `rand() % 11 + 5`.',
    explain: 'الصيغة `rand() % (last + 1 - first) + first`: عدد الفروق 11 فتبدأ من 0 إلى 10 ثم نضيف 5 فتقع بين 5 و15. الشاشة تولّد خمسة أعداد بالصيغة نفسها وكلها في المجال.',
    mistakes: ['كتابة `rand() % 15 + 5` فتخرج إلى 19.', 'نسيان `+ 5`.'],
  },
  t6q4: {
    req: {
      inputs: ['الكود الخاطئ: `void print() { return 5; }`'],
      outputs: ['اكتب في الصندوق التصحيح المناسب مع ذكر السبب.'],
      constraints: ['صحّح بطريقة واحدة: إما حذف return أو تغيير النوع.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
void print() { cout << 5 << endl; }
int main() {
    print();
    return 0;
}`,
      stdin: '',
    },
    answer: '`void` لا ترجع قيمة: احذف `return 5` واجعل الدالة تطبع مثلًا `void print() { cout << 5; }`، أو غيّر النوع إلى `int` فيُسمح بالإرجاع.',
    explain: 'الشاشة تشغّل النسخة المصححة وتطبع 5.',
    mistakes: ['قول «استبدل void بـ int» بلا ذكر إمكان حذف return.', 'إسناد نتيجة دالة void إلى متغير.'],
  },
  t6q5: {
    req: {
      inputs: ['السؤال: parameter مقابل argument. والشاشة تشغّل `add(3, 4)` وتطبع الناتج.'],
      outputs: ['اكتب في الصندوق تعريف كل مصطلح بجملة، مع الإشارة إلى a و b مقابل 3 و 4 في الشاشة.'],
      constraints: ['أجب بجملتين.'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int add(int a, int b) { return a + b; }
int main() {
    cout << add(3, 4) << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: 'الـ parameter هو المتغير المستقبِل في تعريف الدالة (a و b)، والـ argument هو القيمة الفعلية الممررة عند الاستدعاء (3 و 4).',
    explain: 'الشاشة: add تستقبل 3 في a و4 في b وتطبع 7.',
    mistakes: ['عكس التعريفين.', 'القول إنهما الشيء نفسه.'],
  },
  t6q6: {
    req: {
      inputs: ['السؤال: هل يرى `main` متغيرًا عُرّف داخل دالة أخرى؟ والشاشة تشغّل دالة تُعيد قيمة متغيرها المحلي.'],
      outputs: ['اكتب في الصندوق: نعم أم لا، ثم الطريقة الصحيحة لاستعمال القيمة من main.'],
      constraints: ['اذكر مفهوم النطاق (scope).'],
      libs: ['`<iostream>`.'],
    },
    demo: {
      code: `#include <iostream>
using namespace std;
int f() {
    int secret = 42;
    return secret;
}
int main() {
    cout << f() << endl;
    return 0;
}`,
      stdin: '',
    },
    answer: 'لا؛ المتغير المحلي يولد عند الاستدعاء ويموت عند العودة ولا يُرى خارج دالته. الطريقة الصحيحة: يُمرَّر معاملًا إلى الدالة أو تُرجَع قيمته بالقيمة (كما في الشاشة).',
    explain: 'الشاشة تطبع 42 عبر قيمة الإرجاع لا عبر الاسم secret؛ لو حاولت main طباعة secret مباشرة فسيُرفض.',
    mistakes: ['القول إن main يرى secret لأنه عُرّف أولًا.', 'الاعتقاد أن الدالة «ترجع» المتغير نفسه لا قيمته.'],
  },
};

