export const testbankIdeas = [
{
 id: "testbank-p9-toolkit", num: "٥٧", title: "Testbank ص9: حزمة دوال لمصفوفة 25 عددًا و6 أحرف", lab: "Testbank.pdf — ص9 (Lab10 مصفوفات أحادية + دوال)", difficulty: "صعب",
 summary: "برنامج متكامل: تعبئة A عشوائيًا −5..45، قراءة B، طباعة A خمسة لكل سطر وB معكوسة، استبدال A بـZ في B، تحويل الفردي في A إلى زوجي، أصغر موجب، ومتوسط السالب.",
 p1: {
  title: "حزمة Testbank ص9: ثماني دوال", source: "Testbank.pdf — صفحة 9 (نص مصوّر)",
  original: "Write a C program as follows:\n• Define 1d array A of 25 integer elements.\n• Define 1d array B of 6 character elements.\n• Write fill function that receives array A and fill array with random numbers between -5 and 45.\n• Write the read function that receives array B and from the main and insert the element of the array by the user.\n• Write printA function that receives array A and print Array(each 5 elements on one line)\n• Write printB function that receives array B and print Array in reverse order on one line.\n• Write modifyB function that receives array B from main and replaces A with Z.\n• Write modifyA function that receives array A from main and convert odd elements with even.\n• Write min function that receives array A from main and return the minimum element of positive elements.\n• Write aver function that receives array A from main and return the average of negative elements.",
  inputs: ["B من المستخدم: A Z B A C A (ستة أحرف).", "A عشوائية −5..45 ببذرة srand(1) للعرض."], outputs: ["A في خمسة أسطر (5 لكل سطر)، ثم B معكوسة، ثم B بعد الاستبدال، ثم A بعد تعديل الفردي، ثم أصغر موجب ومتوسط السالب."],
  constraints: ["fill: rand()%51−5", "printA: 5 عناصر لكل سطر", "modifyA: الفردي يصبح الزوجي التالي = x+1", "min: فقط >0", "aver: فقط <0 قسمة double"], libs: ["<iostream>", "<cstdlib>"], stdin: "AZBACA",
  code: `#include <iostream>
#include <cstdlib>
using namespace std;
void fill(int A[25]){for(int i=0;i<25;i++)A[i]=rand()%51-5;}
void read(char B[6]){for(int i=0;i<6;i++)cin>>B[i];}
void printA(int A[25]){for(int i=0;i<25;i++){cout<<A[i]<<" ";if((i+1)%5==0)cout<<endl;}}
void printB(char B[6]){for(int i=5;i>=0;i--)cout<<B[i]<<" ";cout<<endl;}
void modifyB(char B[6]){for(int i=0;i<6;i++)if(B[i]=='A')B[i]='Z';}
void modifyA(int A[25]){for(int i=0;i<25;i++)if(A[i]%2!=0)A[i]=(A[i]>0?A[i]+1:A[i]);}
int minPositive(int A[25]){int mn=-1;for(int i=0;i<25;i++)if(A[i]>0&&(mn==-1||A[i]<mn))mn=A[i];return mn;}
double averNegative(int A[25]){int s=0,c=0;for(int i=0;i<25;i++)if(A[i]<0){s+=A[i];c++;}return c? (double)s/c:0;}
int main(){
    int A[25]; char B[6]; srand(1); fill(A); read(B);
    cout<<"A:"<<endl; printA(A); cout<<"B reverse:"<<endl; printB(B);
    modifyB(B); cout<<"B after:"<<endl; for(int i=0;i<6;i++)cout<<B[i]<<" ";cout<<endl;
    modifyA(A); cout<<"A modified:"<<endl; printA(A);
    cout<<"min positive = "<<minPositive(A)<<endl;
    cout<<"avg negative = "<<averNegative(A)<<endl;
    return 0;
}`,
  explain: ["fill: (rand()%51)−5 يعطي −5..45؛ printA يقطع السطر كل 5 عناصر.", "printB يعكس من 5 إلى 0؛ modifyB يبدل كل A بـZ؛ modifyA يضيف 1 للفردي (السالب الفردي يصبح سالبًا زوجيًا أقرب للصفر).", "minPositive يبدأ بقيمة غير موجودة −1 ثم يختار أصغر موجب؛ averNegative يجمع السالب ويقسم على عدده."],
  traps: ["القسمة الصحيحة في averNegative فتفقد الكسر.", "اعتبار 0 موجبًا في minPositive.", "قلب شرط تعديل الفردي أو إضافة 2 بدل 1 للفردي السالب."],
 },
 p2: {
  title: "Toolkit مصغّر: مصفوفة 8 أعداد", context: "اكتب دالة FillEvenCount ترجع عدد الزوجي في مصفوفة 8 أعداد تُقرأ من المستخدم، ثم اطبع Count = ثم العدد.", inputs: ["1 2 3 4 5 6 7 8."], outputs: ["Count = 4."], constraints: ["دالة ترجع int", "اقرأ المصفوفة", "عدّ الزوجي"], libs: ["<iostream>"], stdin: "1 2 3 4 5 6 7 8",
  code: `#include <iostream>
using namespace std;
int CountEven(int A[],int n){int c=0;for(int i=0;i<n;i++)if(A[i]%2==0)c++;return c;}
int main(){int A[8];for(int i=0;i<8;i++)cin>>A[i];cout<<"Count = "<<CountEven(A,8)<<endl;return 0;}`,
  hints: ["اقرأ ثمانية أعداد.", "الشروط %2==0.", "2 و4 و6 و8 أربعة."],
 },
 p3: {
  title: "MinPositive مصغّر", context: "اكتب دالة int MinPos(int A[], int n) ترجع أصغر عدد موجب في المصفوفة، أو −1 إن لم يوجد. اختبرها على −3 0 7 2 9 واطبع Min = ثم الناتج.", inputs: ["−3 0 7 2 9."], outputs: ["Min = 2."], constraints: ["int MinPos(int A[],int n)", "الموجب فقط", "لا موجب ← −1"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int MinPos(int A[],int n){int m=-1;for(int i=0;i<n;i++)if(A[i]>0&&(m==-1||A[i]<m))m=A[i];return m;}
int main(){int A[5]={-3,0,7,2,9};cout<<"Min = "<<MinPos(A,5)<<endl;return 0;}`,
 },
},
];

