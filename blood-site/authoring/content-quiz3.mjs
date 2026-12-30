export const quiz3Ideas = [
{
 id: "quiz3-electricity-bill", num: "٥٩", title: "Quiz 3: فاتورة الكهرباء بشرائح المنزل والمتجر", lab: "Quiz 3.pdf — الاختيار المتداخل", difficulty: "متوسط",
 summary: "اقرأ نوع الخدمة H أو S والاستهلاك kW؛ السالب يصبح 1؛ شرائح المنزل 100kW والمتجر 150kW بأسعار مختلفة.",
 p1: {
  title: "فاتورة كهرباء الأردن: منزل أو متجر", source: "Quiz 3.pdf — Electricity Company Billing System",
  original: "Write a C++ program for an electricity company in Jordan to calculate the electricity bill based on the type of service and power consumption.\nIf the service is home: less than 100 kW price 0.05 JD; 100 kW or more price 0.10 JD.\nIf the service is store: less than 150 kW price 0.09 JD; 150 kW or more price 0.16 JD.\nAsk the user to enter the type of service (H or S), then power consumption kW, calculate and display the total bill. If KW is less than 0 make it 1.",
  inputs: ["حرف الخدمة H أو S، ثم KW صحيح.", "المثال: H ثم 120."], outputs: ["اطبع الفاتورة رقمية (أو بصيغة Total bill = … JD في نموذجنا)."],
  constraints: ["if متداخلة: نوع الخدمة ثم الشريحة.", "الكمية <0 تصبح 1.", "الحد 100/150 يدخل الشريحة الأعلى (>=)."], libs: ["<iostream>"], stdin: "H\n120",
  code: `#include <iostream>
using namespace std;
int main() {
    char ser; int kw;
    cin >> ser >> kw;
    if (kw < 0) kw = 1;
    double bill = 0;
    if (ser == 'H') {
        if (kw >= 100) bill = kw * 0.10; else bill = kw * 0.05;
    } else if (ser == 'S') {
        if (kw >= 150) bill = kw * 0.16; else bill = kw * 0.09;
    } else { cout << "Invalid service" << endl; return 0; }
    cout << "Total bill = " << bill << " JD" << endl;
    return 0;
}`,
  explain: ["تصحيح KW أولًا قبل أي حساب.", "نوع الخدمة يحدد شريحتين: H عند 100 وS عند 150.", "المثال H و120: 120≥100 فالناتج 120×0.10=12 JD."],
  traps: ["استعمال > بدل >= فيذهب 100 و150 للشريحة الأرخص.", "احتساب السالب قبل تصحيحه إلى 1.", "معاملة أي حرف غير H كمتجر بدل رفضه."],
 },
 p2: {
  title: "شحن الهاتف: عادي أم سريع", context: "اقرأ نوع الشاحن N عادي أو F سريع وعدد الدقائق. إن كانت الدقائق سالبة اجعلها 1. العادي: أول 60 دقيقة بـ0.02 للدقيقة وما فوقها 0.03. السريع: أول 30 دقيقة بـ0.05 وما فوقها 0.08. اطبع Cost = ثم التكلفة.", inputs: ["F ثم 40."], outputs: ["40 دقيقة سريعة: أول 30×0.05=1.5 والباقي 10×0.08=0.8 فالمجموع 2.3."], constraints: ["if متداخلة", "الدقائق السالبة ← 1", "شريحة الحد نفسها العليا"], libs: ["<iostream>"], stdin: "F\n40",
  code: `#include <iostream>
using namespace std;
int main(){char t;int m;cin>>t>>m;if(m<0)m=1;double c=0;if(t=='N'){if(m<=60)c=m*0.02;else c=60*0.02+(m-60)*0.03;}else if(t=='F'){if(m<=30)c=m*0.05;else c=30*0.05+(m-30)*0.08;}cout<<"Cost = "<<c<<endl;return 0;}`,
  hints: ["احسب الجزء الأول من الشريحة ثم الباقي.", "40>30: 30 دقيقة بـ0.05.", "الباقي 10 دقائق ×0.08=0.8."],
 },
 p3: {
  title: "تصنيف الوزن: خفيف أم ثقيل", context: "اقرأ النوع L خفيف أو H ثقيل والوزن. الوزن السالب يصبح 1. الخفيف حتى 5kg بـ2 للكيلو وما فوقها 3؛ الثقيل حتى 10kg بـ4 وما فوقها 5. اطبع Fee = ثم الأجرة. اختبرها على L و7.", inputs: ["L ثم 7."], outputs: ["Fee = 16."], constraints: ["if متداخلة", "الوزن السالب ←1", "<= الحد في الشريحة الأولى"], libs: ["<iostream>"], stdin: "L\n7",
  code: `#include <iostream>
using namespace std;
int main(){char t;int w;cin>>t>>w;if(w<0)w=1;double f=0;if(t=='L'){if(w<=5)f=w*2;else f=5*2+(w-5)*3;}else if(t=='H'){if(w<=10)f=w*4;else f=10*4+(w-10)*5;}cout<<"Fee = "<<f<<endl;return 0;}`,
 },
},
];
