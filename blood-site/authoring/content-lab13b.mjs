export const lab13bIdeas = [
{
 id: "secondary-diagonal", num: "١٤", title: "مجموع القطر الثانوي", lab: "لاب 13 — التمارين الختامية", difficulty: "سهل–متوسط",
 summary: "جمع عناصر القطر الثانوي في مصفوفة 6×6 حيث العمود = n−1−i.",
 p1: {
  title: "مجموع القطر الثانوي 6×6", source: "Lab13-Final-Exercises.pdf — Question 4",
  original: "Question 4:\nWrite a program that calculates the sum of all elements in the secondary diagonal of a 6x6 matrix. Print the sum.",
  inputs: ["مصفوفة 6×6 ثابتة في البرنامج، قيمها 1 إلى 36 صفًا صفًا."], outputs: ["اطبع مجموع عناصر القطر الثانوي وحده."],
  constraints: ["حلقتان متداخلتان أو حلقة واحدة على i مع j = 5−i.", "القطر الثانوي ليس القطر الرئيسي."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main() {
    int A[6][6], sum = 0;
    for (int i = 0; i < 6; i++) for (int j = 0; j < 6; j++) A[i][j] = i * 6 + j + 1;
    for (int i = 0; i < 6; i++) for (int j = 0; j < 6; j++) if (i + j == 5) sum += A[i][j];
    cout << sum << endl;
    return 0;
}`,
  explain: ["مواقع القطر الثانوي تحقق i+j=5، أي (0,5) و(1,4) ... و(5,0).", "قيم هذه المواقع في المصفوفة 1..36 هي 6 و11 و16 و21 و26 و31.", "مجموعها 111؛ نطبع sum بعد انتهاء الحلقتين."],
  traps: ["جمع القطر الرئيسي i==j بدل i+j==5.", "الشرط i+j==6 فيسقط العنصر الأول أو الأخير.", "جمع كل العناصر."],
 },
 p2: {
  title: "مجموع القطر الرئيسي 4×4", context: "اكتب برنامجًا يجمع عناصر القطر الرئيسي لمصفوفة 4×4 ثابتة قيمها 1 إلى 16 صفًا صفًا ويطبع المجموع.",
  inputs: ["المصفوفة 1..16."], outputs: ["المجموع 34."], constraints: ["استعمل i==j", "لا تجمع غير القطر"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main() { int A[4][4], s = 0; for (int i=0;i<4;i++) for (int j=0;j<4;j++) A[i][j]=i*4+j+1; for (int i=0;i<4;i++) s+=A[i][i]; cout << s << endl; return 0; }`,
  hints: ["عناصر القطر الرئيسي (0,0) و(1,1) و(2,2) و(3,3).", "قيمها 1 و6 و11 و16.", "اجمعها."],
 },
 p3: {
  title: "فرق قطري 5×5", context: "احسب مجموع القطر الرئيسي ناقص مجموع القطر الثانوي لمصفوفة 5×5 قيمها 1 إلى 25 صفًا صفًا ثم اطبع الفرق.",
  inputs: ["المصفوفة 1..25."], outputs: ["الفرق 0."], constraints: ["الرئيسي i==j والثانوي i+j==4", "الفرق main − secondary"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main() { int A[5][5]; for (int i=0;i<5;i++) for (int j=0;j<5;j++) A[i][j]=i*5+j+1; int a=0,b=0; for (int i=0;i<5;i++){ a+=A[i][i]; b+=A[i][4-i]; } cout << a-b << endl; return 0; }`,
 },
},
{
 id: "negatives-to-zero", num: "١٥", title: "استبدال القيم السالبة بالصفر", lab: "لاب 13 — التمارين الختامية", difficulty: "سهل–متوسط",
 summary: "قراءة مصفوفة 5×5، استبدال كل قيمة سالبة بالصفر، ثم طباعة المصفوفة المحدّثة.",
 p1: {
  title: "صفر مكان كل سالب في 5×5", source: "Lab13-Final-Exercises.pdf — Question 10",
  original: "Question 10:\nWrite a program that initializes a 5x5 matrix. Replace all negative values in the matrix with 0 and display the updated matrix.",
  inputs: ["مصفوفة 5×5 ثابتة في البرنامج، منها قيم سالبة."], outputs: ["اطبع المصفوفة المحدّثة صفًا صفًا بالأعمدة الخمسة."],
  constraints: ["عدّل المصفوفة نفسها ثم اطبعها.", "الشرط A[i][j] < 0."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main() {
    int A[5][5] = {{-3,5,-1,0,2},{7,-8,4,-6,9},{-2,-4,8,1,-5},{3,0,-7,6,-9},{2,-3,4,-1,5}};
    for (int i = 0; i < 5; i++) for (int j = 0; j < 5; j++) if (A[i][j] < 0) A[i][j] = 0;
    for (int i = 0; i < 5; i++) { for (int j = 0; j < 5; j++) cout << A[i][j] << " "; cout << endl; }
    return 0;
}`,
  explain: ["حلقتان تمران على كل الخلايا؛ متى كانت القيمة < 0 نضع مكانها 0.", "الصفر ليس سالبًا فلا يتغير، والموجب يبقى كما هو.", "نطبع بعد التعديل كله، وليس أثناءه، حتى يظهر الصف مكتملًا."],
  traps: ["الشرط <=0 فيتحول الصفر أيضًا.", "الطباعة داخل حلقة التعديل فتختلط.", "نسيان تعديل القيمة نفسها والاكتفاء بعدّها."],
 },
 p2: {
  title: "استبدال الفردي بـ −1", context: "اقرأ مصفوفة 4×4، استبدل كل عدد فردي بـ −1، ثم اطبع المصفوفة المحدّثة صفًا صفًا.",
  inputs: ["16 عددًا، المثال 1 2 3 4 ثم 5 6 7 8 ثم 9 10 11 12 ثم 13 14 15 16."], outputs: ["مصفوفة فيها −1 في الفردي والأعداد الزوجية كما هي."], constraints: ["الشرط A[i][j]%2!=0", "عدّل ثم اطبع"], libs: ["<iostream>"], stdin: "1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)cin>>A[i][j]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(A[i][j]%2!=0)A[i][j]=-1; for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
  hints: ["الفردي ليس زوجيًا؛ استعمل %2!=0.", "1 و3 و5... تصبح −1.", "الزوجي يبقى."],
 },
 p3: {
  title: "استبدال مضاعفات 3 بالصفر", context: "اقرأ مصفوفة 4×4، استبدل كل مضاعف للعدد 3 بالصفر، واطبع المصفوفة المحدّثة.",
  inputs: ["مثال 1..16."], outputs: ["كل مضاعف لـ3 يصبح 0."], constraints: ["الشرط A[i][j]%3==0", "عدّل ثم اطبع"], libs: ["<iostream>"], stdin: "1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)cin>>A[i][j]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(A[i][j]%3==0)A[i][j]=0; for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
 },
},
];

