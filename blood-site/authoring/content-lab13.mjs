export const lab13Ideas = [
{
 id: "div3-cube", num: "١٢", title: "القسمة على 3 ومكعب العدد", lab: "لاب 13 — التمارين الختامية", difficulty: "سهل",
 summary: "قرار if/else واحد: إن كان العدد يقبل القسمة على 3 اطبع مكعبه، وإلا اطبع الرسالة النصية المطلوبة.",
 p1: {
  title: "مكعب العدد إن كان يقبل القسمة على 3", source: "Lab13-Final-Exercises.pdf — Question 1",
  original: "Question 1:\nWrite a program that accepts an integer number X. If X is divisible by 3, print the cube of the number; otherwise, print \"The number is not divisible by 3.\"",
  inputs: ["عدد صحيح X.", "المثال: 6."], outputs: ["إن كان X % 3 == 0 اطبع مكعبه.", "وإلا اطبع حرفيًا: The number is not divisible by 3."],
  constraints: ["استعمل if/else.", "احسب المكعب بضرب X ثلاث مرات."], libs: ["<iostream>"], stdin: "6",
  code: `#include <iostream>
using namespace std;
int main() {
    int X;
    cin >> X;
    if (X % 3 == 0) cout << X * X * X << endl;
    else cout << "The number is not divisible by 3." << endl;
    return 0;
}`,
  explain: ["نفحص الباقي X % 3؛ الصفر يعني قابلية القسمة.", "6 % 3 = 0 فالمكعب 6×6×6 = 216 ويُطبع وحده.", "لو كان X=7 يذهب البرنامج إلى else وتُطبع الرسالة بنقطة نهايتها كما في السؤال."],
  traps: ["نسيان النقطة في نهاية الرسالة.", "كتابة الشرط X % 3 = 0 بإسناد.", "طباعة المكعب في الحالتين."],
 },
 p2: {
  title: "مربع العدد إن كان من مضاعفات 5", context: "اقرأ عددًا صحيحًا n. إن كان يقبل القسمة على 5 اطبع مربعه، وإلا اطبع: Not a multiple of 5.",
  inputs: ["n صحيح، المثال 15."], outputs: ["المربع 225 أو الرسالة."], constraints: ["if/else", "الشرط n % 5 == 0"], libs: ["<iostream>"], stdin: "15",
  code: `#include <iostream>
using namespace std;
int main() { int n; cin >> n; if (n % 5 == 0) cout << n * n << endl; else cout << "Not a multiple of 5." << endl; return 0; }`,
  hints: ["ما باقي قسمة 15 على 5؟", "المربع = n*n.", "الرسالة تختلف عن رسالة النمط الأول."],
 },
 p3: {
  title: "القوة الرابعة لمضاعفات 4", context: "اقرأ عددًا صحيحًا n. إن كان يقبل القسمة على 4 اطبع n^4، وإلا اطبع: Not divisible by 4.",
  inputs: ["n صحيح، المثال 3."], outputs: ["81 أو Not divisible by 4."], constraints: ["if/else", "استعمل n%4==0", "لا تستعمل pow."], libs: ["<iostream>"], stdin: "3",
  code: `#include <iostream>
using namespace std;
int main() { int n; cin >> n; if (n % 4 == 0) cout << n*n*n*n << endl; else cout << "Not divisible by 4." << endl; return 0; }`,
 },
},
{
 id: "twocheck-function", num: "١٣", title: "دالة تقرر بين الضرب والجمع", lab: "لاب 13 — التمارين الختامية", difficulty: "سهل–متوسط",
 summary: "دالة تستقبل عددين صحيحين: إن كان الأول أكبر تطبع حاصل ضربهما، وإلا تطبع مجموعهما.",
 p1: {
  title: "دالة: اضرب إن كان a>b وإلا اجمع", source: "Lab13-Final-Exercises.pdf — Question 9",
  original: "Question 9:\nWrite a function that takes two integers as input: a and b. If a is greater than b, calculate and print their product. If b is greater than or equal to a, calculate and print their sum.",
  inputs: ["عددان صحيحان a ثم b.", "المثال: 7 ثم 4."], outputs: ["إن a>b اطبع a*b.", "وإلا اطبع a+b."],
  constraints: ["اكتب دالة منفصلة تستقبل a وb وتطبع الناتج.", "المقارنة a>b ثم الحالة المقابلة b>=a."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Calc(int a, int b) {
    if (a > b) cout << "Product = " << a * b << endl;
    else cout << "Sum = " << a + b << endl;
}
int main() { Calc(7, 4); Calc(4, 7); return 0; }`,
  explain: ["الشرط الأول a>b وعند 7>4 نضرب 7×4=28.", "النداء الثاني 4<7 لا يحقق الشرط، فيقع في else ويجمع 4+7=11.", "الشرطان يغطيان كل الأعداد لأن نفي a>b هو a<=b أي b>=a."],
  traps: ["استعمال else if (b>a) فيُهمل التساوي عند a=b.", "تبديل الضرب والجمع.", "تعريف الدالة داخل main."],
 },
 p2: {
  title: "دالة: اجمع إن كان الأول أصغر", context: "اكتب دالة void Pick(int a,int b): إن كان a<b اطبع مجموعهما، وإلا اطبع الفرق a−b.",
  inputs: ["مثال 3 ثم 8."], outputs: ["Sum = 11"], constraints: ["دالة void", "شرط a<b ثم else"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Pick(int a, int b) { if (a < b) cout << "Sum = " << a + b << endl; else cout << "Difference = " << a - b << endl; }
int main() { Pick(3, 8); return 0; }`,
  hints: ["3 أصغر من 8.", "الحالة الأولى تجمع.", "الحالة الثانية تطرح b من a."],
 },
 p3: {
  title: "دالة: مربعان أم جداء", context: "اكتب دالة void Rule(int a,int b): إن كان a>b اطبع a*a+b*b، وإلا اطبع a*b.",
  inputs: ["مثال 5 ثم 2."], outputs: ["النتيجة 29."], constraints: ["دالة void", "a>b ثم else"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Rule(int a, int b) { if (a > b) cout << a * a + b * b << endl; else cout << a * b << endl; }
int main() { Rule(5, 2); return 0; }`,
 },
},
];
