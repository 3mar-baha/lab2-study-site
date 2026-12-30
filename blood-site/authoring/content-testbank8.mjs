export const testbank8Ideas = [
{
 id: "testbank-p4-even-shape", num: "٦٨", title: "Testbank ص4 Quiz4: متوسط الزوجي بين 2x وy² وشكل 8×8", lab: "Testbank.pdf — ص4 (Quiz4، Sec 11، 7/11/2022)", difficulty: "متوسط",
 summary: "اقرأ x وy، ثم احسب بـwhile متوسط الأعداد الزوجية بين 2x وy²، ثم اطبع شكل 8×8: صفان كاملان أعلى وأسفل ونجمة على القطر المضاد من أعلى اليمين إلى أسفل اليسار.",
 p1: {
  title: "Quiz4: متوسط الزوجي وشكل النجوم", source: "Testbank.pdf — صفحة 4 (Quiz4، Sec 11، 7/11/2022؛ الشكل أُعيد بناؤه من الصورة الأصلية)",
  original: "C++ Lab    Sec 11    Quiz4    7/11/2022    First Semester\n\nWrite a C program that reads two integers x and y from user and do the following:\n1. Print the average of even numbers between 2x and y^2 (use while loop).\n2. Print the following shape using for nested loop:\n********\n      *\n     *\n    *\n   *\n  *\n *\n********",
  inputs: ["عددان صحيحان x ثم y، المثال x=2 وy=5."],
  outputs: ["Average = 14، ثم شكل النجوم في ثمانية أسطر."],
  constraints: ["المجال من 2*x إلى y*y شاملًا للحدين؛ هذا اختيار موثق لأن السؤال لم يقل exclusive.", "حلقة while واحدة تمر على المجال وتجمع الزوجي وتعدّه.", "القسمة double؛ إن لم يوجد زوجي اطبع No even numbers.", "الشكل 8 صفوف و8 أعمدة.", "نجمة إذا كان الصف 0 أو 7، أو العمود c==7-r."],
  libs: ["<iostream>"], stdin: "2 5",
  code: `#include <iostream>
using namespace std;
int main() {
    int x, y;
    cin >> x >> y;
    int start = 2 * x, end = y * y;
    int i = start, count = 0;
    double sum = 0;
    while (i <= end) {
        if (i % 2 == 0) {
            sum += i;
            count++;
        }
        i++;
    }
    if (count == 0) cout << "No even numbers" << endl;
    else cout << "Average = " << sum / count << endl;

    int rows = 8, cols = 8;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (r == 0 || r == rows - 1 || c == cols - 1 - r)
                cout << "*";
            else
                cout << " ";
        }
        cout << endl;
    }
    return 0;
}`,
  explain: ["x=2 وy=5: المجال من 2x=4 إلى y²=25؛ الأعداد الزوجية 4 و6 و... و24 عددها 11 ومجموعها 154، فالمتوسط 154/11=14.", "نعتبر الحدين شاملين عندما يكونان زوجيين؛ لو استُثنيا لتغيّر الناتج، ولذلك ثبت الاختيار هنا وفي TESTBANK-MAP.md.", "الشكل من الصورة الأساسية للصفحة: 8 صفوف و8 أعمدة. الصف 0 والصف 7 كلاهما ثماني نجوم، وفي كل صف r من 1 إلى 6 توجد نجمة واحدة في العمود 7−r. هذا يجعل القطر يبدأ من الزاوية العليا اليمنى (0,7) وينتهي في الزاوية السفلى اليسرى (7,0)، وكلتاهما جزء من صف كامل.", "إعادة البناء محصورة في الخلايا التي كانت تغطيها العلامة المائية في النسخة المسطحة؛ استُخرجت الصورة الأساسية وحددت إحداثيات النجوم الظاهرة، ثم طُبّق النمط نفسه، ولم يُضف سؤال آخر."],
  traps: ["اعتبار y² غير مشمول أو 2x غير مشمول؛ اعتمدنا الشمول ووثقناه.", "القسمة الصحيحة sum/count إن كان sum من النوع int.", "وضع النجمة على القطر الرئيسي c==r بدل القطر المضاد c==cols-1-r.", "طباعة الصف الكامل في كل الصفوف أو نسيان الصف الأخير.", "بدء الحلقة while من 0 عندما يكون 2x سالبًا أو إهمال i++."],
 },
 p2: {
  title: "تدريب A: متوسط الزوجي بين 3a وb² وشكل 6×6", context: "اقرأ a وb صحيحين. احسب بـwhile متوسط الأعداد الزوجية في المجال [3a, b²] شاملًا للحدين، ثم اطبع شكل 6×6: الصف الأول والأخير ست نجوم، وفي كل صف من 1 إلى 4 نجمة في العمود 5−r. اختبرها بـa=2 وb=5.",
  inputs: ["a=2 وb=5."], outputs: ["Average = 15، ثم شكل 6×6."],
  constraints: ["while من 3*a إلى b*b", "شمول الحدين", "double للقسمة", "شكل 6×6 بقطر مضاد c==5-r"], libs: ["<iostream>"], stdin: "2 5",
  code: `#include <iostream>
using namespace std;
int main(){int a,b;cin>>a>>b;int lo=3*a,hi=b*b;double s=0;int c=0;int i=lo;while(i<=hi){if(i%2==0){s+=i;c++;}i++;}if(c==0)cout<<"No even numbers"<<endl;else cout<<"Average = "<<s/c<<endl;for(int r=0;r<6;r++){for(int k=0;k<6;k++){if(r==0||r==5||k==5-r)cout<<"*";else cout<<" ";}cout<<endl;}return 0;}`,
  hints: ["3a=6 وb²=25؛ الزوجي 6 و8 و... و24، عدده 10 ومجموعه 150.", "اقسم 150 على 10 واطبع المتوسط.", "في الشكل 6×6 الصفان 0 و5 كاملان؛ الصف 1 فيه نجمة عند العمود 4 ثم 3 ثم 2 ثم 1."],
 },
 p3: {
  title: "تدريب B: متوسط الزوجي بين n² وm² وشكل 9×9", context: "اقرأ n وm موجبين. احسب بـwhile متوسط الأعداد الزوجية بين n² وm² شاملًا، ثم اطبع شكل 9×9: الصف 0 والصف 8 كاملان بتسع نجوم، وفي الصفوف 1..7 نجمة عند العمود 8−r. اختبرها بـn=2 وm=5.",
  inputs: ["n=2 وm=5."], outputs: ["Average = 14، ثم شكل 9×9."],
  constraints: ["while من n*n إلى m*m", "شمول الحدين", "double", "شكل 9×9 بقطر مضاد"], libs: ["<iostream>"], stdin: "2 5",
  code: `#include <iostream>
using namespace std;
int main(){int n,m;cin>>n>>m;int lo=n*n,hi=m*m;double s=0;int c=0;int i=lo;while(i<=hi){if(i%2==0){s+=i;c++;}i++;}if(c==0)cout<<"No even numbers"<<endl;else cout<<"Average = "<<s/c<<endl;for(int r=0;r<9;r++){for(int k=0;k<9;k++){if(r==0||r==8||k==8-r)cout<<"*";else cout<<" ";}cout<<endl;}return 0;}`,
 },
},
{
 id: "testbank-p8-functions", num: "٦٩", title: "Testbank ص8: Show عشوائي وSolve الجذرية وCheck للزوجية", lab: "Testbank.pdf — ص8 (Lab8 دوال + أعداد عشوائية)", difficulty: "صعب",
 summary: "ثلاث دوال: Show تولّد 24 عددًا عشوائيًا بين حدين وتطبعها أربعة في السطر بتبويبات، Solve تعيد y من كسر جذري وقيمة مطلقة وقوة خامسة، Check تعيد E أو O حسب الزوجية؛ ثم main يقرأ المدخلات ويستدعي الثلاث.",
 p1: {
  title: "Show وSolve وCheck: ثلاث دوال", source: "Testbank.pdf — صفحة 8 (صورة عرض مصوّرة؛ صيغة Solve أُعيد بناؤها من تحسين الصورة)",
  original: "Write the Show Function that receives two integers from the main and take 24 random numbers between these integers and print the numbers(4 numbers in one line and use \\t between numbers)\nWrite the Solve Function that receives one integer from main and return the value of y:\ny = sqrt(x + 6) / |2x - 3| + x^5\nWrite Check Function that receives one integer from main and if the number is even return E otherwise return O.\nIn the main function call the above functions and insert any variable that will be needed from the user.",
  inputs: ["أدخل للدالة Show الحدين 2 و10، وللدالة Solve العدد x=3، وللدالة Check العدد 7."],
  outputs: ["24 عددًا بين 2 و10 في ستة أسطر (أربعة في كل سطر مع تبويب بين القيم، والقيم الفعلية في شاشة التشغيل).", "من Solve: y = 244، ومن Check: O."],
  constraints: ["Show void: 24 عددًا بين a وb شاملين، أربعة في السطر، وبين كل عددين تبويب.", "إذا كان a>b نبدّل الحدين قبل التوليد.", "Solve تُرجع double وتستعمل sqrt وfabs وpow.", "الصيغة المقروءة: sqrt(x+6)/|2x−3| + x^5؛ الأس 5 رمز مُعاد بناؤه (انظر الشرح).", "Check تُرجع char فقط: E للزوجي وO للفردي؛ main يطبع الناتج.", "نستخدم srand(1) في مثال التشغيل لتكرار العينة، وليس جزءًا من نص السؤال."],
  libs: ["<iostream>", "<cmath>", "<cstdlib>"], stdin: "2 10\n3\n7",
  code: `#include <iostream>
#include <cmath>
#include <cstdlib>
using namespace std;
void Show(int a, int b) {
    if (a > b) { int t = a; a = b; b = t; }
    for (int i = 0; i < 24; i++) {
        int number = rand() % (b - a + 1) + a;
        cout << number;
        if ((i + 1) % 4 == 0) cout << endl;
        else cout << "\\t";
    }
}
double Solve(int x) {
    return sqrt(x + 6.0) / fabs(2.0 * x - 3) + pow(x, 5);
}
char Check(int n) {
    if (n % 2 == 0) return 'E';
    else return 'O';
}
int main() {
    int a, b;
    cout << "Enter two integers for Show: ";
    cin >> a >> b;
    srand(1);
    Show(a, b);
    int x;
    cout << "Enter x for Solve: ";
    cin >> x;
    cout << "y = " << Solve(x) << endl;
    int n;
    cout << "Enter an integer for Check: ";
    cin >> n;
    cout << "Check = " << Check(n) << endl;
    return 0;
}`,
  explain: ["Show في حدود 2..10: طول المدى 9، فالتوليد `rand() % 9 + 2`؛ العداد من 0 إلى 23 يضمن 24 قيمة، والطباعة 4 في السطر مع تبويب بين القيم.", "Solve عند x=3: sqrt(9)=3، و|2×3−3|=|3|=3، و3^5=243؛ إذن 3/3+243=244.", "الصورة الضوئية منخفضة الدقة خاصة عند أس x بعد الحد الأخير؛ القراءة الراجحة 5 ويحتمل أن يكون 2. اعتمدنا 5 لأن هيئتها ذات الفروع المزدوجة أقرب إلى 5، ولأن مادة Lab8 تستعمل pow(x,y) وتمرين Solve في الامتحان القديم يستعمل الأس 5؛ الرمز المُعاد بناؤه موثق في TESTBANK-MAP.md.", "Check(7): 7 فردي فيعيد O. الدالة ترجع الحرف ولا تطبع؛ main هو الذي يطبع Check = O.", "fabs ضرورية للمقام عند x=1 أو x=0 حيث 2x−3 سالب؛ القيمة المطلقة هي التي تجعل المقام موجبًا."],
  traps: ["كتابة المقام (2*x-3) دون fabs فيصبح سالبًا لبعض المدخلات.", "قسمة صحيحة إن كتبت sqrt(x+6) دون .0 أو استعملت int في الدالة.", "استخدام pow(x, 2) سهوًا بدل الأس المقروء 5؛ المعنى الرياضي مختلف.", "في Show عدّ 24 من 1 أو تقسيم السطر بعد 4 بشرط خاطئ فيظهر 5 أو 3 في السطر.", "إذا كان a>b دون تبديلين يصبح `rand() % (b-a+1)` بمعامل سالب.", "إرجاع E أو O ونسيان طباعته في main، أو استعمال double لـCheck.", "عدم استدعاء srand فيعتمد المثال على بذرة افتراضية غير موثقة؛ نثبت srand(1) في مثال التشغيل."],
 },
 p2: {
  title: "تدريب A: Show بثلاثيات وSolve بجذر تكعيبي وقوة 3", context: "اكتب Show(int a,int b) تولّد 12 عددًا عشوائيًا بين a وb شاملين وتطبعها 3 في كل سطر مع تبويب بين الأعداد. اكتب Solve(int x) تعيد sqrt(x+9)/|3x−2| + x^3 من النوع double. اكتب Check(int n) تعيد E إن كان زوجيًا وإلا O. اقرأ من main a وb ثم x ثم n، وطبّق Show على a,b واطبع y وCheck. استعمل srand(4) للمثال.",
  inputs: ["المجال 2 و8؛ x=2؛ n=9."], outputs: ["12 عددًا بين 2 و8 في أربعة أسطر (ثلاثة في كل سطر، والقيم الفعلية في شاشة التشغيل).", "y = 8.82916، وCheck = O."],
  constraints: ["Show 12 رقمًا، 3 لكل سطر", "تبويب بين الأرقام", "Solve double مع fabs وsqrt وpow", "Check char", "srand(4) للمثال"], libs: ["<iostream>", "<cmath>", "<cstdlib>"], stdin: "2 8\n2\n9",
  code: `#include <iostream>
#include <cmath>
#include <cstdlib>
using namespace std;
void Show(int a,int b){if(a>b){int t=a;a=b;b=t;}for(int i=0;i<12;i++){int v=rand()%(b-a+1)+a;cout<<v;if((i+1)%3==0)cout<<endl;else cout<<"\\t";}}
double Solve(int x){return sqrt(x+9.0)/fabs(3.0*x-2)+pow(x,3);}
char Check(int n){return n%2==0?'E':'O';}
int main(){int a,b,x,n;cin>>a>>b;srand(4);Show(a,b);cin>>x;cout<<"y = "<<Solve(x)<<endl;cin>>n;cout<<"Check = "<<Check(n)<<endl;return 0;}`,
  hints: ["12 عنصرًا تعني 4 أسطر من 3؛ استعمل (i+1)%3==0.", "عند x=2: sqrt(11)/4 + 8؛ sqrt(11)≈3.31662.", "Check(9) فردي فيعيد O."],
 },
 p3: {
  title: "تدريب B: Show بخمسات وSolve بقوة 4", context: "اكتب Show(int a,int b) تولّد 20 عددًا عشوائيًا بين a وb شاملين وتطبعها 5 في كل سطر مع تبويب بينها. اكتب Solve(int x) تعيد sqrt(x+4)/|2x−1| + x^4 بالنوع double. اكتب Check(int n) تعيد E للزوجي وإلا O. اقرأ من main المجال a,b ثم x ثم n؛ استعمل srand(7) واطبع y ونتيجة Check. اختبرها بالمجال 5..10 ثم x=2 ثم n=8.",
  inputs: ["المجال 5 و10؛ x=2؛ n=8."], outputs: ["20 عددًا بين 5 و10 في أربعة أسطر (خمسة في كل سطر، والقيم الفعلية في شاشة التشغيل).", "y = 16.8165، وCheck = E."],
  constraints: ["Show 20 رقمًا، 5 لكل سطر", "تبويب بين الأرقام", "Solve double", "Check char", "srand(7)"], libs: ["<iostream>", "<cmath>", "<cstdlib>"], stdin: "5 10\n2\n8",
  code: `#include <iostream>
#include <cmath>
#include <cstdlib>
using namespace std;
void Show(int a,int b){if(a>b){int t=a;a=b;b=t;}for(int i=0;i<20;i++){int v=rand()%(b-a+1)+a;cout<<v;if((i+1)%5==0)cout<<endl;else cout<<"\\t";}}
double Solve(int x){return sqrt(x+4.0)/fabs(2.0*x-1)+pow(x,4);}
char Check(int n){return n%2==0?'E':'O';}
int main(){int a,b,x,n;cin>>a>>b;srand(7);Show(a,b);cin>>x;cout<<"y = "<<Solve(x)<<endl;cin>>n;cout<<"Check = "<<Check(n)<<endl;return 0;}`,
 },
},
{
 id: "testbank-p11-final", num: "٧٠", title: "Testbank ص11 نهائي: قائمة دوال بـswitch ومصفوفة 6", lab: "Testbank.pdf — ص11 (ورقة نهائي: مصفوفة ودوال وswitch)", difficulty: "صعب",
 summary: "اقرأ حرفًا ثم ستة أعداد في arr؛ switch على الحرف: A تضاعف العناصر، B تحسب مضروب العنصر الثالث، C تطبع متوسط الزوجي ومتوسط الفردي، D تجمع المتسلسلة 1+2+4+8+16+32، E ترسم 10×10 بأصفار وقطر 1..8 وتسعات، وdefault رسالة.",
 p1: {
  title: "Final exam: update / fact / countavg / calculat / print", source: "Testbank.pdf — صفحة 11 (ورقة نهائي؛ النص منسوخ من الصورة الأصلية)",
  original: "Final exam\n\nWrite a c++ program to do the following:\n1. Define a character variable c\n2. Read a charchater variable c\n3. Define array arr with size 6\n4. Use a loop statement to enter the value of array arr\n5. Using switch statement for character vreiable\n• In case 'A': call function update that receive array and Update the value of array by multibly each element by 2\n• In case 'B': call function fact that receive the third element in array arr then calculate and print the factorial of number\n• In case 'C': call function countavg that receive array then calculate and print the average of even number and odd number\n• In case D: call function calculat to calculate the following sereias\nx=1+2+4+8+16+32\n• In case E: call function print to drow the following shape\n[Figure: a 10×10 grid. The first row is 0000000000. Rows 1 to 8 contain the digits 1 to 8 on the diagonal, one digit per row, starting with 1 under the second column. The last row is 9999999999.]\n• In defualt case print a message \"pls enter A, B ,C, D OR E\"",
  inputs: ["حرف c ثم ستة أعداد arr، المثال c='B' والقيم 1 2 5 4 3 6."],
  outputs: ["Factorial = 120."],
  constraints: ["اقرأ c أولًا ثم ستة عناصر arr بحلقة.", "switch(c) بحالات 'A' و'B' و'C' و'D' و'E' مع break وdefault.", "update تستقبل int arr[6] وتعدّلها؛ نطبع المصفوفة بعد الاستدعاء في case A لإظهار الأثر.", "fact تستقبل العنصر الثالث arr[2] وتطبع المضروب long long؛ السالب غير معرف فنطبع رسالة.", "countavg تطبع متوسط الزوجي ومتوسط الفردي كـdouble، وإذا غاب صنف نطبع No even/odd numbers.", "calculat تجمع حدود المتسلسلة 1 و2 و4 و8 و16 و32 = 63.", "print ترسم 10×10: صف 0 أصفار، صف 9 تسعات، وفي الصفوف 1..8 الرقم r في العمود r والباقي مسافات."],
  libs: ["<iostream>"], stdin: "B\n1 2 5 4 3 6",
  code: `#include <iostream>
using namespace std;
void update(int arr[6]) {
    for (int i = 0; i < 6; i++) arr[i] *= 2;
}
void fact(int n) {
    if (n < 0) { cout << "Factorial is not defined for negative numbers" << endl; return; }
    long long f = 1;
    for (int i = 2; i <= n; i++) f *= i;
    cout << "Factorial = " << f << endl;
}
void countavg(int arr[6]) {
    double evenSum = 0, oddSum = 0; int evenCount = 0, oddCount = 0;
    for (int i = 0; i < 6; i++) {
        if (arr[i] % 2 == 0) { evenSum += arr[i]; evenCount++; }
        else { oddSum += arr[i]; oddCount++; }
    }
    if (evenCount) cout << "Average even = " << evenSum / evenCount << endl;
    else cout << "No even numbers" << endl;
    if (oddCount) cout << "Average odd = " << oddSum / oddCount << endl;
    else cout << "No odd numbers" << endl;
}
void calculat() {
    int sum = 0;
    for (int term = 1; term <= 32; term *= 2) sum += term;
    cout << "Series = " << sum << endl;
}
void print() {
    for (int r = 0; r < 10; r++) {
        for (int c = 0; c < 10; c++) {
            if (r == 0) cout << 0 << " ";
            else if (r == 9) cout << 9 << " ";
            else if (r == c) cout << r << " ";
            else cout << "  ";
        }
        cout << endl;
    }
}
int main() {
    char c;
    cin >> c;
    int arr[6];
    for (int i = 0; i < 6; i++) cin >> arr[i];
    switch (c) {
    case 'A':
        update(arr);
        cout << "Updated array:";
        for (int i = 0; i < 6; i++) cout << " " << arr[i];
        cout << endl;
        break;
    case 'B': fact(arr[2]); break;
    case 'C': countavg(arr); break;
    case 'D': calculat(); break;
    case 'E': print(); break;
    default: cout << "pls enter A, B ,C, D OR E" << endl;
    }
    return 0;
}`,
  explain: ["العنصر الثالث في arr هو arr[2] لأن الفهرسة تبدأ من 0؛ وعند arr[2]=5 يكون 5!=120.", "update تعدّل المصفوفة الأصلية لأن المصفوفة تمر كعنوان؛ نطبعها في case A لنرى 2 4 10 8 6 12.", "countavg تفصل الزوجي عن الفردي: للمثال 1 2 5 4 3 6 يكون الزوجي 2 و4 و6 متوسطه 4، والفردي 1 و5 و3 متوسطه 3.", "calculat تجمع قوى 2 من 1 إلى 32: 1+2+4+8+16+32=63.", "print: الشكل 10 صفوف و10 أعمدة؛ الصف 0 كله 0، الصف 9 كله 9، والصفوف 1..8 فيها الرقم r عند العمود r (1 عند العمود 1 ... 8 عند العمود 8) وبقية الخلايا فراغات. هذا يطابق مواضع الأرقام في الصورة؛ نطبع بعد كل خانة مسافة لتحقيق التباعد الظاهر.", "default يطبع الرسالة حرفيًا كما في الورقة بما فيها المسافات والفواصل."],
  traps: ["تمرير arr[2] إلى fact بدل arr كله؛ الصياغة تطلب العنصر الثالث تحديدًا.", "استعمال arr[3] ظنًا أن الثالث يبدأ من 1.", "نسيان أن مصفوفة arr تبدأ من العنصر الأول وتعديلها في update يظهر في main.", "قسمة مجموع الزوجي على 6 بدل عدد الزوجي، وكذلك الفردي.", "اعتبار الصفر في countavg زوجيًا؛ في مثالنا لا يوجد صفر.", "طباعة 9 صفوف أو 9 أعمدة للشكل بدل 10×10، أو وضع الرقم r في العمود 9−r.", "نسيان break في switch فينتقل التنفيذ إلى الحالة التالية.", "كتابة case D دون علامات اقتباس في الكود؛ الصواب case 'D'."],
 },
 p2: {
  title: "تدريب A: قائمة الضرب في 3 ومتوسط الزوجي والفردي", context: "اقرأ الحرف c ثم arr[6]. نفّذ switch: A استدعِ scale لتضرب كل عنصر في 3 ثم اطبع المصفوفة؛ B استدعِ fact بمضروب العنصر الثالث؛ C استدعِ countavg لطباعة متوسط الزوجي ومتوسط الفردي؛ D استدعِ series لتطبع 1+3+9+27=40؛ E استدعِ draw لترسم 8×8 صفها الأول ثمانية أصفار، وفي الصفوف 1..6 الرقم r في العمود r، والصف الأخير ثمانية تسعات؛ وإلا اطبع \"Invalid choice\". اختبرها بـc='C' والقيم 2 5 8 11 14 17.",
  inputs: ["c='C' والقيم 2 5 8 11 14 17."], outputs: ["Average even = 8، ثم Average odd = 11."],
  constraints: ["قائمة switch كاملة", "fact تستقبل arr[2]", "series تجمع قوى 3", "draw 8×8", "default رسالة"], libs: ["<iostream>"], stdin: "C\n2 5 8 11 14 17",
  code: `#include <iostream>
using namespace std;
void scale(int arr[6]){for(int i=0;i<6;i++)arr[i]*=3;}
void fact(int n){long long f=1;for(int i=2;i<=n;i++)f*=i;cout<<"Factorial = "<<f<<endl;}
void countavg(int arr[6]){double es=0,os=0;int ec=0,oc=0;for(int i=0;i<6;i++){if(arr[i]%2==0){es+=arr[i];ec++;}else{os+=arr[i];oc++;}}if(ec)cout<<"Average even = "<<es/ec<<endl;if(oc)cout<<"Average odd = "<<os/oc<<endl;}
void series(){int s=0;for(int t=1;t<=27;t*=3)s+=t;cout<<"Series = "<<s<<endl;}
void draw(){for(int r=0;r<8;r++){for(int c=0;c<8;c++){if(r==0)cout<<0<<" ";else if(r==7)cout<<9<<" ";else if(r==c)cout<<r<<" ";else cout<<"  ";}cout<<endl;}}
int main(){char ch;cin>>ch;int arr[6];for(int i=0;i<6;i++)cin>>arr[i];switch(ch){case 'A':scale(arr);for(int i=0;i<6;i++)cout<<arr[i]<<" ";cout<<endl;break;case 'B':fact(arr[2]);break;case 'C':countavg(arr);break;case 'D':series();break;case 'E':draw();break;default:cout<<"Invalid choice"<<endl;}return 0;}`,
  hints: ["في C: الزوجي 2 و8 و14 مجموعه 24 على 3 يعطي 8.", "الفردي 5 و11 و17 مجموعه 33 على 3 يعطي 11.", "لا تنسَ break بعد كل حالة."],
 },
 p3: {
  title: "تدريب B: قائمة إضافة 5 وشكل 8×8", context: "اقرأ الحرف ch ثم arr[6]. نفّذ switch: A استدعِ addFive لإضافة 5 لكل عنصر ثم اطبع المصفوفة؛ B استدعِ fact بمضروب العنصر الثالث؛ C استدعِ countavg لطباعة متوسط الزوجي والفردي؛ D استدعِ series لتطبع 1+2+4+8+16=31؛ E استدعِ draw لترسم 8×8: الصف الأول 0 ثماني مرات، الصفوف 1..6 الرقم r في العمود r، الصف الأخير 9 ثماني مرات؛ وإلا اطبع \"Bad choice\". اختبرها بـch='E' والقيم 1 2 3 4 5 6.",
  inputs: ["ch='E' والقيم 1 2 3 4 5 6."], outputs: ["شكل 8×8: صف أصفار، ثم الأرقام 1..6 على القطر، ثم صف تسعات."],
  constraints: ["switch كامل", "fact(arr[2])", "series تجمع 1+2+4+8+16", "draw 8×8 أصفار/قطر/تسعات"], libs: ["<iostream>"], stdin: "E\n1 2 3 4 5 6",
  code: `#include <iostream>
using namespace std;
void addFive(int arr[6]){for(int i=0;i<6;i++)arr[i]+=5;}
void fact(int n){long long f=1;for(int i=2;i<=n;i++)f*=i;cout<<"Factorial = "<<f<<endl;}
void countavg(int arr[6]){double es=0,os=0;int ec=0,oc=0;for(int i=0;i<6;i++){if(arr[i]%2==0){es+=arr[i];ec++;}else{os+=arr[i];oc++;}}if(ec)cout<<"Average even = "<<es/ec<<endl;if(oc)cout<<"Average odd = "<<os/oc<<endl;}
void series(){int s=0;for(int t=1;t<=16;t*=2)s+=t;cout<<"Series = "<<s<<endl;}
void draw(){for(int r=0;r<8;r++){for(int c=0;c<8;c++){if(r==0)cout<<0<<" ";else if(r==7)cout<<9<<" ";else if(r==c)cout<<r<<" ";else cout<<"  ";}cout<<endl;}}
int main(){char ch;cin>>ch;int arr[6];for(int i=0;i<6;i++)cin>>arr[i];switch(ch){case 'A':addFive(arr);for(int i=0;i<6;i++)cout<<arr[i]<<" ";cout<<endl;break;case 'B':fact(arr[2]);break;case 'C':countavg(arr);break;case 'D':series();break;case 'E':draw();break;default:cout<<"Bad choice"<<endl;}return 0;}`,
 },
},
];
