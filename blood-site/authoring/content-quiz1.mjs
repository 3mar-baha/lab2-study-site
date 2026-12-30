export const quiz1Ideas = [
{
 id: "quiz1-compound-formula", num: "٥٨", title: "Quiz 1: تحقق، معادلة كسرية مركّبة، ثم switch", lab: "Quiz 1.pdf — العمليات والاختيار", difficulty: "صعب",
 summary: "اقرأ A وB، صحّح غير الموجب إلى 1، إن تساويا زد A، احسب C بمعادلة من ثلاثة كسور ثم D=A*B+1 واطبع الفردي/الزوجي بناتج مختلف.",
 p1: {
  title: "المعادلة المركّبة وswitch على D", source: "Quiz 1.pdf — السؤال 1–4",
  original: "1) Display Information: Print your name and university ID, using the tab character.\n2) User Input: Ask the user to enter values for A and B. If the user enters a value that is 0 or negative, set that value to 1. If A and B are equal, increase A by 1.\nCalculation: C = ((A^2+4)/(4.0B+6)) + (((B-5)*5.0)/(A-B)) - ((16.0-A)/(A*B)) + 3\n3) Compute D: D = A*B+1, calculate and print.\n4) Decision using switch based on D: If D Odd print \"Odd\" and display (D+C)/2.0; if D Even print \"Even\" and display (D+C)/(A*B). Ensure fractional part.",
  inputs: ["عددان A ثم B (قد يكونان غير موجبين)، المثال A=2 وB=3."], outputs: ["يطبع C = القيمة، ثم D: القيمة، ثم Odd أو Even مع ناتج القسمة العشرية."],
  constraints: ["فحص كل من A وB على حدة: <=0 ← 1.", "إن A==B بعد التصحيح زد A بمقدار 1.", "C عشرية (float/double).", "D صحيح واستعمل switch(D%2)."], libs: ["<iostream>"], stdin: "2 3",
  code: `#include <iostream>
using namespace std;
int main() {
    double A, B;
    cout << "Please enter A : "; cin >> A;
    if (A <= 0) A = 1;
    cout << "Please enter B : "; cin >> B;
    if (B <= 0) B = 1;
    if (A == B) A++;
    double C = (((A*A + 4) / (4.0*B + 6)) + (((B - 5) * 5.0) / (A - B)) - ((16.0 - A) / (A * B))) + 3;
    cout << "C = " << C << endl;
    int D = A * B + 1;
    cout << "D: " << D << endl;
    switch (D % 2) {
        case 0: cout << "Even " << (D + C) / (A * B) << endl; break;
        case 1: cout << "Odd " << (D + C) / 2.0 << endl; break;
    }
    return 0;
}`,
  explain: ["التصحيح أولًا لكل متغير: غير الموجب يصبح 1، ثم إن تساوى A وB نزيد A.", "C أربع كتل: كسر (A²+4)/(4B+6)، كسر (B−5)×5/(A−B)، طرح (16−A)/(AB)، ثم +3؛ استعمل 4.0 و5.0 و16.0 لضمان القسمة العشرية.", "2 و3 غير متساويين: C = (8/18) + (−10/−1) − (14/6) + 3 ≈ 0.4444+10−2.3333+3 = 11.1111. ثم D=7 فردي؛ (D+C)/2 ≈ 9.05556."],
  traps: ["كتابة if (A<0 || A==0) صحيحة لكن نسيان فحص B.", "القسمة الصحيحة (A*A+4)/(4*B+6) دون 4.0.", "نسيان break بعد case 1.", "استعمال (D+C)/(A*B) في الحالتين."],
 },
 p2: {
  title: "Formula: تحقق ثم كسران", context: "اقرأ عددين صحيحين a وb: إن كان أي منهما <=0 اجعله 1. احسب c=(a+3)/(b+2.0)+(a*b-4)/(a+1.0). اطبع C = ثم القيمة. اختبرها على a=0 وb=2.", inputs: ["0 ثم 2."], outputs: ["a←1، b=2؛ c=4/4 + (2−4)/2 = 1−1 = 0."], constraints: ["تصحيح غير الموجب", "قسمة عشرية", "b+2.0"], libs: ["<iostream>"], stdin: "0 2",
  code: `#include <iostream>
using namespace std;
int main(){int a,b;cin>>a>>b;if(a<=0)a=1;if(b<=0)b=1;double c=(a+3)/(b+2.0)+(a*b-4.0)/(a+1.0);cout<<"C = "<<c<<endl;return 0;}`,
  hints: ["0 يصبح 1.", "a+3=4، وقسمته على b+2=4 تعطي 1.", "الحد الثاني (2−4)/2=−1 فالمجموع 0."],
 },
 p3: {
  title: "switch على باقي القسمة", context: "اقرأ عددًا صحيحًا n موجبًا واطبع: إن كان n%3==0 اطبع Divisible by 3، وإن كان n%3==1 اطبع Remainder 1، وإلا Remainder 2. استعمل switch.", inputs: ["n=7."], outputs: ["Remainder 1."], constraints: ["switch(n%3)", "ثلاث حالات", "break"], libs: ["<iostream>"], stdin: "7",
  code: `#include <iostream>
using namespace std;
int main(){int n;cin>>n;switch(n%3){case 0: cout<<"Divisible by 3"<<endl;break;case 1: cout<<"Remainder 1"<<endl;break;case 2: cout<<"Remainder 2"<<endl;break;}return 0;}`,
 },
},
];
