export const lab13cIdeas = [
{
 id: "calculate-value", num: "١٦", title: "دالة ترجع مربع الزوجي", lab: "لاب 13 — التمارين الختامية", difficulty: "سهل",
 summary: "دالة تُرجع n² للعدد الزوجي، وإن كان فرديًا تطبع Input must be even. دون خلط الإرجاع بالطباعة.",
 p1: {
  title: "CalculateValue: الزوجي يعيد مربعه والفردي يطبع رسالة", source: "Lab13-Final-Exercises.pdf — Question 11",
  original: "Question 11:\nWrite a function named CalculateValue that takes a variable n as a parameter and computes the following:\n• If n is even: return n^2.\n• If n is odd: print the message \"Input must be even.\"",
  inputs: ["n صحيح، المثال 6."], outputs: ["للزوجي: ترجع الدالة n² وتطبع main الناتج 36.", "للفردي: تطبع الدالة Input must be even."],
  constraints: ["الدالة ترجع int.", "الشرط n%2==0.", "على الفردي لا يوجد مربع مطبوع."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int CalculateValue(int n) {
    if (n % 2 == 0) return n * n;
    cout << "Input must be even." << endl;
    return 0;
}
int main() { cout << CalculateValue(6) << endl; return 0; }
`,
  explain: ["الزوجي يعود بقيمة n*n إلى main التي تطبعها: 6×6=36.", "الفردي لا يعيد مربعًا؛ يطبع الجملة المطلوبة ثم يعيد 0 ليكتمل نوع الإرجاع، ولا تطبع main 0 إن استُدعيت وحدها.", "استدعاء main هنا للزوجي فقط، ولذلك يظهر 36."],
  traps: ["طباعة الرسالة في الزوجي.", "إرجاع نص بدل int.", "كتابة n%2==1 بدل else؛ لا فرق للصحيح لكن else أوضح."],
 },
 p2: {
  title: "PositiveSquare: الموجب يعيد مربعه", context: "اكتب دالة int PositiveSquare(int n): إن كان n>0 ترجع n×n، وإلا تطبع Input must be positive وتعيد −1. استدعها في main على n=5 واطبع الناتج.",
  inputs: ["n=5."], outputs: ["25."], constraints: ["الدالة ترجع int.", "الشرط n>0."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int PositiveSquare(int n) { if (n > 0) return n * n; cout << "Input must be positive." << endl; return -1; }
int main() { cout << PositiveSquare(5) << endl; return 0; }`,
  hints: ["هل 5 أكبر من صفر؟", "المربع 25.", "أعد القيمة ولا تطبعها داخل الدالة."],
 },
 p3: {
  title: "DoubleIfEven: الزوجي يعيد ضعفه", context: "اكتب دالة int DoubleIfEven(int n): إن كان زوجيًا ترجع 2×n، وإلا تطبع Input must be even وتعيد −1. اطبع من main ناتج DoubleIfEven(8).",
  inputs: ["n=8."], outputs: ["16."], constraints: ["دالة ترجع int", "الشرط n%2==0"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int DoubleIfEven(int n) { if (n % 2 == 0) return 2 * n; cout << "Input must be even." << endl; return -1; }
int main() { cout << DoubleIfEven(8) << endl; return 0; }`,
 },
},
{
 id: "symmetric-matrix", num: "١٧", title: "هل المصفوفة متماثلة؟", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "قراءة مصفوفة 5×5 ومقارنة كل خلية A[i][j] بنظيرتها A[j][i]؛ أي اختلاف يكفي لرفض التماثل.",
 p1: {
  title: "فحص التماثل لمصفوفة 5×5", source: "Lab13-Final-Exercises.pdf — Question 15",
  original: "Question 15:\nWrite a program that reads a 5x5 matrix and checks if it is symmetric (i.e., whether matrix[i][j] == matrix[j][i] for all valid indices). Print \"Symmetric\" or \"Not Symmetric\" based on the result.",
  inputs: ["25 عددًا صحيحًا لبناء مصفوفة 5×5.", "المثال متماثل: 1 2 3 4 5 / 2 6 7 8 9 / 3 7 10 11 12 / 4 8 11 13 14 / 5 9 12 14 15."],
  outputs: ["اطبع Symmetric إن تحقق التماثل لكل i,j، وإلا Not Symmetric."],
  constraints: ["قارن A[i][j] بـ A[j][i].", "يمكن الفحص فوق القطر فقط j>i ثم كسر الحلقة عند أول اختلاف."], libs: ["<iostream>"], stdin: "1 2 3 4 5 2 6 7 8 9 3 7 10 11 12 4 8 11 13 14 5 9 12 14 15",
  code: `#include <iostream>
using namespace std;
int main() {
    int A[5][5];
    for (int i = 0; i < 5; i++) for (int j = 0; j < 5; j++) cin >> A[i][j];
    bool symmetric = true;
    for (int i = 0; i < 5 && symmetric; i++)
        for (int j = i + 1; j < 5; j++)
            if (A[i][j] != A[j][i]) { symmetric = false; break; }
    cout << (symmetric ? "Symmetric" : "Not Symmetric") << endl;
    return 0;
}`,
  explain: ["التماثل يعني أن الانعكاس حول القطر الرئيسي لا يغيّر المصفوفة: A[0][1] يجب أن يساوي A[1][0] وهكذا.", "تكفي مقارنة الخلايا فوق القطر j>i لأن ما تحت القطر يقابلها بالتبادل.", "العلم symmetric يبدأ true؛ أول اختلاف يقلبه false فنخرج من الحلقات ونطبع Not Symmetric."],
  traps: ["مقارنة A[i][j] مع A[j][i] داخل الشرط مرة واحدة ثم المتابعة دون تسجيل الاختلاف.", "الاكتفاء بمقارنة الصف الأول بالعمود الأول.", "نسيان أن القطر الرئيسي يساوي نفسه دائمًا."],
 },
 p2: {
  title: "فحص مصفوفة 3×3 متناظرة", context: "اقرأ مصفوفة 3×3 ثم اطبع Symmetric أو Not Symmetric وفق A[i][j]==A[j][i].", inputs: ["المثال 2 5 1 / 5 3 4 / 1 4 9."], outputs: ["Symmetric."], constraints: ["قارن كل الخلايا أو ما فوق القطر.", "رسالة القرار كما هي."], libs: ["<iostream>"], stdin: "2 5 1 5 3 4 1 4 9",
  code: `#include <iostream>
using namespace std;
int main(){ int A[3][3]; for(int i=0;i<3;i++)for(int j=0;j<3;j++)cin>>A[i][j]; bool ok=true; for(int i=0;i<3;i++)for(int j=0;j<3;j++)if(A[i][j]!=A[j][i])ok=false; cout<<(ok?"Symmetric":"Not Symmetric")<<endl; return 0; }`,
  hints: ["2=2 و5=5 و1=1 و4=4.", "القيم على القطر لا تُقارن بغيرها.", "إذا لم يخالف أي زوج فالناتج Symmetric."],
 },
 p3: {
  title: "متماثلة 4×4 مع خرق واحد", context: "اقرأ مصفوفة 4×4 ثم اطبع Symmetric أو Not Symmetric. المثال يشبه المتماثلة لكن الخلية (1,2)=9 بينما (2,1)=8.", inputs: ["1 3 4 5 / 3 2 9 6 / 4 8 7 0 / 5 6 0 1."], outputs: ["Not Symmetric."], constraints: ["الشرط A[i][j]==A[j][i] لكل i,j."], libs: ["<iostream>"], stdin: "1 3 4 5 3 2 9 6 4 8 7 0 5 6 0 1",
  code: `#include <iostream>
using namespace std;
int main(){ int A[4][4]; for(int i=0;i<4;i++)for(int j=0;j<4;j++)cin>>A[i][j]; bool ok=true; for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(A[i][j]!=A[j][i])ok=false; cout<<(ok?"Symmetric":"Not Symmetric")<<endl; return 0; }`,
 },
},
{
 id: "identity-matrix", num: "١٨", title: "هل المصفوفة واحدية؟", lab: "لاب 13 — التمارين الختامية", difficulty: "متوسط",
 summary: "دالة ترجع bool: العناصر القطرية 1 وبقية الخلايا 0. أي خلية تخالف ذلك تجعل النتيجة false.",
 p1: {
  title: "CheckIdentityMatrix لمصفوفة 4×4", source: "Lab13-Final-Exercises.pdf — Question 23",
  original: "Question 23:\nWrite a function CheckIdentityMatrix that determines if a given square matrix is an identity matrix. Return true if it is, and false otherwise.",
  inputs: ["المثال مصفوفة 4×4 واحدية: 1 0 0 0 / 0 1 0 0 / 0 0 1 0 / 0 0 0 1."], outputs: ["تطبع main true إن كانت واحدية وfalse وإلا."],
  constraints: ["الدالة ترجع bool.", "القطر الرئيسي يجب أن يكون 1.", "كل ما عداه يجب أن يكون 0."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
bool CheckIdentityMatrix(int A[4][4]) {
    for (int i = 0; i < 4; i++)
        for (int j = 0; j < 4; j++) {
            if (i == j && A[i][j] != 1) return false;
            if (i != j && A[i][j] != 0) return false;
        }
    return true;
}
int main() {
    int A[4][4] = {{1,0,0,0},{0,1,0,0},{0,0,1,0},{0,0,0,1}};
    cout << (CheckIdentityMatrix(A) ? "true" : "false") << endl;
    return 0;
}`,
  explain: ["المصفوفة الواحدية تربيعية وفيها 1 على القطر الرئيسي و0 في كل خلية أخرى.", "الفحص لكل خلية: إن كانت على القطر i==j وجب أن تساوي 1، وإلا وجب أن تساوي 0.", "أي خروج عن الشرط يعيد false فورًا؛ إن انتهت الحلقتان بلا عودة فالمصفوفة واحدية وتعيد true."],
  traps: ["فحص القطر فقط دون بقية الخلايا فتكون مصفوفات قطرية بغير 1 مقبولة.", "استعمال = بدل ==.", "إرجاع true داخل الحلقة فيقبل أول خلية صحيحة."],
 },
 p2: {
  title: "IsDiagonal: قطرية بأي قيم", context: "اكتب دالة bool IsDiagonal(int A[3][3]) ترجع true إن كانت كل الخلايا خارج القطر تساوي 0، بغض النظر عن قيم القطر. اختبرها على 4 0 0 / 0 -2 0 / 0 0 7 واطبع true أو false.",
  inputs: ["المصفوفة 4 0 0 / 0 -2 0 / 0 0 7."], outputs: ["true."], constraints: ["الدالة ترجع bool.", "القيم خارج القطر فقط هي التي تُفحص."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
bool IsDiagonal(int A[3][3]) { for(int i=0;i<3;i++) for(int j=0;j<3;j++) if(i!=j && A[i][j]!=0) return false; return true; }
int main(){ int A[3][3]={{4,0,0},{0,-2,0},{0,0,7}}; cout<<(IsDiagonal(A)?"true":"false")<<endl; return 0; }`,
  hints: ["لا تشترط 1 على القطر هذه المرة.", "افحص i!=j فقط.", "4 و−2 و7 على القطر فلا تؤثر."],
 },
 p3: {
  title: "واحدة لكن فيها خلية زائدة", context: "طبّق فحص المصفوفة الواحدية على 3×3: 1 0 0 / 0 1 2 / 0 0 1. اطبع true أو false.",
  inputs: ["المصفوفة أعلاه."], outputs: ["false."], constraints: ["القطر 1 وغير القطر 0.", "أي خلية غير صفرية خارج القطر ترفض."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
bool IsIdentity(int A[3][3]) { for(int i=0;i<3;i++) for(int j=0;j<3;j++) if((i==j && A[i][j]!=1)||(i!=j && A[i][j]!=0)) return false; return true; }
int main(){ int A[3][3]={{1,0,0},{0,1,2},{0,0,1}}; cout<<(IsIdentity(A)?"true":"false")<<endl; return 0; }`,
 },
},
];
