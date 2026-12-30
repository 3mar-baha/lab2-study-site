export const testbank7Ideas = [
{
 id: "testbank-p14-final", num: "٦٧", title: "Testbank ص14 النهائي Form 2: مصفوفة double 6×6 وحدودها", lab: "Testbank.pdf — ص14 (نهائي 2022/2023 نموذج 2)", difficulty: "صعب جدًا",
 summary: "تعبئة حدود 6×6 من −3.5 بخطوة 0.5 بالمرور الصفي، وداخلها sqrt(i+j)/(i·j)+(i+j)²، ثم طباعة، مجموع غير الصحيحة، إشارات فوق القطر في Y[15]، حاصل ضرب N عشوائي فردي، وعدّ P/N/Z بـswitch.",
 p1: {
  title: "Final Form 2: Input/Show/Sum/Printsign/Product/Printcount/main", source: "Testbank.pdf — صفحة 14 (صورة ورقة الامتحان مع Sample Output)",
  original: "Create project (CFinalExam).\nQ1) Write a function Input that receives a 2D array [6 rows, 6 columns] of doubles from main and fills it: 1. The boundaries of the array start with -3.5 and increment by 0.5 for every element. 2. The rest: Array[i][j] = sqrt(i+j)/(i*j) + (i+j)^2. (Hint: use math function library.)\nQ2) Show receives a 2D array [6][6] of doubles and prints it in tabular form.\nQ3) Sum receives a 2D array [6][6] of doubles and returns the sum of elements with a fractional part not equal to zero.\nQ4) Printsign receives a 2D array [6][6] of doubles and a 1D array [15] of characters; checks elements above the main diagonal and stores P if positive, N if negative, Z if zero, then prints the 1D array every five elements in a line.\nQ5) Product receives an integer N, generates N random numbers between -39 and -9, returns the product of odd generated numbers.\nQ6) Printcount receives a 1D array [15] of characters and prints the count of P's, N's and Z's using switch statement.\nQ7) main: print university ID and name; declare 6×6 array X of doubles; call Input(X); Show(X); Sum(X); declare Y[15] characters; Printsign(X,Y); define N and read it; call Product(N); Printcount(Y).",
  inputs: ["N=5 لحاصل الضرب العشوائي؛ srand(1) لتكرار الناتج."],
  outputs: ["X يطابق نموذج الامتحان (صفّه الأول −3.5 −3 −2.5 −2 −1.5 −1)؛ sum=458.345؛ Y: N N N N N / P P P Z P / P P P P P؛ Product=185861 ببذرة srand(1) (النموذج المطبوع يظهر 189 ببذرة مختلفة)؛ P=9 N=5 Z=1."],
  constraints: ["الحدود i==0||i==5||j==0||j==5 وتُملأ بترتيب الصفوف.", "v يبدأ −3.5 ويزيد 0.5 لكل خلية حدودية فقط.", "الداخل i,j من 1 إلى 4 فقط فلا قسمة على صفر.", "Sum تجمع ما ليس له جزء صحيح (A != (int)A).", "فوق القطر j>i وعدده 15؛ خمسة أحرف في السطر.", "Product من −39 إلى −9: rand()%31−39.", "Printcount بـswitch على الحرف."],
  libs: ["<iostream>", "<cmath>", "<cstdlib>", "<iomanip>"], stdin: "5",
  code: `#include <iostream>
#include <cmath>
#include <cstdlib>
#include <iomanip>
using namespace std;
void Input(double A[6][6]) {
    double v = -3.5;
    for (int i = 0; i < 6; i++)
        for (int j = 0; j < 6; j++) {
            if (i == 0 || i == 5 || j == 0 || j == 5) {
                A[i][j] = v;
                v += 0.5;
            } else {
                A[i][j] = sqrt(i + j) / (i * j) + (i + j) * (i + j);
            }
        }
}
void Show(double A[6][6]) {
    for (int i = 0; i < 6; i++) {
        for (int j = 0; j < 6; j++)
            cout << setw(10) << A[i][j];
        cout << endl;
    }
}
double Sum(double A[6][6]) {
    double s = 0;
    for (int i = 0; i < 6; i++)
        for (int j = 0; j < 6; j++)
            if (A[i][j] != (int)A[i][j])
                s += A[i][j];
    return s;
}
void Printsign(double A[6][6], char Y[15]) {
    int k = 0;
    for (int i = 0; i < 6; i++)
        for (int j = 0; j < 6; j++)
            if (j > i) {
                if (A[i][j] > 0) Y[k++] = 'P';
                else if (A[i][j] < 0) Y[k++] = 'N';
                else Y[k++] = 'Z';
            }
    for (int i = 0; i < 15; i++) {
        cout << Y[i] << " ";
        if ((i + 1) % 5 == 0) cout << endl;
    }
}
long long Product(int N) {
    long long p = 1;
    for (int i = 0; i < N; i++) {
        int v = rand() % 31 - 39;
        if (v % 2 != 0) p *= v;
    }
    return p;
}
void Printcount(char Y[15]) {
    int p = 0, n = 0, z = 0;
    for (int i = 0; i < 15; i++) {
        switch (Y[i]) {
        case 'P': p++; break;
        case 'N': n++; break;
        case 'Z': z++; break;
        }
    }
    cout << "P=" << p << endl;
    cout << "N=" << n << endl;
    cout << "Z=" << z << endl;
}
int main() {
    // 2200901000 Name
    srand(1);
    double X[6][6];
    Input(X);
    Show(X);
    cout << "sum=" << Sum(X) << endl;
    char Y[15];
    Printsign(X, Y);
    int N;
    cout << "Enter n as integer: ";
    cin >> N;
    cout << "Product=" << Product(N) << endl;
    Printcount(Y);
    return 0;
}`,
  explain: ["Input تفحص الحدود أثناء المرور الصفي: الصف الأول ست قيم −3.5..−1، ثم في الصف الثاني الحدّان −0.5 و0، وهكذا حتى 6 في الزاوية.", "لأن v لا يزيد إلا على الخلايا الحدودية فالترتيب يطابق نموذج الامتحان.", "Show تستعمل setw(10) دون fixed فتُطبع القيم الافتراضية (5.41421، 9.86603، 16.6667...).", "Sum تقارن القيمة بجزئها الصحيح: كل ما يخالف ذلك (مثل −3.5 و5.41421) يُجمع، فالناتج 458.345.", "فوق القطر 15 خلية: صف 0 خمس قيم سالبة N، ثم الصف 1 القيم 9.86603 و16.6667 و25.559 و0 (P P P Z)، ثم خمس قيم موجبة P.", "Product يكافأ الفردي فقط؛ السالب الفردي v%2 يساوي −1 وهو !=0 فيُضرب.", "Printcount يجمع عدّادات P وN وZ بـswitch من Y."],
  traps: ["زيادة v لكل خلية داخلية فيختل ترتيب الحدود.", "بدء v من 0 أو سالب آخر، أو كتابة v+=0.5 خارج if.", "قسمة sqrt(i+j)/(i*j) لقيم حافة فيها i أو j صفر ولو كانت الحدود لا تمر بالصيغة.", "احتساب العناصر الصحيحة في Sum مثل −3 و0 و1 و4.", "أخذ العناصر تحت القطر بدل فوقه، أو قسمة الطباعة إلى سطر واحد.", "عبور N سالب إلى %2 ينتج −1؛ الشرط v%2!=0 صحيح لذلك.", "في Product منتج فارغ يجب أن يبدأ من 1 لا 0."],
 },
 p2: {
  title: "Final practice A: حدود 4×4 وY[6]", context: "اكتب برنامجًا كاملًا: املأ A[4][4] مزدوجة؛ حدودها بالمرور الصفي تبدأ −2.0 بخطوة 0.5، وداخلها sqrt(i+j)/(i*j)+(i+j). اطبعها جدوليًا. اجمع العناصر التي ليس لها جزء صحيح. املأ Y[6] من العناصر فوق القطر: P للموجب وN للسالب وZ للصفر، واطبع ثلاثة أحرف في كل سطر. عرّف ProductK(N) يعيد حاصل ضرب N عددًا عشوائيًا فرديًا بين −19 و−5 (srand(4))، ثم اقرأ N=4 واطبع Product وعدّ P/N/Z بـswitch.",
  inputs: ["N=4؛ srand(4)."], outputs: ["sum=21.6463؛ Y: N N N / P P P؛ Product=-13 ببذرة srand(4)؛ P=3 N=3 Z=0."],
  constraints: ["حدود 4×4 تُملأ بالمرور الصفي", "الداخل i,j من 1 إلى 2", "فوق القطر j>i", "3 أحرف في السطر", "Product بين −19 و−5"], libs: ["<iostream>", "<cmath>", "<cstdlib>", "<iomanip>"], stdin: "4",
  code: `#include <iostream>
#include <cmath>
#include <cstdlib>
#include <iomanip>
using namespace std;
void Input(double A[4][4]){double v=-2.0;for(int i=0;i<4;i++)for(int j=0;j<4;j++){if(i==0||i==3||j==0||j==3){A[i][j]=v;v+=0.5;}else A[i][j]=sqrt(i+j)/(i*j)+(i+j);}}
void Show(double A[4][4]){for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<setw(10)<<A[i][j];cout<<endl;}}
double Sum(double A[4][4]){double s=0;for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(A[i][j]!=(int)A[i][j])s+=A[i][j];return s;}
void Printsign(double A[4][4],char Y[6]){int k=0;for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(j>i){Y[k++]=A[i][j]>0?'P':(A[i][j]<0?'N':'Z');}for(int i=0;i<6;i++){cout<<Y[i]<<" ";if((i+1)%3==0)cout<<endl;}}
long long ProductK(int N){long long p=1;for(int i=0;i<N;i++){int v=rand()%15-19;if(v%2!=0)p*=v;}return p;}
void Printcount(char Y[6]){int p=0,n=0,z=0;for(int i=0;i<6;i++){switch(Y[i]){case 'P':p++;break;case 'N':n++;break;case 'Z':z++;break;}}cout<<"P="<<p<<endl<<"N="<<n<<endl<<"Z="<<z<<endl;}
int main(){srand(4);double A[4][4];Input(A);Show(A);cout<<"sum="<<Sum(A)<<endl;char Y[6];Printsign(A,Y);int N;cin>>N;cout<<"Product="<<ProductK(N)<<endl;Printcount(Y);return 0;}`,
  hints: ["حدود 4×4: الصف الأول أربع قيم −2..−0.5 ثم الحدّان الجانبيان للصفين 1 و2 ثم الصف الأخير.", "فوق القطر 6 خلايا في 4×4: (0,1..3) و(1,2..3) و(2,3).", "ProductK: rand()%15 يعطي 0..14 ثم اطرح 19."],
 },
 p3: {
  title: "Final practice B: حدود 5×5 وY[10]", context: "املأ A[5][5] مزدوجة؛ حدودها تبدأ −1.5 بخطوة 0.5 بالمرور الصفي، وداخلها sqrt(i+j+1)/(i+j)+(i+j)^2. اطبعها جدوليًا واجمع غير الصحيحة. املأ Y[10] بإشارات العناصر فوق القطر (P/N/Z) واطبع خمسة أحرف في السطر. عرّف ProductM(N) لحاصل ضرب فردي N عددًا عشوائيًا بين −29 و−7 (srand(7))؛ اقرأ N=5 ثم اطبع Product وعدّ P/N/Z بـswitch.",
  inputs: ["N=5؛ srand(7)."], outputs: ["sum=177.297؛ Y: N N Z P P / P P P P P؛ Product=459 ببذرة srand(7)؛ P=7 N=2 Z=1."],
  constraints: ["حدود 5×5 بالمرور الصفي", "الداخل i,j من 1 إلى 3", "فوق القطر j>i عشرة عناصر", "5 أحرف في السطر", "Product بين −29 و−7"], libs: ["<iostream>", "<cmath>", "<cstdlib>", "<iomanip>"], stdin: "5",
  code: `#include <iostream>
#include <cmath>
#include <cstdlib>
#include <iomanip>
using namespace std;
void Input(double A[5][5]){double v=-1.5;for(int i=0;i<5;i++)for(int j=0;j<5;j++){if(i==0||i==4||j==0||j==4){A[i][j]=v;v+=0.5;}else A[i][j]=sqrt(i+j+1)/(i+j)+(i+j)*(i+j);}}
void Show(double A[5][5]){for(int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<setw(10)<<A[i][j];cout<<endl;}}
double Sum(double A[5][5]){double s=0;for(int i=0;i<5;i++)for(int j=0;j<5;j++)if(A[i][j]!=(int)A[i][j])s+=A[i][j];return s;}
void Printsign(double A[5][5],char Y[10]){int k=0;for(int i=0;i<5;i++)for(int j=0;j<5;j++)if(j>i){Y[k++]=A[i][j]>0?'P':(A[i][j]<0?'N':'Z');}for(int i=0;i<10;i++){cout<<Y[i]<<" ";if((i+1)%5==0)cout<<endl;}}
long long ProductM(int N){long long p=1;for(int i=0;i<N;i++){int v=rand()%23-29;if(v%2!=0)p*=v;}return p;}
int main(){srand(7);double A[5][5];Input(A);Show(A);cout<<"sum="<<Sum(A)<<endl;char Y[10];Printsign(A,Y);int N;cin>>N;cout<<"Product="<<ProductM(N)<<endl;int p=0,n=0,z=0;for(int i=0;i<10;i++){switch(Y[i]){case 'P':p++;break;case 'N':n++;break;case 'Z':z++;break;}}cout<<"P="<<p<<endl<<"N="<<n<<endl<<"Z="<<z<<endl;return 0;}`,
 },
},
];

