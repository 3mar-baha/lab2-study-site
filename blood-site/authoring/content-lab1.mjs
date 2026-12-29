export const lab1Ideas = [
{
 id: "vs2022-first-project", num: "٣٦", title: "إنشاء مشروع Visual Studio 2022 وتشغيل أول برنامج", lab: "لاب 1 — مشروع C++ في Visual Studio 2022", difficulty: "سهل",
 summary: "خطوات إنشاء Empty Project وإضافة ملف .cpp ثم الترجمة بـ Ctrl+F7 والتشغيل بـ Ctrl+F5.",
 p1: {
  title: "من فتح Visual Studio إلى تشغيل البرنامج", source: "Lab1-Create-VS2022-Project.pdf — خطوات اللاب الرسمي",
  original: "Lab 1: Add C++ Project Using Visual Studio 2022\n1. Double-click using the mouse on the Visual Studio 2022 located at your Desktop.\n2. In the Visual Studio 2022 main window, choose Create a new project.\n3. In the next window, choose C++ from the first menu, Windows from the second menu, and All project types from the third menu.\n4. Choose the Empty Project template then click on Next button.\n5. In the last window, Write the C++ Project name, and specify the location of the project at the hard disk, click on Create button.\n6. From the solution explorer window, Right click on Source files-> Add -> New Item.\n7. From the (Add New Item) window, choose C++ File (.cpp), write a name for the file, and then click Add.\n8. Write the C++ code inside the C++ file.\n9. To compile the file, from the menu bar choose build -> Compile(Ctrl+F7).\n10. To execute the file, from the menu bar choose Debug-> Start Without Debugging (Ctrl +F5).",
  inputs: ["لا إدخال في برنامج المثال."], outputs: ["بعد الترجمة والتشغيل تظهر نافذة Console وفيها: Hello, World!"],
  constraints: ["اختر Empty Project ثم أضف C++ File (.cpp) من Source Files.", "الترجمة Ctrl+F7 من Build ← Compile.", "التشغيل Ctrl+F5 من Debug ← Start Without Debugging."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
  explain: ["ابدأ من Create a new project ثم مرّحات C++ وWindows وAll project types واختر Empty Project.", "المشروع الفارغ لا يحتوي ملف مصدر: من Solution Explorer انقر يمينًا على Source Files ثم Add ← New Item واختر C++ File (.cpp).", "اكتب الكود في الملف واحفظه، ثم Ctrl+F7 للترجمة ومعالجة الأخطاء، ثم Ctrl+F5 للتشغيل ورؤية الناتج في Console."],
  traps: ["اختيار Console App جاهز بدل Empty Project ثم إضافة main ثانية فيخطئ الرابط.", "كتابة الكود دون حفظ الملف قبل الترجمة.", "الخلط بين Ctrl+F7 للترجمة وCtrl+F5 للتشغيل."],
 },
 p2: {
  title: "أول مشروع باسم Practice1", context: "أنشئ Empty Project باسم Practice1، أضف ملف main.cpp، واكتب برنامجًا يطبع سطرين: Welcome to C++ ثم Lab 1 ready. ترجم بـ Ctrl+F7 وشغّل بـ Ctrl+F5. ما الناتج؟",
  inputs: [], outputs: ["Welcome to C++ ثم Lab 1 ready، كل في سطر."], constraints: ["ابدأ بمشروع فارغ وأضف main.cpp.", "استعمل cout وendl."], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main() {
    cout << "Welcome to C++" << endl;
    cout << "Lab 1 ready" << endl;
    return 0;
}`,
  hints: ["المشروع الفارغ ثم Add New Item → C++ File (.cpp).", "سطران من cout وكل سطر ينتهي بـ endl.", "احفظ ثم Ctrl+F7 للترجمة وCtrl+F5 للتشغيل."],
 },
 p3: {
  title: "مساري الأول في الترجمة", context: "في امتحان عملي: أنشئ Empty Project باسم PathExam وأضف main.cpp يطبع: C++ path ثم Compile ثم Run. اكتب البرنامج.",
  inputs: [], outputs: ["C++ path ثم Compile ثم Run، كل في سطر."], constraints: ["مشروع فارغ وملف .cpp", "الترجمة Ctrl+F7 والتشغيل Ctrl+F5"], libs: ["<iostream>"], stdin: "",
  code: `#include <iostream>
using namespace std;
int main() {
    cout << "C++ path" << endl;
    cout << "Compile" << endl;
    cout << "Run" << endl;
    return 0;
}`,
 },
},
];
