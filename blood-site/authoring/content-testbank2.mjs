export const testbank2Ideas = [
{
 id: "testbank-p15-functions", num: "٦٢", title: "Testbank ص15–18: خمس دوال وقائمة switch", lab: "Testbank.pdf — ص15–18 (Lab9 دوال + اختيار)", difficulty: "صعب",
 summary: "خمس دوال على أعداد عشرية: read لثلاثة أعداد، avg لمتوسطها، print للأعداد الفردية بين حدين، min للأصغر، avgEven لمتوسط الزوجية؛ ثم قائمة while/switch للاختيار بينها.",
 p1: {
  title: "خمس دوال عائمة وقائمة −1", source: "Testbank.pdf — الصفحتان 16 و18 (وصورة الكود 15)",
  original: "Define five functions:\n1. Function read to read three float numbers.\n2. Function avg to calculate and return the average of three float numbers.\n3. Function print to print all odd numbers between two float numbers.\n4. Function min to find and return the minimum number of two float numbers.\n5. Function avgEven to calculate and return the average of even numbers between two float numbers.\nIn main: define three floats x,y,z; call read for them; define an integer a with initial value one; using while loop while a != -1: read new value of a; using switch test a: case 1 call avg(x,y,z) and print; case 2 call print(x,z); case 3 call min(x,y) and print; case 4 call avgEven(x,z) and print.",
  inputs: ["x=2، y=4، z=7 ثم اختيارات القائمة 1 و2 و3 و4 ثم −1."],
  outputs: ["Avg = 4.33333؛ Odd numbers: 3 5 7؛ Minimum = 2؛ Average even = 4؛ ثم تتوقف الحلقة عند −1."],
  constraints: ["read تستقبل القيم بالمراجع &.", "avg ترجع float وتقسم على 3.0.", "print تعدّ الفردي بين a وb شاملًا للحدين.", "min تُقارن وتعيد الأصغر.", "avgEven تجمع الزوجي وتحتفظ بعدّاد ثم تقسم.", "while(a!=-1) مع قراءة a قبل كل switch."],
  libs: ["<iostream>"], stdin: "2 4 7\n1\n2\n3\n4\n-1",
  code: `#include <iostream>
using namespace std;
void read(float &a, float &b, float &c) {
    cout << "Please Enter x,y,z : ";
    cin >> a >> b >> c;
}
float avg(float a, float b, float c) {
    return (a + b + c) / 3;
}
void print(float a, float b) {
    cout << "The ODD numbers Between: " << a << " And " << b << " is: " << endl;
    for (float i = a; i <= b; i++) {
        if ((int)i % 2 != 0)
            cout << i << " ";
    }
    cout << endl;
}
float min(float a, float b) {
    if (a < b)
        return a;
    else
        return b;
}
float avgEven(float a, float b) {
    float count = 0, even = 0, avg;
    for (float i = a; i <= b; i++) {
        if ((int)i % 2 == 0) {
            even += i;
            ++count;
        }
    }
    avg = even / count;
    return avg;
}
int main() {
    float x, y, z;
    read(x, y, z);
    int a = 1;
    while (a != -1) {
        cout << "Please Enter a The value must between 1-4 or -1 to exit: ";
        cin >> a;
        cout << endl;
        switch (a) {
        case 1:
            cout << "The avg of x,y and z is: " << avg(x, y, z) << endl;
            break;
        case 2:
            print(x, z);
            break;
        case 3:
            cout << "The Minimum number is: " << min(x, y) << endl;
            break;
        case 4:
            cout << "The avg of even Number is: " << avgEven(x, z) << endl;
            break;
        }
    }
    return 0;
}`,
  explain: ["read تستعمل المراجع فتُعدّل x وy وz الأصلية.", "avg(2,4,7) = 13/3 = 4.33333.", "print(2,7) تفحص 2..7 وتطبع الفردي فقط: 3 5 7.", "min(2,4) = 2، وavgEven(2,7) تجمع 2+4+6=12 على 3 قيم = 4.", "الشرط while(a!=-1) يوقف التكرار دون حالة case خاصة بـ−1."],
  traps: ["نسيان & في read فلا تتغير القيم الأصلية.", "فصل الأعداد العشرية بالفاصلة بدل النقطة في cin.", "استخدام i%2 على float؛ الكود المرفق يحوّل (int)i أولًا.", "قسمة even/count على عدد صحيح فلا يظهر الكسر؛ اجعل count float.", "متوسط لا يقسم على صفر: الحدان a وb يجب أن يحتويَا عددًا زوجيًا على الأقل في avgEven."],
 },
 p2: {
  title: "تدريب A: الجمع والزوجية والأكبر ومتوسط الفردي بقائمة read", context: "اكتب read(float&,float&) لقراءة عددين، وSumجمعهما، وPrintEven لطباعة الزوجي بينهما، وMaxNum للأكبر، وAvgOdd لمتوسط الفردي بينهما. اقرأ x وz ثم كرر بقائمة while(a!=-1): اقرأ a واعرض عبر switch: 1 المجموع، 2 طباعة الزوجي، 3 الأكبر، 4 متوسط الفردي. اختبرها بـx=3 وz=8 والاختيارات 1 2 3 4 ثم −1.",
  inputs: ["3 8 ثم 1 و2 و3 و4 و−1."], outputs: ["Sum = 11؛ Evens: 4 6 8؛ Max = 8؛ Avg odd = 5."],
  constraints: ["read بالمراجع", "switch داخل while", "زوجي بين x وz شاملًا", "قسمة عشرية"], libs: ["<iostream>"], stdin: "3 8\n1\n2\n3\n4\n-1",
  code: `#include <iostream>
using namespace std;
void read(float &a, float &b){cin>>a>>b;}
float Sum(float a,float b){return a+b;}
void PrintEven(float a,float b){cout<<"Evens:";for(float i=a;i<=b;i++)if((int)i%2==0)cout<<" "<<i;cout<<endl;}
float MaxNum(float a,float b){return a>b?a:b;}
float AvgOdd(float a,float b){float s=0,c=0;for(float i=a;i<=b;i++)if((int)i%2!=0){s+=i;c++;}return c==0?0:s/c;}
int main(){float x,z;read(x,z);int a=1;while(a!=-1){cin>>a;switch(a){case 1:cout<<"Sum = "<<Sum(x,z)<<endl;break;case 2:PrintEven(x,z);break;case 3:cout<<"Max = "<<MaxNum(x,z)<<endl;break;case 4:cout<<"Avg odd = "<<AvgOdd(x,z)<<endl;break;}}return 0;}`,
  hints: ["read تستدعي cin مرة للعددين.", "في avgOdd اجمع الفردي فقط وعدّه ثم اقسم عليه.", "switch يحتاج break بعد كل حالة، و−1 تترك الحلقة."],
 },
 p3: {
  title: "تدريب B: المنتج ومضاعفات 3 والأكبر ومتوسط الفردي بقائمة read2", context: "عرّف read2 لعددين، وProduct لضربهما، وPrintMult3 لطباعة مضاعفات 3 بينهما، وMaxNum للأكبر، وAvgOdd لمتوسط الفردي. اقرأ x وz ثم كرر بقائمة while(a!=-1): 1 product، 2 إظهار مضاعفات 3، 3 الأكبر، 4 متوسط الفردي. اختبرها بـx=2 وz=9 ثم 1 2 3 4 −1.",
  inputs: ["2 9 ثم 1 2 3 4 −1."], outputs: ["Product = 18؛ Multiples of 3: 3 6 9؛ Max = 9؛ Avg odd = 6."],
  constraints: ["read2 بالمراجع", "مضاعفات 3 بين a وb", "switch داخل while", "print ثم break"], libs: ["<iostream>"], stdin: "2 9\n1\n2\n3\n4\n-1",
  code: `#include <iostream>
using namespace std;
void read2(float &a,float &b){cin>>a>>b;}
float Product(float a,float b){return a*b;}
void PrintMult3(float a,float b){cout<<"Multiples of 3:";for(float i=a;i<=b;i++)if((int)i%3==0)cout<<" "<<i;cout<<endl;}
float MaxNum(float a,float b){return a>b?a:b;}
float AvgOdd(float a,float b){float s=0,c=0;for(float i=a;i<=b;i++)if((int)i%2!=0){s+=i;c++;}return c==0?0:s/c;}
int main(){float x,z;read2(x,z);int a=1;while(a!=-1){cin>>a;switch(a){case 1:cout<<"Product = "<<Product(x,z)<<endl;break;case 2:PrintMult3(x,z);break;case 3:cout<<"Max = "<<MaxNum(x,z)<<endl;break;case 4:cout<<"Avg odd = "<<AvgOdd(x,z)<<endl;break;}}return 0;}`,
 },
},
];
