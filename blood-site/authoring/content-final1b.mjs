export const final1bIdeas = [
{
 id: "final1-fillc", num: "٤٥", title: "Fillc: قالب حروف 8×8", lab: "امتحان فاينل 1 القديم — Q2 (Lab12 مصفوفات)", difficulty: "صعب",
 summary: "دالة تملأ 8×8 بقواعد متداخلة: A على القطر، X على الثانوي، ثم B/C/Y/Z للحدود، و% تحت القطر و& فوقه.",
 p1: {
  title: "Fillc لمصفوفة الحروف", source: "أمتحان فاينل 1.pdf — السؤال Q2",
  original: "Q2) Write a function Fillc that receives a 2D array [8,8] of characters from main as a parameter, then fill it as a following: (using nested for) (12 Marks)\nA B B B B B B X\nC A & & & & X Y\nC % A & & X & Y\nC % % A X & & Y\nC % % X A & & Y\nC % X % % A & Y\nC X % % % % A Y\nX Z Z Z Z Z Z A",
  inputs: ["لا إدخال."], outputs: ["تملأ الدالة المصفوفة بالقالب؛ يطبع main المصفوفة للتوضيح."],
  constraints: ["الدالة void تستقبل char[8][8].", "الترتيب مهم: A ثم X ثم الحدود B/C/Y/Z ثم % تحت القطر ثم &.", "حلقتان متداخلتان."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Fillc(char A[8][8]) {
    for (int i=0;i<8;i++) for (int j=0;j<8;j++) {
        if (i == j) A[i][j] = 'A';
        else if (i + j == 7) A[i][j] = 'X';
        else if (i == 0) A[i][j] = 'B';
        else if (j == 0) A[i][j] = 'C';
        else if (j == 7) A[i][j] = 'Y';
        else if (i == 7) A[i][j] = 'Z';
        else if (j < i) A[i][j] = '%';
        else A[i][j] = '&';
    }
}
int main() {
    char A[8][8]; Fillc(A);
    for (int i=0;i<8;i++){for(int j=0;j<8;j++)cout<<A[i][j]<<" ";cout<<endl;}
    return 0;
}`,
  explain: ["القطران أولًا لأنهما يغلبان الحدود: A حيث i==j وX حيث i+j==7.", "ثم حدود الصف الأول B والعمود الأول C والعمود الأخير Y والصف الأخير Z.", "ما بقي داخل الحدود: تحت القطر j<i الحرف %، وفوقه &."],
  traps: ["فحص الحدود قبل القطر فتضيع A/X في الزوايا.", "قلب j<i.", "نسيان فراغ التنسيق في الطباعة."],
 },
 p2: {
  title: "FillBorder: إطار # وداخل .", context: "اكتب دالة void FillBorder(char A[5][5]) تضع # على الإطار و. في الداخل. اطبع المصفوفة من main.", inputs: [], outputs: ["5×5 إطار # وداخل نقاط."], constraints: ["void", "char[5][5]", "الإطار i==0||i==4||j==0||j==4"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void FillBorder(char A[5][5]){ for(int i=0;i<5;i++)for(int j=0;j<5;j++)A[i][j]=(i==0||i==4||j==0||j==4)?'#':'.'; }
int main(){ char A[5][5]; FillBorder(A); for(int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
  hints: ["الإطار أربعة شروط بـ ||.", "الداخل نقطة.", "استعمل char لا string."],
 },
 p3: {
  title: "Checker: رقعة شطرنج 4×4", context: "اكتب دالة void Checker(char A[4][4]) تضع 'A' إذا كان (i+j) زوجيًا و'B' إذا فرديًا. اطبع المصفوفة.", inputs: [], outputs: ["4×4 متناوبة A وB."], constraints: ["void", "الشرط (i+j)%2==0", "char[4][4]"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Checker(char A[4][4]){ for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=((i+j)%2==0)?'A':'B'; }
int main(){ char A[4][4]; Checker(A); for(int i=0;i<4;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} return 0; }`,
 },
},
{
 id: "final1-printc", num: "٤٦", title: "Printc: طباعة مصفوفة char جدوليًا", lab: "امتحان فاينل 1 القديم — Q3 (Lab12 مصفوفات)", difficulty: "سهل",
 summary: "دالة void تستقبل char[8][8] وتطبع كل صف بحلقة داخلية ثم endl.",
 p1: {
  title: "Printc للمصفوفة 8×8", source: "أمتحان فاينل 1.pdf — السؤال Q3",
  original: "Q3) Write a function Printc that receives a 2D array [8,8] of characters from main as a parameter, then print the array in table form: (using nested for) (5 Marks)",
  inputs: ["مصفوفة char من 8×8 مولّدة في main بالحرف 'A'+(i*8+j)%26."], outputs: ["اطبع ثمانية أسطر، كل سطر ثمانية حروف مفصولة بمسافة."],
  constraints: ["الدالة void تستقبل char[8][8].", "حلقتان متداخلتان.", "مسافة بين الحروف."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Printc(char A[8][8]) {
    for (int i=0;i<8;i++){for(int j=0;j<8;j++)cout<<A[i][j]<<" ";cout<<endl;}
}
int main() {
    char A[8][8]; for(int i=0;i<8;i++)for(int j=0;j<8;j++)A[i][j]='A'+(i*8+j)%26;
    Printc(A);
    return 0;
}`,
  explain: ["نوع العناصر char فيُطبع الحرف نفسه لا رقمه.", "بعد كل صف ثمانية حروف نطبع endl.", "توليد الحروف في main للتوضيح فقط؛ Printc لا يهتم بكيفية التعبئة."],
  traps: ["cout بدون مسافة فتلتصق الحروف.", "طباعة كل شيء في سطر.", "نسيان نوع char في التحويل الرقمي."],
 },
 p2: {
  title: "PrintChars لمصفوفة 3×4", context: "اكتب دالة PrintChars(char A[3][4]) تطبع 3 صفوف، حروف كل صف مفصولة بمسافة، وقيمها 'A'..'L' بالترتيب.", inputs: [], outputs: ["A B C D / E F G H / I J K L."], constraints: ["void", "char[3][4]", "مسافة بين الحروف"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void PrintChars(char A[3][4]){ for(int i=0;i<3;i++){for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;} }
int main(){ char A[3][4]; for(int i=0;i<3;i++)for(int j=0;j<4;j++)A[i][j]='A'+i*4+j; PrintChars(A); return 0; }`,
  hints: ["'A'+0 = A و'B' = 'A'+1.", "4 أعمدة لكل صف.", "اطبع endl بعد الحلقة الداخلية."],
 },
 p3: {
  title: "Printc بالجدولة", context: "اكتب دالة Printc(char A[2][3]) تطبع كل حرف متبوعًا بجدولة \\t ثم سطرًا جديدًا بعد كل صف. المصفوفة X Y Z / A B C.", inputs: [], outputs: ["X\\tY\\tZ\\t ثم A\\tB\\tC\\t."], constraints: ["void", "استعمل \\t لا المسافة"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Printc(char A[2][3]){ for(int i=0;i<2;i++){for(int j=0;j<3;j++)cout<<A[i][j]<<"\\t";cout<<endl;} }
int main(){ char A[2][3]={{'X','Y','Z'},{'A','B','C'}}; Printc(A); return 0; }`,
 },
},
];
