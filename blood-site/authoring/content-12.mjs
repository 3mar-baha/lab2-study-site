export const paper12Ideas = [
{
 id: "paper12-menu-r", num: "٦١", title: "12.pdf: قائمة R وتعديل N والإحصاء والنمط التنازلي", lab: "12.pdf — القرارات والحلقات", difficulty: "صعب",
 summary: "اقرأ R: 0 يطبع الاسم، 1 يعدّل N حسب زوجيته، 2 يحصي الزوجي والأكبر والأصغر حتى −1، 5 يرسم مثلثًا تنازليًا، وأي قيمة أخرى غير صالحة.",
 p1: {
  title: "قائمة R بأربع حالات ونمط Rows", source: "12.pdf — السؤال الكامل مع الحل المرفق",
  original: "Write a C++ program that:\n1. Defines a variable named R.\n2. Asks the user to enter the value of R.\nBased on the value of R:\n• If R = 0: Print your name.\n• If R = 1: Ask the user to enter a value N. If N is even, add 2 to N and print the result. Otherwise, add 3 and print the result.\n• If R = 2: Keep asking the user to enter positive numbers until they enter -1. Compute and print: count of even numbers entered, maximum number entered, minimum number entered. Use a while loop.\n• If R = 5: Define Rows, ask the user to enter it, and print the number ship pattern (example for Rows = 5).\n  (نمط الأرقام تنازليًا: 5 4 3 2 1 حتى 1).",
  inputs: ["R ثم حسب الحالة: N، أو قائمة أعداد موجبة تنتهي بـ−1، أو Rows.", "المثال: R=2 ثم 4 7 9 12 −1."],
  outputs: ["Count of even numbers: 2، Maximum number: 12، Minimum number: 4."],
  constraints: ["سلسلة if / else if على R مع else ختامي.", "R=1: N%2==0 ← N+2 وإلا N+3.", "R=2: حلقة while(num!=-1) مع max يبدأ بأصغر int وmin بأكبره.", "R=5: حلقتان متداخلتان تنقصان من Rows إلى 1 وتطبع j مع مسافة."],
  libs: ["<iostream>"], stdin: "2\n4 7 9 12 -1",
  code: `#include <iostream>
using namespace std;
int main() {
    int R;
    cout << "Enter the value of R: ";
    cin >> R;
    if (R == 0) {
        cout << "Your Name" << endl;
    }
    else if (R == 1) {
        int N;
        cout << "Enter the value of N: ";
        cin >> N;
        if (N % 2 == 0)
            cout << "Result: " << N + 2 << endl;
        else
            cout << "Result: " << N + 3 << endl;
    }
    else if (R == 2) {
        int num;
        int evenCount = 0;
        int maxNum = -2147483648;
        int minNum = 2147483647;
        cout << "Enter positive numbers (-1 to stop): ";
        cin >> num;
        while (num != -1) {
            if (num % 2 == 0)
                evenCount++;
            if (num > maxNum)
                maxNum = num;
            if (num < minNum)
                minNum = num;
            cin >> num;
        }
        cout << "Count of even numbers: " << evenCount << endl;
        cout << "Maximum number: " << maxNum << endl;
        cout << "Minimum number: " << minNum << endl;
    }
    else if (R == 5) {
        int Rows;
        cout << "Enter the value of Rows: ";
        cin >> Rows;
        for (int i = Rows; i >= 1; i--) {
            for (int j = i; j >= 1; j--)
                cout << j << " ";
            cout << endl;
        }
    }
    else {
        cout << "Invalid value of R!" << endl;
    }
    return 0;
}`,
  explain: ["R=2: الأعداد 4 و7 و9 و12 زوجي منها 4 و12 فقط.", "الأكبر 12 والأصغر 4؛ و−1 لا تدخل الحساب لأنها شرط إيقاف الحلقة.", "تهيئة maxNum بأصغر int وminNum بأكبره تضمن أن أول عدد يضبطهما، حتى لو كانت الأعداد موجبة كبيرة."],
  traps: ["طباعة max وmin قبل قراءة أي عدد فتعطي القيم الابتدائية الضخمة.", "إدخال −1 كأول قيمة: الحل المرفق يطبع 0 وأصغر/أكبر int دون رسالة خاصة.", "استعمال for بدل while في R=2 أو قراءة العدد خارج الحلقة مرة واحدة.", "المسافة بعد كل رقم في النمط: المطلوب j متبوعًا بفراغ وسطر جديد بعد كل صف."],
 },
 p2: {
  title: "قائمة K: تحية وتعديل وإحصاء ومثلث نجوم", context: "اقرأ K. إذا 0 اطبع Welcome. إذا 1 اقرأ n: إن كان زوجيًا اطبع n−2 وإلا اطبع n+5. إذا 2 اقرأ أعدادًا موجبة حتى 0 ثم اطبع عدد الفردية والأكبر والأصغر. إذا 4 اقرأ rows واطبع مثلث نجوم صاعدًا (الصف i فيه i نجوم). وإلا اطبع Invalid.",
  inputs: ["K=2 ثم 3 8 5 0."], outputs: ["Odd count: 2، Maximum: 8، Minimum: 3."],
  constraints: ["if/else if مع else ختامي", "while(num!=0) مع countOdd", "max وmin بتهيئة int", "مثلث: حلقتان i=1..rows وj=1..i"], libs: ["<iostream>"], stdin: "2\n3 8 5 0",
  code: `#include <iostream>
using namespace std;
int main(){int K;cin>>K;if(K==0)cout<<"Welcome"<<endl;else if(K==1){int n;cin>>n;if(n%2==0)cout<<n-2<<endl;else cout<<n+5<<endl;}else if(K==2){int num,c=0,mx=-2147483648,mn=2147483647;cin>>num;while(num!=0){if(num%2!=0)c++;if(num>mx)mx=num;if(num<mn)mn=num;cin>>num;}cout<<"Odd count: "<<c<<endl;cout<<"Maximum: "<<mx<<endl;cout<<"Minimum: "<<mn<<endl;}else if(K==4){int rows;cin>>rows;for(int i=1;i<=rows;i++){for(int j=1;j<=i;j++)cout<<"* ";cout<<endl;}}else cout<<"Invalid"<<endl;return 0;}`,
  hints: ["الفروع مستقلة: اخرج من كل فرع بعد طباعة نتيجته.", "في K=2 اقرأ أول عدد قبل while ثم أعد القراءة في نهاية كل دورة.", "في K=4 الصف الأول نجمة واحدة والصف الرابع أربع نجوم."],
 },
 p3: {
  title: "قائمة S مع النمط التنازلي", context: "اقرأ S. إذا 0 اطبع اسمك. إذا 1 اقرأ n: إن كان زوجيًا اطبع n+2 وإلا n+3. إذا 2 اقرأ أعدادًا موجبة حتى −1 ثم اطبع عدد الزوجية والأكبر والأصغر. إذا 5 اقرأ Rows واطبع الصف i بالأعداد من i نزولًا إلى 1. وإلا اطبع Bad Choice. اختبرها بـS=5 وRows=5.",
  inputs: ["5 ثم 5."], outputs: ["5 4 3 2 1 في السطر الأول ثم 4 3 2 1 … حتى 1."],
  constraints: ["else if وelse", "R=2 ما زال while حتى −1", "النمط: i من Rows إلى 1 وj من i إلى 1 مع فراغ"], libs: ["<iostream>"], stdin: "5\n5",
  code: `#include <iostream>
using namespace std;
int main(){int S;cin>>S;if(S==0)cout<<"Student"<<endl;else if(S==1){int n;cin>>n;if(n%2==0)cout<<n+2<<endl;else cout<<n+3<<endl;}else if(S==2){int num,c=0,mx=-2147483648,mn=2147483647;cin>>num;while(num!=-1){if(num%2==0)c++;if(num>mx)mx=num;if(num<mn)mn=num;cin>>num;}cout<<"Count of even numbers: "<<c<<endl;cout<<"Maximum number: "<<mx<<endl;cout<<"Minimum number: "<<mn<<endl;}else if(S==5){int Rows;cin>>Rows;for(int i=Rows;i>=1;i--){for(int j=i;j>=1;j--)cout<<j<<" ";cout<<endl;}}else cout<<"Bad Choice"<<endl;return 0;}`,
 },
},
];

