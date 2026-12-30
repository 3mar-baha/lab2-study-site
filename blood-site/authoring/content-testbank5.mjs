export const testbank5Ideas = [
{
 id: "testbank-p7-mid", num: "٦٥", title: "Testbank ص7 MIDEXAM: قطع، متسلسلة، do-while، ساعة رملية", lab: "Testbank.pdf — ص7 (منتصف الفصل: قرارات، تكرار، أنماط)", difficulty: "صعب",
 summary: "خمس فقرات متتالية: دالة قطعية بدون دوال رياضية، مجموع (i²+2)/(2i) للمضاعف 6 فقط بـwhile، أصغر عدد سالب بـdo-while حتى أول موجب، ثم ساعة رملية 10×10.",
 p1: {
  title: "MIDEXAM ص7: f(x) ثم المتسلسلة ثم أصغر سالب ثم الساعة الرملية", source: "Testbank.pdf — صفحة 7 (صورة ورقة امتحان)",
  original: "1. Print your University ID and your full name as a comment statement.\n2. Compute and print the value of the following function without using math functions, using nested if statement: f = (x+1)^2/(2x+3) if x>2; 3x−5 if x=2; x^3 if x<2.\n3. Use the while loop statement to find and print the sum of: Σ from i=1 to n of (i²+2)/(2i), if i is divisible by 2 and 3.\n4. Use the do while loop to find and print the minimum value of the negative numbers entered by the user; if the user enters positive, the loop ends.\n5. Print the following shape using for nested loop, using n variable for rows and columns=10: hourglass outline (top and bottom rows of 10 stars; pairs of stars move inward to two middle rows of ** then outward).",
  inputs: ["x=3، n=12، ثم الأعداد −4 −9 −2 5 (الموجب 5 ينهي الفقرة 4)."],
  outputs: ["f = 1.77778؛ Sum = 9.25؛ Minimum negative = −9؛ ثم 10 أسطر الساعة الرملية."],
  constraints: ["تعليق بالرقم الجامعي والاسم أول البرنامج.", "f بشرط متداخل ولا تُستعمل pow.", "المتسلسلة تجمع الحد فقط عندما i%2==0 وi%3==0.", "do-while يستمر حتى إدخال موجب، والموجب لا يدخل في الأصغر.", "الشكل 10 صفوف و10 أعمدة؛ النجمة عند العمود k أو 9−k مع k=min(r,9−r)، والصفان الأول والأخير كاملان."],
  libs: ["<iostream>"], stdin: "3\n12\n-4 -9 -2 5",
  code: `#include <iostream>
using namespace std;
int main() {
    // 202410001 Student Name
    int x;
    cin >> x;
    double f;
    if (x > 2)
        f = (double)(x + 1) * (x + 1) / (2 * x + 3);
    else if (x == 2)
        f = 3 * x - 5;
    else
        f = (double)x * x * x;
    cout << "f = " << f << endl;

    int n;
    cin >> n;
    double sum = 0;
    int i = 1;
    while (i <= n) {
        if (i % 2 == 0 && i % 3 == 0)
            sum += (i * i + 2) / (2.0 * i);
        i++;
    }
    cout << "Sum = " << sum << endl;

    int num, minNeg = 0;
    bool found = false;
    cout << "Enter numbers (positive ends): ";
    do {
        cin >> num;
        if (num < 0) {
            if (!found || num < minNeg) minNeg = num;
            found = true;
        }
    } while (num <= 0);
    if (found) cout << "Minimum negative = " << minNeg << endl;
    else cout << "No negative numbers" << endl;

    int rows = 10, cols = 10;
    for (int r = 0; r < rows; r++) {
        int k = r < rows - 1 - r ? r : rows - 1 - r;
        if (r == 0 || r == rows - 1) {
            for (int c = 0; c < cols; c++) cout << "*";
        } else {
            for (int c = 0; c < cols; c++) {
                if (c == k || c == cols - 1 - k) cout << "*";
                else cout << " ";
            }
        }
        cout << endl;
    }
    return 0;
}`,
  explain: ["x=3>2: (4)²/(2·3+3)=16/9=1.77778. لولا تحويل البسط إلى double لكانت القسمة صحيحة.", "الشروط المطلوبة للمتسلسلة i%2==0 وi%3==0 تجعل الحدود للمضاعفات 6 فقط: عند n=12 الحدان i=6 وi=12 ومجموعهما 9.25.", "do-while يقرأ مرة على الأقل؛ يُحدَّث minNeg للسالب فقط، والموجب 5 ينهي التكرار ويُستثنى من المقارنة.", "الساعة الرملية: r=0 وr=9 صفان كاملان؛ لبقية الصفوف k=min(r,9−r) فتكون النجمة في العمودين k و9−k، فالصف 4 والصف 5 يعطيان ** في الوسط."],
  traps: ["قسمة صحيحة في f أو في حد المتسلسلة إن كتبت 2*i بدل 2.0*i.", "جمع كل i بدل المضاعفات 6 فقط، أو البدء من i=0 فتصبح القسمة على صفر.", "إدخال الموجب الأول في do-while ثم مقارنته ضمن السالب فيختفي أصغر سالب صحيح.", "for(i=0;i<rows;i++) مع k=r دائمًا يعطي مثلثًا لا ساعة رملية؛ يجب عكس k في النصف الثاني.", "نسيان الصفين الكاملين أعلى وأسفل أو ترك مسافات في طرفي الصف الكامل."],
 },
 p2: {
  title: "Practice A: قطع ومتسلسلة فردية وساعة 6×6", context: "اقرأ x ثم احسب f=(x−1)²/(x+2) إذا x>1، و2x+1 إذا x=1، وx² إذا x<1 (بدون دوال رياضية). اقرأ n ثم اجمع بـwhile الحدود (i²+1)/(2i) للأعداد الفردية i فقط. اقرأ أعدادًا بـdo-while حتى أول موجب واطبع أصغر سالب. أخيرًا اطبع إطار ساعة رملية 6×6 بالنجوم (صف كامل أعلى وآخر، ونجمتان تتقاربان حتى ** في الوسط). اختبرها بـx=3 وn=7 والأعداد −3 −8 −1 4.",
  inputs: ["3، 7، ثم −3 −8 −1 4."], outputs: ["f = 0.8، ثم Sum ≈ 8.8381، وMinimum negative = −8، ثم شكل 6×6."],
  constraints: ["قطع بـif/else if/else", "while للفردي فقط", "do-while حتى موجب", "ساعة 6×6: k=min(r,5−r)، والصف 0 و5 كاملان"], libs: ["<iostream>"], stdin: "3\n7\n-3 -8 -1 4",
  code: `#include <iostream>
using namespace std;
int main(){int x;cin>>x;double f;if(x>1)f=(double)(x-1)*(x-1)/(x+2);else if(x==1)f=2*x+1;else f=(double)x*x;cout<<"f = "<<f<<endl;int n;cin>>n;double s=0;int i=1;while(i<=n){if(i%2!=0)s+=(i*i+1)/(2.0*i);i++;}cout<<"Sum = "<<s<<endl;int num,minNeg=0;bool found=false;do{cin>>num;if(num<0){if(!found||num<minNeg)minNeg=num;found=true;}}while(num<=0);if(found)cout<<"Minimum negative = "<<minNeg<<endl;else cout<<"No negative numbers"<<endl;int rows=6,cols=6;for(int r=0;r<rows;r++){int k=r<rows-1-r?r:rows-1-r;if(r==0||r==rows-1){for(int c=0;c<cols;c++)cout<<"*";}else{for(int c=0;c<cols;c++){if(c==k||c==cols-1-k)cout<<"*";else cout<<" ";}}cout<<endl;}return 0;}`,
  hints: ["x=3: 2²/5=0.8.", "n=7: الحدود عند i=1 و3 و5 و7 فقط، واجمعها في double.", "بعد −3 و−8 و−1 يصل 4 فيتوقف do-while، والأصغر −8.", "في 6×6: الصف 0 ثم k=1 ثم k=2 ثم k=2 ثم k=1 ثم الصف الأخير."],
 },
 p3: {
  title: "Practice B: قطع ومضاعفات 4 وساعة 8×8", context: "اقرأ x واحسب f=(x+2)²/(x+1) إذا x>0، و2x+3 إذا x=0، وx² إذا x<0. اقرأ n واجمع بـwhile الحدود (i²+2)/(4i) للمضاعفات 4 فقط. اقرأ أعدادًا بـdo-while حتى أول موجب واطبع أصغر سالب. أخيرًا اطبع إطار ساعة رملية 8×8. اختبرها بـx=3 وn=12 والأعداد −5 −2 −7 1.",
  inputs: ["3، 12، ثم −5 −2 −7 1."], outputs: ["f = 6.25، ثم Sum = 6.22917، وMinimum negative = −7، ثم شكل 8×8."],
  constraints: ["قطع if/else if/else", "while للمضاعفات 4", "do-while حتى موجب", "ساعة 8×8: k=min(r,7−r) والصف 0 و7 كاملان"], libs: ["<iostream>"], stdin: "3\n12\n-5 -2 -7 1",
  code: `#include <iostream>
using namespace std;
int main(){int x;cin>>x;double f;if(x>0)f=(double)(x+2)*(x+2)/(x+1);else if(x==0)f=2*x+3;else f=(double)x*x;cout<<"f = "<<f<<endl;int n;cin>>n;double s=0;int i=1;while(i<=n){if(i%4==0)s+=(i*i+2)/(4.0*i);i++;}cout<<"Sum = "<<s<<endl;int num,minNeg=0;bool found=false;do{cin>>num;if(num<0){if(!found||num<minNeg)minNeg=num;found=true;}}while(num<=0);if(found)cout<<"Minimum negative = "<<minNeg<<endl;else cout<<"No negative numbers"<<endl;int rows=8,cols=8;for(int r=0;r<rows;r++){int k=r<rows-1-r?r:rows-1-r;if(r==0||r==rows-1){for(int c=0;c<cols;c++)cout<<"*";}else{for(int c=0;c<cols;c++){if(c==k||c==cols-1-k)cout<<"*";else cout<<" ";}}cout<<endl;}return 0;}`,
 },
},
];

