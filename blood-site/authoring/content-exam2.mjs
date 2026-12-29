export const exam2Ideas = [
{
 id: "exam2-fill", num: "٥٠", title: "Fill: قالب 8×8 بحرف Z والإطار", lab: "امتحان 2 القديم — Q1 (Lab12 مصفوفات)", difficulty: "صعب",
 summary: "Z للصفين الأول والأخير والقطر الثانوي، X للقطر الرئيسي، * فوق القطر و# تحته.",
 p1: {
  title: "Fill لمصفوفة الحروف 8×8", source: "امتحان 2.pdf — السؤال Q1",
  original: "Q1) Write a function Fill that receives a 2D array [8,8] of characters from main as a parameter, then fill it as a following: (using nested for) (12 Marks)\nZ Z Z Z Z Z Z Z\n# X * * * * Z *\n# # X * * Z * *\n# # # X Z * * *\n# # # Z X * * *\n# # Z # # X * *\n# Z # # # # X *\nZ Z Z Z Z Z Z Z",
  inputs: ["لا إدخال."], outputs: ["تملأ الدالة المصفوفة؛ يطبع main المصفوفة للتوضيح."],
  constraints: ["void char[8][8]", "Z للصف 0 والصف 7 والقطر i+j==7 أولًا.", "ثم X للقطر i==j، فوقه * وتَحته #."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Fill(char A[8][8]) {
    for(int i=0;i<8;i++)for(int j=0;j<8;j++){
        if(i==0||i==7||i+j==7)A[i][j]='Z';
        else if(i==j)A[i][j]='X';
        else if(j>i)A[i][j]='*';
        else A[i][j]='#';
    }
}
int main(){char A[8][8];Fill(A);for(int i=0;i<8;i++){for(int j=0;j<8;j++)cout<<A[i][j]<<" ";cout<<endl;}return 0;}`,
  explain: ["قاعدة Z تشمل الصف الأول والأخير والقطر الثانوي i+j==7.", "بعد استبعاد Z، يكون القطر الرئيسي X.", "ما فوق القطر j>i نجمة، وما تحته j<i شباك #."],
  traps: ["فحص X قبل Z فتختفي Z من مواضع القطر الثانوي.", "قلب j>i وj<i.", "نسيان الصف الأخير كله Z."],
 },
 p2: {
  title: "Diamond: معين حرفي 5×5", context: "املأ 5×5 بـ O إذا كان |i−2|+|j−2|<=2 وإلا فاصلة منقوطة ;. اطبع المصفوفة.", inputs: [], outputs: ["معين من O داخل ;."], constraints: ["void char[5][5]", "الشرط |i−2|+|j−2|<=2", "استعمل abs"], libs: ["<iostream>", "<cstdlib>"], stdin: "",
  code: `#include <iostream>
#include <cstdlib>
using namespace std;
void Diamond(char A[5][5]){for(int i=0;i<5;i++)for(int j=0;j<5;j++)A[i][j]=(abs(i-2)+abs(j-2)<=2)?'O':';';}
int main(){char A[5][5];Diamond(A);for(int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<A[i][j]<<" ";cout<<endl;}return 0;}`,
  hints: ["مركز المعين (2,2).", "الشرط |i−2|+|j−2|<=2.", "الخلايا الأربع الزوايا خارج المعين."],
 },
 p3: {
  title: "Edges: إطار بنجمة وداخل نقطة", context: "املأ 5×5 بـ * على الحواف و. في الداخل، واطبع المصفوفة.", inputs: [], outputs: ["إطار * وداخل ."], constraints: ["void char[5][5]", "الحواف i==0||i==4||j==0||j==4"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Edges(char A[5][5]){for(int i=0;i<5;i++)for(int j=0;j<5;j++)A[i][j]=(i==0||i==4||j==0||j==4)?'*':'.';}
int main(){char A[5][5];Edges(A);for(int i=0;i<5;i++){for(int j=0;j<5;j++)cout<<A[i][j]<<" ";cout<<endl;}return 0;}`,
 },
},
{
 id: "exam2-showcount", num: "٥١", title: "ShowCount: عدّ الحروف بـswitch", lab: "امتحان 2 القديم — Q4 (Lab12 مصفوفات)", difficulty: "متوسط",
 summary: "عدّ X وZ و* و# في مصفوفة exam2-fill باستعمال switch ثم طباعة كل عدد.",
 p1: {
  title: "ShowCount بـswitch", source: "امتحان 2.pdf — السؤال Q4",
  original: "Q4) Write a function ShowCount that receives a 2D array [8,8] type characters from main as a parameter, then print the Count of { X, Z, *, #} (use swit) (6 Marks)",
  inputs: ["مصفوفة char[8][8] المولّدة بـFill من Q1."], outputs: ["تطبع X ثم Z ثم # ثم * مع العدد."],
  constraints: ["الدالة void.", "استعمل switch على A[i][j].", "break بعد كل حالة."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Fill(char A[8][8]){for(int i=0;i<8;i++)for(int j=0;j<8;j++){if(i==0||i==7||i+j==7)A[i][j]='Z';else if(i==j)A[i][j]='X';else if(j>i)A[i][j]='*';else A[i][j]='#';}}
void ShowCount(char A[8][8]){
    int cX=0,cZ=0,cS=0,cH=0;
    for(int i=0;i<8;i++)for(int j=0;j<8;j++){
        switch(A[i][j]){
            case 'X': cX++; break;
            case 'Z': cZ++; break;
            case '*': cS++; break;
            case '#': cH++; break;
        }
    }
    cout<<"X = "<<cX<<endl<<"Z = "<<cZ<<endl<<"# = "<<cH<<endl<<"* = "<<cS<<endl;
}
int main(){char A[8][8];Fill(A);ShowCount(A);return 0;}`,
  explain: ["نولّد القالب بـFill ثم نمر على كل خلية.", "switch يزيد عدّاد الحرف المطابق فقط؛ الرموز الأخرى لا تُحسب.", "break يمنع الانتقال إلى الحالات التالية؛ نطبع النتائج الأربع بعد الحلقات."],
  traps: ["نسيان break فتزداد عدادات خاطئة.", "عدّ الحروف التي ليست ضمن المجموعة.", "طباعة العدادات داخل الحلقة فتُطبع أكثر من مرة."],
 },
 p2: {
  title: "CountXO بـswitch", context: "عدّ X وO في مصفوفة char[2][3]: X O X / O O X باستعمال switch واطبع X = ثم O =.", inputs: [], outputs: ["X = 3 ثم O = 3."], constraints: ["void", "switch", "break"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void CountXO(char A[2][3]){int x=0,o=0;for(int i=0;i<2;i++)for(int j=0;j<3;j++){switch(A[i][j]){case 'X':x++;break;case 'O':o++;break;}}cout<<"X = "<<x<<endl<<"O = "<<o<<endl;}
int main(){char A[2][3]={{'X','O','X'},{'O','O','X'}};CountXO(A);return 0;}`,
  hints: ["الصف الأول X O X فيه Xان وO واحدة.", "الصف الثاني O O X فيه O اثنتان وX واحدة.", "المجموع 3 و3."],
 },
 p3: {
  title: "CountVowels بـswitch", context: "عدّ حروف العلة a,e,i,o,u في char[2][4]: a b e c / i o u x واطبع Vowels = ثم العدد.", inputs: [], outputs: ["Vowels = 5."], constraints: ["void", "switch مع خمس حالات متتالية بلا break بينها", "ثم default لا يزيد شيئًا."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void CountVowels(char A[2][4]){int v=0;for(int i=0;i<2;i++)for(int j=0;j<4;j++){switch(A[i][j]){case 'a':case 'e':case 'i':case 'o':case 'u':v++;break;default:break;}}cout<<"Vowels = "<<v<<endl;}
int main(){char A[2][4]={{'a','b','e','c'},{'i','o','u','x'}};CountVowels(A);return 0;}`,
 },
},
];

