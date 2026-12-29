export const exam3Ideas = [
{
 id: "exam3-fillmatrix", num: "٣٧", title: "FillMatrix: مثلث سفلي عشوائي والباقي 7", lab: "امتحان 3 القديم — Q1 (Lab12 مصفوفات)", difficulty: "متوسط",
 summary: "دالة تملأ 5×5: تحت القطر أعداد عشوائية 35..100 والباقي 7. الشرط j<i.",
 p1: {
  title: "FillMatrix لمصفوفة 5×5", source: "امتحان 3.pdf — السؤال Q1",
  original: "Q1) Write a function FillMatrix that receives a 2D array [5,5] of integers from main as a parameter, then fill it as a following: (6 Marks)\n1) Fill the lower half triangle elements with new value generated randomly between [35 – 100] be sure the elements update every run time for program\n2) Fill the rest of elements with value 7",
  inputs: ["لا إدخال؛ العشوائية 35..100 ببذرة srand(1) مثبتة للعرض فقط."], outputs: ["اطبع 5×5: أعداد بين 35 و100 تحت القطر (j<i)، و7 للقطر وما فوق."],
  constraints: ["الدالة تستقبل المصفوفة وتملؤها.", "المثلث السفلي دون القطر j<i.", "الصيغة rand()%66+35."], libs: ["<iostream>", "<cstdlib>"], stdin: "",
  code: `#include <iostream>
#include <cstdlib>
using namespace std;
void FillMatrix(int A[5][5]) {
    for (int i=0;i<5;i++) for (int j=0;j<5;j++) {
        if (j < i) A[i][j] = rand() % 66 + 35;
        else A[i][j] = 7;
    }
}
int main() {
    int A[5][5]; srand(1); FillMatrix(A);
    for (int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<A[i][j]<<" ";cout<<endl;}
    return 0;
}`,
  explain: ["j<i تحت القطر، وj==i على القطر، وj>i فوقه.", "نطاق 35..100 يحتوي 66 عددًا فالصيغة rand()%66+35.", "في العشوائية الحقيقية نضع srand(time(0))؛ هنا بذرة ثابتة لتكرار العينة."],
  traps: ["j<=i فيتغير القطر، أو j<i مقلوبة.", "rand()%65+35 فيستبعد 100.", "إبقاء بقية الخلايا دون تهيئة."],
 },
 p2: {
  title: "مثلث سفلي بقيم حتمية", context: "أنشئ 4×4: كل خلية تحت القطر j<i تساوي i+j، والقطر وما فوق 0. اطبع المصفوفة.", inputs: [], outputs: ["تحت القطر قيم i+j والباقي 0."], constraints: ["j<i", "القيمة i+j", "الباقي 0"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=(j<i?i+j:0); for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
  hints: ["الصف الأول كله أصفار.", "تحت القطر في الصف الثاني (i=1): عند j=0 القيمة 1.", "استعمل المؤثر الثلاثي j<i ? i+j : 0."],
 },
 p3: {
  title: "مثلث علوي بقيمة 5", context: "أنشئ 5×5: كل خلية فوق القطر j>i تساوي 5، والقطر وما تحت 0. اطبع المصفوفة.", inputs: [], outputs: ["فوق القطر 5 والباقي 0."], constraints: ["j>i دون القطر", "القيمة 5"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[5][5]; for(int i=0;i<5;i++)for(int j=0;j<5;j++)A[i][j]=(j>i?5:0); for(int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
 },
},
{
 id: "exam3-rowsums", num: "٣٨", title: "SUMR: مجموع كل صف إلى مصفوفة أحادية", lab: "امتحان 3 القديم — Q4 (Lab12→Lab10)", difficulty: "متوسط",
 summary: "دالة تستقبل 5×5 و1D بخمسة عناصر، تجمع كل صف وتحفظ النتيجة في B ثم تطبع B.",
 p1: {
  title: "SUMR لمصفوفة 5×5", source: "امتحان 3.pdf — السؤال Q4",
  original: "Q4) Write a function SUMR that receives a 2D array [5,5] and a 1D array [5 elements] type integer from main as a parameter, then Find the Sum of each row in this 2d array then save it in 1d array then print 1d array (8 Marks)",
  inputs: ["مصفوفة 5×5 ثابتة قيمها 1 إلى 25 صفًا صفًا."], outputs: ["اطبع B: 15 40 65 90 115."],
  constraints: ["الدالة تستقبل A وB.", "مجموع كل صف يبدأ من صفر.", "B[i] = مجموع الصف i."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void SUMR(int A[5][5], int B[5]) {
    for (int i=0;i<5;i++) {
        int sum = 0;
        for (int j=0;j<5;j++) sum += A[i][j];
        B[i] = sum;
    }
}
int main() {
    int A[5][5], B[5];
    for (int i=0;i<5;i++) for (int j=0;j<5;j++) A[i][j]=i*5+j+1;
    SUMR(A,B);
    for (int i=0;i<5;i++) cout << B[i] << " ";
    cout << endl;
    return 0;
}`,
  explain: ["لكل صف i نبدأ sum=0، ثم نجمع أعمدته الخمسة.", "بعد انتهاء الأعمدة نخزن sum في B[i]؛ لا نطبع داخل الحلقة أثناء الجمع.", "صفوف 1..25: 15،40،65،90،115."],
  traps: ["عدم تصفير sum لكل صف فتتراكم القيم.", "طباعة B قبل تعبئتها.", "جمع الأعمدة بدل الصفوف."],
 },
 p2: {
  title: "مجموع كل عمود في 4×4", context: "دالة ColumnSums تستقبل 4×4 و1D من 4 عناصر وتخزن مجموع كل عمود في C ثم تطبع C. المصفوفة 1..16.", inputs: ["1..16."], outputs: ["28 32 36 40."], constraints: ["C[j] = مجموع العمود j.", "ابدأ sum من 0 لكل عمود."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4],C[4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; for(int j=0;j<4;j++){int s=0;for(int i=0;i<4;i++)s+=A[i][j];C[j]=s;} for(int j=0;j<4;j++)cout<<C[j]<<" ";cout<<endl; return 0; }`,
  hints: ["العمود الأول 1+5+9+13=28.", "لفّ على الأعمدة خارجًا والصفوف داخلًا.", "خزّن قبل الطباعة."],
 },
 p3: {
  title: "متوسط كل صف", context: "احسب متوسط كل صف في مصفوفة 4×4 قيمها 1..16 وخزنه في مصفوفة double من 4 عناصر ثم اطبع القيم.", inputs: ["1..16."], outputs: ["متوسطات الصفوف: 2.5 6.5 10.5 14.5."], constraints: ["استعمل double.", "القسمة على 4.0."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4]; double M[4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; for(int i=0;i<4;i++){int s=0;for(int j=0;j<4;j++)s+=A[i][j];M[i]=s/4.0;} for(int i=0;i<4;i++)cout<<M[i]<<" ";cout<<endl; return 0; }`,
 },
},
];

