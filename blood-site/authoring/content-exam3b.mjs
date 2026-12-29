export const exam3bIdeas = [
{
 id: "exam3-print-matrix", num: "٣٩", title: "Print: طباعة مصفوفة 5×5 جدوليًا", lab: "امتحان 3 القديم — Q2 (Lab12 مصفوفات)", difficulty: "سهل",
 summary: "دالة Print تستقبل 5×5 وتطبع عناصر كل صف مفصولة بمسافة ثم سطرًا جديدًا بحلقتي for.",
 p1: {
  title: "Print لمصفوفة 5×5", source: "امتحان 3.pdf — السؤال Q2",
  original: "Q2) Write a function Print that receives a 2D array [5,5] of integer from main as a parameter, then print the array in table form: (using nested for) (4 Marks)",
  inputs: ["مصفوفة 5×5 قيمها 1..25 صفًا صفًا."], outputs: ["اطبع خمسة أسطر، كل صف خمسة أعداد بينها مسافة."],
  constraints: ["دالة void تستقبل المصفوفة.", "حلقتا for متداخلتان.", "سطر جديد بعد كل صف."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Print(int A[5][5]) {
    for (int i=0;i<5;i++) { for (int j=0;j<5;j++) cout << A[i][j] << " "; cout << endl; }
}
int main() {
    int A[5][5]; for (int i=0;i<5;i++) for (int j=0;j<5;j++) A[i][j]=i*5+j+1;
    Print(A);
    return 0;
}`,
  explain: ["الحلقة الخارجية i للصفوف، والداخلية j للأعمدة.", "نطبع العنصر ومسافة بعده، وبعد انتهاء الأعمدة نطبع endl لننتقل للصف التالي.", "بهذا يظهر 25 عنصرًا في خمسة صفوف من خمسة."],
  traps: ["نسيان endl بعد كل صف فتظهر كل القيم في سطر واحد.", "استعمال حجم خاطئ في الحلقات.", "طباعة A[j][i] فينعكس الترتيب."],
 },
 p2: {
  title: "طباعة بفاصل جدولة", context: "اكتب دالة PrintTab لمصفوفة 3×4 تطبع كل عنصر متبوعًا بـ\\t ثم endl لكل صف. اختبرها على 1..12.", inputs: ["1..12."], outputs: ["ثلاثة أسطر مفصولة بجدولة."], constraints: ["void", "حلقتان متداخلتان", "\\t لكل عنصر"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void PrintTab(int A[3][4]) { for(int i=0;i<3;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<"\\t";cout<<endl;} }
int main(){ int A[3][4]; for(int i=0;i<3;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; PrintTab(A); return 0; }`,
  hints: ["الصف الأول 1 2 3 4.", "اطبع \\t بعد كل عنصر.", "ثم endl بعد الحلقة الداخلية."],
 },
 p3: {
  title: "طباعة الصفوف بترتيب معاكس", context: "اكتب دالة PrintRev لمصفوفة 4×4 تطبع الصفوف من الأخير إلى الأول مع الحفاظ على ترتيب الأعمدة. المثال 1..16.", inputs: ["1..16."], outputs: ["13 14 15 16 ثم 9 10 11 12 ثم 5 6 7 8 ثم 1 2 3 4."], constraints: ["void", "ابدأ i من 3 إلى 0", "الأعمدة من 0 إلى 3"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void PrintRev(int A[4][4]){ for(int i=3;i>=0;i--){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} }
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; PrintRev(A); return 0; }`,
 },
},
{
 id: "exam3-update", num: "٤٠", title: "Update: ضرب الصف الثالث بمؤشر صفه", lab: "امتحان 3 القديم — Q3 (Lab12 مصفوفات)", difficulty: "متوسط",
 summary: "دالة Update تستقبل 5×5 وتضرب كل قيمة في صفها الثالث i==2 في رقم الصف 3، ثم تطبع المصفوفة.",
 p1: {
  title: "Update على الصف الثالث", source: "امتحان 3.pdf — السؤال Q3",
  original: "Q3) Write a function Update that take a 2D array [5,5] of integer, the function should multiply each value in the third row by its corresponding row number and then print the updated array (6 Marks)",
  inputs: ["مصفوفة 5×5 قيمها 1..25 صفًا صفًا."], outputs: ["اطبع المصفوفة المحدّثة: الصف الثالث 33 36 39 42 45 والباقي كما هو."],
  constraints: ["الدالة void تستقبل المصفوفة.", "الصف الثالث عدّه البشري 3 أي فهرسه 2.", "اضرب في رقم الصف 3.", "عدّل ثم اطبع."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Update(int A[5][5]) {
    for (int j=0;j<5;j++) A[2][j] *= 3;
    for (int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<A[i][j]<<" ";cout<<endl;}
}
int main() {
    int A[5][5]; for (int i=0;i<5;i++) for (int j=0;j<5;j++) A[i][j]=i*5+j+1;
    Update(A);
    return 0;
}`,
  explain: ["عبارة third row تعني الصف البشري الثالث، وفهرسه 2 لأن العد يبدأ صفرًا.", "رقم الصف هو 3 فنضرب كل عنصر في الصف A[2][j] في 3.", "قيم الصف 11..15 تصبح 33..45، ثم نطبع المصفوفة كلها بعد التعديل."],
  traps: ["تعديل i==3 (الصف الرابع).", "ضرب كل الصفوف.", "استعمال pow بدل الضرب في 3.", "الطباعة قبل إتمام التعديل."],
 },
 p2: {
  title: "ضرب صف محدد في عامل", context: "اكتب دالة void ScaleRow(int A[4][4], int row, int factor) تضرب عناصر الصف row في factor. اختبرها على مصفوفة 4×4 قيمها 1..16 ثم ScaleRow(A,1,10) واطبع الصف الثاني.", inputs: ["1..16، row=1، factor=10."], outputs: ["50 60 70 80."], constraints: ["void", "تعدل الصف المطلوب فقط", "row فهرس 0-based"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void ScaleRow(int A[4][4], int row, int factor){ for(int j=0;j<4;j++)A[row][j]*=factor; }
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; ScaleRow(A,1,10); for(int j=0;j<4;j++)cout<<A[1][j]<<" ";cout<<endl; return 0; }`,
  hints: ["الصف الثاني فهرسه 1 وقيمه 5،6،7،8.", "مر على الأعمدة فقط.", "اضرب في 10."],
 },
 p3: {
  title: "ضرب العمود الرابع برقمه", context: "اكتب دالة UpdateColumn لمصفوفة 4×4 تضرب عناصر العمود الرابع (فهرس 3) في 4 ثم تطبع المصفوفة. المثال 1..16.", inputs: ["1..16."], outputs: ["العمود الرابع 16 32 48 64 والباقي كما هو."], constraints: ["void", "j==3", "العامل 4"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void UpdateColumn(int A[4][4]){ for(int i=0;i<4;i++)A[i][3]*=4; for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} }
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; UpdateColumn(A); return 0; }`,
 },
},
];

