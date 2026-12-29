export const lab13dIdeas = [
{
 id: "upper-triangle", num: "١٩", title: "مجموع المثلث العلوي", lab: "لاب 13 — التمارين الختامية", difficulty: "سهل–متوسط",
 summary: "جمع الخلايا فوق القطر الرئيسي j>i في مصفوفة 4×4 ثابتة.",
 p1: {
  title: "مجموع فوق القطر دون القطر نفسه", source: "Lab13-Final-Exercises.pdf — Question 12",
  original: "Question 12:\nCalculate the sum of the values in the upper triangle of a 2D matrix (excluding the diagonal).",
  inputs: ["مصفوفة 4×4 قيمها 1 إلى 16 صفًا صفًا."], outputs: ["اطبع مجموع الخلايا j>i."],
  constraints: ["لا تحسب القطر i==j.", "الجزء العلوي هو j>i."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main() {
    int A[4][4], s = 0;
    for (int i=0;i<4;i++) for (int j=0;j<4;j++) A[i][j]=i*4+j+1;
    for (int i=0;i<4;i++) for (int j=0;j<4;j++) if (j > i) s += A[i][j];
    cout << s << endl;
    return 0;
}`,
  explain: ["j>i تعني العمود يمين القطر.", "الخلايا هي 2،3،4 ثم 7،8 ثم 12.", "المجموع 9+15+12 = 36."],
  traps: ["j>=i فيدخل القطر.", "الشرط j<i فيجمع السفلي.", "المرور من i=1 وإسقاط الصف الأول."],
 },
 p2: {
  title: "مجموع المثلث السفلي", context: "اجمع الخلايا تحت القطر i>j في مصفوفة 4×4 قيمها 1..16 واطبع المجموع.", inputs: ["1..16."], outputs: ["66."], constraints: ["j<i دون القطر."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4],s=0; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(j<i)s+=A[i][j]; cout<<s<<endl; return 0; }`,
  hints: ["تحت القطر j<i.", "القيم 5 ثم 9،10 ثم 13،14،15.", "اجمعها 66."],
 },
 p3: {
  title: "فوق القطر مع القطر", context: "اجمع j>=i في مصفوفة 4×4 قيمها 1..16 واطبع المجموع.", inputs: ["1..16."], outputs: ["70."], constraints: ["j>=i تشمل القطر."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4],s=0; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(j>=i)s+=A[i][j]; cout<<s<<endl; return 0; }`,
 },
},
{
 id: "diagonal-difference", num: "٢٠", title: "الفرق المطلق بين القطرين", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "دالة تجمع القطر الرئيسي والثانوي ثم ترجع القيمة المطلقة للفرق.",
 p1: {
  title: "DiagonalDifference لمصفوفة 4×4", source: "Lab13-Final-Exercises.pdf — Question 18",
  original: "Question 18:\nWrite a function DiagonalDifference that calculates the absolute difference between the sums of the main diagonal and the secondary diagonal of a square matrix.",
  inputs: ["المصفوفة 4×4: 1 2 3 9 / 4 5 6 1 / 7 8 9 2 / 1 3 4 5."], outputs: ["تطبع main القيمة المطلقة للفرق: 4."],
  constraints: ["الدالة تستقبل المصفوفة وترجع int.", "الثانوي i+j==3.", "استعمل القيمة المطلقة يدويًا أو abs."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int DiagonalDifference(int A[4][4]) {
    int mainSum = 0, secSum = 0;
    for (int i = 0; i < 4; i++) { mainSum += A[i][i]; secSum += A[i][3-i]; }
    int d = mainSum - secSum;
    return d < 0 ? -d : d;
}
int main() {
    int A[4][4] = {{1,2,3,9},{4,5,6,1},{7,8,9,2},{1,3,4,5}};
    cout << DiagonalDifference(A) << endl;
    return 0;
}`,
  explain: ["نجمع في حلقة واحدة A[i][i] للرئيسي وA[i][3-i] للثانوي.", "الرئيسي 1+5+9+5=20، والثانوي 9+6+8+1=24.", "الفرق 20−24=−4 وقيمته المطلقة 4."],
  traps: ["نسيان القيمة المطلقة فيخرج −4.", "استعمال i+j==4 بدل 3 لمصفوفة 4×4.", "إسقاط القطر نفسه."],
 },
 p2: {
  title: "فرق قطري 3×3", context: "اكتب دالة DiagonalDifference لـ3×3 ترجع الفرق المطلق بين مجموع الرئيسي والثانوي. اختبرها على 2 4 6 / 1 3 5 / 7 8 9.", inputs: ["المصفوفة أعلاه."], outputs: ["2."], constraints: ["الثانوي i+j==2.", "أرجع int."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int DiagonalDifference(int A[3][3]){ int a=0,b=0; for(int i=0;i<3;i++){a+=A[i][i];b+=A[i][2-i];} int d=a-b; return d<0?-d:d; }
int main(){ int A[3][3]={{2,4,6},{1,3,5},{7,8,9}}; cout<<DiagonalDifference(A)<<endl; return 0; }`,
  hints: ["الرئيسي 2+3+9=14.", "الثانوي 6+3+7=16.", "الفرق 14−16=−2 وقيمته المطلقة 2."],
 },
 p3: {
  title: "فرق قطري 3×3 غير متساويين", context: "احسب الفرق المطلق بين قطري المصفوفة 9 2 1 / 4 5 6 / 8 3 7.", inputs: ["المصفوفة أعلاه."], outputs: ["7."], constraints: ["الرئيسي وi==j والثانوي i+j==2."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[3][3]={{9,2,1},{4,5,6},{8,3,7}}; int a=0,b=0; for(int i=0;i<3;i++){a+=A[i][i];b+=A[i][2-i];} int d=a-b; cout<<(d<0?-d:d)<<endl; return 0; }`,
 },
},
];

