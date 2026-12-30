export const testbank4Ideas = [
{
 id: "testbank-p6-midterm", num: "٦٤", title: "Testbank ص6 MIDEXAM: قائمة r وإحصاء count/max/sum", lab: "Testbank.pdf — ص6 (منتصف الفصل، قرارات وحلقات)", difficulty: "صعب",
 summary: "اقرأ r: 0 يطبع الاسم، 1 يزيد الزوجي 3 وينقص الفردي 2، 2 يقرأ أعدادًا موجبة حتى −1 ويطبع العدد والأكبر والمجموع، 5 يطبع مثلث Rows التنازلي.",
 p1: {
  title: "MIDEXAM: أربع حالات لـr", source: "Testbank.pdf — صفحة 6 (صورة ورقة امتحان)",
  original: "Write a C++ program as follows:\n1- Define a variable r of type integer.\n2- Ask the user to enter value of r.\n3- if the value of r=0, then print your name.\n4- if the value of r=1 then: Input a number n and check if even or odd then if: Even number addition 3 to the number and print the result. Odd number subtract 2 from the number and print the result.\n5- if the value of r=2 then: Input positive integers then compute the count, maximum, sum and terminate the program when enter -1. (Use while loop)\n6- if the value of r=5 then: Print the following shape using nested for loop. Ex1 insert number of rows: 5 → 5 4 3 2 1 / 4 3 2 1 / 3 2 1 / 2 1 / 1.",
  inputs: ["المثال: r=2 ثم 4 و7 و9 و12 ثم −1."],
  outputs: ["Count = 4، Maximum = 12، Sum = 32."],
  constraints: ["if/else if على r.", "r=1: الزوجي n+3 والفردي n−2.", "r=2: while(num!=-1) مع count وmax وsum.", "r=5: حلقتان متداخلتان i وj تنقصان إلى 1 مع مسافة بعد كل رقم.", "−1 لا تدخل count ولا sum ولا max."],
  libs: ["<iostream>"], stdin: "2\n4 7 9 12 -1",
  code: `#include <iostream>
using namespace std;
int main() {
    int r;
    cout << "Enter r: ";
    cin >> r;
    if (r == 0) {
        cout << "Student Name" << endl;
    }
    else if (r == 1) {
        int n;
        cout << "Enter n: ";
        cin >> n;
        if (n % 2 == 0)
            cout << "Result: " << n + 3 << endl;
        else
            cout << "Result: " << n - 2 << endl;
    }
    else if (r == 2) {
        int num, count = 0, maxNum = -2147483648, sum = 0;
        cout << "Enter positive integers (-1 to stop): ";
        cin >> num;
        while (num != -1) {
            count++;
            sum += num;
            if (num > maxNum) maxNum = num;
            cin >> num;
        }
        cout << "Count = " << count << endl;
        cout << "Maximum = " << maxNum << endl;
        cout << "Sum = " << sum << endl;
    }
    else if (r == 5) {
        int rows;
        cout << "Enter number of rows: ";
        cin >> rows;
        for (int i = rows; i >= 1; i--) {
            for (int j = i; j >= 1; j--)
                cout << j << " ";
            cout << endl;
        }
    }
    else {
        cout << "Invalid r" << endl;
    }
    return 0;
}`,
  explain: ["r=2: الأعداد 4 و7 و9 و12 عددها 4 ومجموعها 32 وأكبرها 12.", "حلقة while تنتهي عند قراءة −1 قبل إدخالها في الحسابات؛ نقرأ العدد التالي في نهاية كل دورة.", "r=5 مع rows=5: الصف الأول من 5 إلى 1 ثم يبدأ الثاني من 4."],
  traps: ["إضافة −1 إلى sum أو عدّها ضمن count.", "نسيان maxNum بقيمة ابتدائية مناسبة لعناصر موجبة أو سالبة.", "المثلث: البدء من 1 إلى rows يعطي شكلًا صاعدًا لا تنازليًا.", "فرع else للقيم غير 0 و1 و2 و5."],
 },
 p2: {
  title: "تدريب MIDEXAM: count/min/sum ومثلث نجوم", context: "اقرأ r. إذا 0 اطبع Welcome. إذا 1 اقرأ n: إن كان زوجيًا اطبع n−4 وإلا اطبع n+6. إذا 2 اقرأ أعدادًا موجبة حتى −1 ثم اطبع عددها وأصغرها ومجموعها. إذا 4 اقرأ rows واطبع مثلث نجوم صاعدًا (الصف i فيه i نجوم). وإلا اطبع Invalid.",
  inputs: ["r=2 ثم 6 3 10 −1."], outputs: ["Count = 3، Minimum = 3، Sum = 19."],
  constraints: ["while(num!=-1)", "min بتهيئة int", "sum وcount", "مثلث صاعد i=1..rows"], libs: ["<iostream>"], stdin: "2\n6 3 10 -1",
  code: `#include <iostream>
using namespace std;
int main(){int r;cin>>r;if(r==0)cout<<"Welcome"<<endl;else if(r==1){int n;cin>>n;if(n%2==0)cout<<n-4<<endl;else cout<<n+6<<endl;}else if(r==2){int num,count=0,minNum=2147483647,sum=0;cin>>num;while(num!=-1){count++;sum+=num;if(num<minNum)minNum=num;cin>>num;}cout<<"Count = "<<count<<endl;cout<<"Minimum = "<<minNum<<endl;cout<<"Sum = "<<sum<<endl;}else if(r==4){int rows;cin>>rows;for(int i=1;i<=rows;i++){for(int j=1;j<=i;j++)cout<<"* ";cout<<endl;}}else cout<<"Invalid"<<endl;return 0;}`,
  hints: ["r=2: ابدأ بقراءة أول عدد قبل while.", "minNum يبدأ بأكبر int حتى يضبطه أول عدد موجب.", "r=4: الصف i يطبع نجمة متبوعة بمسافة i مرات."],
 },
 p3: {
  title: "تدريب MIDEXAM: الزوجية والمجموع حتى −1", context: "اقرأ c. إذا 0 اطبع اسمك. إذا 1 اقرأ n: الزوجي اطبع n+4 والفردي n−3. إذا 2 اقرأ أعدادًا موجبة حتى −1 ثم اطبع عددها وأكبرها ومجموعها. إذا 5 اقرأ rows واطبع الصف i بالأعداد من i إلى 1. اختبرها بـc=2 والمدخلات 5 5 8 2 −1.",
  inputs: ["c=2 ثم 5 5 8 2 −1."], outputs: ["Count = 4، Maximum = 8، Sum = 20."],
  constraints: ["if/else if مع else", "while حتى −1", "maxNum وsum لا تشمل −1", "نمط تنازلي j من i إلى 1"], libs: ["<iostream>"], stdin: "2\n5 5 8 2 -1",
  code: `#include <iostream>
using namespace std;
int main(){int c;cin>>c;if(c==0)cout<<"Name"<<endl;else if(c==1){int n;cin>>n;if(n%2==0)cout<<n+4<<endl;else cout<<n-3<<endl;}else if(c==2){int num,count=0,maxNum=-2147483648,sum=0;cin>>num;while(num!=-1){count++;sum+=num;if(num>maxNum)maxNum=num;cin>>num;}cout<<"Count = "<<count<<endl;cout<<"Maximum = "<<maxNum<<endl;cout<<"Sum = "<<sum<<endl;}else if(c==5){int rows;cin>>rows;for(int i=rows;i>=1;i--){for(int j=i;j>=1;j--)cout<<j<<" ";cout<<endl;}}else cout<<"Bad choice"<<endl;return 0;}`,
 },
},
];

