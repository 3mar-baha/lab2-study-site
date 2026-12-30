export const quiz8Ideas = [
{
 id: "quiz8-piecewise", num: "٥٦", title: "Quiz-8: c=2a²+3b ثم فروع الطباعة", lab: "Quiz-8.pdf — العمليات والاختيار", difficulty: "سهل–متوسط",
 summary: "حساب c من a وb ثم اختيار المخرج بثلاث حالات: c<=5، أو 5<c<15، أو Big Number.",
 p1: {
  title: "c=2a²+3b وفروع c", source: "Quiz-8.pdf — السؤال المطلوب",
  original: "Write a C++ program that :\n• Defines two variables a and b.\n• Asks the user to enter values for a and b.\n• Computes the following : c = 2a² + 3b\n• If c is less than or equal to 5, print: 2c²\n• if c is greater than 5 and less than 15, print: 3c³\n• Otherwise print Big Number",
  inputs: ["عددان صحيحان a ثم b، المثال a=1 وb=1."], outputs: ["c=2×1+3×1=5؛ يجب أن يُطبع 2×5²=50."],
  constraints: ["احسب c=2*a*a+3*b.", "الشرط الأول c<=5 ثم else if(c>5 && c<15).", "احسب القوة بالضرب لا pow."], libs: ["<iostream>"], stdin: "1 1",
  code: `#include <iostream>
using namespace std;
int main() {
    int a, b, c;
    cin >> a >> b;
    c = 2 * a * a + 3 * b;
    if (c <= 5) cout << 2 * c * c << endl;
    else if (c > 5 && c < 15) cout << 3 * c * c * c << endl;
    else cout << "Big Number" << endl;
    return 0;
}`,
  explain: ["a=1 وb=1: c = 2×1 + 3×1 = 5.", "الشرط الأول c<=5 يتحقق فنطبع 2×c² = 50.", "لو كان c=10 لدخلنا الفرع الثاني وطبعنا 3000، ولو c=15 أو أكبر لطُبع Big Number."],
  traps: ["كتابة 2*a^2+3*b في C++ إذ ^ ليست الأس.", "الشرط c<15 مع c>5 صحيح؛ لا تستعمل else if(c<=15) فيدخل 5 في الفرع الثاني إن سبقت الحالة الأولى.", "نسيان حالة c>=15."],
 },
 p2: {
  title: "Piecewise: 3x²+2y", context: "اقرأ x وy صحيحين واحسب s=3x²+2y. إذا كان s<8 اطبع s+10، وإذا كان 8<=s<=20 اطبع 2s، وإلا اطبع High Score.", inputs: ["x=2 وy=1."], outputs: ["s=14، يقع في 8..20، فيُطبع 28."], constraints: ["s=3*x*x+2*y", "ثلاث حالات بالترتيب", "else if"], libs: ["<iostream>"], stdin: "2 1",
  code: `#include <iostream>
using namespace std;
int main(){int x,y,s;cin>>x>>y;s=3*x*x+2*y;if(s<8)cout<<s+10<<endl;else if(s<=20)cout<<2*s<<endl;else cout<<"High Score"<<endl;return 0;}`,
  hints: ["x=2 ← 3×4=12، وy=1 ← +2 فيكون s=14.", "14 ليست أقل من 8 لكنها <=20.", "اطبع 2×14."],
 },
 p3: {
  title: "Difference branches", context: "اقرأ a وb واحسب d=a²−b². إذا كان d>0 اطبع d، وإذا كان d<0 اطبع −d، وإلا اطبع Zero. اختبرها على a=4 وb=7.", inputs: ["4 ثم 7."], outputs: ["d=16−49=−33؛ اطبع 33."], constraints: ["d=a*a-b*b", "ثلاث حالات d>0 وd<0 وelse", "القيمة المطلقة يدويًا"], libs: ["<iostream>"], stdin: "4 7",
  code: `#include <iostream>
using namespace std;
int main(){int a,b,d;cin>>a>>b;d=a*a-b*b;if(d>0)cout<<d<<endl;else if(d<0)cout<<-d<<endl;else cout<<"Zero"<<endl;return 0;}`,
 },
},
];
