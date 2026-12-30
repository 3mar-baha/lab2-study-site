export const testbank6Ideas = [
{
 id: "testbank-p12-final", num: "٦٦", title: "Testbank ص12–13 النهائي Form 1: سبع دوال لمصفوفة 5×5", lab: "Testbank.pdf — ص12–13 (نهائي 2022/2023، Lab12 وLab9)", difficulty: "صعب جدًا",
 summary: "Fill أقطار عشوائية 0..9 وبقية الخلايا pow(i,j)−2، طباعة جدولية، حاصل ضرب الفردي غير الصفري، عدّ أرقام القطرين في B[10] بلا if/switch وطبعها معكوسة، متسلسلة جذر وقوى، ثم عدّ ما تحت القطر بـswitch.",
 p1: {
  title: "Final Form 1: سبع فقرات كاملة مع main", source: "Testbank.pdf — صفحتا 12 و13 (صور ورقة الامتحان)",
  original: "Create a C++ project (FinalC++).\nQ1) Write a function Fill that receives a 2D array [5 rows, 5 columns] of integers and fills it: 1. The elements of the main and secondary diagonal with random numbers between 0 and 9. 2. The rest: A[i][j]=pow(i,j)-2.\nQ2) Printarr2 receives a 2D array [5][5] and prints it in tabular form.\nQ3) Product receives a 2D array [5][5] and returns the product of odd elements except zeros.\nQ4) Printarr1 receives A[5][5] and a 1D array B[10]; B stores the count of occurrences of each value in the main and secondary diagonal of A (without using if and switch statements), then print B in reverse order in one line.\nQ5) Total receives one integer N and returns the result of: Σ from x=1 to N of (sqrt(x+5)/x + (x+2)^5). (Hint: use math function library.)\nQ6) Countelements receives A[5][5] and prints the elements below the main diagonal (every five elements in one line) then prints the count of even and odd elements among these using switch statement.\nQ7) main: 1. Print your university ID and name. 2. Declare 2D array A 5×5. 3. Call Fill(A). 4. Call Printarr2(A). 5. Call Product(A). 6. Declare 1D B[10] all zeros. 7. Call Printarr1(A,B). 8. Define N and read it. 9. Call Total(N). 10. Call Countelements(A).",
  inputs: ["N=5 للمتسلسلة. البقية مولّدة بـsrand(1) لتكرار العرض."],
  outputs: ["جدول A: الصف الأول 1 -2 -2 -2 7؛ Product = -34839؛ B معكوسة: 1 2 1 0 0 2 0 1 1 1؛ Total(5) = 28981؛ تحت القطر: «-1 -1 0 -1 4» ثم «7 8 2 14 62»؛ Even=6 وOdd=4."],
  constraints: ["الأقطار i==j أو i+j==4؛ المركز يُحسب مرة واحدة في B.", "عدّ B بلا if ولا switch.", "Product يتجاهل الصفر ويتجاهل الزوجي.", "Total ترجع int وفق نموذج الامتحان (الإشارة المرجعية 28981 عند N=5).", "تحت القطر i>j عشر قيم، خمسة في كل سطر، والعدّ بـswitch."],
  libs: ["<iostream>", "<cmath>", "<cstdlib>", "<iomanip>"], stdin: "5",
  code: `#include <iostream>
#include <cmath>
#include <cstdlib>
#include <iomanip>
using namespace std;
void Fill(int A[5][5]) {
    for (int i = 0; i < 5; i++)
        for (int j = 0; j < 5; j++) {
            if (i == j || i + j == 4)
                A[i][j] = rand() % 10;
            else
                A[i][j] = (int)pow(i, j) - 2;
        }
}
void Printarr2(int A[5][5]) {
    for (int i = 0; i < 5; i++) {
        for (int j = 0; j < 5; j++)
            cout << setw(5) << A[i][j];
        cout << endl;
    }
}
long long Product(int A[5][5]) {
    long long p = 1;
    for (int i = 0; i < 5; i++)
        for (int j = 0; j < 5; j++)
            if (A[i][j] != 0 && A[i][j] % 2 != 0)
                p *= A[i][j];
    return p;
}
void Printarr1(int A[5][5], int B[10]) {
    for (int i = 0; i < 10; i++) B[i] = 0;
    for (int i = 0; i < 5; i++)
        for (int j = 0; j < 5; j++) {
            int onDiag = (i == j) || (i + j == 4);
            B[onDiag ? A[i][j] : 0] += onDiag;
        }
    for (int i = 9; i >= 0; i--)
        cout << B[i] << " ";
    cout << endl;
}
int Total(int N) {
    double s = 0;
    for (int x = 1; x <= N; x++)
        s += sqrt(x + 5.0) / x + pow(x + 2.0, 5);
    return (int)s;
}
void Countelements(int A[5][5]) {
    int even = 0, odd = 0, printed = 0;
    for (int i = 0; i < 5; i++)
        for (int j = 0; j < 5; j++)
            if (i > j) {
                int v = A[i][j];
                cout << v << " ";
                printed++;
                if (printed % 5 == 0) cout << endl;
                switch (v % 2) {
                case 0: even++; break;
                default: odd++; break;
                }
            }
    cout << "Even=" << even << endl;
    cout << "Odd=" << odd << endl;
}
int main() {
    // 202410001 Student Name
    srand(1);
    int A[5][5];
    Fill(A);
    cout << "Array A:" << endl;
    Printarr2(A);
    long long p = Product(A);
    cout << "Product=" << p << endl;
    int B[10];
    Printarr1(A, B);
    int N;
    cout << "Enter N: ";
    cin >> N;
    cout << "Total=" << Total(N) << endl;
    Countelements(A);
    return 0;
}`,
  explain: ["Fill يفحص القطرين أولًا فيضع فيهما أرقامًا عشوائية 0..9، وإلا يحسب pow(i,j)−2 (مثل i=0,j=1 تعطي −2).", "Printarr2 تستعمل setw(5) لمحاذاة الأعمدة.", "Product يضرب فقط ما هو فردي وغير صفري؛ الواحد هو العنصر المحايد.", "Printarr1: التعبير المنطقي onDiag يساوي 0 أو 1 فيُجمع في B[القيمة] دون if؛ الفهرس يُستبدل بـ0 عند الخلايا خارج القطرين حتى لا نقرأ خارج B، والإضافة 0 لا تغيّر شيئًا.", "Printarr1 تطبع من B[9] إلى B[0] لأن المطلوب معكوس. المجموع على القطرين 9 خلايا فالمركز يزيد عداده مرة واحدة.", "Total تجمع الجذر والقوى في double ثم تعيد int؛ عند N=5 يكون الناتج 28981.098... وتُطبع 28981.", "Countelements تطبع تحت القطر خمس قيم في السطر، وswitch على v%2 يعدّ الزوجي في الحالة 0 والباقي (بما فيه السالب الفردي) في default."],
  traps: ["إضافة B[A[i][j]] لكل الخلايا دون حصرها بالأقطار أو دون حماية الفهرس.", "إسقاط المركز مرتين في عدّ B.", "استعمال if داخل Printarr1 رغم منع السؤال.", "حاصل ضرب فارغ يساوي 0 بدل 1 إذا بدأ product=0.", "احتساب (x+2)^5 مرة واحدة خارج المجموع؛ نموذج الامتحان Total=28981 يثبت أنها داخل المجموع.", "المتسلسلة تبدأ من x=1 لا 0.", "عدّ السالب الفردي حتى في default؛ switch على v%2 يعطي −1 للسالب الفردي فلا يطابق case 1."],
 },
 p2: {
  title: "Final practice A: 4×4 وأربع خصائص", context: "اكتب برنامجًا كاملًا: املأ A[4][4] بحيث تكون الأقطار عشوائية 0..9 بـsrand(2) وبقية الخلايا i*j+1. اطبع A جدوليًا. اكتب ProductOdd يعيد حاصل ضرب العناصر الفردية غير الصفرية. اكتب عدّاد الأرقام على القطرين في B[10] ثم اطبعه معكوسًا. اكتب Total(N) = Σ من x=1 إلى N لـ(sqrt(x+3)/x + (x+1)^4) وأعد int. اطبع عناصر A تحت القطر الرئيسي ثلاثة في كل سطر ثم عدّ زوجيها وفرديها بـswitch. المدخل N=4.",
  inputs: ["N=4؛ والتعبئة بـsrand(2)."], outputs: ["Product = 1225؛ B معكوسة: 0 1 0 1 2 1 0 0 1 2؛ Total(4) = 982؛ تحت القطر: «1 1 4» ثم «0 4 7»؛ Even=3 وOdd=3."],
  constraints: ["قطرا 4×4 بلا تكرار فهارس", "B[10] بلا if/switch", "ProductOdd يتجاهل 0", "Total تجمع في double وتعيد int", "3 قيم في كل سطر تحت القطر"], libs: ["<iostream>", "<cmath>", "<cstdlib>", "<iomanip>"], stdin: "4",
  code: `#include <iostream>
#include <cmath>
#include <cstdlib>
#include <iomanip>
using namespace std;
void fillA(int A[4][4]){for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(i==j||i+j==3)A[i][j]=rand()%10;else A[i][j]=i*j+1;}
void printA(int A[4][4]){for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<setw(4)<<A[i][j];cout<<endl;}}
long long productOdd(int A[4][4]){long long p=1;for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(A[i][j]!=0&&A[i][j]%2!=0)p*=A[i][j];return p;}
void printDigits(int A[4][4],int B[10]){for(int k=0;k<10;k++)B[k]=0;for(int i=0;i<4;i++)for(int j=0;j<4;j++){int onDiag=(i==j)||(i+j==3);B[onDiag?A[i][j]:0]+=onDiag;}for(int k=9;k>=0;k--)cout<<B[k]<<" ";cout<<endl;}
int total(int N){double s=0;for(int x=1;x<=N;x++)s+=sqrt(x+3.0)/x+pow(x+1.0,4);return (int)s;}
void countBelow(int A[4][4]){int even=0,odd=0,k=0;for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(i>j){int v=A[i][j];cout<<v<<" ";k++;if(k%3==0)cout<<endl;switch(v%2){case 0:even++;break;default:odd++;break;}}if(k%3!=0)cout<<endl;cout<<"Even="<<even<<endl<<"Odd="<<odd<<endl;}
int main(){srand(2);int A[4][4];fillA(A);printA(A);cout<<"Product="<<productOdd(A)<<endl;int B[10];printDigits(A,B);int N;cin>>N;cout<<"Total="<<total(N)<<endl;countBelow(A);return 0;}`,
  hints: ["في 4×4 القطر الثانوي j=3−i، والمركز غير موجود فعدّ الخلايا الثمانية كلها في B.", "ProductOdd يضرب فقط فرديًا غير صفري.", "Total: اجمع الجذر والقوة الرابعة معًا ثم حوّل المجموع إلى int.", "تحت القطر i>j: 3+2+1=6 خلايا."],
 },
 p3: {
  title: "Final practice B: 5×5 حتمية 1..25", context: "املأ A[5][5] بـA[i][j]=i*5+j+1. اطبع A جدوليًا. اكتب دالة تجمع العناصر الفردية غير الصفرية في B[26] كعدّادات للقيم 0..25 على القطرين (بلا if/switch) واطبع B معكوسة. اكتب دالة Total(N) = Σ من x=1 إلى N لـ(sqrt(x+6)/(x+1) + (x+3)^3) تعيد int. اطبع عناصر A فوق القطر الثانوي أربعة في كل سطر ثم عدّ زوجيها وفرديها بـswitch. المدخل N=3.",
  inputs: ["N=3؛ A حتمية 1..25."], outputs: ["B[25..0] معكوسة تبدأ 1 0 0 0 1 …؛ Total(3) = 408؛ فوق القطر الثانوي: «1 2 3 4» ثم «6 7 8 11» ثم «12 16»؛ Even=6 وOdd=4."],
  constraints: ["B[26] للقيم 0..25", "onDiag للقطرين", "Total تعيد int", "فوق القطر الثانوي i+j<4", "4 قيم في السطر ثم سطر جديد عند الحاجة"], libs: ["<iostream>", "<cmath>", "<iomanip>"], stdin: "3",
  code: `#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;
void fillA(int A[5][5]){for(int i=0;i<5;i++)for(int j=0;j<5;j++)A[i][j]=i*5+j+1;}
void printA(int A[5][5]){for(int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<setw(4)<<A[i][j];cout<<endl;}}
void printDigits(int A[5][5],int B[26]){for(int k=0;k<26;k++)B[k]=0;for(int i=0;i<5;i++)for(int j=0;j<5;j++){int onDiag=(i==j)||(i+j==4);B[onDiag?A[i][j]:0]+=onDiag;}for(int k=25;k>=0;k--)cout<<B[k]<<" ";cout<<endl;}
int total(int N){double s=0;for(int x=1;x<=N;x++)s+=sqrt(x+6.0)/(x+1)+pow(x+3.0,3);return (int)s;}
void countAboveSecondary(int A[5][5]){int even=0,odd=0,k=0;for(int i=0;i<5;i++)for(int j=0;j<5;j++)if(i+j<4){int v=A[i][j];cout<<v<<" ";k++;if(k%4==0)cout<<endl;switch(v%2){case 0:even++;break;default:odd++;break;}}if(k%4!=0)cout<<endl;cout<<"Even="<<even<<endl<<"Odd="<<odd<<endl;}
int main(){int A[5][5];fillA(A);printA(A);int B[26];printDigits(A,B);int N;cin>>N;cout<<"Total="<<total(N)<<endl;countAboveSecondary(A);return 0;}`,
 },
},
];


