export const lab13fIdeas = [
{
 id: "display-diagonals", num: "٢٤", title: "عرض قطري مصفوفة 7×7", lab: "لاب 13 — التمارين الختامية", difficulty: "سهل–متوسط",
 summary: "طباعة عناصر القطر الرئيسي والقطر الثانوي فقط من مصفوفة 7×7 دون بقية الخلايا.",
 p1: {
  title: "قطرا المصفوفة السباعية", source: "Lab13-Final-Exercises.pdf — Question 6",
  original: "Question 6:\nWrite a program to initialize a 7x7 matrix. Display only the elements of the two diagonals (main diagonal and secondary diagonal).",
  inputs: ["مصفوفة 7×7 ثابتة قيمها 1 إلى 49 صفًا صفًا."], outputs: ["اطبع قيم القطرين فقط بترتيب الصفوف والأعمدة مفصولة بمسافة."],
  constraints: ["القطر الرئيسي i==j.", "القطر الثانوي i+j==6.", "مرة واحدة لكل خلية وإن كانت في القطرين معًا."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main() {
    int A[7][7];
    for (int i=0;i<7;i++) for (int j=0;j<7;j++) A[i][j]=i*7+j+1;
    for (int i=0;i<7;i++)
        for (int j=0;j<7;j++)
            if (i==j || i+j==6) cout << A[i][j] << " ";
    cout << endl;
    return 0;
}`,
  explain: ["تبدأ المصفوفة بقيم 1..49 حسب i*7+j+1.", "الخلية تُطبع إن كانت على الرئيسي i==j أو الثانوي i+j==6.", "المركز (3,3) يحقق الشرطين معًا لكنه يُطبع مرة واحدة بسبب ||."],
  traps: ["i+j==7 بدل 6.", "طباعة القطرين بحلقتين فيتكرر المركز.", "طباعة كل الصفوف."],
 },
 p2: {
  title: "القطر الرئيسي لـ5×5", context: "اطبع عناصر القطر الرئيسي فقط من مصفوفة 5×5 قيمها 1..25 مفصولة بمسافة.", inputs: ["1..25."], outputs: ["1 7 13 19 25."], constraints: ["i==j فقط."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[5][5]; for(int i=0;i<5;i++)for(int j=0;j<5;j++)A[i][j]=i*5+j+1; for(int i=0;i<5;i++) cout<<A[i][i]<<" "; cout<<endl; return 0; }`,
  hints: ["عناصر القطر لها i=j.", "استخرج A[i][i] مباشرة.", "ابدأ من i=0 إلى 4."],
 },
 p3: {
  title: "القطر الثانوي 5×5", context: "اطبع عناصر القطر الثانوي فقط من مصفوفة 5×5 قيمها 1..25 مفصولة بمسافة.", inputs: ["1..25."], outputs: ["5 9 13 17 21."], constraints: ["i+j==4."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[5][5]; for(int i=0;i<5;i++)for(int j=0;j<5;j++)A[i][j]=i*5+j+1; for(int i=0;i<5;i++) cout<<A[i][4-i]<<" "; cout<<endl; return 0; }`,
 },
},
{
 id: "recursive-factorial", num: "٢٥", title: "المضروب العودي", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "دالة Factorial(n) تعيد 1 للصفر أو الواحد، وإلا n × Factorial(n−1).",
 p1: {
  title: "Factorial العودية", source: "Lab13-Final-Exercises.pdf — Question 21",
  original: "Question 21:\nWrite a recursive function Factorial that calculates the factorial of a number provided by the user.",
  inputs: ["عدد صحيح N يقرأه البرنامج، المثال 6."], outputs: ["اطبع 6! = 720."],
  constraints: ["الدالة عودية تستدعي نفسها.", "الحالة الأساسية n<=1 ترجع 1.", "استعمل int."], libs: ["<iostream>"], stdin: "6",
  code: `#include <iostream>
using namespace std;
int Factorial(int n) {
    if (n <= 1) return 1;
    return n * Factorial(n - 1);
}
int main() { int N; cin >> N; cout << Factorial(N) << endl; return 0; }`,
  explain: ["المضروب 0!=1 و1!=1 فهما الحالة الأساسية التي توقف العودية.", "6! = 6×5! = 6×5×4! ... حتى 1!", "كل نداء يعيد الناتج للنداء الأب فتتضاعف القيم وتعود 720."],
  traps: ["نسيان الحالة الأساسية فتستدعي نفسها بلا توقف.", "البدء من n==0 فقط مع عدم معالجة السالب.", "استعمال خاتمة return n*Factorial(n+1) فهي تزداد إلى ما لا نهاية."],
 },
 p2: {
  title: "القوة العودية", context: "اكتب دالة عودية int Power(int base, int exp) ترجع base^exp للأس غير السالب، مع الحالة الأساسية exp==0 ترجع 1. اطبع من main Power(2,5).", inputs: ["base=2، exp=5."], outputs: ["32."], constraints: ["الدالة عودية.", "exp>=0 فقط.", "الحالة الأساسية exp==0."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int Power(int base, int exp) { if (exp == 0) return 1; return base * Power(base, exp - 1); }
int main() { cout << Power(2, 5) << endl; return 0; }`,
  hints: ["2^5 = 2 × 2^4.", "توقف عند exp==0 وأعد 1.", "لا تستعمل pow."],
 },
 p3: {
  title: "مجموع 1..N عوديًا", context: "اكتب دالة عودية int SumTo(int n) ترجع مجموع 1 إلى n، والحالة الأساسية n==0 ترجع 0. اختبرها على n=10 واطبع الناتج.", inputs: ["n=10."], outputs: ["55."], constraints: ["عودية.", "الحالة الأساسية n==0.", "لا تستعمل حلقة."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int SumTo(int n) { if (n == 0) return 0; return n + SumTo(n - 1); }
int main() { cout << SumTo(10) << endl; return 0; }`,
 },
},
{
 id: "transpose-matrix", num: "٢٦", title: "ترانسبوز مصفوفة 4×4", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "دالة تملأ المصفوفة المنقولة T[i][j]=A[j][i] ثم تطبع main الأصلية والمنقولة.",
 p1: {
  title: "TransposeMatrix لمصفوفة 4×4", source: "Lab13-Final-Exercises.pdf — Question 22",
  original: "Question 22:\nWrite a function named TransposeMatrix that takes a 4x4 matrix and returns its transpose (i.e., rows become columns and vice versa). Print both the original and transposed matrices.",
  inputs: ["مصفوفة 4×4 ثابتة قيمها 1 إلى 16 صفًا صفًا."], outputs: ["اطبع الأصلية أولًا ثم المنقولة، كل صف في سطر."],
  constraints: ["الدالة تستقبل الأصلية وتنتج المنقولة (في C++ نمرر مصفوفة ناتجة T).", "T[i][j]=A[j][i].", "لا تعدّل الأصلية."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void TransposeMatrix(int A[4][4], int T[4][4]) {
    for (int i=0;i<4;i++) for (int j=0;j<4;j++) T[i][j]=A[j][i];
}
int main() {
    int A[4][4], T[4][4];
    for (int i=0;i<4;i++) for (int j=0;j<4;j++) A[i][j]=i*4+j+1;
    TransposeMatrix(A, T);
    cout << "Original:" << endl;
    for (int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;}
    cout << "Transpose:" << endl;
    for (int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<T[i][j]<<" ";cout<<endl;}
    return 0;
}`,
  explain: ["المنقولة تبدل موضع كل خلية: ما كان في الصف i والعمود j يصبح في الصف j والعمود i.", "نستخدم مصفوفة T منفصلة حتى لا ندهس قيمًا نحتاجها لاحقًا.", "الصف الأول من الأصلية 1 2 3 4 يصبح العمود الأول من المنقولة، وهكذا."],
  traps: ["الترانسبوز في نفس المصفوفة بتبديل A[i][j] مع A[j][i] لكل i,j فيتضاعف التبديل ويعود الأصل.", "المرور على كل i,j ثم كتابة T[i][j]=A[j][i] صحيح.", "نسيان طباعة الأصلية."],
 },
 p2: {
  title: "ترانسبوز 3×3", context: "اكتب دالة تنقل مصفوفة 3×3 قيمها 1..9 واطبع المنقولة وحدها.", inputs: ["1..9."], outputs: ["1 4 7 / 2 5 8 / 3 6 9."], constraints: ["T[i][j]=A[j][i]"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void TransposeMatrix(int A[3][3], int T[3][3]) { for(int i=0;i<3;i++)for(int j=0;j<3;j++)T[i][j]=A[j][i]; }
int main(){ int A[3][3],T[3][3]; for(int i=0;i<3;i++)for(int j=0;j<3;j++)A[i][j]=i*3+j+1; TransposeMatrix(A,T); for(int i=0;i<3;i++){for(int j=0;j<3;j++)cout<<T[i][j]<<" ";cout<<endl;} return 0; }`,
  hints: ["الصف الأول من الأصلية 1 2 3 يصبح أول عمود.", "مر على i,j وانسخ A[j][i] إلى T[i][j].", "لا تبدل داخل A نفسها."],
 },
 p3: {
  title: "ترانسبوز ثم ضرب كل عنصر في صفّه", context: "خذ مصفوفة 3×3 قيمها 1..9. انقلها إلى T، ثم اضرب كل T[i][j] في (i+1)، واطبع T الناتجة.", inputs: ["1..9."], outputs: ["الصف الأول 1 4 7؛ الثاني 4 10 16؛ الثالث 9 18 27."], constraints: ["T[i][j]=A[j][i]", "ثم T[i][j]*=(i+1)", "اطبع T فقط."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[3][3],T[3][3]; for(int i=0;i<3;i++)for(int j=0;j<3;j++)A[i][j]=i*3+j+1; for(int i=0;i<3;i++)for(int j=0;j<3;j++)T[i][j]=A[j][i]; for(int i=0;i<3;i++)for(int j=0;j<3;j++)T[i][j]*=(i+1); for(int i=0;i<3;i++){for(int j=0;j<3;j++)cout<<T[i][j]<<" ";cout<<endl;} return 0; }`,
 },
},
];
