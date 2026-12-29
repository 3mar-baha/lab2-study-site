export const functionIdeas = [
{
  id: "solve-function", num: "١٠", title: "دالة تحسب قيمة وتطبعها", lab: "لاب 8 — الدوال، الجزء الأول", difficulty: "متوسط",
  summary: "دالة Solve تستقبل x صحيحًا وتطبع Y، مع حماية المجال x>0 ورسالة خطأ.",
  p1: {
    title: "Solve: جذر وقيمة مطلقة وقوة", source: "امتحان 3.pdf — السؤال Q6",
    original: "Q6) Write a function Solve that receives a x type Integer from main as a parameter , then find the value of Y and print it : (5 Marks)\nY = sqrt(x+1)/|3x| + x^5 , x > 0 ; otherwise print \"wrong input\"",
    inputs: ["x عدد صحيح من main.", "المثال: x = 2."],
    outputs: ["إذا x>0 اطبع Y بالتنسيق الافتراضي لـ cout.", "وإلا اطبع wrong input."],
    constraints: ["الدالة تستقبل int ولا ترجع قيمة (تطبع).", "استعمل sqrt وfabs وpow من cmath.", "لا تقسم على صفر لأن x>0."],
    libs: ["<iostream>", "<cmath>"], stdin: "",
    code: `#include <iostream>
#include <cmath>
using namespace std;
void Solve(int x) {
    if (x > 0) cout << sqrt(x + 1) / fabs(3.0 * x) + pow(x, 5) << endl;
    else cout << "wrong input" << endl;
}
int main() {
    int x = 2;
    Solve(x);
    return 0;
}`,
    explain: ["البوابة أولًا: x>0 وإلا رسالة الخطأ؛ لا نحسب الجذر أو القسمة على صفر.", "المقام |3x| عبر fabs، والبسط sqrt(x+1)، ثم نضيف x^5 من pow.", "x=2: sqrt(3)=1.73205 نقسمه على 6 فيكون 0.288675 ثم نضيف 32 فيطبع 32.2887."],
    traps: ["استعمال abs بدل fabs للعشري.", "نسيان حالة x<=0.", "استعمال pow للأس 5 على عدد صحيح في القسمة إن استُبدل التعبير."],
  },
  p2: {
    title: "دالة نصف قطر دائرة", context: "اكتب دالة void Area(int r) تستقبل نصف قطر صحيحًا: إن كان r>0 اطبع Area = ثم المساحة 3.14159 × r × r؛ وإلا اطبع invalid radius. استدعها من main على r=5.",
    inputs: ["r صحيح، المثال 5."], outputs: ["Area = ثم المساحة أو invalid radius."],
    constraints: ["الدالة void تطبع ولا ترجع.", "لا تستعمل π إلا 3.14159.", "احم r<=0."], libs: ["<iostream>"], stdin: "",
    code: `#include <iostream>
using namespace std;
void Area(int r) {
    if (r > 0) cout << "Area = " << 3.14159 * r * r << endl;
    else cout << "invalid radius" << endl;
}
int main() { Area(5); return 0; }`,
    hints: ["أول سطر داخل الدالة فحص المجال.", "المساحة ثابت 3.14159 × r × r.", "r=5 ← 78.5397."],
  },
  p3: {
    title: "دالة مكعب عدد", context: "اكتب دالة void Cube(int n) تستقبل n صحيحًا: إن كان n سالبًا اطبع negative input، وإلا اطبع Cube = ثم n×n×n. استدعها من main على n=4.",
    inputs: ["n صحيح، المثال 4."], outputs: ["Cube = 64."],
    constraints: ["الدالة void.", "حماية السالب.", "احسب بالضرب لا pow."], libs: ["<iostream>"], stdin: "",
    code: `#include <iostream>
using namespace std;
void Cube(int n) {
    if (n < 0) cout << "negative input" << endl;
    else cout << "Cube = " << n * n * n << endl;
}
int main() { Cube(4); return 0; }`,
  },
},
{
  id: "sum-primes", num: "١١", title: "دالة تجمع الأولية بين عددين", lab: "لاب 9 — الدوال، الجزء الثاني", difficulty: "صعب",
  summary: "دالة Sum تستدعي IsPrime لتجمع الأولية في [X,Y] وتطبعها ثم ترجع المجموع.",
  p1: {
    title: "Sum primes بين X وY", source: "امتحان 2.pdf — السؤال Q5",
    original: "Q5) Write a function Sum that receives a tow Integers from main as a parameter, then return a Sum of Prime Numbers between X and Y (6 Marks)",
    inputs: ["عددان صحيحان X ثم Y من main، المثال 10 ثم 20."], outputs: ["تطبع الدالة الأعداد الأولية في المجال مفصولة بمسافة ثم سطرًا جديدًا.", "ترجع المجموع، وتطبع main: Sum = ثم القيمة."],
    constraints: ["اكتب دالة مساعدة IsPrime ترجع bool.", "الدالة Sum ترجع int.", "العدد 1 ليس أوليًا؛ الشرط i < Number."],
    libs: ["<iostream>"], stdin: "",
    code: `#include <iostream>
using namespace std;
bool IsPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; i < n; i++) if (n % i == 0) return false;
    return true;
}
int Sum(int X, int Y) {
    int total = 0;
    for (int i = X; i <= Y; i++)
        if (IsPrime(i)) { cout << i << " "; total += i; }
    cout << endl;
    return total;
}
int main() {
    cout << "Sum = " << Sum(10, 20) << endl;
    return 0;
}`,
    explain: ["IsPrime تقصي القسمة على أي عدد بين 2 وn−1؛ n<2 فورًا false.", "Sum تمر من X إلى Y شاملة الطرفين وتجمع ما يوافق IsPrime فقط.", "في 10..20 الأولية 11 و13 و17 و19 ومجموعها 60."],
    traps: ["نسيان أن 1 ليس أوليًا فيخرج كأولي عندما X<=1.", "إرجاع أول عدد أولي فقط بدل المجموع.", "شرط i<=n في IsPrime فلا يهم؛ الأهم n<2."],
  },
  p2: {
    title: "عدّ المضاعفات في مجال", context: "اكتب دالة CountMultiples(int A, int B, int K) ترجع عدد المضاعفات الصحيحة الموجبة للعدد K في [A,B]، ودالة مساعدة IsMultiple(int n,int k) ترجع bool. استدعها من main مع A=5 وB=22 وK=3 واطبع Count = ثم العدد.",
    inputs: ["A=5، B=22، K=3 ثوابت في main."], outputs: ["Count = 6."],
    constraints: ["دالة مساعدة IsMultiple ترجع bool.", "CountMultiples ترجع int.", "المضاعف يشمل 21 وليس 3 لأن المجال يبدأ من 5."], libs: ["<iostream>"], stdin: "",
    code: `#include <iostream>
using namespace std;
bool IsMultiple(int n, int k) { return k != 0 && n % k == 0; }
int CountMultiples(int A, int B, int K) {
    int c = 0;
    for (int n = A; n <= B; n++) if (IsMultiple(n, K)) c++;
    return c;
}
int main() { cout << "Count = " << CountMultiples(5, 22, 3) << endl; return 0; }`,
    hints: ["ابدأ من A إلى B شاملة.", "العدد مضاعف لـK إذا كان باقي قسمته على K صفرًا.", "المضاعفات في المجال: 6، 9، 12، 15، 18، 21."],
  },
  p3: {
    title: "مجموع مربعات كاملة", context: "اكتب دالة IsSquare(int n) ترجع bool، ودالة SquareSum(int A, int B) ترجع مجموع الأعداد التي هي مربعات كاملة في [A,B]. اطبع من main مع A=3 وB=30: Square sum = ثم المجموع (المربعات 4، 9، 16، 25).",
    inputs: ["A=3، B=30."], outputs: ["Square sum = 54."],
    constraints: ["IsSquare ترجع bool.", "SquareSum ترجع int.", "افحص sqrt دون أخطاء تقريب: أعد j*j==n."], libs: ["<iostream>", "<cmath>"], stdin: "",
    code: `#include <iostream>
#include <cmath>
using namespace std;
bool IsSquare(int n) {
    if (n < 0) return false;
    int j = (int)sqrt((double)n);
    return j * j == n;
}
int SquareSum(int A, int B) {
    int total = 0;
    for (int n = A; n <= B; n++) if (IsSquare(n)) total += n;
    return total;
}
int main() { cout << "Square sum = " << SquareSum(3, 30) << endl; return 0; }`,
  },
},
];
