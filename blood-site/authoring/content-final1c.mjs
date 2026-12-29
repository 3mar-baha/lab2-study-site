export const final1cIdeas = [
{
 id: "final1-showcount", num: "٤٧", title: "ShowCount: عدّ الحروف مع استثناءات", lab: "امتحان فاينل 1 القديم — Q6 (Lab12 مصفوفات)", difficulty: "صعب",
 summary: "عدّ A وB وX وZ و% و& في مصفوفة Fillc، مع تخطي الصف الأوسط i==4 والقطر الثانوي i+j==7.",
 p1: {
  title: "ShowCount على قالب الحروف", source: "أمتحان فاينل 1.pdf — السؤال Q6",
  original: "Q6) Write a function ShowCount that receives a 2D array [8,8] type characters from main as a parameter, then print the Number of {A, B, X, Z, %, &} (Do NOT count elements that lie in: the half row or secondary diagonal) (6 Marks)",
  inputs: ["مصفوفة char[8][8] مولّدة بـFillc من السؤال Q2."], outputs: ["اطبع A ثم X ثم B ثم Z ثم % ثم & مع العدد لكل منها."],
  constraints: ["الدالة void.", "لا تعدّ خلايا الصف i==4 ولا القطر i+j==7.", "استعمل else if أو switch لكل حرف."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Fillc(char A[8][8]) {
    for (int i=0;i<8;i++) for (int j=0;j<8;j++) {
        if (i==j) A[i][j]='A'; else if (i+j==7) A[i][j]='X';
        else if (i==0) A[i][j]='B'; else if (j==0) A[i][j]='C';
        else if (j==7) A[i][j]='Y'; else if (i==7) A[i][j]='Z';
        else if (j<i) A[i][j]='%'; else A[i][j]='&';
    }
}
void ShowCount(char A[8][8]) {
    int cA=0,cB=0,cX=0,cZ=0,cP=0,cE=0;
    for (int i=0;i<8;i++) for (int j=0;j<8;j++) {
        if (i==4 || i+j==7) continue;
        if (A[i][j]=='A') cA++;
        else if (A[i][j]=='B') cB++;
        else if (A[i][j]=='X') cX++;
        else if (A[i][j]=='Z') cZ++;
        else if (A[i][j]=='%') cP++;
        else if (A[i][j]=='&') cE++;
    }
    cout << "A = " << cA << endl << "X = " << cX << endl << "B = " << cB << endl;
    cout << "Z = " << cZ << endl << "% = " << cP << endl << "& = " << cE << endl;
}
int main() { char A[8][8]; Fillc(A); ShowCount(A); return 0; }`,
  explain: ["نولّد القالب أولًا بـFillc كما في Q2.", "قبل العدّ نتخطى أي خلية في الصف 4 أو على القطر الثانوي i+j==7.", "نعدّ الحروف الستة المطلوبة فقط؛ الحروف C وY لا تدخل في المخرجات."],
  traps: ["نسيان تخطي القطر الثانوي فيُعدّ X.", "الاكتفاء بتخطي الصف فقط.", "عدّ C وY ضمن المخرجات."],
 },
 p2: {
  title: "CountIt: عدّ A وB فقط", context: "على قالب Fillc 8×8 نفسه، اكتب دالة CountIt تطبع A = ثم B = مع عدّ كل الحروف A وB في المصفوفة كلها دون أي استثناء.", inputs: ["نفس مصفوفة Fillc."], outputs: ["قيمتا العدّ بالتشغيل."], constraints: ["void", "عدّ كل الخلايا", "A وB فقط"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Fillc(char A[8][8]){ for(int i=0;i<8;i++)for(int j=0;j<8;j++){ if(i==j)A[i][j]='A'; else if(i+j==7)A[i][j]='X'; else if(i==0)A[i][j]='B'; else if(j==0)A[i][j]='C'; else if(j==7)A[i][j]='Y'; else if(i==7)A[i][j]='Z'; else if(j<i)A[i][j]='%'; else A[i][j]='&'; } }
void CountIt(char A[8][8]){ int a=0,b=0; for(int i=0;i<8;i++)for(int j=0;j<8;j++){if(A[i][j]=='A')a++;else if(A[i][j]=='B')b++;} cout<<"A = "<<a<<endl<<"B = "<<b<<endl; }
int main(){ char A[8][8]; Fillc(A); CountIt(A); return 0; }`,
  hints: ["A على القطر ثماني مرات.", "B في الصف الأول ما عدا (0,0) و(0,7) فتبقى 6.", "اطبع A ثم B."],
 },
 p3: {
  title: "CountDigits: عدّ الأحرف الرقمية", context: "اكتب دالة CountDigits(char A[3][4]) تعدّ الخلايا التي تكون بين '0' و'9' وتطبع العدد. المصفوفة: 1 A 2 B / 3 C 4 D / E 5 F 6.", inputs: [], outputs: ["6."], constraints: ["void", "الشرط ch>='0' && ch<='9'"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void CountDigits(char A[3][4]){ int c=0; for(int i=0;i<3;i++)for(int j=0;j<4;j++) if(A[i][j]>='0'&&A[i][j]<='9')c++; cout<<c<<endl; }
int main(){ char A[3][4]={{'1','A','2','B'},{'3','C','4','D'},{'E','5','F','6'}}; CountDigits(A); return 0; }`,
 },
},
{
 id: "final1-compute", num: "٤٨", title: "Compute: صيغة الجذر والقوى والمضروب", lab: "امتحان فاينل 1 القديم — Q8 (Lab8–9 دوال)", difficulty: "صعب",
 summary: "دالة تستقبل x>1 وتحسب x + 22x⁴/x! + √(x−1)·x^(5x+4)/(x−1)⁵ + 4 وتعيد double.",
 p1: {
  title: "Compute(x) بصيغتها من الحل المرفق", source: "أمتحان فاينل 1.pdf — السؤال Q8",
  original: "Q8) Write a function Compute that receives a x type Integer from main as a parameter, then return the result of following: (6 Marks)\nF = x + (22*x^4)/x! + (sqrt(x-1)*x^(5x+4))/(x-1)^5 + 4 ; x > 1",
  inputs: ["x صحيح أكبر من 1، المثال x=2."], outputs: ["تطبع main: F = ثم القيمة."],
  constraints: ["الدالة ترجع double أو float.", "احسب x! بحلقة.", "استعمل pow وsqrt من cmath.", "x>1 لأن الجذر والمقام يتطلبان ذلك."], libs: ["<iostream>", "<cmath>"], stdin: "",
  code: `#include <iostream>
#include <cmath>
using namespace std;
double Compute(int x) {
    double fact = 1;
    for (int i=1;i<=x;i++) fact *= i;
    double term1 = (22.0 * pow(x, 4)) / fact;
    double term2 = (sqrt(x - 1.0) * pow(x, 5.0 * x + 4.0)) / pow(x - 1.0, 5);
    return x + term1 + term2 + 4;
}
int main() { int x = 2; cout << "F = " << Compute(x) << endl; return 0; }`,
  explain: ["نحسب x! أولًا بحلقة من 1 إلى x.", "الطرف 22x⁴/x! يُقسم على fact، والطرف الآخر جذر(x−1) مضروب في x^(5x+4) ومقسوم على (x−1)^5.", "عند x=2: 2 + 22×16/2 + √1×2^14/1 + 4 = 2+176+16384+4 = 16566."],
  traps: ["قسمة صحيحة 22*pow/fact إن كان fact int.", "نسيان الأس (5x+4) واستعمال 5x فقط.", "استدعاء x=1 فيقسم على صفر."],
 },
 p2: {
  title: "Formula: (x+1)^3/(x+2) + √x", context: "اكتب دالة double Formula(int x) ترجع (x+1)^3/(x+2) + √x للعدد الصحيح x>=0. اختبرها على x=4 واطبع F = ثم القيمة.", inputs: ["x=4."], outputs: ["F = 22.8333."], constraints: ["ترجع double", "cmath", "قسمة عشرية"], libs: ["<iostream>", "<cmath>"], stdin: "",
  code: `#include <iostream>
#include <cmath>
using namespace std;
double Formula(int x){ return pow(x+1.0,3)/(x+2.0)+sqrt((double)x); }
int main(){ cout<<"F = "<<Formula(4)<<endl; return 0; }`,
  hints: ["(4+1)^3 = 125.", "125/6 = 20.8333...", "√4=2 فالمجموع 22.8333."],
 },
 p3: {
  title: "SeriesCompute: مجموع أسود", context: "اكتب دالة double SeriesCompute(int x) ترجع مجموع x^i/i للـi من 1 إلى x، ثم استدعها على x=3 واطبع F = ثم القيمة.", inputs: ["x=3."], outputs: ["F = 16.5."], constraints: ["ترجع double", "حلقة", "قسمة عشرية i"], libs: ["<iostream>", "<cmath>"], stdin: "",
  code: `#include <iostream>
#include <cmath>
using namespace std;
double SeriesCompute(int x){ double s=0; for(int i=1;i<=x;i++) s+=pow((double)x,i)/i; return s; }
int main(){ cout<<"F = "<<SeriesCompute(3)<<endl; return 0; }`,
 },
},
];


