export const final1dIdeas = [
{
 id: "final1-main", num: "٤٩", title: "main فاينل 1: تنسيق مصفوفتي الحروف والأعداد", lab: "امتحان فاينل 1 القديم — Q9 (تجميع)", difficulty: "صعب",
 summary: "main يطبع الاسم والرقم الجامعي، ينشئ A char[8][8] وB int[8][8]، يستدعي الدوال بالترتيب، يقرأ x>1 ويعرض نتيجة Compute.",
 p1: {
  title: "تنفيذ main لفاينل 1", source: "أمتحان فاينل 1.pdf — السؤال Q9",
  original: "Q 9 ) In the main function (2 Marks)\n1) Print Your UID and your Name\n2) Declare a 2D Array A with size 8*8 of character\n3) Declare a 2D Array B with size 8*8 of Integer\n4) Call Function Fillc using array A as parameter\n5) Call Function Filli using array B and the size for it as parameters\n6) Call Function printc using array A as parameter\n7) Call Function printi using array B as parameter\n8) Call show count function using array A as parameter\n9) Show the result of Sumevenpositive function using array B as parameter\n10) Declare a variable x as integer and ask user to insert it ( value of x should be more than 1 )\n11) Show the result of Compute function using x as parameter",
  inputs: ["x صحيح أكبر من 1، المثال 2."], outputs: ["يطبع UID ثم مصفوفة الحروف ثم مصفوفة الأرقام ثم نتيجة ShowCount ثم SumEvenPositive ثم F = Compute(2)."],
  constraints: ["صرّح الدوال السبع قبل main.", "نفّذ الخطوات 1–11 بهذا الترتيب.", "أعد قراءة x ما دام <=1."], libs: ["<iostream>", "<cmath>", "<cstdlib>"], stdin: "2",
  code: `#include <iostream>
#include <cmath>
#include <cstdlib>
using namespace std;
void Fillc(char A[8][8]); void Printc(char A[8][8]); void Filli(int B[8][8]); void Printi(int B[8][8],int r,int c); void ShowCount(char A[8][8]); int SumEvenPositive(int B[8][8]); double Compute(int x);
void Fillc(char A[8][8]){for(int i=0;i<8;i++)for(int j=0;j<8;j++){if(i==j)A[i][j]='A';else if(i+j==7)A[i][j]='X';else if(i==0)A[i][j]='B';else if(j==0)A[i][j]='C';else if(j==7)A[i][j]='Y';else if(i==7)A[i][j]='Z';else if(j<i)A[i][j]='%';else A[i][j]='&';}}
void Printc(char A[8][8]){for(int i=0;i<8;i++){for(int j=0;j<8;j++)cout<<A[i][j]<<" ";cout<<endl;}}
void Filli(int B[8][8]){for(int i=0;i<8;i++)for(int j=0;j<8;j++)B[i][j]=rand()%201-100;}
void Printi(int B[8][8],int r,int c){for(int i=0;i<r;i++){for(int j=0;j<c;j++)cout<<B[i][j]<<" ";cout<<endl;}}
void ShowCount(char A[8][8]){int cA=0,cB=0,cX=0,cZ=0,cP=0,cE=0;for(int i=0;i<8;i++)for(int j=0;j<8;j++){if(i==4||i+j==7)continue;if(A[i][j]=='A')cA++;else if(A[i][j]=='B')cB++;else if(A[i][j]=='X')cX++;else if(A[i][j]=='Z')cZ++;else if(A[i][j]=='%')cP++;else if(A[i][j]=='&')cE++;}cout<<"A="<<cA<<" X="<<cX<<" B="<<cB<<" Z="<<cZ<<" %="<<cP<<" &="<<cE<<endl;}
int SumEvenPositive(int B[8][8]){int s=0;for(int i=0;i<8;i++)for(int j=0;j<8;j++)if(B[i][j]>0&&B[i][j]%2==0)s+=B[i][j];return s;}
double Compute(int x){double f=1;for(int i=1;i<=x;i++)f*=i;return x+(22.0*pow(x,4))/f+(sqrt(x-1.0)*pow(x,5.0*x+4.0))/pow(x-1.0,5)+4;}
int main(){
    cout<<"UID 000 Name Student"<<endl;
    char A[8][8]; int B[8][8]; srand(1);
    Fillc(A); Filli(B);
    cout<<"Array A:"<<endl; Printc(A);
    cout<<"Array B:"<<endl; Printi(B,8,8);
    ShowCount(A);
    cout<<"Sum positive even = "<<SumEvenPositive(B)<<endl;
    int x; cout<<"Enter x > 1: "; cin>>x;
    while(x<=1){cout<<"Enter x > 1: ";cin>>x;}
    cout<<"F = "<<Compute(x)<<endl;
    return 0;
}`,
  explain: ["التصريحات قبل main تسمح للدوال باستدعاء بعضها بالترتيب.", "A تُملأ بـFillc وتُطبع بـPrintc؛ B تُملأ عشوائيًا وتُطبع بـPrinti.", "ShowCount تطبع الإحصاء، وSumEvenPositive ترجع مجموع الموجب الزوجي، ثم يُقرأ x ويُطبع F."],
  traps: ["نسيان تصريح دالة قبل استعمالها في main.", "قراءة x دون التحقق من >1.", "استدعاء Printi دون تمرير الصفوف والأعمدة."],
 },
 p2: {
  title: "main مصغّر لمصفوفتين", context: "اكتب main: يطبع Ready ثم يملأ A[3][3] بـ i+j ويطبعها بحلقة، ثم يطبع Done.", inputs: [], outputs: ["Ready ثم مصفوفة 3×3 ثم Done."], constraints: ["استدعاء دوال Fill وPrint المعرّفتين.", "الترتيب كما ذُكر."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Fill(int A[3][3]){for(int i=0;i<3;i++)for(int j=0;j<3;j++)A[i][j]=i+j;}
void Print(int A[3][3]){for(int i=0;i<3;i++){for(int j=0;j<3;j++)cout<<A[i][j]<<" ";cout<<endl;}}
int main(){cout<<"Ready"<<endl;int A[3][3];Fill(A);Print(A);cout<<"Done"<<endl;return 0;}`,
  hints: ["Ready أولًا.", "A[0][0]=0 وA[0][1]=1.", "Done بعد الطباعة."],
 },
 p3: {
  title: "main: ثلاث نتائج دوال", context: "اكتب main يطبع Sum(2,3) ثم Max(2,3) ثم Square(4) باستعمال دوال ترجع int.", inputs: [], outputs: ["5 ثم 3 ثم 16."], constraints: ["ثلاث دوال ترجع int", "استدعاء مباشر داخل cout"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int Sum(int a,int b){return a+b;}
int Max(int a,int b){return a>b?a:b;}
int Square(int n){return n*n;}
int main(){cout<<Sum(2,3)<<endl<<Max(2,3)<<endl<<Square(4)<<endl;return 0;}`,
 },
},
];
