export const exam3cIdeas = [
{
 id: "exam3-main", num: "٤١", title: "main امتحان 3: تنسيق سبع دوال", lab: "امتحان 3 القديم — Q8 (Lab12 + Lab13)", difficulty: "صعب",
 summary: "برنامج كامل: يملأ 5×5 ويطبعها ويحدّث الصف الثالث ويجمع الصفوف ويجد أكبر مجموع ويستدعي Solve على x من المستخدم ثم يطبع الحدود.",
 p1: {
  title: "تنفيذ main لامتحان 3", source: "امتحان 3.pdf — السؤال Q8",
  original: "Q8) the implementation of the main function: (12 Marks)\n1) Print Your university ID and your name\n2) Declare 2D array A with Size 5*5 of Integer\n3) Call FillMatrix using Array A as Parmeter\n4) Call print using Array A as Parmeter\n5) Call Update using Array A as Parmeter\n6) Declare an integer variable size and assign it to 5\n7) Declare 1d array B using size variable to Array Size\n8) Call SUMR using Array A and B as Parameters\n9) Call Maxelements using Array B and size as Parameters\n10) Define x as an integer variable and insert it by user\n11) Call Solve using x as Parmeter\n12) Call DrawBorder using Array A as Parmeter",
  inputs: ["x صحيح موجب، المثال 2."], outputs: ["يطبع المصفوفة، ثم المحدّثة، ثم مجموعات الصفوف، ثم أكبر مجموع، ثم Solve(2)، ثم حدود المصفوفة."],
  constraints: ["ابدأ بتصريح الدوال قبل main.", "main ينسّق الاستدعاءات بالترتيب.", "اطبع نتيجة MaxElement لإظهارها."], libs: ["<iostream>", "<cmath>", "<cstdlib>"], stdin: "2",
  code: `#include <iostream>
#include <cmath>
#include <cstdlib>
using namespace std;
void FillMatrix(int A[5][5]) { for(int i=0;i<5;i++)for(int j=0;j<5;j++) A[i][j]=(j<i)?rand()%66+35:7; }
void Print(int A[5][5]) { for(int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<A[i][j]<<" ";cout<<endl;} }
void Update(int A[5][5]) { for(int j=0;j<5;j++)A[2][j]*=3; cout<<"After update:"<<endl; Print(A); }
void SUMR(int A[5][5], int B[5]) { for(int i=0;i<5;i++){int s=0;for(int j=0;j<5;j++)s+=A[i][j];B[i]=s;} for(int i=0;i<5;i++)cout<<B[i]<<" ";cout<<endl; }
int MaxElement(int B[5], int size) { int m=B[0]; for(int i=1;i<size;i++)if(B[i]>m)m=B[i]; return m; }
void Solve(int x) { if(x>0)cout<<sqrt(x+1)/fabs(3.0*x)+pow(x,5)<<endl; else cout<<"Wrong Inputs"<<endl; }
void DrawBorder(int A[5][5]) { for(int i=0;i<5;i++){for(int j=0;j<5;j++){if(i==0||i==4||j==0||j==4)cout<<A[i][j]<<" ";else cout<<"  ";}cout<<endl;} }
int main() {
    cout << "Name UID" << endl;
    int A[5][5]; srand(1); FillMatrix(A); Print(A);
    Update(A);
    int size=5; int B[size]; SUMR(A,B);
    cout << "Max row sum = " << MaxElement(B,size) << endl;
    int x; cin >> x; Solve(x);
    DrawBorder(A);
    return 0;
}`,
  explain: ["نبدأ بتصريح الدوال السبع قبل main ثم نعرّفها بعده.", "main يملأ A ببذرة ثابتة للعرض، يطبعها، ثم Update يضرب الصف الثالث في 3 ويطبع المحدّثة.", "SUMR يخزن مجموع كل صف في B ويطبعها، ثم MaxElement يرجع أكبر مجموع (624) ونطبعه، ثم Solve(2)=32.2887، وأخيرًا DrawBorder يطبع إطار A بعد التحديث."],
  traps: ["استدعاء دالة قبل تعريفها أو تصريحها.", "نسيان تمرير size إلى MaxElement.", "طباعة B قبل أن يعبئها SUMR."],
 },
 p2: {
  title: "main مصغّر: دالتان فقط", context: "اكتب main يصرّح Fill وPrint: Fill تملأ 3×3 بالقيمة i+j+1، وPrint تطبعها، ثم استدعِهما بالترتيب واطبع Done في النهاية.", inputs: [], outputs: ["المصفوفة ثم Done."], constraints: ["تصريح قبل main", "استدعاء Fill ثم Print ثم Done"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Fill(int A[3][3]);
void Print(int A[3][3]);
void Fill(int A[3][3]){for(int i=0;i<3;i++)for(int j=0;j<3;j++)A[i][j]=i+j+1;}
void Print(int A[3][3]){for(int i=0;i<3;i++){for(int j=0;j<3;j++)cout<<A[i][j]<<" ";cout<<endl;}}
int main(){int A[3][3];Fill(A);Print(A);cout<<"Done"<<endl;return 0;}`,
  hints: ["صرّح بالدالتين قبل main.", "املأ ثم اطبع لا العكس.", "اطبع Done بعد نجاح الاستدعاءين."],
 },
 p3: {
  title: "main: تجميع جمع وضرب", context: "اكتب دالتين Add(a,b) ترجع a+b وMul(a,b) ترجع a*b، ثم main يطبع ناتج Add(4,5) ثم Mul(4,5).", inputs: [], outputs: ["9 ثم 20."], constraints: ["دالتان ترجعان int", "استدعاء من main"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int Add(int a,int b){return a+b;}
int Mul(int a,int b){return a*b;}
int main(){cout<<Add(4,5)<<endl;cout<<Mul(4,5)<<endl;return 0;}`,
 },
},
];

