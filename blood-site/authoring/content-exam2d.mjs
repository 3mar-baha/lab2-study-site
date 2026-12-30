export const exam2dIdeas = [
{
 id: "exam2-main", num: "٥٥", title: "main امتحان 2: ست دوال وتسلسل الاستدعاءات", lab: "امتحان 2 القديم — Q7 (تجميع)", difficulty: "صعب",
 summary: "main يطبع الاسم والرقم، يملأ A char[8][8] ويطبعها، يستدعي Store وShowCount، يقرأ X وY، ثم Compute(X) وSum(X,Y).",
 p1: {
  title: "تنفيذ main لامتحان 2", source: "امتحان 2.pdf — السؤال Q7",
  original: "Q7) the implementation of the main function: (4 Marks)\n1) Print Your university ID and your name\n2) Declare 2D array A with Size 8*8 of characters\n3) Declare 1D array B with 10 elements\n4) Call the Fill Function to fill the elements of A.\n5) Call the Print Function to fill the elements of A.\n6) Call the Store function using A and B as a parameter\n7) Call the ShowCount function using A as a parameter\n8) Define X and Y as an integer variable and insert the values by the user\n9) Call the Compute function using X as a parameter\n10) Call the Sum function using X and Y as a parameters.",
  inputs: ["X ثم Y صحيحان، المثال X=2 وY=20."], outputs: ["يطبع قالب A ثم عيّنة Store (10 أحرف معكوسة)، ثم عدّ ShowCount، ثم F = Compute(2)، ثم أولية [X,Y] ومجموعها."],
  constraints: ["صرّح الدوال الست قبل main.", "نفّذ الاستدعاءات بالترتيب 1–10.", "استعمل IsPrime مساعدة داخل Sum."], libs: ["<iostream>", "<cmath>", "<cstdlib>"], stdin: "2 20",
  code: `#include <iostream>
#include <cmath>
#include <cstdlib>
using namespace std;
void Fill(char A[8][8]); void Print(char A[8][8]); void Store(char A[8][8],char B[10]); void ShowCount(char A[8][8]); double Compute(int x); int Sum(int X,int Y);
bool IsPrime(int n){if(n<2)return false;for(int i=2;i<n;i++)if(n%i==0)return false;return true;}
void Fill(char A[8][8]){for(int i=0;i<8;i++)for(int j=0;j<8;j++){if(i==0||i==7||i+j==7)A[i][j]='Z';else if(i==j)A[i][j]='X';else if(j>i)A[i][j]='*';else A[i][j]='#';}}
void Print(char A[8][8]){for(int i=0;i<8;i++){for(int j=0;j<8;j++)cout<<A[i][j]<<" ";cout<<endl;}}
void Store(char A[8][8],char B[10]){for(int p=0;p<10;p++){int i,j;do{i=rand()%8;j=rand()%8;}while(i==j);B[p]=A[i][j];}for(int i=9;i>=0;i--){cout<<B[i]<<" ";if(i==5||i==0)cout<<endl;}}
void ShowCount(char A[8][8]){int x=0,z=0,s=0,h=0;for(int i=0;i<8;i++)for(int j=0;j<8;j++){switch(A[i][j]){case 'X':x++;break;case 'Z':z++;break;case '*':s++;break;case '#':h++;break;}}cout<<"X="<<x<<" Z="<<z<<" #="<<h<<" *="<<s<<endl;}
double Compute(int x){return (pow(x+2,3)+0.0)/sqrt(3*x+2)+(2*pow(x,sqrt(x+3))+0.0)/(4*x)+2*x;}
int Sum(int X,int Y){int s=0;for(int i=X;i<=Y;i++)if(IsPrime(i)){cout<<i<<" ";s+=i;}cout<<endl;return s;}
int main(){
    cout<<"ID 000 Name Student"<<endl;
    char A[8][8],B[10];srand(1);Fill(A);Print(A);Store(A,B);ShowCount(A);
    int X,Y;cin>>X>>Y;
    while(X<=0){cout<<"X should be > 0: ";cin>>X;}
    cout<<"F = "<<Compute(X)<<endl;
    cout<<"Sum = "<<Sum(X,Y)<<endl;
    return 0;
}`,
  explain: ["main يطبع البطاقة، ثم ينشئ A وB.", "Fill وPrint ثم Store (مع العشوائية) ثم ShowCount.", "يقرأ X وY، يعيد قراءة X إن كان ≤0، يطبع Compute(X) ثم أولية [X,Y] ومجموعها."],
  traps: ["نسيان تصريح الدوال.", "عدم إعادة قراءة X غير الموجب.", "استدعاء Store قبل تهيئة A."],
 },
 p2: {
  title: "main مصغّر: Print ثم Area", context: "اكتب main يطبع Ready ثم Area(2) من دالة ترجع 3.14159×r² ثم Done.", inputs: [], outputs: ["Ready ثم 12.5664 ثم Done."], constraints: ["دالة Area", "ترتيب الاستدعاءات"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
double Area(double r){return 3.14159*r*r;}
int main(){cout<<"Ready"<<endl;cout<<Area(2)<<endl;cout<<"Done"<<endl;return 0;}`,
  hints: ["2×2=4 و3.14159×4=12.56636.", "Ready أولًا وDone أخيرًا.", "استدعِ Area داخل cout."],
 },
 p3: {
  title: "main: ثلاثة إحصاءات", context: "اكتب دوال Sum3 وProduct3 وMax3 تستقبل ثلاثة int وترجع الناتج، ثم main يطبعها على ثلاثة أسطر للقيم 2 5 3.", inputs: [], outputs: ["10 ثم 30 ثم 5."], constraints: ["ثلاث دوال ترجع int", "main يطبعها بالترتيب"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int Sum3(int a,int b,int c){return a+b+c;}
int Product3(int a,int b,int c){return a*b*c;}
int Max3(int a,int b,int c){int m=a;if(b>m)m=b;if(c>m)m=c;return m;}
int main(){cout<<Sum3(2,5,3)<<endl<<Product3(2,5,3)<<endl<<Max3(2,5,3)<<endl;return 0;}`,
 },
},
];
