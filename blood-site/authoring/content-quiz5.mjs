export const quiz5Ideas = [
{
 id: "quiz5-series-switch", num: "٦٠", title: "Quiz 5: مجموع كسري بتحقق موجب ثم switch", lab: "Quiz 5 -for loop.pdf — الحلقات والاختيار", difficulty: "متوسط",
 summary: "تحقق while من A وN الموجبين، احسب B بمجموع i=1..N لـ((A+4)/i + i*A/6) مقسومًا على A، ثم اطبع (N−B)/2 أو (N+B)/2 حسب زوجية N.",
 p1: {
  title: "مجموع B وفروع N الفردي والزوجي", source: "Quiz 5 -for loop.pdf — السؤال الكامل مع الحل",
  original: "1) Print your name and university ID, using the tab character.\n2) Ask the user to enter values for A and N as int. If the user enters a value that is 0 or negative, use while and hint message to ask user to enter a positive value.\n   Compute B = (Σ from i=1 to N of ((A+4)/i + (i*A)/6)) / A\n3) Print B\n4) switch on N: if N is Odd print \"Odd\" and display (N-B)/2; if Even print \"Even\" and display (N+B)/2.\nEnsure the result includes the fractional part.",
  inputs: ["A ثم N صحيحان موجبان، المثال A=2 وN=3. وإن أُدخل غير موجب تتكرر المطالبة."],
  outputs: ["B = 6.5، ثم Odd .... (N-B)/2 = -1.75؛ لأن N فردي."],
  constraints: ["while لكل من A وN حتى يصبح >0.", "B float أو double ويبدأ من 0.", "اقسم على A بعد اكتمال الحلقة.", "switch(N%2) بالحالتين 0 و1."],
  libs: ["<iostream>"], stdin: "2\n3",
  code: `#include <iostream>
using namespace std;
int main() {
    cout << "Name : Zero one Team \t UID : 01" << endl;
    int A, N; float B;
    cout << "Enter Value A : "; cin >> A;
    while (A <= 0) { cout << "A should be more than 0: "; cin >> A; }
    cout << "Enter Value N : "; cin >> N;
    while (N <= 0) { cout << "N should be more than 0: "; cin >> N; }
    B = 0;
    for (int i = 1; i <= N; i++)
        B += ((A + 4.0) / i) + ((i * A) / 6.0);
    B /= A;
    cout << "Value B = " << B << endl;
    switch (N % 2) {
    case 0:
        cout << "Even .... (N+B)/2 = " << (N + B) / 2 << endl; break;
    case 1:
        cout << "Odd .... (N-B)/2 = " << (N - B) / 2 << endl; break;
    }
    return 0;
}`,
  explain: ["A=2 وN=3: حدود المجموع 6.6667 ثم 3.6667 ثم 3، أي 13.3333، وبالقسمة على A=2 نحصل على B=6.5.", "B يبدأ من 0 لأن المجموع تراكمي؛ وكتابة float B بلا تصفير تترك قيمة عشوائية.", "N%2 يساوي 1 فيدخل case 1 ويطبع (3−6.5)/2 = −1.75 مع الكسر."],
  traps: ["القسمة على A قبل جمع كل الحدود.", "استعمال N%2 بدل N في switch؛ التبديل على الباقي لا على N نفسه.", "نسيان 0.0 أو 6.0 فيتحول القسم إلى قسمة صحيحة فتضيع الكسور.", "انقلاب الحالتين: الزوجي يطبع (N+B)/2 والفردي (N−B)/2."],
 },
 p2: {
  title: "SeriesSum: تحقق موجب ومجموع ثم switch", context: "اقرأ a وn صحيحين وأعد سؤال المستخدم بـwhile حتى يصبحا موجبين. احسب b=(Σ من i=1 إلى n لـ((a+2)/i + (i*a)/4)) / a، ثم اطبع b. إذا كان n زوجيًا اطبع Even ثم (n+b)/2، وإلا اطبع Odd ثم (n−b)/2.",
  inputs: ["a=2 وn=4."], outputs: ["b=6.66667، ثم Even 5.33333."],
  constraints: ["while موجب لكل مدخل", "b يبدأ من 0", "اقسم على a بعد الحلقة", "switch(n%2)"], libs: ["<iostream>"], stdin: "2 4",
  code: `#include <iostream>
using namespace std;
int main(){int a,n;double b=0;cin>>a>>n;while(a<=0)cin>>a;while(n<=0)cin>>n;for(int i=1;i<=n;i++)b+=(a+2.0)/i+(i*a)/4.0;b/=a;cout<<"B = "<<b<<endl;switch(n%2){case 0:cout<<"Even "<<(n+b)/2<<endl;break;case 1:cout<<"Odd "<<(n-b)/2<<endl;break;}return 0;}`,
  hints: ["اقرأ a ثم n؛ الحلقتان while تصلحان أي إدخال غير موجب.", "اجمع لكل i الحدين ثم اقسم المجموع على a.", "n=4 زوجي فاختر case 0 واطبع (n+b)/2."],
 },
 p3: {
  title: "Multiples average parity", context: "اقرأ a وn صحيحين موجبين (أعد الطلب while). احسب s=(Σ من i=1 إلى n لـ(a*i + i)) / n. إذا كان n زوجيًا اطبع Even و(s/2)، وإلا اطبع Odd و((s−n)/2). اختبرها على a=3 وn=2.",
  inputs: ["3 ثم 2."], outputs: ["s=(4+8)/2=6، ثم Even 3."], constraints: ["while موجب", "s double", "اقسم على n بعد الحلقة", "switch(n%2)"], libs: ["<iostream>"], stdin: "3 2",
  code: `#include <iostream>
using namespace std;
int main(){int a,n;double s=0;cin>>a>>n;while(a<=0)cin>>a;while(n<=0)cin>>n;for(int i=1;i<=n;i++)s+=(a*i+i);s/=n;cout<<"S = "<<s<<endl;switch(n%2){case 0:cout<<"Even "<<s/2<<endl;break;case 1:cout<<"Odd "<<(s-n)/2<<endl;break;}return 0;}`,
 },
},
];

