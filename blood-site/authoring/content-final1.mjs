export const final1Ideas = [
{
 id: "final1-filli", num: "٤٢", title: "Filli: تعبئة 8×8 عشوائيًا بين −100 و100", lab: "امتحان فاينل 1 القديم — Q4 (Lab12 مصفوفات)", difficulty: "سهل–متوسط",
 summary: "دالة تملأ مصفوفة int[8][8] بقيم عشوائية من −100 إلى 100 بالصيغة rand()%201−100.",
 p1: {
  title: "Filli لمصفوفة 8×8", source: "أمتحان فاينل 1.pdf — السؤال Q4",
  original: "Q4) Write a function Filli that receives a 2D array [8,8] of Integer from main as a parameter, then fill it with random value from -100 to 100 (7 Marks)",
  inputs: ["لا إدخال؛ البذرة srand(1) مثبتة للعرض."], outputs: ["لا يطلب السؤال طباعة؛ يطبع البرنامج للتوضيح First row ثم أول ثمانية أرقام من المصفوفة."],
  constraints: ["دالة void تستقبل int[8][8].", "المدى −100..100 شاملًا الطرفين.", "الصيغة rand()%201−100."], libs: ["<iostream>", "<cstdlib>"], stdin: "",
  code: `#include <iostream>
#include <cstdlib>
using namespace std;
void Filli(int A[8][8]) {
    for (int i=0;i<8;i++) for (int j=0;j<8;j++) A[i][j] = rand() % 201 - 100;
}
int main() {
    int A[8][8]; srand(1); Filli(A);
    cout << "First row:" << endl;
    for (int j=0;j<8;j++) cout << A[0][j] << " ";
    cout << endl;
    return 0;
}`,
  explain: ["عدد القيم من −100 إلى 100 هو 201، لذلك نأخذ الباقي على 201 ثم نطرح 100.", "المدى يتحقق: أصغر قيمة 0−100=−100 وأكبرها 200−100=100.", "الدالة void لا تطبع؛ main هو من يطبع عينة للتحقق."],
  traps: ["rand()%200−100 فيفقد القيمة 100.", "نسيان طرح 100 فتظهر 0..200.", "جمع بذرة عشوائية داخل الدالة فيتغير الناتج كل خلية."],
 },
 p2: {
  title: "FillEven: أعداد زوجية 2..50", context: "اكتب دالة void FillEven(int A[5][5]) تملأ المصفوفة بأعداد زوجية من 2 إلى 50 بالترتيب صفًا صفًا (2،4،6...). اطبع الصف الأول للتحقق.", inputs: [], outputs: ["First row: 2 4 6 8 10."], constraints: ["void", "قيم زوجية متتالية", "ابدأ من 2"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void FillEven(int A[5][5]){ int v=2; for(int i=0;i<5;i++)for(int j=0;j<5;j++){A[i][j]=v;v+=2;} }
int main(){ int A[5][5]; FillEven(A); cout<<"First row:"<<endl; for(int j=0;j<5;j++)cout<<A[0][j]<<" ";cout<<endl; return 0; }`,
  hints: ["ابدأ عداءً v=2.", "بعد كل خلية زد v بمقدار 2.", "الصف الأول 2 إلى 10."],
 },
 p3: {
  title: "FillPattern 4×4", context: "اكتب دالة void FillPattern(int A[4][4]) تضع 1 على القطر الرئيسي و0 في غيره، ثم اطبع المصفوفة من main.", inputs: [], outputs: ["مصفوفة ذات قطر آحاد."], constraints: ["void", "i==j ← 1", "غير ذلك 0"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void FillPattern(int A[4][4]){ for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=(i==j?1:0); }
int main(){ int A[4][4]; FillPattern(A); for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
 },
},
{
 id: "final1-printi", num: "٤٣", title: "Printi: طباعة 8×8 بعدد الصفوف والأعمدة", lab: "امتحان فاينل 1 القديم — Q5 (Lab12 مصفوفات)", difficulty: "سهل",
 summary: "دالة Printi تستقبل المصفوفة وRows وColumns وتطبع الجزء المطلوب فقط مستعملة المعاملات كلها.",
 p1: {
  title: "Printi بمعاملات الأبعاد", source: "أمتحان فاينل 1.pdf — السؤال Q5",
  original: "Q5) Write a function Printi that receives a 2D array [8,8] and Rows and columns of type Integer from main as a parameters, then print it (using all parameters) (5 Marks)",
  inputs: ["مصفوفة 8×8 قيمها 1..64، ثم Rows=2 وColumns=3."], outputs: ["تطبع الصفين الأولين من الأعمدة الثلاثة الأولى: 1 2 3 ثم 9 10 11."],
  constraints: ["الدالة void.", "الحلقة الخارجية i<Rows والداخلية j<Columns.", "تمرير الأبعاد من main."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Printi(int A[8][8], int Rows, int Columns) {
    for (int i=0;i<Rows;i++) { for (int j=0;j<Columns;j++) cout << A[i][j] << " "; cout << endl; }
}
int main() {
    int A[8][8]; for(int i=0;i<8;i++)for(int j=0;j<8;j++)A[i][j]=i*8+j+1;
    Printi(A,2,3);
    return 0;
}`,
  explain: ["المصفوفة كاملة 8×8 لكن الطباعة محكومة بالمعاملين Rows وColumns.", "i تأخذ 0 و1 فقط، وj تأخذ 0 و1 و2.", "الصف الأول 1 2 3 والثاني 9 10 11 لأن العنصر يبدأ من i*8+j+1."],
  traps: ["استعمال 8 بدل Rows أو Columns فيتجاهل المعاملات.", "عكس Rows وColumns.", "نسيان endl بعد الصف."],
 },
 p2: {
  title: "Printi لمصفوفة 4×4 وأبعاد 3×2", context: "اكتب دالة Printi(int A[4][4], int rows, int cols) تطبع rows صفًا وcols عمودًا. اختبرها على 1..16 مع rows=3 وcols=2.", inputs: [], outputs: ["1 2 ثم 5 6 ثم 9 10."], constraints: ["void", "استعمل المعاملين"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Printi(int A[4][4], int rows, int cols){ for(int i=0;i<rows;i++){for(int j=0;j<cols;j++)cout<<A[i][j]<<" ";cout<<endl;} }
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; Printi(A,3,2); return 0; }`,
  hints: ["الصف الأول 1 2.", "الصف الثاني 5 6.", "توقف عند الصف الثالث i=2."],
 },
 p3: {
  title: "Printi بأعمدة مختارة", context: "اكتب دالة PrintCols(int A[4][4], int rows, int startCol, int count) تطبع rows صفًا بدءًا من العمود startCol عدد count أعمدة. اختبرها على 1..16 مع rows=2 وstartCol=1 وcount=2.", inputs: [], outputs: ["2 3 ثم 6 7."], constraints: ["void", "j يبدأ من startCol وينتهي قبل startCol+count."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void PrintCols(int A[4][4], int rows, int startCol, int count){ for(int i=0;i<rows;i++){for(int j=startCol;j<startCol+count;j++)cout<<A[i][j]<<" ";cout<<endl;} }
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; PrintCols(A,2,1,2); return 0; }`,
 },
},
{
 id: "final1-sum-even-positive", num: "٤٤", title: "SumEvenPositive: مجموع الموجب الزوجي في 8×8", lab: "امتحان فاينل 1 القديم — Q7 (Lab12 + دوال)", difficulty: "متوسط",
 summary: "دالة ترجع مجموع كل قيمة في مصفوفة 8×8 تحقق شرطين معًا: أكبر من صفر وزوجية.",
 p1: {
  title: "SumEvenPositive لمصفوفة 8×8", source: "أمتحان فاينل 1.pdf — السؤال Q7",
  original: "Q7) Write a function Sumevenpositive that receives a 2D array [8,8] type Integer from main as a parameter, then return a Sum of Positive even Number (6 Marks)",
  inputs: ["مصفوفة 8×8 محسوبة بالصيغة A[i][j] = (i*8+j)%17−8 للتمثيل."], outputs: ["تطبع main: Sum = ثم مجموع الموجب الزوجي."],
  constraints: ["الدالة ترجع int وتستقبل المصفوفة.", "الشرطان معًا A[i][j]>0 وA[i][j]%2==0.", "الصفر ليس موجبًا."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int SumEvenPositive(int A[8][8]) {
    int sum = 0;
    for (int i=0;i<8;i++) for (int j=0;j<8;j++)
        if (A[i][j] > 0 && A[i][j] % 2 == 0) sum += A[i][j];
    return sum;
}
int main() {
    int A[8][8];
    for (int i=0;i<8;i++) for (int j=0;j<8;j++) A[i][j] = (i*8+j) % 17 - 8;
    cout << "Sum = " << SumEvenPositive(A) << endl;
    return 0;
}`,
  explain: ["نمر على الخلايا 64 كلها ونجمع فقط ما يحقق الشرطين معًا.", "العدد 0 زوجي لكنه ليس موجبًا فلا يدخل لأن الشرط >0.", "نتيجة المجموعة المختارة تُرجع إلى main التي تطبعها."],
  traps: ["استعمال || بدل && فيدخل السالب الزوجي.", "اعتبار الصفر موجبًا.", "كتابة cout داخل دالة يفترض أن ترجع int."],
 },
 p2: {
  title: "SumOddPositive", context: "اكتب دالة int SumOddPositive(int A[4][4]) ترجع مجموع الموجب الفردي. اختبرها على A[i][j]=(i*4+j)%9−4 واطبع Sum = ثم الناتج.", inputs: [], outputs: ["المجموع المحسوب بالتشغيل."], constraints: ["ترجع int", "الشرطان >0 و%2!=0"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int SumOddPositive(int A[4][4]){ int s=0; for(int i=0;i<4;i++)for(int j=0;j<4;j++) if(A[i][j]>0 && A[i][j]%2!=0)s+=A[i][j]; return s; }
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=(i*4+j)%9-4; cout<<"Sum = "<<SumOddPositive(A)<<endl; return 0; }`,
  hints: ["القيم من الصيغة تتراوح −4..4.", "الموجب الفردي 1 و3 فقط.", "اجمع كل تكرار لهما."],
 },
 p3: {
  title: "SumNegativeEven", context: "اكتب دالة int SumNegativeEven(int A[4][4]) ترجع مجموع السالب الزوجي في المصفوفة السابقة A[i][j]=(i*4+j)%9−4. اطبع Sum = ثم الناتج.", inputs: [], outputs: ["المجموع المحسوب بالتشغيل."], constraints: ["ترجع int", "الشرطان <0 و%2==0"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int SumNegativeEven(int A[4][4]){ int s=0; for(int i=0;i<4;i++)for(int j=0;j<4;j++) if(A[i][j]<0 && A[i][j]%2==0)s+=A[i][j]; return s; }
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=(i*4+j)%9-4; cout<<"Sum = "<<SumNegativeEven(A)<<endl; return 0; }`,
 },
},
];

