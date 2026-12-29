export const lab13gIdeas = [
{
 id: "count-primes-array", num: "٢٧", title: "عدّ الأولية داخل مصفوفة أحادية", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "دالة CountPrimes تمر على مصفوفة أحادية وترجع عدد العناصر الأولية بمساعدة دالة IsPrime.",
 p1: {
  title: "CountPrimes لمصفوفة من سبعة أعداد", source: "Lab13-Final-Exercises.pdf — Question 17",
  original: "Question 17:\nWrite a function named CountPrimes that takes a one-dimensional array and its size as parameters. The function counts and returns how many prime numbers are present in the array.",
  inputs: ["المصفوفة 2 4 5 9 11 15 17 وحجمها 7."], outputs: ["تطبع main: Count = ثم العدد 4."],
  constraints: ["الدالة ترجع int.", "استعمل دالة IsPrime(n) ترجع bool.", "1 ليس أوليًا."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
bool IsPrime(int n) {
    if (n < 2) return false;
    for (int d = 2; d < n; d++) if (n % d == 0) return false;
    return true;
}
int CountPrimes(int A[], int size) {
    int count = 0;
    for (int i = 0; i < size; i++) if (IsPrime(A[i])) count++;
    return count;
}
int main() { int A[7] = {2,4,5,9,11,15,17}; cout << "Count = " << CountPrimes(A,7) << endl; return 0; }`,
  explain: ["IsPrime تعيد false لكل n<2، ثم تبحث عن قاسم بين 2 وn−1.", "CountPrimes تعدّ فقط المواضع التي تعيد لها IsPrime القيمة true.", "الأولية في المصفوفة 2 و5 و11 و17 فالعدد 4."],
  traps: ["عدّ 1 أوليًا.", "المرور إلى i<=size.", "نسيان return count."],
 },
 p2: {
  title: "CountEven", context: "اكتب دالة int CountEven(int A[], int size) ترجع عدد الأعداد الزوجية في المصفوفة 2 4 5 9 11 15 17. اطبع Count = ثم الناتج.", inputs: ["نفس المصفوفة."], outputs: ["Count = 2."], constraints: ["ترجع int.", "الشرط A[i]%2==0."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int CountEven(int A[], int size) { int c=0; for(int i=0;i<size;i++) if(A[i]%2==0) c++; return c; }
int main(){ int A[7]={2,4,5,9,11,15,17}; cout<<"Count = "<<CountEven(A,7)<<endl; return 0; }`,
  hints: ["2 و4 فقط زوجيان.", "استعمل %2==0.", "عدّاد يبدأ من 0."],
 },
 p3: {
  title: "CountPerfectSquares", context: "اكتب دالة int CountSquares(int A[], int size) ترجع عدد المربعات الكاملة في المصفوفة 1 4 5 9 16 20. اطبع Count = ثم الناتج.", inputs: ["1 4 5 9 16 20."], outputs: ["Count = 4."], constraints: ["ترجع int.", "افحص الجذر الصحيح j*j==n."], libs: ["<iostream>", "<cmath>"], stdin: "",
  code: `#include <iostream>
#include <cmath>
using namespace std;
bool IsSquare(int n){ if(n<0)return false; int j=(int)sqrt((double)n); return j*j==n; }
int CountSquares(int A[], int size){ int c=0; for(int i=0;i<size;i++) if(IsSquare(A[i])) c++; return c; }
int main(){ int A[6]={1,4,5,9,16,20}; cout<<"Count = "<<CountSquares(A,6)<<endl; return 0; }`,
 },
},
{
 id: "reverse-array-recursive", num: "٢٨", title: "عكس مصفوفة أحادية عوديًا", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "ReverseArray(A,size) تبدل الطرفين ثم تستدعي نفسها على الجزء الداخلي A+1 بحجم size−2.",
 p1: {
  title: "ReverseArray عوديًا في المكان", source: "Lab13-Final-Exercises.pdf — Question 16",
  original: "Question 16:\nWrite a recursive function named ReverseArray that takes a one-dimensional array and its size as parameters and reverses the array in place.",
  inputs: ["المصفوفة 10 20 30 40 50 وحجمها 5."], outputs: ["اطبع المصفوفة بعد العكس: 50 40 30 20 10."],
  constraints: ["الدالة عودية باسم ReverseArray وتستقبل المصفوفة والحجم.", "تعكس في المكان دون مصفوفة مساعدة.", "الحالة الأساسية size<=1."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void ReverseArray(int A[], int size) {
    if (size <= 1) return;
    int temp = A[0];
    A[0] = A[size - 1];
    A[size - 1] = temp;
    ReverseArray(A + 1, size - 2);
}
int main() {
    int A[5] = {10,20,30,40,50};
    ReverseArray(A, 5);
    for (int i=0;i<5;i++) cout << A[i] << " ";
    cout << endl;
    return 0;
}`,
  explain: ["نبدل العنصر الأول مع الأخير.", "ثم نستدعي ReverseArray على المؤشر A+1 (بدأ من العنصر الثاني) بحجم size−2 لأن الطرفين عولجا.", "تتوقف العودية عندما يبقى عنصر واحد أو لا شيء؛ المصفوفة نفسها تتغير في المكان."],
  traps: ["الاستدعاء بـ A+1 وsize−1 فيعيد قلب العنصر الأخير مرارًا.", "نسيان الحالة الأساسية.", "استعمال مصفوفة مساعدة (يخالف in place)."],
 },
 p2: {
  title: "ReversePrint عودي بلا تعديل", context: "اكتب دالة عودية void ReversePrint(int A[], int size) تطبع عناصر المصفوفة 3 6 9 12 من الأخير إلى الأول مفصولة بمسافة، دون تغيير المصفوفة.", inputs: ["3 6 9 12."], outputs: ["12 9 6 3."], constraints: ["عودية فقط بلا حلقات.", "لا تعدل المصفوفة."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void ReversePrint(int A[], int size){ if(size==0)return; cout<<A[size-1]<<" "; ReversePrint(A,size-1); }
int main(){ int A[4]={3,6,9,12}; ReversePrint(A,4); cout<<endl; return 0; }`,
  hints: ["اطبع العنصر الأخير أولًا.", "ثم استدعِ الدالة على الحجم الأصغر بواحد.", "توقف عند size==0."],
 },
 p3: {
  title: "SumRecursive لمصفوفة", context: "اكتب دالة عودية int SumRecursive(int A[], int size) ترجع مجموع عناصر المصفوفة 5 10 15 20 دون حلقات.", inputs: ["5 10 15 20."], outputs: ["50."], constraints: ["عودية بلا حلقات.", "الحالة الأساسية size==0 ترجع 0."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int SumRecursive(int A[], int size){ if(size==0)return 0; return A[size-1]+SumRecursive(A,size-1); }
int main(){ int A[4]={5,10,15,20}; cout<<SumRecursive(A,4)<<endl; return 0; }`,
 },
},
{
 id: "longest-sequence", num: "٢٩", title: "طول أطول تسلسل متساوٍ متتالٍ", lab: "لاب 13 — التمارين الختامية", difficulty: "صعب",
 summary: "دالة FindLongestSequence تمر مرة واحدة على المصفوفة وتعد أطول سلسلة من القيم المتساوية المتجاورة.",
 p1: {
  title: "أطول سلسلة متساوية متجاورة", source: "Lab13-Final-Exercises.pdf — Question 24",
  original: "Question 24:\nWrite a function called FindLongestSequence that takes a one-dimensional array and its size as parameters and finds the length of the longest sequence of consecutive identical numbers in the array.",
  inputs: ["المصفوفة 1 2 2 2 3 3 4 4 4 4 5 وحجمها 11."], outputs: ["تطبع main: Longest = ثم الطول 4."],
  constraints: ["الدالة ترجع int.", "تسلسل متساوٍ متجاور لا متتالٍ حسابي.", "مرة واحدة على المصفوفة."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int FindLongestSequence(int A[], int size) {
    if (size == 0) return 0;
    int best = 1, current = 1;
    for (int i = 1; i < size; i++) {
        if (A[i] == A[i-1]) current++;
        else { if (current > best) best = current; current = 1; }
    }
    if (current > best) best = current;
    return best;
}
int main() { int A[11]={1,2,2,2,3,3,4,4,4,4,5}; cout << "Longest = " << FindLongestSequence(A,11) << endl; return 0; }`,
  explain: ["current يحسب طول السلسلة الحالية وbest أطول ما رأيناه.", "عند اختلاف A[i] عن السابق نغلق السلسلة ونقارنها بـbest ثم نبدأ current=1.", "آخر سلسلة قد تكون هي الأطول (هنا 4) لذلك نفحصها بعد الحلقة أيضًا."],
  traps: ["نسيان فحص السلسلة الأخيرة بعد الحلقة.", "عدّ القيم المتساوية غير المتجاورة.", "بدء current من 0 فيُحسب العنصر الأول مرتين."],
 },
 p2: {
  title: "أطول تتابع متزايد بواحد", context: "اكتب دالة int LongestStepRun(int A[], int size) ترجع طول أطول تسلسل متجاور تزيد كل قيمة فيه بمقدار 1 عن السابقة. اختبرها على 3 4 5 1 2 3 4 9 واطبع Longest = ثم الطول.", inputs: ["3 4 5 1 2 3 4 9."], outputs: ["Longest = 4."], constraints: ["الشرط A[i]==A[i-1]+1.", "افحص السلسلة الأخيرة."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int LongestStepRun(int A[], int size){ if(size==0)return 0; int best=1,cur=1; for(int i=1;i<size;i++){ if(A[i]==A[i-1]+1)cur++; else {if(cur>best)best=cur; cur=1;} } if(cur>best)best=cur; return best; }
int main(){ int A[8]={3,4,5,1,2,3,4,9}; cout<<"Longest = "<<LongestStepRun(A,8)<<endl; return 0; }`,
  hints: ["التسلسل 3،4،5 طوله 3؛ و1،2،3،4 طوله 4.", "السلسلة تنكسر عند 4←9 لأن 9 ليست 5.", "الناتج 4."],
 },
 p3: {
  title: "أطول سلسلة متساوية أخرى", context: "طبّق FindLongestSequence على المصفوفة 7 7 1 1 1 5 5 5 5 2 واطبع Longest = ثم الطول.", inputs: ["7 7 1 1 1 5 5 5 5 2."], outputs: ["Longest = 4."], constraints: ["تسلسل متجاور متساوٍ.", "أرجع int."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int FindLongestSequence(int A[], int size){ if(size==0)return 0; int best=1,cur=1; for(int i=1;i<size;i++){ if(A[i]==A[i-1])cur++; else {if(cur>best)best=cur; cur=1;} } if(cur>best)best=cur; return best; }
int main(){ int A[10]={7,7,1,1,1,5,5,5,5,2}; cout<<"Longest = "<<FindLongestSequence(A,10)<<endl; return 0; }`,
 },
},
];
