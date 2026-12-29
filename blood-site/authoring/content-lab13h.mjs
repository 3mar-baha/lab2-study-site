export const lab13hIdeas = [
{
 id: "random-diagonal", num: "٣٠", title: "قطر رئيسي بقيم عشوائية والباقي −1", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "6×6: القطر الرئيسي أعداد عشوائية بين 10 و60، وكل الخلايا الأخرى −1، ثم طباعة جدولية.",
 p1: {
  title: "تهيئة قطر 6×6 عشوائيًا", source: "Lab13-Final-Exercises.pdf — Question 2",
  original: "Question 2:\nWrite a program to initialize a 6x6 matrix. Fill the main diagonal with random numbers between 10 and 60, while all other elements should be -1. Then display the matrix in tabular form.",
  inputs: ["لا إدخال؛ البذرة مثبتة في المثال srand(1) لتكرار العرض."], outputs: ["اطبع 6 صفوف × 6 أعمدة: القطر بقيم بين 10 و60 وغير القطر −1."],
  constraints: ["استعمل rand()%(60-10+1)+10.", "الشرط i==j هو القطر.", "غيّر القيم فعلًا في المصفوفة قبل الطباعة."], libs: ["<iostream>", "<cstdlib>"], stdin: "",
  code: `#include <iostream>
#include <cstdlib>
using namespace std;
int main() {
    int A[6][6];
    srand(1);
    for (int i=0;i<6;i++) for (int j=0;j<6;j++) {
        if (i==j) A[i][j] = rand() % 51 + 10;
        else A[i][j] = -1;
    }
    for (int i=0;i<6;i++) { for (int j=0;j<6;j++) cout << A[i][j] << " "; cout << endl; }
    return 0;
}`,
  explain: ["نطاق 10..60 فيه 51 قيمة، فالصيغة rand()%51+10.", "عند i==j نضع العدد العشوائي، وإلا نضع −1.", "srand(1) يجعل العينة قابلة للتكرار؛ قيم rand تختلف بين مكتبات التشغيل والمهم الصيغة والمدى."],
  traps: ["rand()%60+10 فيخرج حتى 69.", "نسيان +10 فتظهر قيم 0..50.", "وضع العشوائي خارج القطر."],
 },
 p2: {
  title: "قطر رئيسي بمضاعفات 3", context: "أنشئ مصفوفة 5×5: القطر الرئيسي يحمل 3،6،9،12،15 بالترتيب وغير القطر −2، ثم اطبعها.", inputs: ["لا إدخال."], outputs: ["5 صفوف؛ كل صف فيه −2 إلا عنصره القطري."], constraints: ["القيم على القطر 3*(i+1).", "الباقي −2."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[5][5]; for(int i=0;i<5;i++)for(int j=0;j<5;j++){ if(i==j)A[i][j]=3*(i+1); else A[i][j]=-2; } for(int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
  hints: ["العنصر القطري i==j قيمته 3×(i+1).", "غير القطر ثابت −2.", "ابدأ المصفوفة ثم اطبعها."],
 },
 p3: {
  title: "قطر ثانوي بقيم 10..14", context: "أنشئ مصفوفة 5×5: القطر الثانوي يحمل 10،11،12،13،14 بحسب الصف وغير القطر 0، ثم اطبعها.", inputs: ["لا إدخال."], outputs: ["قيم القطر الثانوي متتابعة 10..14."], constraints: ["الشرط i+j==4", "القيمة 10+i"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){ int A[5][5]; for(int i=0;i<5;i++)for(int j=0;j<5;j++){ if(i+j==4)A[i][j]=10+i; else A[i][j]=0; } for(int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
 },
},
{
 id: "recursive-sum", num: "٣١", title: "مجموع أول N عدد عوديًا", lab: "لاب 13 — التمارين الختامية", difficulty: "سهل–متوسط",
 summary: "دالة عودية SumFirst(n) تساوي n + SumFirst(n−1) مع الحالة الأساسية n==0 تعيد 0.",
 p1: {
  title: "مجموع أول N عدد صحيح", source: "Lab13-Final-Exercises.pdf — Question 5",
  original: "Question 5:\nWrite a recursive function to calculate the sum of the first N positive integers, where N is provided by the user. Test the function with an input value of N = 10.",
  inputs: ["N=10."], outputs: ["اطبع 55."], constraints: ["دالة عودية", "الحالة الأساسية n==0", "لا حلقات"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int SumFirst(int n) {
    if (n == 0) return 0;
    return n + SumFirst(n - 1);
}
int main() { cout << SumFirst(10) << endl; return 0; }`,
  explain: ["SumFirst(10) = 10 + SumFirst(9) وهكذا حتى SumFirst(0)=0.", "تتراكم العودة 1+2+...+10 = 55.", "الحالة الأساسية تمنع استمرار النداء إلى السالب."],
  traps: ["الحالة الأساسية n==1 تعيد 0 فتضيع الواحد.", "استعمال حلقة (المطلوب عودية).", "النداء SumFirst(n+1)."],
 },
 p2: {
  title: "حاصل ضرب أول N", context: "اكتب دالة عودية int ProductFirst(int n) ترجع حاصل ضرب الأعداد 1..n، والحالة الأساسية n==0 ترجع 1. اختبرها على n=5 واطبع الناتج.", inputs: ["n=5."], outputs: ["120."], constraints: ["عودية", "الحالة الأساسية n==0"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int ProductFirst(int n){ if(n==0)return 1; return n*ProductFirst(n-1); }
int main(){ cout<<ProductFirst(5)<<endl; return 0; }`,
  hints: ["5×4×3×2×1.", "الحالة الأساسية تعيد 1 لا 0.", "استدعِ n−1."],
 },
 p3: {
  title: "مجموع الزوجية حتى N", context: "اكتب دالة عودية int SumEvenTo(int n) ترجع مجموع الأعداد الزوجية من 2 إلى n. إن كان n فرديًا اطرح 1 منها أولًا. اختبرها على n=10 (2+4+6+8+10=30) واطبع الناتج.", inputs: ["n=10."], outputs: ["30."], constraints: ["عودية", "الحالة الأساسية n<=0 ترجع 0"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int SumEvenTo(int n){ if(n<=0)return 0; if(n%2!=0)n--; return n+SumEvenTo(n-2); }
int main(){ cout<<SumEvenTo(10)<<endl; return 0; }`,
 },
},
{
 id: "recursive-max-array", num: "٣٢", title: "أكبر عنصر في مصفوفة عوديًا", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط–صعب",
 summary: "دالة عودية FindMax تأخذ المصفوفة وحجمها وترجع أكبر قيمة بمقارنة العنصر الأخير بأكبر ما قبلها.",
 p1: {
  title: "FindMax عوديًا على خمسة أعداد", source: "Lab13-Final-Exercises.pdf — Question 7",
  original: "Question 7:\nWrite a program to find the maximum value in a given array of integers using recursion. The program should ask the user for the array size and the elements of the array.",
  inputs: ["حجم المصفوفة 5 ثم العناصر 8 3 19 7 12."], outputs: ["تطبع main: Max = ثم 19."],
  constraints: ["دالة عودية FindMax(A,n).", "الحالة الأساسية n==1 ترجع A[0].", "لا حلقات لإيجاد الأكبر."], libs: ["<iostream>"], stdin: "5\n8 3 19 7 12",
  code: `#include <iostream>
using namespace std;
int FindMax(int A[], int n) {
    if (n == 1) return A[0];
    int prev = FindMax(A, n - 1);
    return A[n-1] > prev ? A[n-1] : prev;
}
int main() {
    int n; cin >> n;
    int A[100]; for (int i=0;i<n;i++) cin >> A[i];
    cout << "Max = " << FindMax(A,n) << endl;
    return 0;
}`,
  explain: ["الحالة الأساسية عنصر واحد أكبره نفسه.", "لخمسة عناصر: أكبر أول أربعة تُقارن مع الخامس ونأخذ الأكبر.", "19 أكبر من 12 ومن أكبر أول أربعة (19 نفسها) فتعود 19."],
  traps: ["الحالة الأساسية n==0 فتقرأ A[-1].", "إرجاع A[n-1] دائمًا بدل المقارنة.", "استعمال حلقة داخل الدالة العودية."],
 },
 p2: {
  title: "FindMin عوديًا", context: "اكتب دالة عودية int FindMin(int A[], int n) ترجع أصغر عنصر. اختبرها على 8 3 19 7 12 واطبع Min = ثم الناتج.", inputs: ["8 3 19 7 12."], outputs: ["Min = 3."], constraints: ["عودية", "الحالة الأساسية n==1"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int FindMin(int A[], int n){ if(n==1)return A[0]; int prev=FindMin(A,n-1); return A[n-1]<prev?A[n-1]:prev; }
int main(){ int A[5]={8,3,19,7,12}; cout<<"Min = "<<FindMin(A,5)<<endl; return 0; }`,
  hints: ["الأصغر 3.", "قارن العنصر الأخير بأصغر ما قبله.", "اقلبه بشرط <."],
 },
 p3: {
  title: "عدّ الزوجية عوديًا", context: "اكتب دالة عودية int CountEvenRec(int A[], int n) ترجع عدد الأعداد الزوجية في المصفوفة. اختبرها على 8 3 19 7 12 واطبع Count = ثم الناتج.", inputs: ["8 3 19 7 12."], outputs: ["Count = 2."], constraints: ["عودية", "الحالة الأساسية n==0 ترجع 0"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int CountEvenRec(int A[], int n){ if(n==0)return 0; return (A[n-1]%2==0 ? 1 : 0) + CountEvenRec(A,n-1); }
int main(){ int A[5]={8,3,19,7,12}; cout<<"Count = "<<CountEvenRec(A,5)<<endl; return 0; }`,
 },
},
];

