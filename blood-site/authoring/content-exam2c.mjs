export const exam2cIdeas = [
{
 id: "exam2-compute", num: "٥٤", title: "Compute: قوى وجذور بدالة واحدة", lab: "امتحان 2 القديم — Q6 (Lab8-9 دوال)", difficulty: "صعب",
 summary: "دالة Compute تستقبل x وتعيد تركيب القوى والجذور والقسمة وفق كود الحل المرفق، مع تنبيه أن نص السؤال المستخرج متعارض مع الحل.",
 p1: {
  title: "Compute في امتحان 2", source: "امتحان 2.pdf — السؤال Q6",
  original: "Q6) c Compute that receives a x type Integer from main as a parameter, then return the result of following: (6 Marks)\nF = (x+2)^5 / sqrt(3x+2) + (2x sqrt(x+3))/(4^x) + 2x, x > 0\n[ملاحظة استخراج: تخطيط الصيغة في PDF تلف؛ الحل المرفق يكتب (x+2)^3 و 2*pow(x,sqrt(x+3))/(4*x) وليس ظاهر الصيغة أعلاه. النموذج يتبع كود الحل المرفق.]",
  inputs: ["x صحيح موجب، المثال x=2."], outputs: ["تطبع main: F = ثم الناتج."],
  constraints: ["الدالة ترجع float أو double.", "استعمل pow وsqrt من cmath.", "x>0 فقط."], libs: ["<iostream>", "<cmath>"], stdin: "",
  code: `#include <iostream>
#include <cmath>
using namespace std;
float Compute(int x) {
    float F = ((pow(x + 2, 3) + 0.0) / (sqrt(3 * x + 2)))
            + ((2 * pow(x, sqrt(x + 3)) + 0.0) / (4 * x)) + (2 * x);
    return F;
}
int main() { int x = 2; cout << "F = " << Compute(x) << endl; return 0; }`,
  explain: ["الحل المرفق يقسم إلى ثلاث كتل: (x+2)^3 على جذر(3x+2)، ثم 2·x^جذر(x+3) على 4x، ثم 2x.", "عند x=2: الكتلة الأولى 64/√8، والثانية 2·2^√5/8، ثم 4.", "القسمة عشرية لأن 0.0 أُضيف إلى البسط؛ نعيد F إلى main التي تطبعها."],
  traps: ["نسخ صيغة الأعلى 5 من النص المستخرج بدل الحل المرفق.", "قسمة صحيحة دون 0.0.", "استدعاء x=0 فيقسم على صفر."],
 },
 p2: {
  title: "Formula: مربع فوق جذر", context: "اكتب دالة double Formula(int x) ترجع (x+1)^2 / sqrt(x+2) + 3x. اختبرها على x=2 واطبع F = ثم القيمة.", inputs: ["x=2."], outputs: ["F = 10.5."], constraints: ["ترجع double", "cmath", "قسمة عشرية"], libs: ["<iostream>", "<cmath>"], stdin: "",
  code: `#include <iostream>
#include <cmath>
using namespace std;
double Formula(int x){ return pow(x+1.0,2)/sqrt(x+2.0)+3*x; }
int main(){ cout<<"F = "<<Formula(2)<<endl; return 0; }`,
  hints: ["(2+1)^2 = 9.", "sqrt(2+2)=2، فـ 9/2=4.5.", "أضف 3×2=6 فيكون 10.5."],
 },
 p3: {
  title: "CircleCalc: مساحة ومحيط", context: "اكتب دالة double Area(double r) ترجع πr² وdouble Circ(double r) ترجع 2πr، ثم اطبع من main المساحة لـr=3 مقربة بالتنسيق الافتراضي.", inputs: ["r=3."], outputs: ["28.2743."], constraints: ["π=3.14159265", "دالتان ترجعان double", "cmath"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
double Area(double r){return 3.14159265*r*r;}
int main(){cout<<Area(3)<<endl;return 0;}`,
 },
},
];

