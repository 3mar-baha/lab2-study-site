export const arrayIdeas = [
{
  id: "array1d-max", num: "٠٨", title: "أكبر عنصر في مصفوفة أحادية", lab: "لاب 10 — المصفوفات أحادية البعد", difficulty: "سهل–متوسط",
  summary: "دالة تستقبل مصفوفة int أحادية وترجع أكبر عنصر، ثم استخدامها من main.",
  p1: {
    title: "MaxElement لمصفوفة من خمسة أعداد", source: "امتحان 3.pdf — السؤال Q5",
    original: "Q5) Write a function Maxelement that receives 1D array [5 elements] Integers from main as a parameter, then return a max element in the 1d array. (5 Marks)",
    inputs: ["مصفوفة int من خمسة عناصر من main.", "المثال: 7 3 18 4 18."],
    outputs: ["ترجع الدالة أكبر قيمة، وتطبع من main: Max = ثم القيمة."],
    constraints: ["الدالة تستقبل المصفوفة وترجع int.", "لا تستعمل دوال max جاهزة.", "ابدأ بأول عنصر ومر من الثاني إلى الأخير."],
    libs: ["<iostream>"], stdin: "7 3 18 4 18",
    code: `#include <iostream>
using namespace std;
int MaxElement(int A[], int Size) {
    int mx = A[0];
    for (int i = 1; i < Size; i++)
        if (A[i] > mx) mx = A[i];
    return mx;
}
int main() {
    int A[5];
    for (int i = 0; i < 5; i++) cin >> A[i];
    cout << "Max = " << MaxElement(A, 5) << endl;
    return 0;
}`,
    explain: ["نبدأ من A[0] لا من صفر، حتى تصح القيم السالبة كلها.", "نمر من i=1 إلى i<Size؛ أول عنصر فُحص أصلًا فلا نعيده.", "إن وُجد أكبر نحدّث mx؛ وبعد الحلقة نرجع mx إلى main التي تطبعه."],
    traps: ["تهيئة mx=0 فتخرج 0 لمصفوفة كلها سالبة.", "المرور من i=0 بلا ضرر؛ لكن البدء من 1 صحيح.", "كتابة cout داخل الدالة بدل return."],
  },
  p2: {
    title: "أقل درجة حرارة في مدينة", context: "اقرأ ست درجات حرارة int (قد تكون سالبة) في مصفوفة. اكتب دالة MinTemp تستقبل المصفوفة وعددها وترجع أصغر قيمة، واطبع من main: Lowest = ثم القيمة.",
    inputs: ["ستة أعداد صحيحة: 4 -2 9 -7 0 3."], outputs: ["سطر Lowest = ثم الأصغر."],
    constraints: ["الدالة ترجع int.", "ابدأ من العنصر الأول.", "مر من الثاني حتى آخر عنصر."], libs: ["<iostream>"], stdin: "4 -2 9 -7 0 3",
    code: `#include <iostream>
using namespace std;
int MinTemp(int T[], int n) {
    int mn = T[0];
    for (int i = 1; i < n; i++) if (T[i] < mn) mn = T[i];
    return mn;
}
int main() {
    int T[6];
    for (int i = 0; i < 6; i++) cin >> T[i];
    cout << "Lowest = " << MinTemp(T, 6) << endl;
    return 0;
}`,
    hints: ["هذه المرة نريد الأصغر فالشرط <", "الأعداد السالبة صالحة؛ لا تبدأ من 0.", "الحد الأدنى هنا -7."],
  },
  p3: {
    title: "أكبر عدد زوجي في قائمة", context: "اقرأ خمسة أعداد صحيحة في مصفوفة. اكتب دالة MaxEven تستقبل المصفوفة وترجع أكبر عدد زوجي، أو ترجع -1 إن لم يوجد أي زوجي. اطبع من main: Max even = ثم النتيجة.",
    inputs: ["خمسة أعداد صحيحة: -8 5 0 7 12."], outputs: ["Max even = 12."],
    constraints: ["الدالة ترجع int.", "افحص الزوجية بـ A[i] % 2 == 0.", "الحالة الخاصة لا زوجي ترجع -1."], libs: ["<iostream>"], stdin: "-8 5 0 7 12",
    code: `#include <iostream>
using namespace std;
int MaxEven(int A[], int n) {
    int best = -1;
    for (int i = 0; i < n; i++)
        if (A[i] % 2 == 0 && (best == -1 || A[i] > best)) best = A[i];
    return best;
}
int main() {
    int A[5];
    for (int i = 0; i < 5; i++) cin >> A[i];
    cout << "Max even = " << MaxEven(A, 5) << endl;
    return 0;
}`,
  },
},
{
  id: "array2d-border", num: "٠٩", title: "حدود المصفوفة الثنائية", lab: "لاب 12 — المصفوفات ثنائية البعد", difficulty: "متوسط",
  summary: "دالة تستقبل int[5][5] وتطبع عناصر الإطار فقط بشروط الصف الأول والأخير والعمود الأول والأخير.",
  p1: {
    title: "DrawBorder لإطار مصفوفة 5×5", source: "امتحان 3.pdf — السؤال Q7",
    original: "Q7) Write a function DrawBorder that receives a 2D array [5,5] type integer from main as a parameter , then print the boundary elements for the 2D array: (6 Marks)",
    inputs: ["مصفوفة int من 5 صفوف و5 أعمدة في main.", "مثال ثابت: الصفوف 1 2 3 4 5 / 6 7 8 9 10 / 11 12 13 14 15 / 16 17 18 19 20 / 21 22 23 24 25."],
    outputs: ["اطبع عناصر الحدود فقط: الصف الأول كاملًا، ثم العمودان الأول والأخير للصفوف 2–4، ثم الصف الأخير كاملًا.", "كل عنصر يتبعه مسافة، ثم سطر جديد بعد كل صف."],
    constraints: ["الدالة تستقبل المصفوفة ولا ترجع قيمة.", "حلقتان متداخلتان للصفوف والأعمدة.", "الشرط i==0 أو i==4 أو j==0 أو j==4."],
    libs: ["<iostream>"], stdin: "",
    code: `#include <iostream>
using namespace std;
void DrawBorder(int A[5][5]) {
    for (int i = 0; i < 5; i++) {
        for (int j = 0; j < 5; j++) {
            if (i == 0 || i == 4 || j == 0 || j == 4) cout << A[i][j] << " ";
            else cout << "  ";
        }
        cout << endl;
    }
}
int main() {
    int A[5][5] = {
        {1,2,3,4,5}, {6,7,8,9,10}, {11,12,13,14,15}, {16,17,18,19,20}, {21,22,23,24,25}
    };
    DrawBorder(A);
    return 0;
}`,
    explain: ["الإطار هو الخلية التي تحقق i==0 (الصف الأول) أو i==4 (الأخير) أو j==0 (العمود الأول) أو j==4 (الأخير).", "حلقة i تمر على الصفوف وj على الأعمدة؛ نطبع الرقم ومسافة عند الحدود، ونطبع مسافتين للخلية الداخلية حتى تحفظ المحاذاة.", "في الصف الأول والأخير تُطبع الأعمدة الخمسة كلها؛ في الصفوف الوسطى يُطبع العمودان 0 و4 فقط."],
    traps: ["كتابة && بين شروط الحدود فلا تتحقق إلا في الزوايا.", "بدء الأعمدة من 1 وإسقاط العمود الأول.", "إرجاع قيمة من دالة void."],
  },
  p2: {
    title: "مجموع محيط لوحة 4×4", context: "اقرأ مصفوفة int من 4×4. اكتب دالة BorderSum تستقبل المصفوفة وترجع مجموع عناصر الإطار فقط (الصف الأول والأخير والعمود الأول والأخير دون عدّ الزوايا مرتين). اطبع من main: Border sum = ثم الناتج.",
    inputs: ["16 عددًا صحيحًا في أربعة صفوف."], outputs: ["Border sum = ثم مجموعه."],
    constraints: ["الدالة ترجع int.", "اجمع عنصر الإطار مرة واحدة.", "استعمل شرط i==0 || i==3 || j==0 || j==3."], libs: ["<iostream>"],
    stdin: "1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16",
    code: `#include <iostream>
using namespace std;
int BorderSum(int A[4][4]) {
    int sum = 0;
    for (int i = 0; i < 4; i++)
        for (int j = 0; j < 4; j++)
            if (i == 0 || i == 3 || j == 0 || j == 3) sum += A[i][j];
    return sum;
}
int main() {
    int A[4][4];
    for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) cin >> A[i][j];
    cout << "Border sum = " << BorderSum(A) << endl;
    return 0;
}`,
    hints: ["اجمع أثناء المرور على كل الخلايا.", "شرط الإطار يجمع الزوايا مرة واحدة لأنه فحص لكل خلية.", "مجموع الإطار هنا 102."],
  },
  p3: {
    title: "فوق القطر الرئيسي", context: "اقرأ مصفوفة int من 4×4. اكتب دالة AboveCount تستقبل المصفوفة وترجع عدد العناصر الواقعة فوق القطر الرئيسي (أي j > i). اطبع من main: Above diagonal = ثم العدد.",
    inputs: ["16 عددًا صحيحًا."], outputs: ["Above diagonal = ثم العدد."],
    constraints: ["الدالة ترجع int.", "الشرط j > i فقط.", "لا تحسب القطر نفسه."], libs: ["<iostream>"],
    stdin: "1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16",
    code: `#include <iostream>
using namespace std;
int AboveCount(int A[4][4]) {
    int count = 0;
    for (int i = 0; i < 4; i++)
        for (int j = 0; j < 4; j++)
            if (j > i) count++;
    return count;
}
int main() {
    int A[4][4];
    for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) cin >> A[i][j];
    cout << "Above diagonal = " << AboveCount(A) << endl;
    return 0;
}`,
  },
},
];


