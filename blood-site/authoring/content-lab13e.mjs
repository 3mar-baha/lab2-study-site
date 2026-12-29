export const lab13eIdeas = [
{
 id: "modify-row", num: "٢١", title: "تعديل الصف الخامس بمؤشر العمود", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "مصفوفة 6×6 يُضرب كل عنصر في صفها الخامس برقم عموده ثم تُطبع المحدّثة.",
 p1: {
  title: "ضرب الصف الخامس بمؤشر العمود", source: "Lab13-Final-Exercises.pdf — Question 3",
  original: "Question 3:\nModify the 5th row of a 6x6 matrix by multiplying each element by the column index. Then display the updated matrix in tabular form.",
  inputs: ["مصفوفة 6×6 ثابتة قيمها 1 إلى 36 صفًا صفًا."], outputs: ["اطبع المصفوفة بعد تعديل الصف الخامس."],
  constraints: ["استعمل حلقتين متداخلتين.", "فهرس الصف الرابع 0-based أي i==4 (الصف الخامس بشريًا).", "مؤشر العمود j من 0 إلى 5."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main() {
    int A[6][6];
    for (int i=0;i<6;i++) for (int j=0;j<6;j++) A[i][j]=i*6+j+1;
    for (int i=0;i<6;i++) if (i==4) for (int j=0;j<6;j++) A[i][j] *= j;
    for (int i=0;i<6;i++) { for (int j=0;j<6;j++) cout << A[i][j] << " "; cout << endl; }
    return 0;
}`,
  explain: ["الصف الخامس إنسانيًا هو صف المؤشر 4 لأن العد يبدأ من 0.", "إذا كان i==4 نضرب عناصر الصف في j؛ أول عمود j=0 يصبح صفره.", "بقية الصفوف لا تُلمس، ثم نطبع المصفوفة كلها."],
  traps: ["تعديل i==5 وهو الصف السادس.", "ضرب كل الصفوف.", "بدء j من 1 بدل 0 فتختلف النتيجة."],
 },
 p2: {
  title: "ضرب العمود الثالث بمؤشر الصف", context: "اقرأ مصفوفة 4×4. اضرب كل عنصر في العمود الثالث (فهرس 2) برقم صفه i، ثم اطبع المصفوفة المحدّثة.", inputs: ["1..16 صفًا صفًا."], outputs: ["العمود الثالث مضروب في 0،1،2،3."], constraints: ["العمود j==2.", "فهرس الصف i."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; for(int i=0;i<4;i++)A[i][2]*=i; for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
  hints: ["العمود الثالث فهرسه 2.", "اضرب بـ i لا بـ j.", "أول صف تصبح قيمته 0 في هذا العمود."],
 },
 p3: {
  title: "ضرب الصف الثاني بـ (مؤشر العمود +1)", context: "اقرأ مصفوفة 4×4. اضرب عناصر الصف الثاني (فهرس i==1) في (j+1)، ثم اطبع المصفوفة المحدّثة.", inputs: ["1..16."], outputs: ["الصف الثاني مضروب في 1،2،3،4."], constraints: ["i==1", "المعامل j+1 لا j"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1; for(int j=0;j<4;j++)A[1][j]*=(j+1); for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
 },
},
{
 id: "sum-odd-numbers", num: "٢٢", title: "جمع الفردي في مصفوفة أحادية", lab: "لاب 13 — التمارين الختامية", difficulty: "سهل–متوسط",
 summary: "دالة SumOddNumbers تستقبل مصفوفة وعدد عناصرها وترجع مجموع الفردي.",
 p1: {
  title: "SumOddNumbers لمصفوفة من ستة أعداد", source: "Lab13-Final-Exercises.pdf — Question 13",
  original: "Question 13:\nWrite a function called SumOddNumbers that takes a one-dimensional array and its size as parameters, then calculates and returns the sum of all odd numbers in the array.",
  inputs: ["المصفوفة 4 7 10 3 8 5 وحجمها 6."], outputs: ["تطبع main: Sum = ثم مجموع الفردي 15."],
  constraints: ["الدالة ترجع int.", "الفحص A[i]%2!=0.", "الأعداد السالبة الفردية تدخل أيضًا إن وجدت."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int SumOddNumbers(int A[], int size) {
    int sum = 0;
    for (int i = 0; i < size; i++) if (A[i] % 2 != 0) sum += A[i];
    return sum;
}
int main() { int A[6] = {4,7,10,3,8,5}; cout << "Sum = " << SumOddNumbers(A,6) << endl; return 0; }`,
  explain: ["نمر على العناصر من 0 إلى size−1.", "كل عنصر باقيه على 2 لا يساوي صفرًا يُضاف.", "الفردي هنا 7 و3 و5 ومجموعها 15."],
  traps: ["المرور إلى i<=size فيخرج خارج المصفوفة.", "جمع الزوجي بدل الفردي.", "طباعة داخل الدالة بدل return."],
 },
 p2: {
  title: "SumEvenNumbers", context: "اكتب دالة int SumEvenNumbers(int A[], int size) ترجع مجموع الأعداد الزوجية في المصفوفة 4 7 10 3 8 5. اطبع Sum = ثم الناتج.", inputs: ["المصفوفة أعلاه."], outputs: ["Sum = 22."], constraints: ["ترجع int.", "الشرط A[i]%2==0."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int SumEvenNumbers(int A[], int size) { int s=0; for(int i=0;i<size;i++) if(A[i]%2==0) s+=A[i]; return s; }
int main(){ int A[6]={4,7,10,3,8,5}; cout<<"Sum = "<<SumEvenNumbers(A,6)<<endl; return 0; }`,
  hints: ["الزوجي 4 و10 و8.", "استعمل %2==0.", "المجموع 22."],
 },
 p3: {
  title: "مجموع العناصر في الفهارس الفردية", context: "اكتب دالة int SumOddPositions(int A[], int size) تجمع العناصر التي فهرسها فردي (1،3،5…) لا التي قيمتها فردية. اختبرها على 2 9 4 1 6 3 واطبع Sum = ثم الناتج.", inputs: ["2 9 4 1 6 3."], outputs: ["Sum = 13."], constraints: ["الشرط على الفهرس i%2==1 لا على القيمة.", "ترجع int."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int SumOddPositions(int A[], int size) { int s=0; for(int i=0;i<size;i++) if(i%2==1) s+=A[i]; return s; }
int main(){ int A[6]={2,9,4,1,6,3}; cout<<"Sum = "<<SumOddPositions(A,6)<<endl; return 0; }`,
 },
},
{
 id: "max-in-row", num: "٢٣", title: "أكبر عنصر في صف محدد", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "دالة FindMaxInRow تستقبل مصفوفة ثنائية وأبعادها وفهرس صف وترجع أكبر قيم ذلك الصف.",
 p1: {
  title: "FindMaxInRow على مصفوفة 3×4", source: "Lab13-Final-Exercises.pdf — Question 19",
  original: "Question 19:\nWrite a function FindMaxInRow that takes a 2D array and its dimensions as parameters, along with the row index. The function returns the maximum value in the specified row.",
  inputs: ["مصفوفة 3 صفوف × 4 أعمدة: 2 9 4 1 / 7 3 8 6 / 5 1 2 10، وفهرس الصف 1."], outputs: ["تطبع main: Max = ثم أكبر قيمة في الصف الثاني 8."],
  constraints: ["الدالة تستقبل الأبعاد وفهرس الصف وترجع int.", "ابدأ من أول عنصر في الصف المطلوب.", "لا تبحث في الصفوف الأخرى."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int FindMaxInRow(int A[3][4], int rows, int cols, int row) {
    int mx = A[row][0];
    for (int j = 1; j < cols; j++) if (A[row][j] > mx) mx = A[row][j];
    return mx;
}
int main() {
    int A[3][4] = {{2,9,4,1},{7,3,8,6},{5,1,2,10}};
    cout << "Max = " << FindMaxInRow(A,3,4,1) << endl;
    return 0;
}`,
  explain: ["نثبت الصف على row ونمر على الأعمدة j فقط.", "قيم الصف الثاني 7 و3 و8 و6 وأكبرها 8.", "نرجع mx إلى main التي تطبعها؛ لا حاجة للمرور على بقية الصفوف."],
  traps: ["البدء من 0 بدل A[row][0] مع افتراض موجب فقط.", "المرور على كل الصفوف فيختار 10 من الصف الثالث.", "الخلط بين عدد الصفوف وعدد الأعمدة."],
 },
 p2: {
  title: "FindMinInColumn", context: "اكتب دالة int FindMinInColumn(int A[3][4], int rows, int col) ترجع أصغر قيمة في العمود المحدد. اختبرها على نفس المصفوفة والعمود 2 واطبع Min = ثم الناتج.", inputs: ["2 9 4 1 / 7 3 8 6 / 5 1 2 10، العمود 2."], outputs: ["Min = 2."], constraints: ["العمود 2 ثابت.", "ترجع int.", "ابدأ من A[0][col]."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int FindMinInColumn(int A[3][4], int rows, int col) { int mn=A[0][col]; for(int i=1;i<rows;i++) if(A[i][col]<mn) mn=A[i][col]; return mn; }
int main(){ int A[3][4]={{2,9,4,1},{7,3,8,6},{5,1,2,10}}; cout<<"Min = "<<FindMinInColumn(A,3,2)<<endl; return 0; }`,
  hints: ["قيم العمود الثالث إنسانيًا: 4 و8 و2.", "مر على الصفوف عند j=col.", "الأصغر 2."],
 },
 p3: {
  title: "FindMaxInColumn", context: "اكتب دالة FindMaxInColumn لنفس المصفوفة والعمود 0 تطبع من main: Max = ثم أكبر قيمة في العمود الأول.", inputs: ["نفس مصفوفة 3×4، العمود 0."], outputs: ["Max = 7."], constraints: ["مر على الصفوف فقط.", "أرجع int."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int FindMaxInColumn(int A[3][4], int rows, int col) { int mx=A[0][col]; for(int i=1;i<rows;i++) if(A[i][col]>mx) mx=A[i][col]; return mx; }
int main(){ int A[3][4]={{2,9,4,1},{7,3,8,6},{5,1,2,10}}; cout<<"Max = "<<FindMaxInColumn(A,3,0)<<endl; return 0; }`,
 },
},
];
