export const testbank3Ideas = [
{
 id: "testbank-p10-diagonals", num: "٦٣", title: "Testbank ص10: أقطار 5×5 في Y[9] بست دوال", lab: "Testbank.pdf — ص10 (Lab12 مصفوفات ثنائية + دوال)", difficulty: "صعب",
 summary: "تعبئة X[5][5] عشوائيًا 10..99، طباعتها جدوليًا، جمع القطرين في Y[9] بالترتيب الصفي مع حساب المركز مرة واحدة، ثم متوسط الزوجي وعدّ ما تحت القطر الرئيسي.",
 p1: {
  title: "أقطار X في Y ومتوسط الزوجي وعدّ ما تحت القطر", source: "Testbank.pdf — صفحة 10 (صورة عرض مصوّرة)",
  original: "Write a C program as follows:\n• Define 2d integer array X of 5 rows and 5 columns.\n• Define 1d array Y of 9 integer elements.\n• Write fillArrayX function that receives array X from main and fill array with random numbers between 10 and 99.\n• Write the fillArrayY function that receives array X and Y from main and store the elements in main diagonal and secondary diagonal in array X to array Y and print array Y.\n• Write printArrayX function that receives array X from main and print Array X in tabular form.\n• Write averArrayX function that receives array X from main and return the average of even elements.\n• Write counta function that receives array X from main and return the count of elements that lies below main diagonal.",
  inputs: ["لا إدخال؛ X عشوائية 10..99 ببذرة srand(1) لتكرار الناتج."],
  outputs: ["Y: 51 99 58 62 71 35 67 91 32، ثم متوسط الزوجي = 52.1667، وعدد العناصر تحت القطر = 10."],
  constraints: ["X[5][5] وY[9] في main.", "العنصر ينتمي إذا i==j أو i+j==4؛ لا تخزّن (2,2) مرتين.", "الترتيب الصفي يحفظ القيم تسعة في Y.", "averArrayX ترجع double لمتوسط الزوجي.", "counta تعدّ i>j."],
  libs: ["<iostream>", "<cstdlib>"], stdin: "",
  code: `#include <iostream>
#include <cstdlib>
using namespace std;
void fillArrayX(int X[5][5]) {
    for (int i = 0; i < 5; i++)
        for (int j = 0; j < 5; j++)
            X[i][j] = rand() % 90 + 10;
}
void printArrayX(int X[5][5]) {
    for (int i = 0; i < 5; i++) {
        for (int j = 0; j < 5; j++)
            cout << X[i][j] << "\t";
        cout << endl;
    }
}
void fillArrayY(int X[5][5], int Y[9]) {
    int k = 0;
    for (int i = 0; i < 5; i++)
        for (int j = 0; j < 5; j++)
            if (i == j || i + j == 4)
                Y[k++] = X[i][j];
    cout << "Y: ";
    for (int i = 0; i < 9; i++)
        cout << Y[i] << " ";
    cout << endl;
}
double averArrayX(int X[5][5]) {
    double sum = 0; int count = 0;
    for (int i = 0; i < 5; i++)
        for (int j = 0; j < 5; j++)
            if (X[i][j] % 2 == 0) { sum += X[i][j]; count++; }
    return count == 0 ? 0 : sum / count;
}
int counta(int X[5][5]) {
    int count = 0;
    for (int i = 0; i < 5; i++)
        for (int j = 0; j < 5; j++)
            if (i > j) count++;
    return count;
}
int main() {
    srand(1);
    int X[5][5], Y[9];
    fillArrayX(X);
    printArrayX(X);
    fillArrayY(X, Y);
    cout << "Average of even elements = " << averArrayX(X) << endl;
    cout << "Count below main diagonal = " << counta(X) << endl;
    return 0;
}`,
  explain: ["شروط القطرين i==j و i+j==4 تتقاطع في المركز (2,2) مرة واحدة، فمجموع الخلايا 5+5−1=9 وهو حجم Y.", "المرور بترتيب الصفوف يعطي: (0,0) و(0,4) و(1,1) و(1,3) و(2,2) و(3,1) و(3,3) و(4,0) و(4,4).", "متوسط الزوجي يجمع قيم X الفردية ثم يقسم على عددها.", "تحت القطر الرئيسي i>j: 4+3+2+1 = 10 خلايا."],
  traps: ["تخزين المركز مرتين فيصبح 10 قيم وتتجاوز Y حجمها.", "نسيان k++ بعد الإسناد فتتكرر نفس الخانة.", "قسمة صحيحة sum/count إن كان sum int؛ استعمل double.", "عدّ i>=j فيدخل القطر ضمن «تحت القطر»."],
 },
 p2: {
  title: "فوق القطر في Z[6]: مصفوفة 4×4", context: "عرّف X[4][4] وZ[6]. املأ X بأعداد عشوائية 1..30 (srand(3)) واطبعها جدوليًا. خزّن في Z العناصر الواقعة فوق القطر الرئيسي بترتيب الصفوف واطبعها (6 قيم). اكتب دالة تُرجع متوسط العناصر الفردية في X ودالة تعدّ العناصر تحت القطر الرئيسي. اطبع النتيجتين من main.",
  inputs: ["لا إدخال؛ srand(3) واملأ 1..30."], outputs: ["Z: 27 25 2 3 14 4، ثم متوسط الفردي = 17.8571، وعدّ ما تحت القطر = 6."],
  constraints: ["j>i للعناصر فوق القطر", "Z من 6 عناصر", "متوسط الفردي double", "عدّ i>j"], libs: ["<iostream>", "<cstdlib>"], stdin: "",
  code: `#include <iostream>
#include <cstdlib>
using namespace std;
void fillX(int X[4][4]){for(int i=0;i<4;i++)for(int j=0;j<4;j++)X[i][j]=rand()%30+1;}
void printX(int X[4][4]){for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<X[i][j]<<"\\t";cout<<endl;}}
void fillZ(int X[4][4],int Z[6]){int k=0;for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(j>i)Z[k++]=X[i][j];cout<<"Z: ";for(int i=0;i<6;i++)cout<<Z[i]<<" ";cout<<endl;}
double averOdd(int X[4][4]){double s=0;int c=0;for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(X[i][j]%2!=0){s+=X[i][j];c++;}return c==0?0:s/c;}
int counta(int X[4][4]){int c=0;for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(i>j)c++;return c;}
int main(){srand(3);int X[4][4],Z[6];fillX(X);printX(X);fillZ(X,Z);cout<<"Average of odd elements = "<<averOdd(X)<<endl;cout<<"Count below main diagonal = "<<counta(X)<<endl;return 0;}`,
  hints: ["j>i تعني الصف 0: الأعمدة 1 و2 و3، ثم الصف 1: 2 و3، ثم الصف 2: 3.", "استعمل k يبدأ من 0 عند التخزين في Z.", "عدد الخلايا تحت القطر في 4×4 هو 3+2+1=6."],
 },
 p3: {
  title: "X حتمية 1..25: أقطار ومتوسط مضاعفات 3", context: "عرّف X[5][5] بقيمة X[i][j]=i*5+j+1 وY[9]. املأ Y بعناصر القطرين بالترتيب الصفي (المركز مرة واحدة). اطبع X جدوليًا وY. اكتب دالة تُرجع متوسط العناصر التي تقبل القسمة على 3، وأخرى تعدّ العناصر الواقعة فوق القطر الثانوي (i+j<4). اطبع النتيجتين من main.",
  inputs: ["لا إدخال؛ X قيمها 1..25."], outputs: ["Y: 1 5 7 9 13 17 19 21 25، ثم متوسط مضاعفات 3 = 13.5 وعدد ما فوق القطر الثانوي = 10."],
  constraints: ["X[i][j]=i*5+j+1", "القطران i==j وi+j==4", "المتوسط double", "فوق الثانوي i+j<4"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void fillX(int X[5][5]){for(int i=0;i<5;i++)for(int j=0;j<5;j++)X[i][j]=i*5+j+1;}
void printX(int X[5][5]){for(int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<X[i][j]<<"\\t";cout<<endl;}}
void fillY(int X[5][5],int Y[9]){int k=0;for(int i=0;i<5;i++)for(int j=0;j<5;j++)if(i==j||i+j==4)Y[k++]=X[i][j];cout<<"Y: ";for(int i=0;i<9;i++)cout<<Y[i]<<" ";cout<<endl;}
double averDiv3(int X[5][5]){double s=0;int c=0;for(int i=0;i<5;i++)for(int j=0;j<5;j++)if(X[i][j]%3==0){s+=X[i][j];c++;}return c==0?0:s/c;}
int aboveSecond(int X[5][5]){int c=0;for(int i=0;i<5;i++)for(int j=0;j<5;j++)if(i+j<4)c++;return c;}
int main(){int X[5][5],Y[9];fillX(X);printX(X);fillY(X,Y);cout<<"Average of multiples of 3 = "<<averDiv3(X)<<endl;cout<<"Count above secondary diagonal = "<<aboveSecond(X)<<endl;return 0;}`,
 },
},
];

