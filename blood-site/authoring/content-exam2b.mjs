export const exam2bIdeas = [
{
 id: "exam2-store", num: "٥٢", title: "Store: سحب عشوائي خارج القطر وطباعة معكوسة", lab: "امتحان 2 القديم — Q3 (Lab12→Lab10)", difficulty: "صعب",
 summary: "اختيار 10 خلايا عشوائية من A[8][8] مع رفض القطر i==j، تخزينها في B[10] ثم طبع B معكوسة 5 عناصر في السطر.",
 p1: {
  title: "Store وطباعة 10 عناصر معكوسة", source: "امتحان 2.pdf — السؤال Q3",
  original: "Q3) Write a function Store that receives a 2D array [8,8] of characters and 1D array [10] of characters from main as a parameter, then select 10 elements from 2D array randomly except the elements lie in the main diagonal and store it In a 1D array and then print 1D array in reverse order and every 5 elements in a single line (11 Marks)",
  inputs: ["مصفوفة char[8][8] مولّدة بـFill من Q1؛ بذرة srand(1) للعرض."], outputs: ["10 أحرف في سطرين: 5 معكوسة في كل سطر."],
  constraints: ["الدالة void تستقبل A وB[10].", "ارفض i==j وأعد التوليد.", "اطبع من الفهرس 9 إلى 0، وبعد كل 5 عناصر سطر جديد."], libs: ["<iostream>", "<cstdlib>"], stdin: "",
  code: `#include <iostream>
#include <cstdlib>
using namespace std;
void Fill(char A[8][8]){for(int i=0;i<8;i++)for(int j=0;j<8;j++){if(i==0||i==7||i+j==7)A[i][j]='Z';else if(i==j)A[i][j]='X';else if(j>i)A[i][j]='*';else A[i][j]='#';}}
void Store(char A[8][8], char B[10]) {
    for (int p=0;p<10;p++) {
        int i,j;
        do { i=rand()%8; j=rand()%8; } while (i==j);
        B[p]=A[i][j];
    }
}
int main(){
    char A[8][8], B[10]; srand(1); Fill(A); Store(A,B);
    for(int i=9;i>=0;i--){ cout<<B[i]<<" "; if(i==5||i==0)cout<<endl; }
    return 0;
}`,
  explain: ["لكل موضع p نسحب صفًا وعمودًا عشوائيين بين 0 و7.", "حلقة do-while تعيد السحب إن وقعنا على القطر i==j.", "بعد ملء B نمر من 9 إلى 0؛ كل خمسة عناصر (بعد i=5 وi=0) نطبع سطرًا جديدًا."],
  traps: ["قبول i==j فيدخل X من القطر.", "الطباعة من 0 إلى 9 بدل العكس.", "شرط السطر الجديد (i%5==0) فيخرج السطر الأول بعنصر واحد."],
 },
 p2: {
  title: "PickAbove: 6 خلايا فوق القطر", context: "خذ مصفوفة حروف 8×8 مولّدة بحروف A.. وتُكرر كل 26. اختر ست خلايا فوق القطر عند العمود j=i+1 للصفوف i=0..5، واطبعها معكوسة 3 في كل سطر.", inputs: [], outputs: ["ستة أحرف معكوسة، 3 لكل سطر."], constraints: ["void", "j=i+1 تجنب القطر", "اطبع معكوسًا 3 لكل سطر"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){char A[8][8];for(int i=0;i<8;i++)for(int j=0;j<8;j++)A[i][j]='A'+(i*8+j)%26;char B[6];for(int i=0;i<6;i++)B[i]=A[i][i+1];for(int i=5;i>=0;i--){cout<<B[i]<<" ";if(i==3||i==0)cout<<endl;}return 0;}`,
  hints: ["الخلايا (0,1) و(1,2) ... (5,6) كلها فوق القطر.", "اجمعها في B بالترتيب.", "اطبع من 5 إلى 0 وكل 3 عناصر سطر."],
 },
 p3: {
  title: "ReversePrint5 لمصفوفة أرقام", context: "اقرأ 10 أعداد صحيحة في 1D ثم اطبعها معكوسة، 5 في كل سطر.", inputs: ["1 2 3 4 5 6 7 8 9 10."], outputs: ["10 9 8 7 6 ثم 5 4 3 2 1."], constraints: ["1D[10]", "من 9 إلى 0", "5 لكل سطر"], libs: ["<iostream>"], stdin: "1 2 3 4 5 6 7 8 9 10",
  code: `#include <iostream>
using namespace std;
int main(){int B[10];for(int i=0;i<10;i++)cin>>B[i];for(int i=9;i>=0;i--){cout<<B[i]<<" ";if(i==5||i==0)cout<<endl;}return 0;}`,
 },
},
{
 id: "exam2-print", num: "٥٣", title: "Print: طباعة مصفوفة الحروف 8×8", lab: "امتحان 2 القديم — Q2 (Lab12 مصفوفات)", difficulty: "سهل",
 summary: "دالة Print تستقبل char[8][8] وتطبع كل صف بثمانية أحرف مفصولة بمسافة.",
 p1: {
  title: "Print للمصفوفة 8×8", source: "امتحان 2.pdf — السؤال Q2",
  original: "Q2) Write a function Print that receives a 2D array [8,8] of characters from main as a parameter, then print the array in table form: (using nested for) (5 Marks)",
  inputs: ["مصفوفة char[8][8] مولّدة بـFill من Q1."], outputs: ["اطبع ثمانية صفوف، في كل صف ثمانية حروف مفصولة بمسافة."],
  constraints: ["void char[8][8]", "حلقتان متداخلتان", "endl بعد كل صف"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
void Fill(char A[8][8]){for(int i=0;i<8;i++)for(int j=0;j<8;j++){if(i==0||i==7||i+j==7)A[i][j]='Z';else if(i==j)A[i][j]='X';else if(j>i)A[i][j]='*';else A[i][j]='#';}}
void Print(char A[8][8]){for(int i=0;i<8;i++){for(int j=0;j<8;j++)cout<<A[i][j]<<" ";cout<<endl;}}
int main(){char A[8][8];Fill(A);Print(A);return 0;}`,
  explain: ["Fill أولًا لتهيئة القالب ثم Print تعرضه.", "بعد كل حرف مسافة وبعد الصف endl.", "ثمانية صفوف من ثمانية رموز = 64 خلية."],
  traps: ["نسيان endl.", "طباعة الأعمدة قبل الصفوف (j خارجًا) فيظهر ترانسبوز القالب.", "استعمال 7 بدل 8 في حدود الحلقات."],
 },
 p2: {
  title: "PrintWords: طباعة كلمات منفصلة", context: "اكتب دالة PrintWords(char A[2][2][5])؟ لا: لديك char W[4][6] = code, math, lab, pass. اطبع كل كلمة في سطر مستعملًا حلقة على الصفوف فقط.", inputs: [], outputs: ["code ثم math ثم lab ثم pass."], constraints: ["char[4][6]", "cout<<W[i] يطبع حتى النهاية الصفرية", "endl بعد كل كلمة"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){const char W[4][6]={"code","math","lab","pass"};for(int i=0;i<4;i++)cout<<W[i]<<endl;return 0;}`,
  hints: ["مصفوفة char ثنائية أبعادها 4×6 يمكنها حمل أربع كلمات قصيرة.", "cout على الصف char* يطبع الكلمة كلها.", "لا تحتاج حلقة داخلية على الأحرف."],
 },
 p3: {
  title: "PrintNumbered: ترقيم الصفوف", context: "اطبع مصفوفة 4×4 قيمها 1..16 مع رقم الصف في بداية كل سطر ثم نقطتان.", inputs: [], outputs: ["0: 1 2 3 4 ثم 1: 5 6 7 8 ..."], constraints: ["4×4", "اطبع i ثم ':' قبل الصف", "endl بعد كل صف"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main(){int A[4][4];for(int i=0;i<4;i++)for(int j=0;j<4;j++)A[i][j]=i*4+j+1;for(int i=0;i<4;i++){cout<<i<<": ";for(int j=0;j<4;j++)cout<<A[i][j]<<" ";cout<<endl;}return 0;}`,
 },
},
];

