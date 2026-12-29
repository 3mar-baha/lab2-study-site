export const lab13iIdeas = [
{
 id: "column-average", num: "٣٣", title: "متوسط العمود الثالث في 4×4", lab: "لاب 13 — التمارين الختامية", difficulty: "سهل–متوسط",
 summary: "تعبئة 4×4 بأعداد عشوائية 1..20 ثم جمع العمود الثالث وقسمته على 4 بقسمة عشرية.",
 p1: {
  title: "متوسط العمود الثالث", source: "Lab13-Final-Exercises.pdf — Question 8",
  original: "Question 8:\nWrite a program to initialize a 4x4 matrix with random values between 1 and 20. Then calculate and display the average of the elements in the 3rd column.",
  inputs: ["لا إدخال؛ القيم عشوائية 1..20 والبذرة srand(1) مثبتة للعرض."], outputs: ["اطبع متوسط العمود الثالث (الفهرس 2) بالتنسيق الافتراضي."],
  constraints: ["rand()%20+1.", "العمود الثالث فهرسه 2.", "القسمة على 4.0 للحفاظ على الكسر."], libs: ["<iostream>", "<cstdlib>"], stdin: "",
  code: `#include <iostream>
#include <cstdlib>
using namespace std;
int main() {
    int A[4][4], sum = 0;
    srand(1);
    for (int i=0;i<4;i++) for (int j=0;j<4;j++) A[i][j] = rand() % 20 + 1;
    for (int i=0;i<4;i++) sum += A[i][2];
    cout << sum / 4.0 << endl;
    return 0;
}`,
  explain: ["نملأ كل الخلايا أولًا بـ rand()%20+1.", "نجمع أربع خلايا فقط: A[0][2] وA[1][2] وA[2][2] وA[3][2].", "المتوسط sum/4.0 لا sum/4 حتى لا يضيع الكسر."],
  traps: ["جمع العمود الرابع j==3 بدل الثالث j==2.", "القسمة الصحيحة sum/4.", "جمع كل المصفوفة."],
 },
 p2: {
  title: "متوسط العمود الثاني 4×4", context: "خذ المصفوفة 1..16 صفًا صفًا واحسب متوسط العمود الثاني (الفهرس 1). اطبع المتوسط.", inputs: ["1..16."], outputs: ["8."], constraints: ["الفهرس 1", "قسمة عشرية"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4],s=0; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; for(int i=0;i<4;i++)s+=A[i][1]; cout<<s/4.0<<endl; return 0; }`,
  hints: ["قيم العمود الثاني 2 و6 و10 و14.", "المجموع 32.", "اقسم على 4.0."],
 },
 p3: {
  title: "متوسط القطر الرئيسي 3×3", context: "المصفوفة 3×3 قيمها 1..9. احسب متوسط عناصر القطر الرئيسي واطبعه.", inputs: ["1..9."], outputs: ["5."], constraints: ["i==j", "قسمة على 3.0"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[3][3],s=0; for(int i=0;i<3;i++)for(int j=0;j<3;j++)A[i][j]=i*3+j+1; for(int i=0;i<3;i++)s+=A[i][i]; cout<<s/3.0<<endl; return 0; }`,
 },
},
{
 id: "fill-upper-triangle", num: "٣٤", title: "تعبئة المثلث العلوي عشوائيًا", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "FillUpperTriangle لمصفوفة 6×6: عشوائي 10..50 للخلايا j>=i بما فيها القطر، وصفر لبقية الخلايا.",
 p1: {
  title: "FillUpperTriangle على 6×6", source: "Lab13-Final-Exercises.pdf — Question 14",
  original: "Question 14:\nWrite a function named FillUpperTriangle that fills only the upper triangular part of a 6x6 matrix (including the diagonal) with random values between 10 and 50, while the rest of the matrix elements are set to 0. Print the matrix after filling.",
  inputs: ["لا إدخال؛ قيم عشوائية 10..50 ببذرة srand(1) للعرض."], outputs: ["اطبع المصفوفة: صفر تحت القطر، وقيم بين 10 و50 في j>=i."],
  constraints: ["الدالة تستقبل المصفوفة وتملؤها.", "الشرط j>=i يشمل القطر.", "الصيغة rand()%41+10."], libs: ["<iostream>", "<cstdlib>"], stdin: "",
  code: `#include <iostream>
#include <cstdlib>
using namespace std;
void FillUpperTriangle(int A[6][6]) {
    for (int i=0;i<6;i++) for (int j=0;j<6;j++) {
        if (j >= i) A[i][j] = rand() % 41 + 10;
        else A[i][j] = 0;
    }
}
int main() {
    int A[6][6]; srand(1); FillUpperTriangle(A);
    for (int i=0;i<6;i++){for(int j=0;j<6;j++)cout<<A[i][j]<<" ";cout<<endl;}
    return 0;
}`,
  explain: ["j>=i هي الخلايا فوق القطر والقطر نفسه، فتُملأ بـ rand()%41+10 ضمن 10..50.", "j<i تحت القطر تُضبط على 0.", "نطبع بعد اكتمال التعبئة كلها."],
  traps: ["j>i فيبقى القطر 0.", "نطاق rand()%50+10 فيصل 59.", "وضع العشوائي في النصف الخطأ."],
 },
 p2: {
  title: "فوق القطر فقط بقيمة 5", context: "املأ 4×4: الخلايا j>i (دون القطر) تساوي 5، وكل ما عداها 0. اطبع المصفوفة.", inputs: ["لا إدخال."], outputs: ["فوق القطر 5 والباقي 0."], constraints: ["الشرط j>i", "الباقي 0"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=(j>i?5:0); for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
  hints: ["الشرط j>i لا j>=i.", "القيمة 5 فوق القطر.", "الصف الأخير كله أصفار."],
 },
 p3: {
  title: "تحت القطر مع القطر بقيمة 7", context: "املأ 5×5: الخلايا i>=j تساوي 7 وما فوق القطر 0. اطبع المصفوفة.", inputs: ["لا إدخال."], outputs: ["مثلث سفلي سبعات."], constraints: ["الشرط i>=j", "الأخرى 0"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[5][5]; for(int i=0;i<5;i++)for(int j=0;j<5;j++)A[i][j]=(i>=j?7:0); for(int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
 },
},
{
 id: "random-even-to-minus1", num: "٣٥", title: "استبدال الزوجي بـ−1 في مصفوفة عشوائية", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "6×6 عشوائية 1..100، يُستبدل كل عدد زوجي فيها بـ−1 مع إبقاء الفردي، ثم تُطبع.",
 p1: {
  title: "زوجي 6×6 يصبح −1", source: "Lab13-Final-Exercises.pdf — Question 20",
  original: "Question 20:\nWrite a program that initializes a 6x6 matrix with random values between 1 and 100. Replace all even numbers in the matrix with -1 and print the updated matrix.",
  inputs: ["لا إدخال؛ عشوائي 1..100 ببذرة srand(1) للعرض."], outputs: ["اطبع المصفوفة بعد الاستبدال: −1 مكان كل زوجي."],
  constraints: ["rand()%100+1 يعطي 1..100.", "الفحص A[i][j]%2==0.", "عدّل المصفوفة ثم اطبعها."], libs: ["<iostream>", "<cstdlib>"], stdin: "",
  code: `#include <iostream>
#include <cstdlib>
using namespace std;
int main() {
    int A[6][6]; srand(1);
    for (int i=0;i<6;i++) for (int j=0;j<6;j++) A[i][j] = rand() % 100 + 1;
    for (int i=0;i<6;i++) for (int j=0;j<6;j++) if (A[i][j] % 2 == 0) A[i][j] = -1;
    for (int i=0;i<6;i++){for(int j=0;j<6;j++)cout<<A[i][j]<<" ";cout<<endl;}
    return 0;
}`,
  explain: ["نملأ 36 خلية بأعداد من 1 إلى 100.", "نمر ثانية على المصفوفة: إن كان الباقي على 2 صفرًا نضع −1.", "الأعداد الفردية تبقى كما هي، ثم نطبع."],
  traps: ["استبدال الفردي بدل الزوجي.", "rand()%100 فيظهر 0 وهو زوجي.", "الاستبدال أثناء التوليد قبل اكتمال القيمة فقط؛ الطريقتان تصحان إن انتبهت للفحص."],
 },
 p2: {
  title: "استبدال الزوجي بـ−1 في 4×4", context: "خذ المصفوفة 4×4 قيمها 1..16 واستبدل كل زوجي بـ−1 ثم اطبع المصفوفة.", inputs: ["1..16."], outputs: ["الفردي يبقى والزوجي يصبح −1."], constraints: ["عدّل ثم اطبع."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(A[i][j]%2==0)A[i][j]=-1; for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
  hints: ["2 و4 و6... تصبح −1.", "الفحص %2==0.", "1 و3 و5... تبقى."],
 },
 p3: {
  title: "استبدال مضاعفات 5 بالصفر", context: "خذ المصفوفة 4×4 قيمها 1..16 واستبدل كل مضاعف للعدد 5 بالصفر ثم اطبعها.", inputs: ["1..16."], outputs: ["5 و10 و15 تصبح 0."], constraints: ["الشرط A[i][j]%5==0", "عدّل ثم اطبع"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(A[i][j]%5==0)A[i][j]=0; for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
 },
},
];

