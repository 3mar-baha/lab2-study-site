import { testbank8Ideas } from './content-testbank8.mjs';
import { testbank7Ideas } from './content-testbank7.mjs';
import { testbank6Ideas } from './content-testbank6.mjs';
import { testbank5Ideas } from './content-testbank5.mjs';
import { testbank4Ideas } from './content-testbank4.mjs';
import { testbank3Ideas } from './content-testbank3.mjs';
import { testbank2Ideas } from './content-testbank2.mjs';
import { paper12Ideas } from './content-12.mjs';
import { quiz5Ideas } from './content-quiz5.mjs';
import { quiz3Ideas } from './content-quiz3.mjs';
import { quiz1Ideas } from './content-quiz1.mjs';
import { testbankIdeas } from './content-testbank.mjs';
import { quiz8Ideas } from './content-quiz8.mjs';
import { exam2dIdeas } from './content-exam2d.mjs';
import { exam2cIdeas } from './content-exam2c.mjs';
import { exam2bIdeas } from './content-exam2b.mjs';
import { exam2Ideas } from './content-exam2.mjs';
import { final1dIdeas } from './content-final1d.mjs';
import { final1cIdeas } from './content-final1c.mjs';
import { final1bIdeas } from './content-final1b.mjs';
import { final1Ideas } from './content-final1.mjs';
import { exam3cIdeas } from './content-exam3c.mjs';
import { exam3bIdeas } from './content-exam3b.mjs';
import { exam3Ideas } from './content-exam3.mjs';
import { lab1Ideas } from './content-lab1.mjs';
import { lab13iIdeas } from './content-lab13i.mjs';
import { lab13hIdeas } from './content-lab13h.mjs';
import { lab13gIdeas } from './content-lab13g.mjs';
import { lab13fIdeas } from './content-lab13f.mjs';
import { lab13eIdeas } from './content-lab13e.mjs';
import { lab13dIdeas } from './content-lab13d.mjs';
import { lab13cIdeas } from './content-lab13c.mjs';
import { lab13bIdeas } from './content-lab13b.mjs';
import { lab13Ideas } from './content-lab13.mjs';
// Authored source data for the seven-idea Blood trial. Every solution is compiled
// and executed by authoring/verify-solutions.mjs; consoles are the real stdout.
const baseIdeas = [
{
  id: "types-sum", num: "٠١", title: "الأنواع والإدخال والجمع", lab: "لاب 2–3 — الأساسيات", difficulty: "سهل",
  summary: "قراءة int وfloat وdouble وجمعها في double مع الانتباه إلى دقة الأنواع.",
  p1: {
    title: "قراءة ثلاثة أنواع وجمعها", source: "Quiz-Lab-W1.pdf — Quiz 2، السؤال Q2",
    original: "Write a C++ program as following:\nQ2: Read 3 number (int,float,double)and then sum of them.",
    inputs: ["اقرأ int ثم float ثم double بهذا الترتيب.", "المدخلات التجريبية: 5 ثم 2.5 ثم 1.25."],
    outputs: ["اطبع سطرًا واحدًا: Sum = ثم المجموع كنوع double."],
    constraints: ["استعمل الأنواع الثلاثة صراحة.", "اجمع في double لا float."],
    libs: ["<iostream>"],
    stdin: "5 2.5 1.25",
    code: `#include <iostream>
using namespace std;
int main() {
    int n; float m; double k;
    cout << "Enter int, float and double: ";
    cin >> n >> m >> k;
    double sum = n + m + k;
    cout << "Sum = " << sum << endl;
    return 0;
}`,
    explain: ["النوع يحدد كيف تُقرأ القيمة: int للصحيح، float للعشري مفرد الدقة، double للعشري مزدوج الدقة.", "عند الجمع تُرقّى القيم إلى double لأن double أعلى دقة، لذلك الناتج 8.75 بلا فقد ظاهر.", "لو جمعت في float لظهر فقد في المنازل العشرية عند قيم أكبر، ولو جمعت في int لضاع الكسر."],
    traps: ["الاعتماد على float لجمع عشري مزدوج الدقة.", "طباعة الناتج في int فيضيع 0.75."],
  },
  p2: {
    title: "حديقة حيوانات: وزن وصندوق", context: "متجر أعلاف: اقرأ عدد الأكياس int ووزن الكيس float وسعر الكيلو double، ثم اطبع Total = لمجموع (العدد × الوزن × السعر).",
    inputs: ["ثلاث قيم: int bags ثم float kg ثم double price."], outputs: ["سطر: Total = ثم حاصل الضرب."],
    constraints: ["استعمل المتغيرات الثلاثة بالأنواع المحددة.", "الحساب والنتيجة في double."], libs: ["<iostream>"],
    stdin: "4 1.5 2.5", code: `#include <iostream>
using namespace std;
int main() {
    int bags; float kg; double price;
    cout << "bags kg price: ";
    cin >> bags >> kg >> price;
    double total = bags * (double)kg * price;
    cout << "Total = " << total << endl;
    return 0;
}`,
    hints: ["ما نوع حاصل int × float × double؟", "حوّل kg إلى double مبكرًا لتوضيح الدقة.", "المطلوب 4 × 1.5 × 2.5."],
  },
  p3: {
    title: "أجر عامل", context: "اقرأ ساعات int، أجر الساعة float، علاوة double، واطبع Pay = لمجموع (الساعات × الأجر) + العلاوة.",
    inputs: ["int hours ثم float rate ثم double bonus."], outputs: ["سطر: Pay = ثم الناتج."],
    constraints: ["استعمل الأنواع الثلاثة.", "اجمع في double."], libs: ["<iostream>"],
    stdin: "8 2.5 30.25", code: `#include <iostream>
using namespace std;
int main() {
    int hours; float rate; double bonus;
    cin >> hours >> rate >> bonus;
    double pay = hours * (double)rate + bonus;
    cout << "Pay = " << pay << endl;
    return 0;
}`,
  },
},
{
  id: "max3", num: "٠٢", title: "أكبر ثلاثة أعداد بـ if و&&", lab: "لاب 4 — الاختيار", difficulty: "سهل",
  summary: "أكبر ثلاثة بجمل if فقط مع &&، دون else، مع اختيار أول أكبر عند التساوي.",
  p1: {
    title: "أكبر ثلاثة أعداد بدون else", source: "Quiz-7.pdf — السؤال المطلوب",
    original: "Write a C++ program that :\n    • Reads three integers A, B, and C.\n    • Determines the maximum value among them.\n    • Prints the maximum value.\n    • Do not use else statements.\n    • Use only if statements with the logical operator &&.",
    inputs: ["اقرأ ثلاثة أعداد صحيحة.", "المثال: 8 ثم 12 ثم 15."],
    outputs: ["اطبع Max value is: ثم أكبر عدد، مرة واحدة فقط."],
    constraints: ["لا تستعمل else إطلاقًا.", "استعمل if مع && فقط.", "عند التساوي يُطبع أكبر واحد مرة واحدة."],
    libs: ["<iostream>"], stdin: "8 12 15",
    code: `#include <iostream>
using namespace std;
int main() {
    int A, B, C;
    cout << "Enter value A: "; cin >> A;
    cout << "Enter value B: "; cin >> B;
    cout << "Enter value C: "; cin >> C;
    if (A >= B && A >= C) cout << "Max value is: " << A << endl;
    if (B > A && B >= C) cout << "Max value is: " << B << endl;
    if (C > A && C > B) cout << "Max value is: " << C << endl;
    return 0;
}`,
    explain: ["كل جملة if تفحص مرشحًا واحدًا: A ثم B ثم C.", "الشروط الثلاثة متنافية: لو كان B هو الأكبر فشرط A يفشل؛ ولو كان A وB متساويين في الأعلى يفوز A فقط.", "استعمال >= في الفرعين الثاني والثالث كان سيطبع القيمة مرتين عند التساوي، ولذلك نكسر التساوي بـ >."],
    traps: ["نسيان && أو استعمال ||.", "طباعة القيمة مرتين عند التساوي.", "إضافة else للمخرج رغم منع السؤال لها."],
  },
  p2: {
    title: "أعلى ثلاثة عروض", context: "ثلاث شركات تقدّم عروضًا لتنظيف مبنى. اقرأ العروض A وB وC واطبع عرض الفائز؛ عند التساوي يفوز الأسبق في الطلب. ممنوع else.",
    inputs: ["3 عروض صحيحة."], outputs: ["Winning bid: ثم العرض الفائز."],
    constraints: ["if مع && فقط.", "بلا else.", "التساوي يفوز بالأسبق."], libs: ["<iostream>"], stdin: "450 390 390",
    code: `#include <iostream>
using namespace std;
int main() {
    int A, B, C;
    cin >> A >> B >> C;
    if (A <= B && A <= C) cout << "Winning bid: " << A << endl;
    if (B < A && B <= C) cout << "Winning bid: " << B << endl;
    if (C < A && C < B) cout << "Winning bid: " << C << endl;
    return 0;
}`,
    hints: ["هذه المرة نريد الأصغر لأن العرض الأقل أفضل.", "اجعل الشرط الأول يفوز عند التساوي.", "B يفوز فقط إذا كان أصغر من A وليس أكبر من C."],
  },
  p3: {
    title: "أعلى ثلاث علامات", context: "اقرأ ثلاث علامات صحيحة واطبع Highest mark: ثم أعلاها؛ عند التساوي يُطبع مرة واحدة. ممنوع else واستعمل if مع &&.",
    inputs: ["ثلاث علامات بين 0 و100."], outputs: ["Highest mark: ثم القيمة."],
    constraints: ["if مع && فقط.", "بلا else.", "طباعة واحدة عند التساوي."], libs: ["<iostream>"], stdin: "72 90 90",
    code: `#include <iostream>
using namespace std;
int main() {
    int A, B, C; cin >> A >> B >> C;
    if (A >= B && A >= C) cout << "Highest mark: " << A << endl;
    if (B > A && B >= C) cout << "Highest mark: " << B << endl;
    if (C > A && C > B) cout << "Highest mark: " << C << endl;
    return 0;
}`,
  },
},
{
  id: "grades", num: "٠٣", title: "سلسلة التقديرات وswitch", lab: "لاب 4 — الاختيار", difficulty: "متوسط",
  summary: "تصنيف علامة بسلاسل else if ثم ترجمة الحرف برسالة عبر switch مع حماية المدخل.",
  p1: {
    title: "علامة إلى تقدير ثم رسالة", source: "Quiz 2.pdf — C++ Programming Assignment",
    original: "Tasks:\n1. Print your information.\n2. Ask for a mark: Let the user enter their mark. Print the grade (A, B, C, D, E, or F) based on that mark.\n3. Use a switch statement: Print a message according to the grade: A → Very Good, B → Good, C → Nice Try, D → Try Hard, E → Close to Fail, F → Fail.\nNotes: A more than 94; B more than 80; C more than 70; D more than 60; E more than 50; F less than 50. If user enter marks more than 100 or less than 0 make it 1.",
    inputs: ["اقرأ Mark صحيحًا.", "المثال: 85."],
    outputs: ["سطر الحرف ثم سطر الرسالة.", "85 ← B ثم Good."],
    constraints: ["استعمل سلسلة else if للتقدير.", "استعمل switch على الحرف للرسالة.", "إن كانت العلامة <0 أو >100 فاجعلها 1."],
    libs: ["<iostream>"], stdin: "85",
    code: `#include <iostream>
using namespace std;
int main() {
    int mark;
    cout << "Please enter Your Mark: "; cin >> mark;
    if (mark > 100 || mark < 0) mark = 1;
    char grade;
    if (mark > 94) { cout << "A" << endl; grade = 'A'; }
    else if (mark > 80) { cout << "B" << endl; grade = 'B'; }
    else if (mark > 70) { cout << "C" << endl; grade = 'C'; }
    else if (mark > 60) { cout << "D" << endl; grade = 'D'; }
    else if (mark > 50) { cout << "E" << endl; grade = 'E'; }
    else { cout << "F" << endl; grade = 'F'; }
    switch (grade) {
        case 'A': cout << "Very Good" << endl; break;
        case 'B': cout << "Good" << endl; break;
        case 'C': cout << "Nice Try" << endl; break;
        case 'D': cout << "Try Hard" << endl; break;
        case 'E': cout << "Close to Fail" << endl; break;
        case 'F': cout << "Fail" << endl; break;
    }
    return 0;
}`,
    explain: ["الحماية أولًا: أي علامة خارج 0–100 تصبح 1 فتسقط في F.", "سلسلة else if تكفي لأن كل فرع يقطع ما فوقه؛ 85 ليست >94 لكنها >80 فتصبح B.", "ثم switch على الحرف يختار الرسالة؛ break يمنع السقوط إلى الحالة التالية."],
    traps: ["استعمال if منفصلة بلا else فيطبع أكثر من تقدير.", "كتابة الرسائل بحروف صغيرة أو أخطاء إملائية كما في حل الملف (vary good).", "نسيان break."],
  },
  p2: {
    title: "فئة العمر ورسالة", context: "اقرأ عمرًا صحيحًا 0–120؛ إن كان خارج المجال اجعله 1. صنّف: أقل من 13 ← C، أقل من 18 ← T، أقل من 30 ← Y، أقل من 60 ← A، وإلا S. اطبع الحرف ثم استعمل switch: C=Child, T=Teen, Y=Young, A=Adult, S=Senior.",
    inputs: ["عمر صحيح."], outputs: ["سطر الحرف ثم سطر الرسالة."],
    constraints: ["else if للفئة.", "switch للرسالة.", "الحماية: خارج 0–120 ← 1."], libs: ["<iostream>"], stdin: "16",
    code: `#include <iostream>
using namespace std;
int main() {
    int age; cin >> age;
    if (age < 0 || age > 120) age = 1;
    char band;
    if (age < 13) { cout << "C" << endl; band = 'C'; }
    else if (age < 18) { cout << "T" << endl; band = 'T'; }
    else if (age < 30) { cout << "Y" << endl; band = 'Y'; }
    else if (age < 60) { cout << "A" << endl; band = 'A'; }
    else { cout << "S" << endl; band = 'S'; }
    switch (band) {
        case 'C': cout << "Child" << endl; break;
        case 'T': cout << "Teen" << endl; break;
        case 'Y': cout << "Young" << endl; break;
        case 'A': cout << "Adult" << endl; break;
        case 'S': cout << "Senior" << endl; break;
    }
    return 0;
}`,
    hints: ["ابدأ بالحماية خارج المجال.", "كل فرع else if يقطع ما قبله فالحد الأعلى للحماية فقط.", "16 أقل من 18 وليست أقل من 13."],
  },
  p3: {
    title: "درجة الأمان", context: "اقرأ درجة أمان 0–100؛ إن كانت خارج المجال اجعلها 1. أصدر حرف الفئة: 85 فأكثر A، 70 فأكثر B، 55 فأكثر C، 40 فأكثر D، 25 فأكثر E، وإلا F. ثم switch: A=Excellent, B=Strong, C=Fair, D=Weak, E=Poor, F=Danger.",
    inputs: ["درجة صحيحة."], outputs: ["سطر الحرف ثم سطر الرسالة."],
    constraints: ["else if ثم switch.", "الحماية خارج 0–100."], libs: ["<iostream>"], stdin: "58",
    code: `#include <iostream>
using namespace std;
int main() {
    int score; cin >> score;
    if (score < 0 || score > 100) score = 1;
    char g;
    if (score >= 85) { cout << "A" << endl; g = 'A'; }
    else if (score >= 70) { cout << "B" << endl; g = 'B'; }
    else if (score >= 55) { cout << "C" << endl; g = 'C'; }
    else if (score >= 40) { cout << "D" << endl; g = 'D'; }
    else if (score >= 25) { cout << "E" << endl; g = 'E'; }
    else { cout << "F" << endl; g = 'F'; }
    switch (g) {
        case 'A': cout << "Excellent" << endl; break;
        case 'B': cout << "Strong" << endl; break;
        case 'C': cout << "Fair" << endl; break;
        case 'D': cout << "Weak" << endl; break;
        case 'E': cout << "Poor" << endl; break;
        case 'F': cout << "Danger" << endl; break;
    }
    return 0;
}`,
  },
},
{
  id: "billing-while", num: "٠٤", title: "فاتورة الكهرباء والتحقق بحلقة while", lab: "لاب 4–5", difficulty: "متوسط",
  summary: "if متداخلة لشرائح الكهرباء مع إعادة قراءة المدخل السالب بحلقة while ورسالة تلميح.",
  p1: {
    title: "فاتورة كهرباء المنزل والمتجر", source: "Quiz 4 -while.pdf — Electricity Company Billing System",
    original: "Write a C++ program for an electricity company in Jordan to calculate the electricity bill based on the type of service and power consumption.\nConditions:\n1. write your name and you ID using communt\n2. If the service is provided to a home: If the home consumes less than 100 kW, the price per kW is 0.05 JD. If the home consumes 100 kW or more, the price per kW is 0.10 JD.\n3. If the service is provided to a store: If the store consumes less than 150 kW, the price per kW is 0.09 JD. If the store consumes 150 kW or more, the price per kW is 0.16 JD.\nYour program should: Ask the user to enter the type of service (home ‘H’ or store ‘S’). Ask the user to enter the power consumption in kW. Calculate and display the total bill. if KW user inter it less than 0 use while loop and hint message to ask user enter value again",
    inputs: ["حرف الخدمة H أو S.", "كمية صحيحة kW.", "المثال: S ثم -5 ثم 200."],
    outputs: ["إذا كانت الكمية سالبة اطبع رسالة إعادة الإدخال ثم أعد القراءة.", "اطبع Total bill = ثم الفاتورة ثم JD."],
    constraints: ["استعمل while لإعادة القراءة عند KW < 0.", "H: أقل من 100 بـ0.05 وإلا 0.10.", "S: أقل من 150 بـ0.09 وإلا 0.16."],
    libs: ["<iostream>"], stdin: "S\n-5\n200",
    code: `#include <iostream>
using namespace std;
int main() {
    char ser; int kw;
    cout << "Please enter Service type Home 'H' or Store 'S' : "; cin >> ser;
    cout << "Please enter K wats : "; cin >> kw;
    while (kw < 0) {
        cout << "wrong value ... enter a positive number : ";
        cin >> kw;
    }
    double bill = 0;
    if (ser == 'H') {
        if (kw >= 100) bill = kw * 0.10; else bill = kw * 0.05;
    } else if (ser == 'S') {
        if (kw >= 150) bill = kw * 0.16; else bill = kw * 0.09;
    } else {
        cout << "Invalid service" << endl;
        return 0;
    }
    cout << "Total bill = " << bill << " JD" << endl;
    return 0;
}`,
    explain: ["حلقة while تُفحص قبل الدخول: ما دام KW سالبًا ستطلب قيمة جديدة؛ لذلك لا يمكن أن تُحسب فاتورة سالبة.", "بعد التحقق يأتي الاختيار المتداخل: نوع الخدمة أولًا ثم شريحة الكمية.", "المثال: -5 تُرفض ثم 200 مقبولة. المتجر 200 ≥150 فالناتج 200 × 0.16 = 32 JD."],
    traps: ["استعمال > بدل >= فتذهب حالة 100 و150 إلى الشريحة الأرخص.", "نسيان تحديث KW داخل while.", "احتساب الفاتورة قبل التحقق."],
  },
  p2: {
    title: "فاتورة المياه: منزل ومزرعة", context: "اقرأ نوع الاشتراك D للمنزل أو F للمزرعة، ثم كمية لترات صحيحة. إن كانت سالبة اطبع Invalid litres ثم أعد القراءة بـ while. المنزل: حتى 10000 لتر بـ0.25 لكل لتر، وما فوقها 0.40. المزرعة: حتى 20000 بـ0.12، وما فوقها 0.20. اطبع Total = ثم الفاتورة.",
    inputs: ["حرف D أو F.", "لترات صحيحة."], outputs: ["رسالة عند السالب ثم النتيجة."],
    constraints: ["while للتحقق.", "if متداخلة للشرائح.", "شريحة الحد تساوي الأعلى."], libs: ["<iostream>"], stdin: "D\n-3\n12000",
    code: `#include <iostream>
using namespace std;
int main() {
    char kind; int litres;
    cin >> kind >> litres;
    while (litres < 0) {
        cout << "Invalid litres" << endl;
        cin >> litres;
    }
    double total = 0;
    if (kind == 'D') {
        if (litres <= 10000) total = litres * 0.25; else total = litres * 0.40;
    } else if (kind == 'F') {
        if (litres <= 20000) total = litres * 0.12; else total = litres * 0.20;
    } else { cout << "Invalid kind" << endl; return 0; }
    cout << "Total = " << total << endl;
    return 0;
}`,
    hints: ["افحص litres داخل while قبل أي حساب.", "الحد 10000 يدخل الشريحة الأولى لأنه مذكور «حتى».", "12000 منزل ← 12000 × 0.40."],
  },
  p3: {
    title: "مواقف السيارات", context: "اقرأ منطقة الوقوف A أو B، ثم ساعات صحيحة. إن كانت الساعات سالبة اطبع Wrong hours ثم أعد القراءة. المنطقة A: حتى 3 ساعات بـ2.5، وما فوقها 4.0. المنطقة B: حتى ساعتين بـ1.5، وما فوقها 2.75. اطبع Fee = ثم الأجرة.",
    inputs: ["حرف A أو B.", "ساعات صحيحة."], outputs: ["رسالة عند السالب ثم Fee = القيمة."],
    constraints: ["while للتحقق.", "if متداخلة للشرائح."], libs: ["<iostream>"], stdin: "B\n-2\n4",
    code: `#include <iostream>
using namespace std;
int main() {
    char zone; int hours; cin >> zone >> hours;
    while (hours < 0) { cout << "Wrong hours" << endl; cin >> hours; }
    double fee = 0;
    if (zone == 'A') { if (hours <= 3) fee = 2.5; else fee = 4.0; }
    else if (zone == 'B') { if (hours <= 2) fee = 1.5; else fee = 2.75; }
    else { cout << "Invalid zone" << endl; return 0; }
    cout << "Fee = " << fee << endl;
    return 0;
}`,
  },
},
{
  id: "calculator", num: "٠٥", title: "الآلة الحاسبة بـ do-while", lab: "لاب 5–6 — الحلقات", difficulty: "متوسط",
  summary: "قائمة آلة حاسبة: تحقق من العامل وأعد طلبه عند القسمة على صفر، ثم كرر بـdo-while.",
  p1: {
    title: "آلة حاسبة بأربع عمليات وتكرار", source: "Quiz 6 - Do while.txt — Calculator Quiz",
    original: "Calculator Quiz\n1. Ask the user to enter two numbers, A and B. Then ask the user to enter an operator (+, -, *, /).\n - If the user chooses '/', make sure that B is not equal to 0.\n - If the user enters an invalid operator, keep asking until they enter a correct one.\n2. Display the result in the following format: A operator B = result\n3. After showing the result, ask the user if they want to perform another calculation using 'Y'/'N' or 'y'/'n' using do while loop.\n - If the user enters any other character, keep asking them again until they enter a valid character.",
    inputs: ["A ثم B عددان عشريان.", "العامل + أو - أو * أو /.", "اختيار التكرار Y/N أو y/n.", "المثال: 12 4 * Y 9 0 / 5 N."],
    outputs: ["عند عامل غير صالح أعد الطلب برسالة.", "عند القسمة على صفر أعد قراءة B.", "اطبع A عامل B = الناتج، ثم اسأل عن التكرار."],
    constraints: ["استعمل do-while للتكرار.", "تحقق من العامل بحلقة حتى يكون صحيحًا.", "احم القسمة على صفر."],
    libs: ["<iostream>"], stdin: "12 4 *\nY\n9 0 /\n5\nN",
    code: `#include <iostream>
using namespace std;
int main() {
    double A, B; char op, again;
    do {
        cout << "A B op: "; cin >> A >> B >> op;
        while (op != '+' && op != '-' && op != '*' && op != '/') {
            cout << "Invalid operator, try again: "; cin >> op;
        }
        if (op == '/') {
            while (B == 0) { cout << "Cannot divide by zero, enter B again: "; cin >> B; }
        }
        double r = 0;
        switch (op) {
            case '+': r = A + B; break;
            case '-': r = A - B; break;
            case '*': r = A * B; break;
            case '/': r = A / B; break;
        }
        cout << A << ' ' << op << ' ' << B << " = " << r << endl;
        cout << "Do you want play again (y/n): "; cin >> again;
        while (again != 'Y' && again != 'y' && again != 'N' && again != 'n') {
            cout << "Invalid choice, try again: "; cin >> again;
        }
    } while (again == 'Y' || again == 'y');
    return 0;
}`,
    explain: ["do-while ينفّذ الدورة مرة ثم يفحص شرط التكرار، فهو مناسب للقوائم التي يجب عرضها مرة على الأقل.", "قبل الحساب نتحقق من العامل؛ لو كان '/' ثم B=0 نعيد قراءة B فقط حتى يصبح غير صفر.", "switch ينفّذ العملية، والفاصلة المنقوطة بعد while (again...) ضرورية."],
    traps: ["نسيان '*' في شرط صحة العامل (خطأ موجود في حل الملف).", "القسمة على صفر رغم أن النص اشترط حمايتها.", "نسيان الفاصلة المنقوطة بعد while الخاصة بالتكرار."],
  },
  p2: {
    title: "مدرب العمليات الثنائية", context: "اقرأ X ثم Y عددين عشريين، ثم حرف العملية: a للجمع، s للطرح، m للضرب، d للقسمة. أعد طلب الحرف حتى يكون صالحًا. إن كانت d وY=0 أعد قراءة Y حتى تصبح غير صفر. اطبع X حرفًا Y = الناتج، ثم اسأل «Continue? y/n» وتكرر بـ do-while عند y أو Y.",
    inputs: ["عددان عشريان ثم حرف ثم y/n."], outputs: ["رسائل إعادة الطلب ثم الناتج."],
    constraints: ["do-while للتكرار.", "تحقق من الحرف.", "حماية القسمة على صفر."], libs: ["<iostream>"],
    stdin: "20 4 m\nY\n7 0 d\n2\nN",
    code: `#include <iostream>
using namespace std;
int main() {
    double X, Y; char op, again;
    do {
        cout << "X Y op: "; cin >> X >> Y >> op;
        while (op != 'a' && op != 's' && op != 'm' && op != 'd') { cout << "Invalid op: "; cin >> op; }
        if (op == 'd') { while (Y == 0) { cout << "Zero divisor, Y again: "; cin >> Y; } }
        double r = 0;
        if (op == 'a') r = X + Y;
        else if (op == 's') r = X - Y;
        else if (op == 'm') r = X * Y;
        else r = X / Y;
        cout << X << ' ' << op << ' ' << Y << " = " << r << endl;
        cout << "Continue? y/n: "; cin >> again;
        while (again != 'y' && again != 'Y' && again != 'n' && again != 'N') { cout << "Invalid choice: "; cin >> again; }
    } while (again == 'y' || again == 'Y');
    return 0;
}`,
    hints: ["اجعل شروط while تغطي الحروف الأربعة كاملة.", "عند d افحص Y ثم أعد قراءتها فقط.", "استعمل do-while لأن السؤال يطلب التكرار."],
  },
  p3: {
    title: "حاسبة أجرة النقل", context: "اقرأ الوزن kg والمسافة km عددين عشريين، ثم نوع الشاحنة: l خفيفة أو h ثقيلة. أعد طلب النوع إن كان غير ذلك. احسب الأجرة = الوزن × المسافة × المعامل (0.5 للخفيفة و0.8 للثقيلة). اطبع Fare = القيمة. اسأل «Another? y/n» وتكرر عند y/Y فقط.",
    inputs: ["وزن ومسافة ونوع وشاحنة ثم اختيار التكرار."], outputs: ["Fare = النتيجة."],
    constraints: ["do-while للتكرار.", "تحقق من نوع الشاحنة.", "معامل مختلف لكل نوع."], libs: ["<iostream>"], stdin: "10 20 h\nY\n5 8 l\nn",
    code: `#include <iostream>
using namespace std;
int main() {
    double kg, km; char kind, again;
    do {
        cin >> kg >> km >> kind;
        while (kind != 'l' && kind != 'h') cin >> kind;
        double factor = (kind == 'l') ? 0.5 : 0.8;
        cout << "Fare = " << kg * km * factor << endl;
        cout << "Another? y/n: "; cin >> again;
        while (again != 'y' && again != 'Y' && again != 'n' && again != 'N') cin >> again;
    } while (again == 'y' || again == 'Y');
    return 0;
}`,
  },
},
{
  id: "z-pattern", num: "٠٦", title: "رسم حرف Z بحلقات متداخلة", lab: "لاب 7 — الحلقات المتداخلة", difficulty: "متوسط",
  summary: "نموذج شبكة n×n: شرط الحدود العليا والسفلى والقطر الثاني لإخراج حرف Z.",
  p1: {
    title: "طباعة حرف Z", source: "10.pdf — Write a C++ program",
    original: "Write a C++ program that :\n 1. Defines a variable named rows.\n 2. Asks the user to enter the value of rows.\n 3. Uses nested loops to print the letter Z pattern based on the number of rows.",
    inputs: ["rows عدد صحيح.", "المثال: 5."],
    outputs: ["rows سطرًا من النجوم والفراغات يشكّل Z."],
    constraints: ["تعريف المتغير باسم rows.", "حلقتا for متداخلتان."], libs: ["<iostream>"], stdin: "5",
    code: `#include <iostream>
using namespace std;
int main() {
    int rows;
    cout << "Enter number of rows: ";
    cin >> rows;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < rows; j++) {
            if (i == 0 || i == rows - 1 || j + i == rows - 1) cout << "*";
            else cout << " ";
        }
        cout << endl;
    }
    return 0;
}`,
    explain: ["الحد العلوي i==0 والحد السفلي i==rows-1 يرسمان الخطين الأفقيين.", "القطر المائل من أعلى اليمين إلى أسفل اليسار هو j+i==rows-1.", "الحلقة الخارجية للصفوف والداخلية للأعمدة؛ نطبع نجمة أو فراغًا ثم ننتقل لسطر جديد بعد كل صف."],
    traps: ["كتابة j==i فيرسم قطرًا من أعلى اليسار بدل اتجاه Z.", "استعمال i<rows-1 فيسقط الحد السفلي.", "طباعة '* ' فيزيد فراغ بعد كل نجمة."],
  },
  p2: {
    title: "رسم حرف N", context: "اقرأ الحجم n واطبع حرف N بحلقات متداخلة: نجمة في العمود الأول والأخير وفي الموضع j==i.",
    inputs: ["حجم صحيح."], outputs: ["n سطرًا من النجوم والفراغات."],
    constraints: ["حلقتا for متداخلتان.", "شروط || للعمودين والقطر."], libs: ["<iostream>"], stdin: "5",
    code: `#include <iostream>
using namespace std;
int main() {
    int n; cout << "n: "; cin >> n;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (j == 0 || j == n - 1 || j == i) cout << "*";
            else cout << " ";
        }
        cout << endl;
    }
    return 0;
}`,
    hints: ["للحرف N عمودان رأسيان.", "القطر فيه ينزل من أعلى اليسار إلى أسفل اليمين: j==i.", "اجمع الشروط الثلاثة بـ ||."],
  },
  p3: {
    title: "رسم حرف T", context: "اقرأ الحجم n واطبع حرف T: الصف الأول كله نجوم، ثم نجمة واحدة في منتصف كل صف تالٍ. استعمل حلقتين متداخلتين.",
    inputs: ["حجم صحيح."], outputs: ["n سطرًا يشكّل T."],
    constraints: ["حلقتان متداخلتان.", "شرط الحد العلوي ومنتصف الأعمدة."], libs: ["<iostream>"], stdin: "5",
    code: `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 || j == n / 2) cout << "*";
            else cout << " ";
        }
        cout << endl;
    }
    return 0;
}`,
  },
},
{
  id: "series-m", num: "٠٧", title: "متسلسلة المضروب واختيار رسمة", lab: "لاب 5–7 — الحلقات والرسم", difficulty: "صعب",
  summary: "حساب M = مجموع i!/(2i+3) بحلقتين ومتغير double، ثم if على قيمة M لاختيار شكل X أو مثلث الأعداد.",
  p1: {
    title: "متسلسلة i!/(2i+3) ثم نمط دايناميكي", source: "11.pdf — Write a C++ program",
    original: "Write a C++ program that :\n 1. Defines a variable named N.\n 2. Asks the user to enter the value of N.\n 3. Find the following M = f(x) = Σ from i=1 to N of i! / (2*i+3).\n Based on the value of M:\n - If M is greater than 10, print the letter X using a pattern of size N.\n - Otherwise, print a following pattern based on the size N:\n 1\n 22\n 333\n 4444",
    inputs: ["N صحيح موجب.", "المثال: 4."],
    outputs: ["اطبع Value of M: ثم M.", "إن كان M>10 اطبع X بنجوم؛ وإلا اطبع مثلث الأعداد."],
    constraints: ["احسب i! و(2i+3) داخل الحلقة.", "استعمل double للمتسلسلة والكسر.", "استعمل if لاختيار أحد النمطين."],
    libs: ["<iostream>"], stdin: "4",
    code: `#include <iostream>
using namespace std;
int main() {
    int N; double M = 0;
    cout << "Enter the value of N: "; cin >> N;
    for (int i = 1; i <= N; i++) {
        int fact = 1;
        for (int j = 1; j <= i; j++) fact *= j;
        M += fact / (2.0 * i + 3.0);
    }
    cout << "Value of M: " << M << endl;
    if (M > 10) {
        for (int i = 1; i <= N; i++) {
            for (int j = 1; j <= N; j++) {
                if (j == i || j == N + 1 - i) cout << "*";
                else cout << " ";
            }
            cout << endl;
        }
    } else {
        for (int i = 1; i <= N; i++) {
            for (int j = 1; j <= N - i; j++) cout << " ";
            for (int j = 1; j <= i; j++) cout << i;
            cout << endl;
        }
    }
    return 0;
}`,
    explain: ["في كل دورة نحسب i! بحلقة داخلية تبدأ من 1، ثم نضيف i!/(2i+3) إلى M. القسمة decimal لأن 3.0 تجعل المقام double.", "N=4: الحدود 1/5 + 2/7 + 6/9 + 24/11 ≈ 3.3342 وهي أصغر من 10.", "لذلك يسلك الفرع else: مثلث الأعداد بمحاذاة اليمين؛ لكل صف i فراغات N−i ثم الرقم i مكررًا i مرة."],
    traps: ["قسمة int/int فتضيع الكسور (3/9 = 0).", "إعادة تهيئة fact في كل دورة.", "استعمال الشرط N>10 بدل M>10.", "نسيان المسافات في مثلث الأعداد."],
  },
  p2: {
    title: "متسلسلة المربعات ومربع مفرّغ", context: "اقرأ N. احسب S = مجموع i^2/(i+4) من i=1 إلى N. إن كانت S>20 اطبع مربعًا مفرّغًا من النجوم بضلع N، وإلا اطبع N سطرًا؛ الصف i فيه i نجمة متوزعة بمحاذاة اليسار. اطبع Value of S: ثم S أولًا.",
    inputs: ["N صحيح."], outputs: ["Value of S: ثم S، ثم الرسمة."],
    constraints: ["double للمتسلسلة.", "if على S لا على N.", "حلقتان متداخلتان للرسم."], libs: ["<iostream>"], stdin: "5",
    code: `#include <iostream>
using namespace std;
int main() {
    int N; double S = 0;
    cin >> N;
    for (int i = 1; i <= N; i++) S += (double)(i * i) / (i + 4.0);
    cout << "Value of S: " << S << endl;
    if (S > 20) {
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++) {
                if (i == 0 || i == N - 1 || j == 0 || j == N - 1) cout << "*";
                else cout << " ";
            }
            cout << endl;
        }
    } else {
        for (int i = 1; i <= N; i++) {
            for (int j = 1; j <= i; j++) cout << "*";
            cout << endl;
        }
    }
    return 0;
}`,
    hints: ["S = 1/5 + 4/6 + 9/7 + 16/8 + 25/9.", "هل S أكبر من 20؟", "سلسلة نجوم يسارية بسيطة إن لم تتجاوز 20."],
  },
  p3: {
    title: "متسلسلة العوامل ومثلث مقلوب", context: "اقرأ N. احسب M = مجموع (i! + 1)/(i + 2) من 1 إلى N. اطبع M أولًا. إن كانت M>15 اطبع مثلثًا مقلوبًا من النجوم يبدأ عرضه N وينقص واحدًا كل سطر، وإلا اطبع N سطرًا فيه نجمة واحدة في العمود الأول ثم i نجمة في الصف i.",
    inputs: ["N صحيح."], outputs: ["M ثم الرسمة."],
    constraints: ["حلقة داخلية للمضروب.", "double للقسمة.", "if على M."], libs: ["<iostream>"], stdin: "3",
    code: `#include <iostream>
using namespace std;
int main() {
    int N; double M = 0;
    cin >> N;
    for (int i = 1; i <= N; i++) {
        int f = 1;
        for (int j = 1; j <= i; j++) f *= j;
        M += (f + 1.0) / (i + 2.0);
    }
    cout << "M = " << M << endl;
    if (M > 15) {
        for (int i = N; i >= 1; i--) {
            for (int j = 1; j <= i; j++) cout << "*";
            cout << endl;
        }
    } else {
        for (int i = 1; i <= N; i++) {
            for (int j = 1; j <= i; j++) cout << "*";
            cout << endl;
        }
    }
    return 0;
}`,
  },
},
];
export const papers = [
 ["Quiz-Lab-W1.pdf","3 (تمرين Q1، Q2 + كتابة الاسم)","أنواع وجمع مختلط؛ معادلة بأولوية الأقواس","1–3","سهل"],
 ["Quiz 1.pdf","4 أفكار في سؤال واحد","تحقق من المدخل؛ تعبير كسري؛ switch على فردي/زوجي","3–4","متوسط"],
 ["Quiz 2.pdf","3 مهام","else-if بحدود صريحة؛ switch على char؛ حماية المجال","4","سهل–متوسط"],
 ["Quiz 3.pdf","سؤال واحد متعدد الشروط","if متداخلة لشرائح منزل/متجر؛ تصحيح قيمة سالبة","4","متوسط"],
 ["Quiz 4 -while.pdf","سؤال واحد","إعادة القراءة بـ while ورسالة تلميح؛ شرائح الأسعار","4–5","متوسط"],
 ["Quiz 5 -for loop.pdf","4 مهام","تحقق while؛ متسلسلة كسرية؛ switch على زوجية N","5","متوسط–صعب"],
 ["Quiz 6 - Do while.pdf","3 مهام","do-while؛ تحقق من العامل؛ قسمة آمنة؛ تكرار Y/N","5","متوسط"],
 ["Quiz-7.pdf","سؤال واحد","أكبر ثلاثة بـ if فقط مع && بلا else","4","سهل"],
 ["Quiz-8.pdf","سؤال واحد","دالة متعددة الحدود؛ فرع <=5 و(5,15) وغير ذلك","3–4","سهل"],
 ["10.pdf","سؤال واحد","حلقات متداخلة؛ نمط Z بشرط القطر الثاني","6–7","متوسط"],
 ["11.pdf","سؤال واحد","متسلسلة مضروب؛ شرط على M؛ اختيار X أو مثلث أعداد","5–7","صعب"],
 ["12.pdf","سؤال واحد بأربع حالات","R=0/1/2/5؛ عدّاد وmax/min مع مرسل -1؛ حلقات تنازلية","4–7","صعب"],
 ["أمتحان فاينل 1.pdf","9 بنود (Q1–Q9)","دوال؛ مصفوفة chars/int 8×8؛ عدّ مع استثناء صف وقطر؛ متسلسلة مربعة","8 + مصفوفات","صعب جدًا"],
 ["امتحان 2.pdf","7 أسئلة (Q1–Q7)","مصفوفة 8×8؛ تخزين عشوائي بلا قطر؛ switch؛ أولية؛ دالة مركبة","8 + مصفوفات","صعب جدًا"],
 ["امتحان 3.pdf","8 أسئلة (Q1–Q8)","مصفوفة 5×5؛ تحديث عمود؛ تحويل صفوف إلى 1D؛ حدود؛ دالة","8 + مصفوفات","صعب"],
 ["Testbank.pdf","19 صفحة صور بلا نص","أفكار متكررة (أكبر ثلاثة، متسلسلات، أنماط، دوال، مصفوفات)","1–8+","متغيّر"],
];

import { arrayIdeas } from './content-arrays.mjs';
import { functionIdeas } from './content-functions.mjs';
export const ideas = baseIdeas.concat(arrayIdeas).concat(functionIdeas).concat(lab13Ideas).concat(lab13bIdeas).concat(lab13cIdeas).concat(lab13dIdeas).concat(lab13eIdeas).concat(lab13fIdeas).concat(lab13gIdeas).concat(lab13hIdeas).concat(lab13iIdeas).concat(lab1Ideas).concat(exam3Ideas).concat(exam3bIdeas).concat(exam3cIdeas).concat(final1Ideas).concat(final1bIdeas).concat(final1cIdeas).concat(final1dIdeas).concat(exam2Ideas).concat(exam2bIdeas).concat(exam2cIdeas).concat(exam2dIdeas).concat(quiz8Ideas).concat(testbankIdeas).concat(quiz1Ideas).concat(quiz3Ideas).concat(quiz5Ideas).concat(paper12Ideas).concat(testbank2Ideas).concat(testbank3Ideas).concat(testbank4Ideas).concat(testbank5Ideas).concat(testbank6Ideas).concat(testbank7Ideas).concat(testbank8Ideas);






































