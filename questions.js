// Java Programming Questions Database
// Created for: م/ عبدالله جلال (جامعة الدلتا للعلوم والتكنولوجيا)

const QUESTIONS_DATABASE = [
  {
    id: 1,
    category: "Constants & Printing",
    question: "Which Java keyword is used to declare a constant?",
    code: "",
    options: ["static", "constant", "fixed", "final"],
    answer: "D",
    explanation: "في لغة الجافا، يتم استخدام الكلمة المحجوزة <code>final</code> لتعريف الثوابت. بمجرد تعريف متغير كـ <code>final</code>، لا يمكن تعديل قيمته أثناء تشغيل البرنامج."
  },
  {
    id: 2,
    category: "Constants & Printing",
    question: "What is the output of the following code snippet?",
    code: "final int X = 10;\nSystem.out.println(X);",
    options: ["final", "X", "10", "Error"],
    answer: "C",
    explanation: "تم تعريف الثابت <code>X</code> بالقيمة <code>10</code>. عند طباعة <code>X</code> باستخدام <code>System.out.println</code>، سيتم طباعة قيمته المخزنة وهي <code>10</code>."
  },
  {
    id: 3,
    category: "Constants & Printing",
    question: "What happens if you try to change the value of a final variable?",
    code: "",
    options: ["The variable becomes double", "A compiler error occurs", "The value changes once only", "The program compiles normally"],
    answer: "B",
    explanation: "بما أن المتغير المعرف بـ <code>final</code> هو ثابت لا يمكن تعديل قيمته، فإن محاولة تغيير قيمته ستؤدي مباشرة إلى خطأ أثناء الترجمة (Compiler Error)."
  },
  {
    id: 4,
    category: "Constants & Printing",
    question: "Which declaration is correct for a constant number of months?",
    code: "",
    options: ["int final MONTHS = 12;", "final int NUMBER_OF_MONTHS = 12;", "constant int MONTHS = 12;", "fixed int MONTHS = 12;"],
    answer: "B",
    explanation: "الصيغة الصحيحة لتعريف الثوابت في جافا هي كتابة الكلمة المحجوزة <code>final</code> أولاً، ثم نوع البيانات (مثال: <code>int</code>)، ثم اسم الثابت متبوعاً بالقيمة."
  },
  {
    id: 5,
    category: "Constants & Printing",
    question: "Which statement prints text and then moves to a new line?",
    code: "",
    options: ["print.out()", "System.in.println()", "System.out.println()", "System.out.print()"],
    answer: "C",
    explanation: "الدالة <code>System.out.println()</code> تقوم بطباعة النص الممرر إليها ثم تنتقل تلقائياً إلى سطر جديد، على عكس دالة <code>print()</code> التي تطبع وتترك المؤشر في نفس السطر."
  },
  {
    id: 6,
    category: "Constants & Printing",
    question: "What is the output of the following statements?",
    code: "System.out.print(\"Hi\");\nSystem.out.print(\"Java\");",
    options: ["Hi Java", "HiJava", "Hi\\nJava", "JavaHi"],
    answer: "B",
    explanation: "بما أنه تم استخدام دالة <code>print()</code> (وليس <code>println</code>)، فلن يتم الانتقال إلى سطر جديد، كما أنه لا توجد مسافة بين الكلمتين، فسيتم طباعتهما متلاصقتين: <code>HiJava</code>."
  },
  {
    id: 7,
    category: "Constants & Printing",
    question: "What is the main difference between print and println?",
    code: "",
    options: ["print always adds a tab", "println cannot print strings", "println adds a new line after printing", "print uses numbers only"],
    answer: "C",
    explanation: "الفرق الرئيسي هو أن <code>println()</code> تضيف سطرًا جديدًا (Newline) تلقائياً بعد طباعة المحتوى، في حين أن <code>print()</code> تطبع المحتوى وتترك المؤشر في نفس السطر."
  },
  {
    id: 8,
    category: "Constants & Printing",
    question: "Which statement correctly prints: 'The sum is: 20' when sum = 20?",
    code: "int sum = 20;",
    options: [
      "System.print.out(\"The sum is: \" + sum);",
      "System.out.println(The sum is: + sum);",
      "System.out.println(\"The sum is: \" + sum);",
      "System.out.println(\"The sum is: sum\");"
    ],
    answer: "C",
    explanation: "لطباعة نص مدمج مع قيمة متغير، نضع النص بين علامتي تنصيص مزدوجة <code>\"The sum is: \"</code> ثم نستخدم عامل الدمج (Concatenation) وهو علامة <code>+</code> متبوعة باسم المتغير <code>sum</code>."
  },
  {
    id: 9,
    category: "Escape Sequences",
    question: "Which escape sequence is used for a new line?",
    code: "",
    options: ["\\\\", "\\\"", "\\t", "\\n"],
    answer: "D",
    explanation: "تستخدم الرمز التعبيري (Escape Sequence) المتمثل في <code>\\n</code> للانتقال إلى سطر جديد في مخرجات الكونسول."
  },
  {
    id: 10,
    category: "Escape Sequences",
    question: "Which escape sequence is used for a tab space (horizontal tab)?",
    code: "",
    options: ["\\'", "\\t", "\\b", "\\n"],
    answer: "B",
    explanation: "يستخدم الرمز <code>\\t</code> لإضافة مسافة جدولة أفقية (Tab Space) وتساوي تقريباً 4 إلى 8 مسافات فارغة."
  },
  {
    id: 11,
    category: "Escape Sequences",
    question: "Which code prints: Hi, welcome to \"American Academy\".?",
    code: "",
    options: [
      "System.out.println(\"Hi, welcome to \\\"American Academy\\\".\");",
      "System.out.println('Hi, welcome to \"American Academy\".');",
      "System.out.println(\"Hi, welcome to \\American Academy\\.\");",
      "System.out.println(\"Hi, welcome to \"American Academy\".\");"
    ],
    answer: "A",
    explanation: "لطباعة علامات التنصيص المزدوجة داخل نص محاط بالفعل بعلامات تنصيص، يجب استخدام الرمز <code>\\\"</code> لكي يفهم المترجم أنها جزء من النص وليست نهاية السلسلة النصية."
  },
  {
    id: 12,
    category: "Escape Sequences",
    question: "Which escape sequence is used to print a backslash (\\) character?",
    code: "",
    options: ["\\s", "\\b", "\\/", "\\\\"],
    answer: "D",
    explanation: "لطباعة رمز مائلة عكسية واحدة (Backslash <code>\\</code>)، يجب كتابتها مرتين متتاليتين <code>\\\\</code> لأن الشرطة المائلة الواحدة تعتبر بداية لرمز تعبيري خاص."
  },
  {
    id: 13,
    category: "Escape Sequences",
    question: "What is the output of the following statement?",
    code: "System.out.println(\"Good Morning\\nHow are you?\");",
    options: [
      "Good Morning How are you? on one line",
      "Good Morning and How are you? on two separate lines",
      "A compiler error",
      "Good Morning\\nHow are you?"
    ],
    answer: "B",
    explanation: "الرمز <code>\\n</code> سيفصل النص ليتم طباعة 'Good Morning' في السطر الأول، و 'How are you?' في السطر الثاني."
  },
  {
    id: 14,
    category: "Operators & Math",
    question: "Which operator is used for addition in Java?",
    code: "",
    options: ["+", "-", "*", "%"],
    answer: "A",
    explanation: "العامل <code>+</code> هو المستخدم لعملية الجمع الحسابي للمتغيرات الرقمية، كما يستخدم لدمج النصوص."
  },
  {
    id: 15,
    category: "Operators & Math",
    question: "What is the value of 31 / 6 when both numbers are integers in Java?",
    code: "int result = 31 / 6;",
    options: ["6", "5", "5.16", "1"],
    answer: "B",
    explanation: "عند قسمة عددين صحيحين (integer division) في جافا، يتم إهمال الكسر العشري تماماً وتقريب الناتج إلى أقرب عدد صحيح أصغر. <code>31 / 6 = 5</code> (والباقي 1)."
  },
  {
    id: 16,
    category: "Operators & Math",
    question: "What is the value of the expression 31 % 6?",
    code: "int remainder = 31 % 6;",
    options: ["0", "1", "6", "5"],
    answer: "B",
    explanation: "العامل <code>%</code> (Modulus) يعطي باقي القسمة. حاصل قسمة 31 على 6 هو 5 والباقي هو <code>1</code> لأن <code>(6 * 5 = 30)</code> و <code>31 - 30 = 1</code>."
  },
  {
    id: 17,
    category: "Operators & Math",
    question: "Which operator returns the remainder after division?",
    code: "",
    options: ["+", "*", "%", "/"],
    answer: "C",
    explanation: "عامل باقي القسمة (Remainder/Modulus) في لغة الجافا يرمز له بالنسبة المئوية <code>%</code>."
  },
  {
    id: 18,
    category: "Operators & Math",
    question: "What is the output of the following code snippet?",
    code: "int n1 = 225, n2 = 115;\nSystem.out.println(n1 + n2);",
    options: ["340", "110", "Error", "225115"],
    answer: "A",
    explanation: "يتم جمع قيم المتغيرين <code>225 + 115</code> والنتيجة هي <code>340</code> ويتم طباعتها في الكونسول."
  },
  {
    id: 19,
    category: "Operators & Math",
    question: "What is the result of 10 * 2?",
    code: "",
    options: ["20", "8", "5", "12"],
    answer: "A",
    explanation: "العلامة <code>*</code> ترمز لعملية الضرب الحسابية، وحاصل ضرب 10 في 2 يساوي <code>20</code>."
  },
  {
    id: 20,
    category: "Operators & Math",
    question: "What is the result of 10 - 2?",
    code: "",
    options: ["12", "5", "8", "20"],
    answer: "C",
    explanation: "عملية طرح بسيطة <code>10 - 2 = 8</code>."
  },
  {
    id: 21,
    category: "Increment & Decrement",
    question: "What does the ++ operator do?",
    code: "",
    options: ["Decreases a variable by 1", "Increases a variable by 1", "Multiplies a variable by 2", "Divides a variable by 2"],
    answer: "B",
    explanation: "عامل الزيادة الأحادية <code>++</code> يقوم بزيادة قيمة المتغير الرقمي بمقدار <code>1</code>."
  },
  {
    id: 22,
    category: "Increment & Decrement",
    question: "What does the -- operator do?",
    code: "",
    options: ["Sets a variable to zero", "Decreases a variable by 1", "Increases a variable by 1", "Prints a variable"],
    answer: "B",
    explanation: "عامل النقصان الأحادي <code>--</code> يقوم بإنقاص قيمة المتغير بمقدار <code>1</code>."
  },
  {
    id: 23,
    category: "Increment & Decrement",
    question: "What is the output of the following code snippet?",
    code: "int i = 6;\nint j = ++i;\nSystem.out.println(i + \",\" + j);",
    options: ["7,7", "7,6", "6,7", "6,6"],
    answer: "A",
    explanation: "استخدام الزيادة القبلية <code>++i</code> يزيد قيمة <code>i</code> أولاً لتصبح <code>7</code>، ثم يتم إسناد القيمة الجديدة إلى <code>j</code>. بالتالي كلا المتغيرين يساوي <code>7</code>."
  },
  {
    id: 24,
    category: "Increment & Decrement",
    question: "What is the output of the following code snippet?",
    code: "int i = 6;\nint j = i++;\nSystem.out.println(i + \",\" + j);",
    options: ["6,6", "7,7", "6,7", "7,6"],
    answer: "D",
    explanation: "استخدام الزيادة البعدية <code>i++</code> يسند القيمة الحالية لـ <code>i</code> (وهي <code>6</code>) إلى المتغير <code>j</code> أولاً، ثم تزيد قيمة <code>i</code> لتصبح <code>7</code>. النتيجة المطبوعة هي <code>7,6</code>."
  },
  {
    id: 25,
    category: "Increment & Decrement",
    question: "What is the output of the following code snippet?",
    code: "int i = 6;\nint j = --i;\nSystem.out.println(i + \",\" + j);",
    options: ["6,6", "5,6", "6,5", "5,5"],
    answer: "D",
    explanation: "عامل النقصان القبلي <code>--i</code> ينقص <code>i</code> أولاً لتصبح <code>5</code>، ثم يسندها إلى <code>j</code>. تصبح قيمتا المتغيرين <code>5</code> و <code>5</code>."
  },
  {
    id: 26,
    category: "Increment & Decrement",
    question: "Given: int count = 15; int a = count++; what is the value of a?",
    code: "int count = 15;\nint a = count++;",
    options: ["16", "Error", "14", "15"],
    answer: "D",
    explanation: "بما أن الزيادة بعدية <code>count++</code>، فسيتم أخذ القيمة الأصلية للمتغير <code>count</code> (وهي <code>15</code>) وإسنادها لـ <code>a</code> أولاً، ثم يزداد <code>count</code> ليصبح 16."
  },
  {
    id: 27,
    category: "Increment & Decrement",
    question: "Given: int count = 15; count++; what is the value of count?",
    code: "int count = 15;\ncount++;",
    options: ["Error", "16", "15", "14"],
    answer: "B",
    explanation: "العملية <code>count++</code> تزيد قيمة المتغير بمقدار سطر واحد، لذلك تصبح قيمة <code>count</code> هي <code>16</code>."
  },
  {
    id: 28,
    category: "Operators & Math",
    question: "Which operation has the highest priority/precedence among the following?",
    code: "",
    options: ["Parentheses", "Subtraction", "Addition", "Division"],
    answer: "A",
    explanation: "الأقواس <code>()</code> لها الأولوية القصوى في لغة الجافا ويتم تنفيذ العمليات بداخلها أولاً قبل أي عوامل أخرى."
  },
  {
    id: 29,
    category: "Operators & Math",
    question: "What is the result of the following expression?",
    code: "int result = 25 - 5 * 4 / 2 - 10 + 4;",
    options: ["-6", "9", "34", "25"],
    answer: "B",
    explanation: "نحسب الأولوية كالتالي:\n1) الضرب: <code>5 * 4 = 20</code>\n2) القسمة: <code>20 / 2 = 10</code>\nتصبح المعادلة: <code>25 - 10 - 10 + 4</code>\n3) الطرح والجمع من اليسار لليمين:\n<code>25 - 10 = 15</code>\n<code>15 - 10 = 5</code>\n<code>5 + 4 = 9</code>."
  },
  {
    id: 30,
    category: "Scanner & Input",
    question: "Which Java class is commonly used to read input from the keyboard?",
    code: "",
    options: ["Scanner", "Keyboard", "System", "Input"],
    answer: "A",
    explanation: "كلاس <code>Scanner</code> المتواجد في مكتبة جافا هو الكلاس الأكثر شيوعاً لقراءة المدخلات من لوحة المفاتيح عبر الكونسول."
  },
  {
    id: 31,
    category: "Scanner & Input",
    question: "Which package must be imported to use the Scanner class?",
    code: "",
    options: ["java.lang.Scanner", "java.io.Scanner", "java.input.Scanner", "java.util.Scanner"],
    answer: "D",
    explanation: "يتواجد كلاس الماسح الضوئي (Scanner) داخل الحزمة <code>java.util</code>، ولذلك يجب كتابة <code>import java.util.Scanner;</code> في بداية الملف."
  },
  {
    id: 32,
    category: "Scanner & Input",
    question: "Which statement correctly creates a Scanner object for keyboard input?",
    code: "",
    options: [
      "new Scanner input = System.in;",
      "Scanner input = Scanner(System.in);",
      "Scanner input = new System.in();",
      "Scanner input = new Scanner(System.in);"
    ],
    answer: "D",
    explanation: "الصيغة الصحيحة لتعريف كائن Scanner هي: <code>Scanner input = new Scanner(System.in);</code> حيث يمثل <code>System.in</code> تيار المدخلات القياسي."
  },
  {
    id: 33,
    category: "Scanner & Input",
    question: "Which Scanner method is used to read an integer value?",
    code: "",
    options: ["nextInt()", "nextLineInt()", "readInt()", "getInt()"],
    answer: "A",
    explanation: "الدالة <code>nextInt()</code> التابعة لكائن Scanner تستخدم لالتقاط وقراءة العدد الصحيح القادم من المدخلات."
  },
  {
    id: 34,
    category: "Scanner & Input",
    question: "Which Scanner method is used to read a double value?",
    code: "",
    options: ["readDouble()", "getDouble()", "inputDouble()", "nextDouble()"],
    answer: "D",
    explanation: "الدالة <code>nextDouble()</code> تستخدم لالتقاط وقراءة القيم الرقمية ذات الفاصلة العائمة (Double precision decimal)."
  },
  {
    id: 35,
    category: "Decision Making (If-Else)",
    question: "What is the main purpose of control statements in Java?",
    code: "",
    options: [
      "To print text only",
      "To import packages only",
      "To declare constants only",
      "To control the order of program execution"
    ],
    answer: "D",
    explanation: "جمل التحكم (Control Statements) تهدف إلى التحكم في مسار وتدفق تنفيذ الأكواد البرمجية بناءً على شروط أو تكرارات معينة."
  },
  {
    id: 36,
    category: "Decision Making (If-Else)",
    question: "Which of the following is a decision-making statement in Java?",
    code: "",
    options: ["if statement", "class statement", "println statement", "import statement"],
    answer: "A",
    explanation: "تعتبر جملة <code>if</code> هي الأداة الأساسية لاتخاذ القرارات (Decision-Making) بناءً على شرط منطقي يعود بقيمة true أو false."
  },
  {
    id: 37,
    category: "Decision Making (If-Else)",
    question: "Which operator is used to test equality in Java?",
    code: "",
    options: ["=", "<=", "!=", "=="],
    answer: "D",
    explanation: "يستخدم المعامل <code>==</code> للتحقق مما إذا كان الطرفان متساويين، في حين أن <code>=</code> المفردة هي معامل تخصيص القيم للمتغيرات."
  },
  {
    id: 38,
    category: "Decision Making (If-Else)",
    question: "Which operator means 'not equal to' in Java?",
    code: "",
    options: ["==", "!=", ">=", "<"],
    answer: "B",
    explanation: "العامل <code>!=</code> يعبر عن عدم المساواة (Not equal to) في جافا."
  },
  {
    id: 39,
    category: "Decision Making (If-Else)",
    question: "What is the result of the condition (5 > 3)?",
    code: "",
    options: ["5", "false", "3", "true"],
    answer: "D",
    explanation: "بما أن الرقم 5 أكبر فعلاً من الرقم 3، فإن نتيجة هذا التعبير المنطقي هي <code>true</code>."
  },
  {
    id: 40,
    category: "Decision Making (If-Else)",
    question: "What is the result of the condition (4 <= 2)?",
    code: "",
    options: ["4", "false", "2", "true"],
    answer: "B",
    explanation: "الشرط يتحقق إذا كانت 4 أصغر من أو تساوي 2. وبما أن هذا غير صحيح، تعود العملية بالقيمة المنطقية <code>false</code>."
  },
  {
    id: 41,
    category: "Decision Making (If-Else)",
    question: "Which condition checks whether x is greater than or equal to 10?",
    code: "",
    options: ["x => 10", "x >= 10", "x =< 10", "x == 10"],
    answer: "B",
    explanation: "رمز معامل 'أكبر من أو يساوي' في جافا هو <code>>=</code>. الترتيب مهم حيث يكتب رمز المقارنة ثم التساوي."
  },
  {
    id: 42,
    category: "Decision Making (If-Else)",
    question: "What happens when the condition of an if statement is true?",
    code: "",
    options: [
      "The condition is ignored",
      "The else block must execute",
      "The program stops immediately",
      "The if block is executed"
    ],
    answer: "D",
    explanation: "عندما يتحقق شرط جملة الـ <code>if</code> (يعود بـ true)، يتم الدخول وتنفيذ الأكواد المتواجدة داخل كتلة (block) الـ if."
  },
  {
    id: 43,
    category: "Decision Making (If-Else)",
    question: "What happens when the condition of an if statement is false and there is no else block?",
    code: "",
    options: [
      "The if block is skipped",
      "The if block is executed",
      "A compiler error always occurs",
      "The condition becomes true"
    ],
    answer: "A",
    explanation: "إذا كانت نتيجة الشرط <code>false</code> ولا يوجد كتلة <code>else</code> بديلة، يتخطى البرنامج كتلة الـ <code>if</code> بالكامل ويكمل تنفيذ ما بعدها."
  },
  {
    id: 44,
    category: "Decision Making (If-Else)",
    question: "Which syntax is correct for an if statement?",
    code: "",
    options: ["if x > 0 then { }", "if x > 0 { }", "if (x > 0) { }", "if {x > 0} ( )"],
    answer: "C",
    explanation: "في جافا، يجب إحاطة الشرط الخاص بجملة الـ <code>if</code> بين قوسين دائريين <code>(x > 0)</code> متبوعاً بجسم الجملة داخل أقواس متعرجة."
  },
  {
    id: 45,
    category: "Decision Making (If-Else)",
    question: "Which statement correctly checks if num is positive?",
    code: "",
    options: ["if (num == 0)", "if (num != positive)", "if (num < 0)", "if (num > 0)"],
    answer: "D",
    explanation: "يكون العدد موجباً إذا كان أكبر من الصفر تماماً، لذا نستخدم الشرط <code>num > 0</code>."
  },
  {
    id: 46,
    category: "Decision Making (If-Else)",
    question: "What is the purpose of an if-else statement?",
    code: "",
    options: [
      "To choose between two possible blocks of code",
      "To repeat code many times",
      "To import a class",
      "To create a constant"
    ],
    answer: "A",
    explanation: "الهدف من جملة <code>if-else</code> هو الاختيار بين مسارين برمجين بديلين؛ ينفذ الأول إذا كان الشرط صحيحاً وينفذ الثاني إذا كان الشرط خاطئاً."
  },
  {
    id: 47,
    category: "Decision Making (If-Else)",
    question: "If the condition in an if-else statement is false, which block executes?",
    code: "",
    options: ["no block ever executes", "else block", "if block", "both blocks"],
    answer: "B",
    explanation: "إذا كان الشرط خاطئاً (false)، يتم الانتقال مباشرة لتنفيذ الأكواد الموجودة بداخل كتلة <code>else</code>."
  },
  {
    id: 48,
    category: "Decision Making (If-Else)",
    question: "Which syntax is correct?",
    code: "",
    options: [
      "if x > 0 { } else",
      "if (x > 0) else { }",
      "if (x > 0) { } else { }",
      "else (x > 0) { }"
    ],
    answer: "C",
    explanation: "هذا يمثل الهيكل النحوي السليم لجملة الشرط البديل <code>if (condition) { ... } else { ... }</code> في جافا."
  },
  {
    id: 49,
    category: "Decision Making (If-Else)",
    question: "Which condition can be used to check if a number is even?",
    code: "",
    options: ["num % 2 == 0", "num * 2 == 0", "num / 2 == 0", "num + 2 == 0"],
    answer: "A",
    explanation: "العدد الزوجي هو الذي يقبل القسمة على 2 بدون باقٍ، لذا نستخدم تعبير باقي القسمة: <code>num % 2 == 0</code>."
  },
  {
    id: 50,
    category: "Decision Making (If-Else)",
    question: "Which condition can be used to check if a number is odd?",
    code: "",
    options: ["num % 2 == 1", "num % 2 == 0", "num / 2 == 1", "num + 1 == 0"],
    answer: "A",
    explanation: "العدد الفردي يترك باقياً قيمته 1 عند قسمته على 2، وبالتالي نستخدم التعبير <code>num % 2 == 1</code> (أو <code>num % 2 != 0</code>)."
  },
  {
    id: 51,
    category: "Decision Making (If-Else)",
    question: "For int num = 8, what does the condition (num % 2 == 0) return?",
    code: "int num = 8;",
    options: ["8", "false", "0 only", "true"],
    answer: "D",
    explanation: "العدد 8 زوجي، وباقي قسمته على 2 هو 0. التعبير <code>0 == 0</code> يعود بالقيمة المنطقية الصحيحة <code>true</code>."
  },
  {
    id: 52,
    category: "Decision Making (If-Else)",
    question: "When should an if-else-if ladder be used?",
    code: "",
    options: [
      "When testing multiple conditions",
      "When printing one sentence only",
      "When declaring a package",
      "When using one constant only"
    ],
    answer: "A",
    explanation: "نستخدم السلم الشرطي <code>if-else-if</code> عند وجود شروط متعددة ومستقلة يراد فحصها بالتتابع واختيار مسار واحد فقط منها."
  },
  {
    id: 53,
    category: "Decision Making (If-Else)",
    question: "In an if-else-if ladder, what happens after one condition is true?",
    code: "",
    options: [
      "All remaining conditions must execute",
      "Only the final else executes",
      "Its block executes and the rest are skipped",
      "The program gives a syntax error"
    ],
    answer: "C",
    explanation: "بمجرد تحقق أول شرط صحيح في السلم الشرطي، تُنفذ الأكواد الخاصة به، ويتخطى المعالج بقية الشروط المتبقية خارجاً من هيكل الـ if بالكامل."
  },
  {
    id: 54,
    category: "Decision Making (If-Else)",
    question: "Which structure is suitable for checking if a number is positive, negative, or zero?",
    code: "",
    options: ["print statement only", "assignment operator only", "if-else-if ladder", "import statement"],
    answer: "C",
    explanation: "بما أننا نمتلك 3 خيارات بديلة ومستبعدة متبادلاً (موجب، سالب، صفر)، فإن هيكل <code>if-else-if</code> هو الأنسب لمعالجة هذه الشروط الثلاثة."
  },
  {
    id: 55,
    category: "Decision Making (If-Else)",
    question: "Which condition checks whether a number is zero?",
    code: "",
    options: ["num > 0", "num = 0", "num != 0", "num == 0"],
    answer: "D",
    explanation: "للتحقق من مطابقة القيمة للصفر، نستخدم معامل المساواة <code>==</code> كالتالي <code>num == 0</code>."
  },
  {
    id: 56,
    category: "Decision Making (If-Else)",
    question: "What is a nested if statement?",
    code: "",
    options: [
      "A class inside a package only",
      "A loop inside a print statement",
      "An if statement inside another if statement",
      "A Scanner inside a comment"
    ],
    answer: "C",
    explanation: "جملة الـ <code>if</code> المتداخلة (Nested If) هي عبارة عن بنية شرطية كاملة تقع داخل كتلة الأوامر لبنية شرطية أخرى."
  },
  {
    id: 57,
    category: "Decision Making (If-Else)",
    question: "When is a nested if useful?",
    code: "",
    options: [
      "When a second condition depends on the first condition",
      "Only when no condition is needed",
      "Only for printing strings",
      "Only for declaring variables"
    ],
    answer: "A",
    explanation: "تفيد البنية المتداخلة عندما نريد فحص شرط إضافي ثانٍ لا نهتم بنتيجته إلا إذا تحقق الشرط الأول الخارجي أولاً."
  },
  {
    id: 58,
    category: "Decision Making (If-Else)",
    question: "Which example represents a nested if?",
    code: "",
    options: [
      "if (a > 0) { if (b > 0) { } }",
      "if (a > 0) else { }",
      "switch (a) { }",
      "System.out.println(a);"
    ],
    answer: "A",
    explanation: "في الخيار الأول، تقع جملة الشرط <code>if (b > 0)</code> كلياً داخل الأقواس المتعرجة لجملة الشرط الخارجية <code>if (a > 0)</code>."
  },
  {
    id: 59,
    category: "Decision Making (If-Else)",
    question: "In a nested if, when is the inner if checked?",
    code: "",
    options: [
      "Before the outer if condition",
      "Only after the program ends",
      "Only if the outer if block is executed",
      "Always, even if the outer condition is false"
    ],
    answer: "C",
    explanation: "لا يمكن للمعالج الوصول لجملة الشرط الداخلية إلا إذا كانت نتيجة جملة الشرط الخارجية <code>true</code> وتم البدء في تنفيذ كتلتها."
  },
  {
    id: 60,
    category: "Switch Statements",
    question: "What is the purpose of a switch statement?",
    code: "",
    options: [
      "To select one block from many cases based on a value",
      "To compare two floating values only",
      "To repeat a block forever",
      "To create an object only"
    ],
    answer: "A",
    explanation: "توفر جملة <code>switch</code> طريقة سريعة ومبسطة لاختيار مسار تنفيذ واحد من بين خيارات متعددة بناءً على قيمة متغير واحد محدد."
  },
  {
    id: 61,
    category: "Switch Statements",
    question: "Which keyword is used to define alternatives inside a switch statement?",
    code: "",
    options: ["choice", "case", "select", "option"],
    answer: "B",
    explanation: "تستخدم الكلمة المفتاحية <code>case</code> لتعيين القيم المحتملة التي سيقارن المتغير بها داخل بنية السويتش."
  },
  {
    id: 62,
    category: "Switch Statements",
    question: "Which keyword is used when no case matches?",
    code: "",
    options: ["otherwise", "finally", "else", "default"],
    answer: "D",
    explanation: "يتم استخدام الكلمة <code>default</code> لتحديد كتلة الكود التي سيتم تنفيذها تلقائياً إذا لم تطابق قيمة المتغير أيًا من الحالات (cases) المحددة."
  },
  {
    id: 63,
    category: "Switch Statements",
    question: "Is the default statement in a switch required?",
    code: "",
    options: [
      "It is required only with char",
      "It is required only with int",
      "Yes, it is always required",
      "No, it is optional"
    ],
    answer: "D",
    explanation: "بنية <code>default</code> اختيارية تماماً، فإذا تم الاستغناء عنها ولم تطابق القيمة أي حالة، سينتهي السويتش دون تنفيذ أي كود."
  },
  {
    id: 64,
    category: "Switch Statements",
    question: "What is the purpose of the break statement in a switch?",
    code: "",
    options: ["To import Scanner", "To declare a variable", "To start the next case", "To terminate the switch block"],
    answer: "D",
    explanation: "تستخدم <code>break</code> لإيقاف التنفيذ والخروج فوراً من جملة الـ switch، مما يمنع انتقال التنفيذ إلى الحالات التالية بدون قصد."
  },
  {
    id: 65,
    category: "Switch Statements",
    question: "What may happen if break is not used after a matching case?",
    code: "",
    options: [
      "The next case may execute",
      "The program will not compile in all cases",
      "The switch starts again from the beginning",
      "The default case is deleted"
    ],
    answer: "A",
    explanation: "إذا لم تستخدم <code>break</code>، فستحدث ظاهرة تسمى الـ (Fall-through) حيث يواصل المعالج تنفيذ الأكواد في الحالات التالية تلقائياً حتى يجد break أو ينتهي السويتش."
  },
  {
    id: 66,
    category: "Switch Statements",
    question: "Which data type is supported in a traditional switch statement?",
    code: "",
    options: ["boolean only", "int", "float only", "double only"],
    answer: "B",
    explanation: "تدعم جمل السويتش التقليدية الأنواع الصحيحة مثل <code>int</code> و <code>char</code> و <code>byte</code> و <code>short</code> بالإضافة إلى كلاسات التغليف الخاصة بها والـ Strings. بينما لا تدعم القيم العشرية (float/double) أو المنطقية (boolean)."
  },
  {
    id: 67,
    category: "Switch Statements",
    question: "Which of the following is also supported in Java switch statements?",
    code: "",
    options: ["Only arrays", "Only decimal numbers", "String", "Only objects of Scanner"],
    answer: "C",
    explanation: "منذ إصدار Java 7، أصبحت السلاسل النصية <code>String</code> مدعومة بشكل كامل في تعبيرات الـ switch."
  },
  {
    id: 68,
    category: "Switch Statements",
    question: "Which rule is correct for switch cases?",
    code: "",
    options: [
      "Cases cannot be duplicate",
      "Cases must always be duplicate",
      "Cases must use double",
      "Cases cannot use int"
    ],
    answer: "A",
    explanation: "لا يُسمح بتكرار قيم الـ <code>case</code> داخل نفس السويتش؛ تكرار الحالات يؤدي لخطأ برمجي أثناء الترجمة."
  },
  {
    id: 69,
    category: "Switch Statements",
    question: "Which syntax is correct for a switch statement?",
    code: "",
    options: [
      "switch choice { case 1; }",
      "switch (choice) { case 1: break; default: }",
      "case (choice) switch { }",
      "switch (choice) then { }"
    ],
    answer: "B",
    explanation: "هذا الخيار يوضح الهيكل الصحيح لجملة الـ switch من حيث وضع المتغير بين قوسين متبوعاً بحاصرتين تحتضن الحالات المختلفة."
  },
  {
    id: 70,
    category: "Loops",
    question: "What is the main purpose of a nested for loop in Java?",
    code: "",
    options: [
      "To read user input only",
      "To declare a one-dimensional array",
      "To stop a loop immediately",
      "To place one loop inside another loop"
    ],
    answer: "D",
    explanation: "الحلقات المتداخلة (Nested Loops) تعني وضع حلقة تكرارية بالكامل داخل جسم حلقة تكرارية أخرى، وتستخدم بكثرة للتعامل مع المصفوفات ثنائية الأبعاد أو الأنماط الرسومية."
  },
  {
    id: 71,
    category: "Loops",
    question: "In a nested loop, how many times does the inner loop usually run?",
    code: "",
    options: [
      "Only when the outer loop ends",
      "Only once in the whole program",
      "Never if the outer loop is true",
      "Once for each iteration of the outer loop"
    ],
    answer: "D",
    explanation: "الحلقة الداخلية تكمل جميع دوراتها البرمجية بالكامل في كل دورة مفردة تقوم بها الحلقة الخارجية."
  },
  {
    id: 72,
    category: "Loops",
    question: "Which statement is commonly used after the inner loop to move to a new line when printing a rectangle pattern?",
    code: "",
    options: ["break;", "System.out.print();", "System.out.println();", "continue;"],
    answer: "C",
    explanation: "بعد انتهاء الحلقة الداخلية من طباعة صف كامل، نستخدم <code>System.out.println();</code> بدون تمرير نصوص للانتقال للسطر التالي لبدء طباعة الصف الجديد."
  },
  {
    id: 73,
    category: "Loops",
    question: "What is the correct syntax of a while loop in Java?",
    code: "",
    options: [
      "while (condition) { statements; }",
      "while { condition } (statements);",
      "while condition then statements;",
      "loop while (condition);"
    ],
    answer: "A",
    explanation: "الصيغة السليمة لحلقة الـ while تبدأ بالكلمة المحجوزة <code>while</code> يليها الشرط محصوراً بين قوسين دائريين ثم جسم الحلقة."
  },
  {
    id: 74,
    category: "Loops",
    question: "When does the body of a while loop execute?",
    code: "",
    options: [
      "Only if break is written first",
      "When the Boolean expression is false",
      "When the Boolean expression is true",
      "Only after the loop ends"
    ],
    answer: "C",
    explanation: "ينفذ جسم حلقة الـ while بشكل مستمر طالما أن الشرط المنطقي الخاص بها يعود بالقيمة <code>true</code>."
  },
  {
    id: 75,
    category: "Loops",
    question: "If the condition of a while loop is false at the beginning, what happens?",
    code: "",
    options: [
      "The program gives a syntax error",
      "The loop body does not execute",
      "The loop becomes a do-while loop",
      "The loop body executes once"
    ],
    answer: "B",
    explanation: "الحلقة من نوع <code>while</code> هي حلقة فحص مسبق (Pre-test)، فإذا كان الشرط خاطئاً من البداية، فسيتم تخطي الحلقة بالكامل ولن يُنفذ جسمها ولا لمرة واحدة."
  },
  {
    id: 76,
    category: "Loops",
    question: "Which type of loop checks its condition before executing the loop body?",
    code: "",
    options: ["array declaration", "switch statement", "do-while loop", "while loop"],
    answer: "D",
    explanation: "تعتبر حلقات الـ <code>while</code> والـ <code>for</code> من الحلقات التي تفحص الشرط أولاً قبل التنفيذ، على عكس حلقة do-while."
  },
  {
    id: 77,
    category: "Loops",
    question: "What is a key characteristic of a do-while loop?",
    code: "",
    options: [
      "It always executes the body at least once",
      "It never checks a condition",
      "It cannot contain statements",
      "It is used only with arrays"
    ],
    answer: "A",
    explanation: "حلقة <code>do-while</code> تتميز بأنها حلقة فحص بعدي (Post-test)، مما يضمن تشغيل جسم الحلقة لمرة واحدة على الأقل بغض النظر عن كون الشرط صحيحاً أم خاطئاً في البداية."
  },
  {
    id: 78,
    category: "Loops",
    question: "Where is the condition written in a do-while loop?",
    code: "",
    options: ["Before the loop body", "Inside the array index", "After the loop body", "Inside the variable declaration"],
    answer: "C",
    explanation: "تتم كتابة الشرط في نهاية الحلقة بعد الأقواس الحاصرة الخاصة بجسم الحلقة بالتنسيق التالي: <code>do { ... } while (condition);</code>."
  },
  {
    id: 79,
    category: "Loops",
    question: "Which loop is often preferred when the exact number of iterations is known beforehand?",
    code: "",
    options: ["if statement", "switch statement", "while loop", "for loop"],
    answer: "D",
    explanation: "الحلقة <code>for</code> هي الخيار الأمثل والأنظف عند توفر عدّاد بعدد مرات دوران معلوم ومحدد سلفاً."
  },
  {
    id: 80,
    category: "Loops",
    question: "Which condition can be used inside a loop to print even numbers from 1 to 100?",
    code: "",
    options: ["i % 2 == 0", "i % 2 == 1", "i / 2 == 0", "i + 2 == 0"],
    answer: "A",
    explanation: "تصفية الأرقام الزوجية يتم باختبار ما إذا كان باقي قسمة الرقم على 2 مساوياً للصفر <code>i % 2 == 0</code>."
  },
  {
    id: 81,
    category: "Loops",
    question: "What does the expression number % 2 == 0 check?",
    code: "",
    options: ["The number is zero only", "The number is negative", "The number is odd", "The number is even"],
    answer: "D",
    explanation: "يتحقق هذا التعبير من أن الرقم المعني يقبل القسمة على 2 بدون باقٍ، وهو ما يمثل التعريف الرياضي للعدد الزوجي (Even Number)."
  },
  {
    id: 82,
    category: "Loops",
    question: "Which update expression is suitable for printing numbers from 50 down to 10?",
    code: "",
    options: ["i = 0", "i += 10", "i--", "i++"],
    answer: "C",
    explanation: "للعد التنازلي من قيمة عليا لقيمة دنيا، نقوم بإنقاص العداد بمقدار واحد في كل خطوة تكرارية باستخدام معامل النقصان <code>i--</code>."
  },
  {
    id: 83,
    category: "Loops",
    question: "Which for-loop header correctly prints numbers from 50 to 10 in descending order?",
    code: "",
    options: [
      "for (int i = 50; i >= 10; i--)",
      "for (int i = 10; i <= 50; i--)",
      "for (int i = 50; i <= 10; i++)",
      "for (int i = 10; i >= 50; i++)"
    ],
    answer: "A",
    explanation: "العداد يبدأ من القيمة 50، ويستمر التكرار طالما أن قيمة العداد أكبر من أو تساوي 10، ويقل العداد بمقدار 1 في كل دورة."
  },
  {
    id: 84,
    category: "Loops",
    question: "What does the break statement do inside a loop?",
    code: "",
    options: ["Repeats the current iteration", "Skips only the current iteration", "Declares an array", "Terminates the entire loop"],
    answer: "D",
    explanation: "جملة <code>break</code> تنهي الحلقة التكرارية تماماً وتخرج بالبرنامج مباشرة للأوامر التالية للحلقة."
  },
  {
    id: 85,
    category: "Loops",
    question: "In a loop printing numbers from 1 to 10, what happens when break is executed at number 5?",
    code: "",
    options: [
      "The program prints only even numbers",
      "The loop stops when 5 is reached",
      "The number 5 is skipped and the loop continues",
      "The loop restarts from 1"
    ],
    answer: "B",
    explanation: "عند الوصول للرقم 5، يتم تفعيل جملة الـ <code>break</code> التي تؤدي لإنهاء الحلقة فوراً، وبالتالي تتوقف عملية الطباعة والتكرار."
  },
  {
    id: 86,
    category: "Loops",
    question: "After a break statement terminates a loop, where does program execution continue?",
    code: "",
    options: [
      "At the start of the same loop",
      "At the array declaration",
      "At the statement after the loop",
      "Inside the previous iteration"
    ],
    answer: "C",
    explanation: "ينتقل مسار التنفيذ مباشرة إلى السطر البرمجي الأول الذي يلي القوس الحاصر لنهاية الحلقة التكرارية المتوقفة."
  },
  {
    id: 87,
    category: "Loops",
    question: "What does the continue statement do inside a loop?",
    code: "",
    options: [
      "Skips the current iteration and proceeds to the next iteration",
      "Terminates the whole program",
      "Creates a new array",
      "Terminates the entire loop always"
    ],
    answer: "A",
    explanation: "جملة <code>continue</code> تقوم بتخطي الأسطر المتبقية في الدورة الحالية فقط والقفز فوراً لبداية الدورة التالية من الحلقة."
  },
  {
    id: 88,
    category: "Loops",
    question: "In a loop printing numbers from 1 to 10, what happens if continue is used when the number is 5?",
    code: "",
    options: ["Number 5 is skipped", "The loop stops before 5", "Only 5 is printed", "The loop causes a compilation error"],
    answer: "A",
    explanation: "عندما تكون قيمة المتغير هي 5 وتنفذ جملة <code>continue</code>، يتم تخطي سطر الطباعة لهذا المتغير والقفز فوراً للدورة التالية (الرقم 6)، مما ينتج عنه عدم طباعة الرقم 5."
  },
  {
    id: 89,
    category: "Loops",
    question: "Which statement terminates the entire loop?",
    code: "",
    options: ["new", "break", "continue", "length"],
    answer: "B",
    explanation: "الكلمة المحجوزة <code>break</code> هي الأداة المخصصة للخروج النهائي وإنهاء عمل الحلقة التكرارية."
  },
  {
    id: 90,
    category: "Loops",
    question: "Which statement skips only the current iteration?",
    code: "",
    options: ["break", "array index", "continue", "return type"],
    answer: "C",
    explanation: "الكلمة المحجوزة <code>continue</code> هي المخصصة للقفز للدورة التالية وتخطي ما تبقى من الدورة الحالية."
  },
  {
    id: 91,
    category: "Arrays",
    question: "What is an array in Java?",
    code: "",
    options: [
      "A container object that holds a group of values of a single type",
      "A data type that always changes length automatically",
      "A statement used only for decision making",
      "A method for printing text only"
    ],
    answer: "A",
    explanation: "المصفوفة (Array) هي هيكل بيانات يمثل كائناً يحتوي على عدد ثابت من العناصر التي تشترك جميعها في نفس نوع البيانات."
  },
  {
    id: 92,
    category: "Arrays",
    question: "What happens to the length of an array after it is created?",
    code: "",
    options: ["It becomes zero automatically", "It changes after every loop", "It becomes unlimited", "It is fixed"],
    answer: "D",
    explanation: "حجم المصفوفة في جافا ثابت (Fixed Length) ولا يمكن زيادته أو نقصانه بمجرد أن تم إنشاؤها وحجزها في الذاكرة."
  },
  {
    id: 93,
    category: "Arrays",
    question: "What is each item in an array called?",
    code: "",
    options: ["Case", "Condition", "Loop", "Element"],
    answer: "D",
    explanation: "تسمى الخانات أو القيم المخزنة بشكل مستقل داخل المصفوفة بالعناصر (Elements)."
  },
  {
    id: 94,
    category: "Arrays",
    question: "What is the index of the first element in a Java array?",
    code: "",
    options: ["10", "-1", "1", "0"],
    answer: "D",
    explanation: "تبدأ فهرسة (Indexing) المصفوفات في لغة الجافا دائماً من الرقم <code>0</code>."
  },
  {
    id: 95,
    category: "Arrays",
    question: "If an array has length 8, what is the index of the last element?",
    code: "",
    options: ["0", "1", "7", "8"],
    answer: "C",
    explanation: "بما أن الفهرسة تبدأ من 0، فإن العنصر الأخير يقع دائماً عند الفهرس <code>Length - 1</code>، وللمصفوفة ذات الحجم 8 يكون الفهرس الأخير هو <code>7</code>."
  },
  {
    id: 96,
    category: "Arrays",
    question: "How can the length of an array named ages be accessed?",
    code: "",
    options: ["ages.length", "ages.size()", "ages.index", "length.ages"],
    answer: "A",
    explanation: "نستخدم المتغير العام غير القابل للتعديل <code>length</code> لمعرفة عدد عناصر المصفوفة ages، وننتبه لعدم وجود أقواس بعد الكلمة."
  },
  {
    id: 97,
    category: "Arrays",
    question: "Which of the following is an advantage of arrays?",
    code: "",
    options: [
      "They allow random access by index",
      "They can store different unrelated types in the same primitive array",
      "They do not use memory",
      "Their size changes automatically after creation"
    ],
    answer: "A",
    explanation: "من أهم مميزات المصفوفات هي إمكانية الوصول العشوائي السريع (Random Access) لأي عنصر مباشرة عبر الفهرس الخاص به في زمن ثابت O(1)."
  },
  {
    id: 98,
    category: "Arrays",
    question: "Which disadvantage of arrays is mentioned in the lecture?",
    code: "",
    options: ["No ability to use loops", "No ability to store values", "No indexing", "Size limit"],
    answer: "D",
    explanation: "العيب الأساسي هو محدودية الحجم (Size Limit)؛ حيث لا يمكن زيادة سعة المصفوفة بشكل ديناميكي لتستوعب عناصر إضافية تتجاوز حجمها الابتدائي."
  },
  {
    id: 99,
    category: "Arrays",
    question: "Which statement correctly declares and instantiates an integer array of 5 elements?",
    code: "",
    options: ["int[] a = int(5);", "int a[] = new int[5];", "array int a[5];", "int a = new int[5];"],
    answer: "B",
    explanation: "تنسيق تعريف المصفوفة الصحيح يتطلب نوع البيانات يليه علامتا مصفوفة ثم <code>new int[5]</code> لتخصيص الحجم."
  },
  {
    id: 100,
    category: "Arrays",
    question: "Which statement correctly stores 10 in the first element of array a?",
    code: "",
    options: ["a[0] = 10;", "a[1] = 10;", "a = 0[10];", "a.length = 10;"],
    answer: "A",
    explanation: "بما أن الفهرس الأول هو 0، فإن التعبير <code>a[0] = 10;</code> يقوم بإسناد القيمة 10 للعنصر الأول بنجاح."
  },
  {
    id: 101,
    category: "Arrays",
    question: "Which loop condition is commonly used to traverse all elements of array a?",
    code: "",
    options: ["i <= a.length", "i == a.length", "i > a.length", "i < a.length"],
    answer: "D",
    explanation: "تمتد فهارس العناصر من 0 إلى <code>a.length - 1</code>، لذا يجب أن يكون شرط الحلقة دائماً أصغر تماماً من الحجم: <code>i < a.length</code>."
  },
  {
    id: 102,
    category: "Arrays",
    question: "What exception may occur when accessing an invalid array index?",
    code: "",
    options: ["ArrayIndexOutOfBoundsException", "ScannerException", "SwitchCaseException", "LoopNotFoundException"],
    answer: "A",
    explanation: "يحدث الاستثناء الشهير <code>ArrayIndexOutOfBoundsException</code> عندما يحاول البرنامج جلب أو إسناد قيمة لفهرس سالب أو لفهرس يساوي أو يتخطى طول المصفوفة."
  },
  {
    id: 103,
    category: "Arrays",
    question: "What is the enhanced for loop mainly used for?",
    code: "",
    options: [
      "Changing the size of an array",
      "Stopping Java compilation",
      "Declaring a switch case",
      "Accessing each element of an array or collection in turn"
    ],
    answer: "D",
    explanation: "الحلقة المحسنة (Enhanced For Loop) أو (for-each) صُممت خصيصاً للمرور على عناصر المصفوفة أو المجموعات بالتوالي بشكل بسيط دون الحاجة لإدارة عدادات وفهارس يدوياً."
  },
  {
    id: 104,
    category: "Arrays",
    question: "Which enhanced for loop correctly prints all elements of String array cars?",
    code: "",
    options: [
      "for (int i = cars) { System.out.println(i); }",
      "for each cars String i;",
      "for (cars : String i) { print(i); }",
      "for (String i : cars) { System.out.println(i); }"
    ],
    answer: "D",
    explanation: "الصيغة النحوية الصحيحة للحلقة المحسنة هي تعيين نوع عنصر المصفوفة واسمه البديل متبوعاً بنقطتين رأسيتين ثم اسم المصفوفة: <code>for (String i : cars)</code>."
  },
  {
    id: 105,
    category: "Arrays",
    question: "What does the statement ages[i] = 10; do inside a loop?",
    code: "",
    options: [
      "Prints all elements automatically",
      "Deletes the array",
      "Sets the length of the array to 10",
      "Sets the current array element to 10"
    ],
    answer: "D",
    explanation: "تقوم هذه الجملة بإسناد القيمة 10 للعنصر المتواجد عند الفهرس الحالي لـ <code>i</code> داخل المصفوفة <code>ages</code>."
  },
  {
    id: 106,
    category: "Arrays",
    question: "What is a two-dimensional (2D) array similar to?",
    code: "",
    options: ["A Boolean expression", "A single variable only", "A switch case", "A spreadsheet with rows and columns"],
    answer: "D",
    explanation: "المصفوفة ثنائية الأبعاد يمكن تمثيلها كجدول بيانات يحتوي على صفوف وأعمدة متقاطعة."
  },
  {
    id: 107,
    category: "Arrays",
    question: "Which syntax correctly declares a two-dimensional integer array?",
    code: "",
    options: ["int[][] yearlySales;", "int yearlySales[];", "int yearlySales();", "two int yearlySales;"],
    answer: "A",
    explanation: "للإعلان عن مصفوفة ثنائية الأبعاد، نضع زوجين متتاليين من الأقواس المربعة بعد نوع البيانات: <code>int[][]</code>."
  },
  {
    id: 108,
    category: "Arrays",
    question: "Which statement correctly instantiates a 2D array with 5 arrays of 4 elements each?",
    code: "",
    options: [
      "yearlySales = int new[4][5];",
      "yearlySales = new int[5][4];",
      "yearlySales.length = new int[5][4];",
      "new yearlySales int[5,4];"
    ],
    answer: "B",
    explanation: "تمثل الخانة الأولى عدد الصفوف (5) والخانة الثانية عدد الأعمدة أو العناصر في كل صف (4)، فتكتب كالتالي: <code>new int[5][4]</code>."
  },
  {
    id: 109,
    category: "Scanner & Input",
    question: "Which Java method can be used to read a single character from user input using Scanner?",
    code: "",
    options: ["next() followed by charAt(0)", "println()", "nextInt() only", "switch()"],
    answer: "A",
    explanation: "كلاس Scanner لا يحتوي على دالة مباشرة مثل nextChar(). لقراءة حرف، نقرأ الكلمة كاملة كسلسلة نصية عبر دالة <code>next()</code> ثم نستخرج الحرف الأول منها عبر دالة الفهرس <code>charAt(0)</code>."
  },
  {
    id: 110,
    category: "Conditionals & Switches",
    question: "Which condition correctly checks if a character ch is an uppercase letter?",
    code: "",
    options: ["ch = 'A'", "ch == uppercase", "ch > 'a' && ch < 'z'", "ch >= 'A' && ch <= 'Z'"],
    answer: "D",
    explanation: "الحروف الكبيرة تقع في النطاق الأبجدي من 'A' إلى 'Z'، والشرط البرمجي للتحقق من وقوع الحرف داخل هذا النطاق هو: <code>ch >= 'A' && ch <= 'Z'</code>."
  },
  {
    id: 111,
    category: "Conditionals & Switches",
    question: "Which condition correctly checks if a character ch is a lowercase letter?",
    code: "",
    options: ["ch >= 'a' && ch <= 'z'", "ch >= 'A' && ch <= 'Z'", "ch != 'a'", "ch = lowercase"],
    answer: "A",
    explanation: "الحروف الصغيرة تقع في النطاق الأبجدي من 'a' إلى 'z' بشكل متصل في جدول الآسكي (ASCII)، والشرط هو: <code>ch >= 'a' && ch <= 'z'</code>."
  },
  {
    id: 112,
    category: "Conditionals & Switches",
    question: "What will a character-checking program identify the character 'G' as?",
    code: "",
    options: ["An invalid operator", "A digit only", "A small letter", "A capital letter"],
    answer: "D",
    explanation: "بما أن الحرف 'G' يقع ضمن النطاق من 'A' إلى 'Z' بجدول الآسكي، فسيصنفه البرنامج كحرف كبير (Capital/Uppercase Letter)."
  },
  {
    id: 113,
    category: "Conditionals & Switches",
    question: "What will a character-checking program identify the character 'm' as?",
    code: "",
    options: ["A capital letter", "A small letter", "A loop counter", "A switch expression"],
    answer: "B",
    explanation: "الحرف 'm' يقع ضمن نطاق الحروف من 'a' إلى 'z'، وبالتالي يتم تصنيفه كحرف صغير (Small/Lowercase Letter)."
  },
  {
    id: 114,
    category: "Conditionals & Switches",
    question: "Which of the following is a selection control statement (rather than a loop or a jump statement)?",
    code: "",
    options: ["continue", "switch", "while", "for"],
    answer: "B",
    explanation: "جملة <code>switch</code> هي جملة اختيار ومفاضلة شرطية (Selection Statement)، بينما while و for هي جمل تكرارية، و continue هي جملة قفز."
  },
  {
    id: 115,
    category: "Switch Statements",
    question: "In a switch statement, what is the role of the case keyword?",
    code: "",
    options: ["It repeats the loop", "It defines a possible matching value", "It stops the program automatically", "It declares a Scanner"],
    answer: "B",
    explanation: "تستخدم الكلمة المفتاحية <code>case</code> لتحديد وتعيين قيمة للمقارنة مع قيمة تعبير السويتش."
  },
  {
    id: 116,
    category: "Switch Statements",
    question: "What happens when no case matches and a default block exists?",
    code: "",
    options: ["The first case is executed", "The default block is executed", "The switch repeats again", "The program always gives an error"],
    answer: "B",
    explanation: "إذا لم تطابق القيمة المفحوصة أيًا من قيم الحالات المعرفة، فسينتقل التنفيذ تلقائياً لتشغيل الأوامر المحددة بداخل كتلة الـ <code>default</code>."
  },
  {
    id: 117,
    category: "Switch Statements",
    question: "Which keyword is used to stop execution inside a switch case?",
    code: "",
    options: ["case", "Scanner", "continue", "break"],
    answer: "D",
    explanation: "يتم استخدام الكلمة المفتاحية <code>break</code> لإيقاف تدفق الأكواد والخروج فوراً خارج كتلة جملة السويتش."
  },
  {
    id: 118,
    category: "Switch Statements",
    question: "What may happen if break is omitted from a switch case?",
    code: "",
    options: ["The code cannot compile in all cases", "The variable becomes final", "The loop stops immediately", "The next case may also execute"],
    answer: "D",
    explanation: "إذا حُذف الـ <code>break</code>، فستستمر جافا بتنفيذ التعليمات البرمجية للحالات التالية بالترتيب واحدة تلو الأخرى حتى لو لم تكن مطابقة للقيمة، وهو ما يُعرف بالـ Fall-through."
  },
  {
    id: 119,
    category: "Switch Statements",
    question: "Which of the following data types can be used in a traditional Java switch statement?",
    code: "",
    options: ["boolean only", "float only", "double only", "int"],
    answer: "D",
    explanation: "النوع <code>int</code> مدعوم تماماً في السويتش. بينما قيم النقاط العائمة (float/double) والقيم المنطقية (boolean) غير مسموح بها."
  },
  {
    id: 120,
    category: "Switch Statements",
    question: "Which rule is correct for case labels in a switch statement?",
    code: "",
    options: ["Cases cannot be duplicated", "Cases must always be duplicated", "Only one case is allowed", "default must be written first"],
    answer: "A",
    explanation: "يجب أن تكون قيم جميع الحالات (cases) فريدة وغير مكررة؛ وجود حالتين بنفس القيمة يسبب خطأ في الترجمة."
  },
  {
    id: 121,
    category: "Loops",
    question: "Which loop is most suitable when the number of iterations is known?",
    code: "",
    options: ["if statement", "for loop", "switch only", "assignment operator"],
    answer: "B",
    explanation: "تعتبر حلقة الـ <code>for</code> هي البنية التكرارية الأكثر ملاءمة وسهولة للاستخدام عندما نعرف مسبقاً عدد الدورات التي نحتاجها."
  },
  {
    id: 122,
    category: "Loops",
    question: "What is the correct general structure of a for loop?",
    code: "",
    options: [
      "for{initialization; condition; update}",
      "for(condition, update, initialization)",
      "for(initialization; condition; update)",
      "for initialization condition update"
    ],
    answer: "C",
    explanation: "الهيكل العام لحلقة الـ for يكتب كالتالي: <code>for(التعريف; الشرط; التحديث)</code> ويتم فصل المعاملات داخل القوسين بواسطة الفاصلة المنقوطة <code>;</code>."
  },
  {
    id: 123,
    category: "Loops",
    question: "Which code prints numbers from 10 to 19?",
    code: "",
    options: [
      "for(int i=10; i<20; i++)",
      "for(int i=10; i<=9; i++)",
      "for(int i=19; i<10; i++)",
      "for(int i=10; i>19; i++)"
    ],
    answer: "A",
    explanation: "الحلقة تبدأ من 10 وتتوقف بمجرد وصول المتغير إلى 20 (أي تطبع حتى 19) مع زيادة المتغير بمقدار 1 في كل دورة."
  },
  {
    id: 124,
    category: "Loops",
    question: "How many times will this loop run: for(int i=1; i<=5; i++)?",
    code: "for(int i=1; i<=5; i++)",
    options: ["Infinite times", "5", "4", "6"],
    answer: "B",
    explanation: "يدور التكرار للقيم <code>i = 1, 2, 3, 4, 5</code> وبالتالي يدور 5 دورات كاملة."
  },
  {
    id: 125,
    category: "Loops",
    question: "Which loop can create an infinite loop?",
    code: "",
    options: ["for(int i=0; i<5; i++)", "for(;;)", "if(true) only", "switch(x)"],
    answer: "B",
    explanation: "الكود <code>for(;;)</code> لا يحتوي على قيم تعريف أو شروط أو تحديث، مما يجعل مترجم الجافا يعامله كشرط صحيح دائم وبالتالي يدخل في حلقة لا نهائية (Infinite Loop)."
  },
  {
    id: 126,
    category: "Loops",
    question: "Which statement correctly prints 'Hello, World!' five times using a for loop?",
    code: "",
    options: [
      "switch(i) System.out.println(\"Hello, World!\");",
      "for(int i=1; i>=5; i++) System.out.println(\"Hello, World!\");",
      "if(i<=5) System.out.println(\"Hello, World!\");",
      "for(int i=1; i<=5; i++) System.out.println(\"Hello, World!\");"
    ],
    answer: "D",
    explanation: "الحلقة التكرارية في الخيار الرابع تبدأ بـ 1 وتستمر طالما أن الرقم أصغر من أو يساوي 5، مما يكرر كود الطباعة 5 مرات بنجاح."
  },
  {
    id: 127,
    category: "Operators & Math",
    question: "Which expression calculates the square of i?",
    code: "",
    options: ["i - i", "i / i", "i + i", "i * i"],
    answer: "D",
    explanation: "مربع العدد (Square) هو ضرب العدد في نفسه، والتعبير البرمجي لذلك هو <code>i * i</code>."
  },
  {
    id: 128,
    category: "Operators & Math",
    question: "In a loop that prints squares from 1 to 10, what is the square of 7?",
    code: "",
    options: ["70", "49", "14", "10"],
    answer: "B",
    explanation: "مربع العدد 7 هو حاصل ضرب <code>7 * 7 = 49</code>."
  },
  {
    id: 129,
    category: "Scanner & Input",
    question: "Which Scanner method can read a full line of text?",
    code: "",
    options: ["nextInt()", "println()", "charAt() only", "nextLine()"],
    answer: "D",
    explanation: "الدالة <code>nextLine()</code> تلتقط وتقرأ سطر نصي كامل (بما يحتويه من مسافات وكلمات متعددة) حتى يضغط المستخدم على زر Enter."
  },
  {
    id: 130,
    category: "Scanner & Input",
    question: "Which method returns a character at a specific index in a string?",
    code: "",
    options: ["charAt(index)", "length(index)", "next(index)", "print(index)"],
    answer: "A",
    explanation: "دالة <code>charAt(int index)</code> التابعة لكلاس String تستخدم لاستخراج الحرف المتواجد عند الفهرس الممرر كمعامل."
  },
  {
    id: 131,
    category: "Scanner & Input",
    question: "If String s = \"Java\", what is s.length()?",
    code: "String s = \"Java\";",
    options: ["0", "5", "4", "3"],
    answer: "C",
    explanation: "كلمة \"Java\" تتكون من أربعة حروف (J, a, v, a)، لذلك تعيد الدالة <code>length()</code> الرقم <code>4</code>."
  },
  {
    id: 132,
    category: "Loops",
    question: "To reverse a string using a loop, which direction should the index usually move?",
    code: "",
    options: [
      "From last index to first index",
      "From first index to last only",
      "Randomly",
      "It should not use an index"
    ],
    answer: "A",
    explanation: "لعكس نص، نبدأ بقراءة الحروف من النهاية (من الفهرس الأخير) ونتجه تنازلياً حتى نصل للفهرس صفر (الحرف الأول)."
  },
  {
    id: 133,
    category: "Loops",
    question: "Which loop header can print a multiplication table from 1 to 10?",
    code: "",
    options: [
      "for(int i=0; i<0; i++)",
      "for(int i=1; i>=10; i++)",
      "for(int i=10; i<1; i++)",
      "for(int i=1; i<=10; i++)"
    ],
    answer: "D",
    explanation: "الخيار الرابع يمثل حلقة تكرارية تبدأ من الرقم 1 وتستمر تصاعدياً للوصول للرقم 10، وهي الدورة المناسبة لإنتاج جدول الضرب القياسي."
  },
  {
    id: 134,
    category: "Loops",
    question: "If the user enters 5, what is the result of 5 * 3 in the multiplication table?",
    code: "",
    options: ["8", "15", "53", "2"],
    answer: "B",
    explanation: "حاصل الضرب البسيط للعددين 5 و 3 يساوي <code>15</code>."
  },
  {
    id: 135,
    category: "Loops",
    question: "Which loop checks the condition before executing the loop body?",
    code: "",
    options: ["while loop", "do-while loop only", "break statement", "switch statement"],
    answer: "A",
    explanation: "حلقة الـ <code>while</code> هي حلقة فحص مسبق، حيث يتم فحص التعبير المنطقي أولاً، وفي حال كان صحيحاً يتم تشغيل جسم الحلقة."
  },
  {
    id: 136,
    category: "Loops",
    question: "What is the correct syntax of a while loop?",
    code: "",
    options: [
      "while(condition); { no statements }",
      "while = condition { }",
      "while(condition) { statements; }",
      "while { condition; statements; }"
    ],
    answer: "C",
    explanation: "الصيغة السليمة لكتابة حلقة while تتطلب كتابة الشرط بين قوسين دائريين متبوعاً بجسم الحلقة بين حاصرتين <code>{ }</code>."
  },
  {
    id: 137,
    category: "Loops",
    question: "Which variable update is commonly needed in a while loop to avoid an infinite loop?",
    code: "",
    options: [
      "Increment or decrement the counter",
      "Declare the variable final only",
      "Remove the condition",
      "Use Scanner only"
    ],
    answer: "A",
    explanation: "لتجنب الحلقة اللا نهائية، نحتاج دائماً لتحديث متغير الشرط داخل جسم الحلقة (زيادة أو نقصان) لكي يصبح الشرط في مرحلة ما <code>false</code> ويتوقف التكرار."
  },
  {
    id: 138,
    category: "Loops",
    question: "Which loop can be used to print even numbers from 1 to 100?",
    code: "",
    options: [
      "A single print statement only",
      "A while loop with a condition and update",
      "A switch statement only",
      "An if statement without repetition"
    ],
    answer: "B",
    explanation: "تكرار الفحص والطباعة لـ 100 رقم يتطلب حلقة تكرارية مثل <code>while</code> تحتوي على تحديث للعداد واختبار شرط الزوجية بداخلها."
  },
  {
    id: 139,
    category: "Loops",
    question: "Which loop executes its body at least once?",
    code: "",
    options: ["while loop only", "do-while loop", "if statement", "switch statement"],
    answer: "B",
    explanation: "الحلقة الوحيدة التي تضمن تشغيل جسمها لمرة واحدة على الأقل هي حلقة <code>do-while</code> لأن عملية فحص الشرط تتم بعد التنفيذ."
  },
  {
    id: 140,
    category: "Loops",
    question: "What is the correct ending of a do-while loop?",
    code: "",
    options: ["for(condition);", "while(condition);", "while(condition)", "case(condition);"],
    answer: "B",
    explanation: "تنتهي حلقة do-while دائماً بكتابة <code>while(condition);</code> مع وضع الفاصلة المنقوطة <code>;</code> في النهاية ضرورةً."
  },
  {
    id: 141,
    category: "Loops",
    question: "In a do-while loop, when is the condition checked?",
    code: "",
    options: [
      "Never",
      "Only before compilation",
      "Before executing the loop body",
      "After executing the loop body"
    ],
    answer: "D",
    explanation: "يتم فحص الشرط عند نهاية كل دورة تكرارية، أي بعد تشغيل الأكواد المتواجدة بداخل جسم الحلقة."
  },
  {
    id: 142,
    category: "Loops",
    question: "Which condition checks if a number i is even?",
    code: "",
    options: ["i % 2 == 0", "i % 2 == 1", "i / 2 == 0", "i + 2 == 0"],
    answer: "A",
    explanation: "الصيغة المعيارية للتحقق من كون العدد زوجياً هي اختبار خلو باقي قسمته على 2 من أي قيمة <code>i % 2 == 0</code>."
  },
  {
    id: 143,
    category: "Loops",
    question: "Which number from the following is even?",
    code: "",
    options: ["42", "55", "29", "17"],
    answer: "A",
    explanation: "العدد <code>42</code> زوجي لأنه يقبل القسمة على 2 بدون باقٍ <code>(42 % 2 == 0)</code>، بينما الأعداد الأخرى فردية."
  },
  {
    id: 144,
    category: "Loops",
    question: "Which for loop prints numbers from 50 down to 10?",
    code: "",
    options: [
      "for(int i=50; i<=10; i++)",
      "for(int i=10; i>=50; i++)",
      "for(int i=10; i<=50; i--)",
      "for(int i=50; i>=10; i--)"
    ],
    answer: "D",
    explanation: "العداد يبدأ بـ 50 وينقص بمقدار 1 في كل خطوة، ويستمر الدوران طالما أن قيمة العداد لم تقل عن 10: <code>for(int i=50; i>=10; i--)</code>."
  },
  {
    id: 145,
    category: "Loops",
    question: "What should happen to the counter when printing numbers in descending order?",
    code: "",
    options: ["It should decrease", "It should increase only", "It should become a String", "It should remain unchanged"],
    answer: "A",
    explanation: "للعد التنازلي من قيمة كبيرة لقيمة صغيرة، يجب تقليل قيمة العداد (Decrement) في كل دورة."
  },
  {
    id: 146,
    category: "Loops",
    question: "What does the break statement do inside a loop?",
    code: "",
    options: ["Terminates the entire loop", "Checks a character case", "Skips only the current iteration", "Starts Scanner"],
    answer: "A",
    explanation: "جملة <code>break</code> تعمل كأمر خروج فوري ونهائي من الحلقة التكرارية بأكملها دون إتمام بقية الدورات."
  },
  {
    id: 147,
    category: "Loops",
    question: "What does the continue statement do inside a loop?",
    code: "",
    options: [
      "Skips the current iteration and goes to the next one",
      "Terminates the whole program",
      "Ends the switch only",
      "Declares a variable"
    ],
    answer: "A",
    explanation: "جملة <code>continue</code> تخبر المفسر بإهمال ما تبقى من أكواد في الدورة الحالية والانتقال فوراً للدورة التالية للحلقة."
  },
  {
    id: 148,
    category: "Loops",
    question: "If a loop prints numbers from 1 to 10 but uses break when i == 5, what is the last printed number if the print statement is before break?",
    code: "",
    options: ["10", "1", "4", "5"],
    answer: "D",
    explanation: "بما أن سطر الطباعة يقع قبل كود الفحص والـ <code>break</code>، فعندما تصبح <code>i = 5</code> يتم طباعتها أولاً ثم يقرأ البرنامج الـ <code>break</code> فيتوقف، فتكون القيمة المطبوعة الأخيرة هي <code>5</code>."
  },
  {
    id: 149,
    category: "ArrayLists",
    question: "Which package must be imported to use the ArrayList class?",
    code: "",
    options: ["java.lang.ArrayList", "java.util.ArrayList", "java.io.ArrayList", "java.math.ArrayList"],
    answer: "B",
    explanation: "كلاس <code>ArrayList</code> يقع داخل الحزمة المساعدة <code>java.util</code> في جافا."
  },
  {
    id: 150,
    category: "ArrayLists",
    question: "What is one important difference between an array and an ArrayList?",
    code: "",
    options: [
      "Arrays have a fixed size, while ArrayLists can dynamically resize",
      "Arrays cannot store primitives, while ArrayLists can",
      "ArrayLists do not use memory, while arrays do",
      "ArrayLists are faster for all operations than arrays"
    ],
    answer: "A",
    explanation: "الفرق الجوهري هو أن المصفوفات التقليدية حجمها ثابت ومستقر بعد الإنشاء، بينما الـ <code>ArrayList</code> يمكنها النمو والتقلص برمجياً حسب الحاجة."
  },
  {
    id: 151,
    category: "ArrayLists",
    question: "Which of the following is a valid reason to use an ArrayList?",
    code: "",
    options: [
      "When you want to store primitive types directly without wrapper classes",
      "When the number of elements is unknown or changes dynamically",
      "To execute code faster than using standard arrays",
      "To save memory since ArrayList uses less space than an array"
    ],
    answer: "B",
    explanation: "تُستخدم <code>ArrayList</code> عندما لا نكون متأكدين من الحجم النهائي للعناصر، أو عندما تتغير أعداد العناصر بالزيادة والنقصان باستمرار خلال تشغيل البرنامج."
  },
  {
    id: 152,
    category: "ArrayLists",
    question: "Which method is used to add an item to an ArrayList?",
    code: "",
    options: ["insert()", "add()", "push()", "put()"],
    answer: "B",
    explanation: "الدالة <code>add(E element)</code> تستخدم لإدراج عنصر جديد في نهاية الـ ArrayList."
  },
  {
    id: 153,
    category: "ArrayLists",
    question: "Which method is used to access an item from an ArrayList?",
    code: "",
    options: ["access()", "get()", "element()", "index()"],
    answer: "B",
    explanation: "لجلب أو قراءة عنصر من فهرس معين داخل الـ ArrayList، نستخدم دالة <code>get(int index)</code>."
  },
  {
    id: 154,
    category: "ArrayLists",
    question: "Which method is used to change an existing item in an ArrayList?",
    code: "",
    options: ["change()", "update()", "set()", "replace()"],
    answer: "C",
    explanation: "دالة <code>set(int index, E element)</code> تقوم بتحديث واستبدال العنصر المتواجد في الفهرس المحدد بقيمة جديدة."
  },
  {
    id: 155,
    category: "ArrayLists",
    question: "Which method is used to remove one item from an ArrayList?",
    code: "",
    options: ["delete()", "remove()", "clear()", "pop()"],
    answer: "B",
    explanation: "تستخدم دالة <code>remove(int index)</code> أو <code>remove(Object o)</code> لحذف عنصر من القائمة."
  },
  {
    id: 156,
    category: "ArrayLists",
    question: "Which method removes all elements from an ArrayList?",
    code: "",
    options: ["remove()", "clear()", "clean()", "removeAll()"],
    answer: "B",
    explanation: "الدالة <code>clear()</code> تقوم بمسح وإفراغ الـ ArrayList بالكامل من كافة العناصر لتصبح فارغة بحجم صفر."
  },
  {
    id: 157,
    category: "ArrayLists",
    question: "Which method returns the number of elements in an ArrayList?",
    code: "",
    options: ["length()", "size()", "count()", "dimension()"],
    answer: "B",
    explanation: "لمعرفة عدد العناصر الفعلي داخل الـ ArrayList، نستخدم الدالة <code>size()</code>. (بينما تستخدم length للمصفوفات العادية)."
  },
  {
    id: 158,
    category: "ArrayLists",
    question: "Which method can be used to find the position (index) of an element in an ArrayList?",
    code: "",
    options: ["indexOf()", "position()", "search()", "find()"],
    answer: "A",
    explanation: "دالة <code>indexOf(Object o)</code> تعود بفهرس أول ظهور للعنصر المحدد داخل القائمة، أو تعيد <code>-1</code> إذا كان العنصر غير موجود."
  },
  {
    id: 159,
    category: "ArrayLists",
    question: "What is the index of the first element in an ArrayList?",
    code: "",
    options: ["1", "0", "-1", "Any number"],
    answer: "B",
    explanation: "شأنها شأن المصفوفات القياسية، تبدأ فهرسة عناصر الـ ArrayList في جافا من الرقم <code>0</code>."
  },
  {
    id: 160,
    category: "ArrayLists",
    question: "If an ArrayList has 5 elements, what is the index of the last element?",
    code: "",
    options: ["5", "4", "0", "6"],
    answer: "B",
    explanation: "بما أن الفهرسة تبدأ من 0، فإن الفهرس الأخير لقائمة تحتوي على 5 عناصر هو <code>4</code> (أي الحجم مطروحاً منه 1)."
  },
  {
    id: 161,
    category: "ArrayLists",
    question: "What is likely to happen if you try to access an index that does not exist in an ArrayList?",
    code: "",
    options: [
      "It returns null",
      "It returns 0",
      "IndexOutOfBoundsException is thrown",
      "The program compiles but runs slower"
    ],
    answer: "C",
    explanation: "محاولة الوصول لعنصر بفهرس خارج النطاق الفعلي للقائمة يلقي استثناء الخطأ الشهير <code>IndexOutOfBoundsException</code>."
  },
  {
    id: 162,
    category: "ArrayLists",
    question: "Do you need to specify a fixed size when creating an ArrayList?",
    code: "",
    options: [
      "Yes, always",
      "No, it is optional and it defaults to an initial capacity",
      "Only when storing characters",
      "Only when using float"
    ],
    answer: "B",
    explanation: "تحديد السعة المبدئية عند إنشاء الـ ArrayList هو أمر اختياري. فإذا لم نحددها، يتم إنشاؤها بسعة افتراضية أولية (تكون غالباً 10 عناصر)."
  },
  {
    id: 163,
    category: "ArrayLists",
    question: "What is initial capacity in an ArrayList?",
    code: "",
    options: [
      "The maximum size it can ever reach",
      "The size of the internal array used to store elements initially",
      "The number of elements it contains",
      "The size of the memory it occupies in bytes"
    ],
    answer: "B",
    explanation: "السعة الابتدائية (Initial Capacity) هي حجم المصفوفة الداخلية المحجوزة في الذاكرة لتخزين العناصر عند لحظة إنشاء الـ ArrayList."
  },
  {
    id: 164,
    category: "ArrayLists",
    question: "What happens when more elements are added to an ArrayList than its current capacity can hold?",
    code: "",
    options: [
      "It throws an error",
      "It automatically increases its capacity by creating a new larger array and copying elements",
      "It stops adding elements",
      "It overwrites the first elements"
    ],
    answer: "B",
    explanation: "عندما تمتلئ السعة الحالية للـ ArrayList، تقوم جافا تلقائياً وراء الكواليس بحجز مصفوفة جديدة بحجم أكبر (أكبر بنسبة 50% تقريباً) وتنسخ العناصر القديمة إليها لضمان استمرارية الإضافة."
  },
  {
    id: 165,
    category: "ArrayLists",
    question: "Which structure has a fixed length after creation?",
    code: "",
    options: ["ArrayList", "Array", "LinkedList", "HashMap"],
    answer: "B",
    explanation: "المصفوفة العادية (Array) هي التي تحتفظ بحجم ثابت ومحدد منذ لحظة الإنشاء ولا يمكن تعديل طولها."
  },
  {
    id: 166,
    category: "ArrayLists",
    question: "Which structure is more suitable when the number of items may change frequently?",
    code: "",
    options: ["Array", "ArrayList", "Constant", "Switch"],
    answer: "B",
    explanation: "الـ <code>ArrayList</code> هي الأنسب لأنها صممت خصيصاً للمجموعات ديناميكية الحجم وسهولة إضافة وحذف العناصر."
  },
  {
    id: 167,
    category: "ArrayLists",
    question: "Which statement about arrays and ArrayLists is correct?",
    code: "",
    options: [
      "Arrays can store primitives; ArrayLists can only store objects (utilizing autoboxing for primitives)",
      "Both have dynamic sizes",
      "Both have fixed sizes",
      "Arrays use .size() method, ArrayLists use .length field"
    ],
    answer: "A",
    explanation: "المصفوفات تدعم تخزين البيانات الأولية (Primitives) مثل int و double بشكل مباشر. بينما الـ ArrayList تقبل الكائنات (Objects) فقط، وتعتمد على خاصية الـ Autoboxing لتحويل البيانات الأولية تلقائياً لكائناتها المغلفة (مثل int إلى Integer)."
  },
  {
    id: 168,
    category: "ArrayLists",
    question: "Which class is commonly imported to sort an ArrayList using Collections.sort()?",
    code: "",
    options: ["java.util.Collections", "java.util.Arrays", "java.util.Scanner", "java.lang.System"],
    answer: "A",
    explanation: "الدالة الساكنة <code>sort</code> تنتمي إلى كلاس الخدمات المساعدة <code>java.util.Collections</code>."
  },
  {
    id: 169,
    category: "ArrayLists",
    question: "What does sorting an ArrayList of strings usually do?",
    code: "",
    options: ["Sorts them randomly", "Sorts them alphabetically", "Sorts them by length only", "Reverses them"],
    answer: "B",
    explanation: "تقوم دالة الترتيب الافتراضية بترتيب العناصر النصية أبجدياً (أو معجمياً) وفقاً لترميز الآسكي/اليونيكود للحروف."
  },
  {
    id: 170,
    category: "ArrayLists",
    question: "Which code correctly removes all elements from an ArrayList named names?",
    code: "",
    options: ["names.delete();", "names.clear();", "names.remove();", "names.free();"],
    answer: "B",
    explanation: "الدالة <code>clear()</code> هي الطريقة القياسية المعتمدة لحذف كافة العناصر وإفراغ القائمة."
  },
  {
    id: 171,
    category: "OOP (Classes & Objects)",
    question: "What does OOP stand for in Java?",
    code: "",
    options: [
      "Ordered Object Process",
      "Open Operational Program",
      "Online Output Programming",
      "Object Oriented Programming"
    ],
    answer: "D",
    explanation: "يرمز الاختصار OOP إلى البرمجة كائنية التوجه (Object-Oriented Programming) وهي نموذج برمجي يعتمد على تنظيم الأكواد حول كائنات بدلاً من الوظائف الحسابية البحتة."
  },
  {
    id: 172,
    category: "OOP (Classes & Objects)",
    question: "Which concept is mainly used to organize code around objects?",
    code: "",
    options: ["Procedural programming only", "HTML styling", "Object Oriented Programming", "Machine code"],
    answer: "C",
    explanation: "مفهوم البرمجة كائنية التوجه (OOP) هو المنهج المصمم أساساً لتنظيم البرمجيات وهيكلتها حول الكائنات وعلاقاتها المتبادلة."
  },
  {
    id: 173,
    category: "OOP (Classes & Objects)",
    question: "What is a class in Java?",
    code: "",
    options: [
      "A fixed value that cannot change",
      "A type of comment",
      "A keyword used only for loops",
      "A blueprint for creating objects"
    ],
    answer: "D",
    explanation: "الفئة (Class) هي بمثابة المخطط أو القالب (Blueprint) الذي يحدد الصفات (Attributes) والوظائف (Methods) المشتركة التي ستشترك فيها جميع الكائنات المنشأة منه."
  },
  {
    id: 174,
    category: "OOP (Classes & Objects)",
    question: "Which keyword is used to define a class in Java?",
    code: "",
    options: ["method", "object", "class", "constructor"],
    answer: "C",
    explanation: "تستخدم الكلمة المحجوزة <code>class</code> للإعلان عن تعريف صنف أو فئة برمجية جديدة."
  },
  {
    id: 175,
    category: "OOP (Classes & Objects)",
    question: "What is an object in Java?",
    code: "",
    options: ["A loop condition", "An instance of a class", "A data type used only for numbers", "A reserved word for printing"],
    answer: "B",
    explanation: "الكائن (Object) هو نموذج حقيقي وعيني (Instance) مبني ومستنسخ من كلاس معين، يمتلك حالته وقيمه الخاصة ويشغل مساحة في ذاكرة الحاسوب."
  },
  {
    id: 176,
    category: "OOP (Classes & Objects)",
    question: "If Rectangle is a class, what can be an object of it?",
    code: "",
    options: ["A compiler error", "The main method only", "A Java package", "A specific rectangle created from Rectangle"],
    answer: "D",
    explanation: "الـ Object يمثل حالة حقيقية ومحددة، لذا يمثل المستطيل الفعلي المنشأ بأبعاد حقيقية كائناً من صنف Rectangle."
  },
  {
    id: 177,
    category: "OOP (Classes & Objects)",
    question: "What are attributes in a class?",
    code: "",
    options: [
      "Only printing commands",
      "Special symbols for comments",
      "Statements that end a loop",
      "Data fields that describe object properties"
    ],
    answer: "D",
    explanation: "الخصائص أو الصفات (Attributes/Fields) هي المتغيرات المعرفة داخل الكلاس لتمثيل ووصف السمات والبيانات التي تخص الكائن."
  },
  {
    id: 178,
    category: "OOP (Classes & Objects)",
    question: "What are methods in a class used for?",
    code: "",
    options: [
      "To describe actions or behaviors of objects",
      "To delete the class name",
      "To replace the compiler",
      "To store only characters"
    ],
    answer: "A",
    explanation: "الأساليب أو الدوال (Methods) تمثل سلوكيات وأفعال الكائن، وهي التي تحتوي على الأكواد التي تجري عمليات ومعالجات على الخصائص."
  },
  {
    id: 179,
    category: "OOP (Classes & Objects)",
    question: "What is a constructor used for in Java?",
    code: "",
    options: [
      "To initialize objects when they are created",
      "To sort an array automatically",
      "To stop the program",
      "To repeat a statement"
    ],
    answer: "A",
    explanation: "المُشيد (Constructor) هو كتلة برمجية شبيهة بالدالة تُستدعى تلقائياً عند إنشاء كائن جديد بواسطة الكلمة <code>new</code>، والغرض الأساسي منه هو تهيئة وإعطاء قيم ابتدائية لخصائص الكائن."
  },
  {
    id: 180,
    category: "OOP (Classes & Objects)",
    question: "When is a constructor called?",
    code: "",
    options: [
      "When an object of a class is created",
      "When the program is closed",
      "Only after using break",
      "Only when a loop starts"
    ],
    answer: "A",
    explanation: "يتم استدعاء المشيد بدقة في نفس اللحظة التي يتم فيها إعلان وإنشاء الكائن وحجز مساحته في الذاكرة."
  },
  {
    id: 181,
    category: "OOP (Classes & Objects)",
    question: "Which statement about constructors is correct?",
    code: "",
    options: [
      "A constructor cannot have parameters",
      "A constructor is used only for arrays",
      "A constructor must always return int",
      "A constructor can set initial values for object attributes"
    ],
    answer: "D",
    explanation: "المشيدات يمكنها قبول معاملات (Parameters) لاستخدامها في تعيين قيم ابتدائية مخصصة لخصائص الكائنات عند لحظة التأسيس."
  },
  {
    id: 182,
    category: "OOP (Classes & Objects)",
    question: "Which of the following is usually true about a constructor name?",
    code: "",
    options: [
      "It must be named void",
      "It must be named Scanner",
      "It must be named main",
      "It has the same name as the class"
    ],
    answer: "D",
    explanation: "أهم قاعدة في كتابة المشيدات هي تطابق اسمها تماماً وبنفس حالة الأحرف مع اسم الكلاس الذي تتبع له."
  },
  {
    id: 183,
    category: "OOP (Classes & Objects)",
    question: "Which return type is written before a constructor name?",
    code: "",
    options: ["int", "No return type is written", "String", "void"],
    answer: "B",
    explanation: "المشيد لا يمتلك أي نوع إرجاع على الإطلاق (لا يكتب أمامه أي نوع مثل int أو String وحتى الكلمة void لا تكتب)."
  },
  {
    id: 184,
    category: "OOP (Classes & Objects)",
    question: "What are constructor parameters used for?",
    code: "",
    options: [
      "To create only static variables",
      "To pass initial values when creating an object",
      "To print a line automatically",
      "To stop object creation"
    ],
    answer: "B",
    explanation: "تُستخدم معاملات المشيد لاستلام البيانات الممررة من المستخدم عند إنشاء الكائن ومن ثم إسنادها لمتغيرات الكائن لتهيئة حالته."
  },
  {
    id: 185,
    category: "OOP (Classes & Objects)",
    question: "Which example shows creating an object with constructor arguments?",
    code: "",
    options: [
      "new = Rectangle(5, 10);",
      "Rectangle(5, 10) = new r;",
      "Rectangle r = new Rectangle(5, 10);",
      "Rectangle r = Rectangle;"
    ],
    answer: "C",
    explanation: "الصيغة السليمة لتعريف كائن واستدعاء مشيد بمعاملات هي: <code>Rectangle r = new Rectangle(5, 10);</code>."
  },
  {
    id: 186,
    category: "OOP (Classes & Objects)",
    question: "Which keyword is commonly used to create a new object?",
    code: "",
    options: ["final", "break", "new", "continue"],
    answer: "C",
    explanation: "الكلمة المحجوزة <code>new</code> هي المسؤولة عن حجز الذاكرة للكائن الجديد واستدعاء مشيده."
  },
  {
    id: 187,
    category: "OOP (Classes & Objects)",
    question: "In a Rectangle class, which of the following can be an attribute?",
    code: "",
    options: ["System.out.println", "Both width and height", "height", "width"],
    answer: "B",
    explanation: "كل من الطول والعرض (width & height) يمثلان صفات وخصائص للمستطيل، لذا كلاهما يعتبر attributes داخل الكلاس."
  },
  {
    id: 188,
    category: "OOP (Classes & Objects)",
    question: "In a Rectangle class, which of the following can be a method?",
    code: "",
    options: ["getArea()", "width", "height", "Rectangle"],
    answer: "A",
    explanation: "الدالة <code>getArea()</code> تقوم بعملية حسابية لإنتاج مساحة المستطيل وتعتبر أسلوباً (Method) يعبر عن سلوك برمجي."
  },
  {
    id: 189,
    category: "OOP (Classes & Objects)",
    question: "What should getArea() calculate for a rectangle?",
    code: "",
    options: ["width - height", "height / width", "width + height", "width * height"],
    answer: "D",
    explanation: "مساحة المستطيل رياضياً تساوي حاصل ضرب الطول في العرض، وبالتالي يكون الكود المناسب هو <code>width * height</code>."
  },
  {
    id: 190,
    category: "OOP (Classes & Objects)",
    question: "What should getPer() (Perimeter) usually calculate for a rectangle?",
    code: "",
    options: ["width - height", "height only", "2 * (width + height)", "width * height"],
    answer: "C",
    explanation: "محيط المستطيل يساوي مجموع أطوال أضلاعه الأربعة، وهو ما يعادل رياضياً حاصل ضرب 2 في مجموع الطول والعرض: <code>2 * (width + height)</code>."
  },
  {
    id: 191,
    category: "OOP (Classes & Objects)",
    question: "In a Student class, which of the following can be an attribute?",
    code: "",
    options: ["address", "phone", "All of the above", "name"],
    answer: "C",
    explanation: "الاسم ورقم الهاتف والعنوان كلها خصائص تميز الطالب، وبالتالي جميع الخيارات المذكورة تمثل سمات صالحة لتكون Attributes."
  },
  {
    id: 192,
    category: "OOP (Classes & Objects)",
    question: "If dina, saeed, and Noha each have name, phone, and address, they can be considered:",
    code: "",
    options: [
      "Different constructors only",
      "Different loops",
      "Different keywords",
      "Different objects of the same class"
    ],
    answer: "D",
    explanation: "بما أن الطلاب يشاركون نفس البنية من الخصائص ولكن لكل منهم قيمه المستقلة، فهم يمثلون كائنات (Objects) مختلفة تم إنشاؤها من كلاس الطالب الموحد."
  },
  {
    id: 193,
    category: "OOP (Classes & Objects)",
    question: "A class describes the structure, while an object represents:",
    code: "",
    options: [
      "A compiler command",
      "A comment line",
      "A real instance created from that class",
      "Only a mathematical operator"
    ],
    answer: "C",
    explanation: "الكلاس هو القالب النظري، والكائن (Object) هو التمثيل الفعلي والواقعي المحجوز بالذاكرة من هذا القالب."
  },
  {
    id: 194,
    category: "OOP (Classes & Objects)",
    question: "What happens if a constructor assigns values to object attributes?",
    code: "",
    options: [
      "The object starts with those initial values",
      "The class is deleted",
      "The attributes become loops",
      "The program cannot compile always"
    ],
    answer: "A",
    explanation: "عند تشغيل المشيد وتعيين القيم للخصائص، يبدأ الكائن الجديد دورة حياته حاملاً لتلك القيم الابتدائية التي حددت له."
  },
  {
    id: 195,
    category: "OOP (Classes & Objects)",
    question: "Which constructor has no parameters?",
    code: "",
    options: ["Loop constructor", "Default or no-argument constructor", "Parameterized constructor only", "Switch constructor"],
    answer: "B",
    explanation: "المشيد الذي لا يستقبل أي قيم أو معاملات داخل القوسين يسمى مشيداً افتراضياً (Default/No-argument Constructor)."
  },
  {
    id: 196,
    category: "OOP (Classes & Objects)",
    question: "Which constructor receives values inside parentheses?",
    code: "",
    options: ["Parameterized constructor", "No-argument constructor", "Empty constructor only", "Main constructor"],
    answer: "A",
    explanation: "المشيد الذي يتطلب تمرير قيم له عند الاستدعاء يسمى مشيداً ذو معاملات (Parameterized Constructor)."
  },
  {
    id: 197,
    category: "OOP (Classes & Objects)",
    question: "Which method name is suitable for calculating rectangle area?",
    code: "",
    options: ["getArea", "newObject", "printOnly", "loopStart"],
    answer: "A",
    explanation: "التسميات الوصفية الواضحة مثل <code>getArea</code> هي الأفضل لضمان قراءة وسهولة صيانة الكود البرمجي."
  },
  {
    id: 198,
    category: "OOP (Classes & Objects)",
    question: "Which method name is suitable for calculating rectangle perimeter?",
    code: "",
    options: ["getPer", "new", "final", "class"],
    answer: "A",
    explanation: "الاسم <code>getPer</code> (اختصار لـ Perimeter) هو الاسم الدال على وظيفة حساب المحيط، بينما الأسماء الأخرى هي كلمات مفتاحية محجوزة في لغة الجافا ولا يصح استخدامها كأرقام تعريفية."
  },
  {
    id: 199,
    category: "OOP (Classes & Objects)",
    question: "Which option best distinguishes attributes and methods?",
    code: "",
    options: [
      "Attributes store data, methods perform actions",
      "Both are always loops",
      "Attributes perform actions, methods store only constants",
      "Both are always constructors"
    ],
    answer: "A",
    explanation: "الخصائص (Attributes) تمثل تخزيناً للبيانات والحالة، بينما الدوال (Methods) تمثل أفعالاً وأكواداً برمجية تُنفذ العمليات الحسابية والمنطقية."
  },
  {
    id: 200,
    category: "OOP (Classes & Objects)",
    question: "The values of an object's attributes are often called its:",
    code: "",
    options: ["State", "Loop", "Package", "Operator"],
    answer: "A",
    explanation: "تسمى مجموعة القيم الحالية المخزنة في حقول وخصائص الكائن بـ 'الحالة' (State) الخاصة به."
  },
  {
    id: 201,
    category: "OOP (Classes & Objects)",
    question: "The actions an object can perform are represented by:",
    code: "",
    options: ["Comments", "Methods", "Indices", "Escape sequences"],
    answer: "B",
    explanation: "الدوال (Methods) المعرفة في الكود تمثل وتحدد كافة الأفعال والتصرفات التي يستطيع الكائن تنفيذها."
  },
  {
    id: 202,
    category: "OOP (Classes & Objects)",
    question: "Which of the following is a valid simple class declaration?",
    code: "",
    options: ["class Rectangle { }", "Rectangle class { }", "new class Rectangle;", "object Rectangle { }"],
    answer: "A",
    explanation: "تبدأ عملية الإعلان عن الفئة البرمجية بكتابة الكلمة المفتاحية <code>class</code> متبوعة بالاسم ثم الحاصرتين الحاضنتين لجسم الكلاس."
  },
  {
    id: 203,
    category: "OOP (Classes & Objects)",
    question: "Which of the following can be a constructor for class Rectangle?",
    code: "",
    options: ["int Rectangle() { }", "void Rectangle() { }", "class Rectangle() { }", "Rectangle() { }"],
    answer: "D",
    explanation: "المشيد يجب أن يحمل نفس اسم الكلاس تماماً <code>Rectangle</code> ولا يسبقه أي نوع إرجاع (حتى void)، مما يجعل الخيار الرابع هو الوحيد الصحيح."
  },
  {
    id: 204,
    category: "OOP (Classes & Objects)",
    question: "For class Rectangle, which constructor can initialize width and height?",
    code: "",
    options: [
      "Rectangle width, height",
      "void new Rectangle()",
      "Rectangle(int w, int h)",
      "new Rectangle int w h"
    ],
    answer: "C",
    explanation: "المشيد <code>Rectangle(int w, int h)</code> يستقبل معاملين صحيحين (العرض والارتفاع) مما يتيح له تهيئة الحقول بنجاح عند إنشاء كائن."
  },
  {
    id: 205,
    category: "OOP (Classes & Objects)",
    question: "Why are classes useful in Java?",
    code: "",
    options: [
      "They prevent object creation",
      "They are used only for printing",
      "They remove the need for variables",
      "They group related data and behavior together"
    ],
    answer: "D",
    explanation: "الكلاسات مفيدة جداً لتجميع البيانات المترابطة والسلوكيات التي تخص مفهوماً واحداً معاً في وحدة واحدة مستقلة تدعى الكائن، مما يسهل التطوير والتنظيم."
  },
  {
    id: 206,
    category: "OOP (Classes & Objects)",
    question: "Which pair is most closely related in Object-Oriented Programming (OOP)?",
    code: "",
    options: ["Print and println only", "Class and object", "For and while only", "Break and continue"],
    answer: "B",
    explanation: "يمثل الزوج (Class & Object) عصب البرمجة كائنية التوجه؛ فالكلاس هو النموذج النظري والكائن هو تجسيده الفعلي بالذاكرة."
  },
  {
    id: 207,
    category: "OOP (Classes & Objects)",
    question: "What does code: new Student() do in Java?",
    code: "new Student();",
    options: [
      "Creates a package",
      "Defines a loop",
      "Deletes a Student object",
      "Creates a new Student object and calls its constructor"
    ],
    answer: "D",
    explanation: "التعبير <code>new Student()</code> يقوم بحجز مساحة في الذاكرة لكائن جديد من فئة Student ويقوم فوراً باستدعاء مشيد الكلاس لتهيئة الكائن."
  },
  {
    id: 208,
    category: "Methods & Parameters",
    question: "Why are methods used in Java programs?",
    code: "",
    options: [
      "To stop the compiler from running",
      "To organize code and reuse it",
      "To create comments only",
      "To remove the main method"
    ],
    answer: "B",
    explanation: "تُستخدم الدوال لتقسيم المشاكل البرمجية الكبيرة إلى مهام صغيرة منظمة، كما تتيح إعادة استخدام الكود (Code Reusability) دون تكرار كتابته."
  },
  {
    id: 209,
    category: "Methods & Parameters",
    question: "Which method is the starting point of most Java applications?",
    code: "",
    options: ["main()", "run()", "start()", "print()"],
    answer: "A",
    explanation: "دالة <code>main()</code> ذات التوقيع القياسي هي المدخل الأساسي ونقطة الانطلاق لأي تطبيق مكتوب بلغة الجافا."
  },
  {
    id: 210,
    category: "Methods & Parameters",
    question: "Which of the following is a valid method declaration header?",
    code: "",
    options: [
      "method public display void()",
      "display public static void()",
      "void static public display",
      "public static void display()"
    ],
    answer: "D",
    explanation: "الخيار الرابع يتبع الترتيب القياسي للتعريف: الوصول <code>public</code>، ثم النوع الساكن <code>static</code>، ثم الإرجاع <code>void</code>، ثم اسم الدالة والأقواس."
  },
  {
    id: 211,
    category: "Methods & Parameters",
    question: "In the declaration: public static void hello(), what does void mean?",
    code: "public static void hello()",
    options: [
      "The method does not return a value",
      "The method must return an integer",
      "The method has no name",
      "The method cannot be called"
    ],
    answer: "A",
    explanation: "تستخدم الكلمة المفتاحية <code>void</code> لتوضيح أن الدالة تقوم بعملها دون الحاجة لإرجاع أي قيمة للجهة التي قامت باستدعائها."
  },
  {
    id: 212,
    category: "Methods & Parameters",
    question: "Which part of a method contains the code to be executed?",
    code: "",
    options: ["Parameter list only", "Method body", "Method name only", "Return type only"],
    answer: "B",
    explanation: "جسم الدالة (Method Body) هو الذي يحتوي على جميع الأوامر التي تُنفذ فعلياً عند استدعائها."
  },
  {
    id: 213,
    category: "Methods & Parameters",
    question: "What symbols are used to enclose the body of a method?",
    code: "",
    options: ["Curly braces { }", "Quotation marks \" \"", "Square brackets [ ]", "Parentheses ( )"],
    answer: "A",
    explanation: "في لغة جافا، نستخدم الأقواس الحاصرة أو المتعرجة <code>{ }</code> لتحديد نطاق وبداية ونهاية جسم الدالة."
  },
  {
    id: 214,
    category: "Methods & Parameters",
    question: "How do you call a method named printMessage with no parameters?",
    code: "",
    options: ["printMessage();", "call printMessage;", "method printMessage();", "printMessage[];"],
    answer: "A",
    explanation: "لصوت أو استدعاء الدالة، نكتب اسمها متبوعاً بقوسين فارغين ثم فاصلة منقوطة: <code>printMessage();</code>."
  },
  {
    id: 215,
    category: "Methods & Parameters",
    question: "What happens when a method is called?",
    code: "",
    options: [
      "The class is renamed",
      "The program always stops",
      "The method is deleted",
      "The statements inside the method are executed"
    ],
    answer: "D",
    explanation: "عند الاستدعاء، ينتقل مؤشر التنفيذ للمعالج للذهاب إلى جسم الدالة وتشغيل كافة الأوامر والعمليات المتواجدة داخله بالترتيب."
  },
  {
    id: 216,
    category: "Methods & Parameters",
    question: "Can a Java method be called multiple times?",
    code: "",
    options: [
      "Only if it returns a String",
      "No, it can only be called once",
      "Yes, it can be called many times",
      "Only inside a loop"
    ],
    answer: "C",
    explanation: "نعم، يمكن استدعاء الدالة أي عدد من المرات ومن أي مكان داخل البرنامج، وهذا يمثل ركيزة هامة لإعادة استخدام الكود وتجنب التكرار."
  },
  {
    id: 217,
    category: "Methods & Parameters",
    question: "What is a parameter in a method?",
    code: "",
    options: [
      "The value printed by the method only",
      "The class name",
      "A variable listed in the method definition",
      "A loop condition"
    ],
    answer: "C",
    explanation: "المُعامل (Parameter) هو المتغير المعرف داخل توقيع الدالة (بين القوسين) والذي يحدد نوع البيانات التي يجب على المستدعي تمريرها للدالة لكي تعمل."
  },
  {
    id: 218,
    category: "Methods & Parameters",
    question: "What is an argument in Java?",
    code: "",
    options: [
      "The actual value passed to a method when it is called",
      "The keyword used to create arrays",
      "The return type of a class",
      "The name of the compiler"
    ],
    answer: "A",
    explanation: "الوسيط (Argument) هو القيمة الحقيقية والفعلية التي يتم تمريرها إلى الدالة أثناء عملية استدعائها."
  },
  {
    id: 219,
    category: "Methods & Parameters",
    question: "In static void greet(String name), what is name?",
    code: "static void greet(String name)",
    options: ["A constructor", "A class", "An array length", "A parameter"],
    answer: "D",
    explanation: "المتغير <code>name</code> هو المعرّف في رأس الدالة لاستلام سلسلة نصية، وبالتالي يعتبر معاملاً (Parameter)."
  },
  {
    id: 220,
    category: "Methods & Parameters",
    question: "Which call correctly passes the argument 'Dina' to greet(String name)?",
    code: "",
    options: ["greet = \"Dina\";", "greet(\"Dina\");", "greet(String Dina);", "String greet(\"Dina\");"],
    answer: "B",
    explanation: "الاستدعاء الصحيح للـ greet وتمرير النص \"Dina\" كوسيط هو: <code>greet(\"Dina\");</code>."
  },
  {
    id: 221,
    category: "Methods & Parameters",
    question: "Which method header correctly accepts two integer parameters?",
    code: "",
    options: [
      "static void add(int x; int y)",
      "static void add(int x y)",
      "static void add(int x, int y)",
      "static void add(x int, y int)"
    ],
    answer: "C",
    explanation: "عند تعريف معاملات متعددة، نذكر نوع واسم كل معامل على حدة، ونفصل بينهما باستخدام الفاصلة: <code>static void add(int x, int y)</code>."
  },
  {
    id: 222,
    category: "Methods & Parameters",
    question: "In a method with multiple parameters, how are parameters separated?",
    code: "",
    options: ["By dots", "By colons", "By quotation marks", "By commas"],
    answer: "D",
    explanation: "تُفصل المعاملات المتعددة داخل أقواس تعريف الدالة أو عند تمريرها بالفاصلة العادية (Comma <code>,</code>)."
  },
  {
    id: 223,
    category: "Methods & Parameters",
    question: "What does the return statement do in a method?",
    code: "",
    options: [
      "Sends a value back to the caller",
      "Starts an infinite loop",
      "Imports a package",
      "Creates a new class"
    ],
    answer: "A",
    explanation: "أمر <code>return</code> يقوم بإنهاء تنفيذ الدالة وإرسال النتيجة الحسابية أو القيمة المطلوبة مرة أخرى إلى المكان الذي تم استدعاء الدالة منه."
  },
  {
    id: 224,
    category: "Methods & Parameters",
    question: "Which return type should be used for a method that returns an integer?",
    code: "",
    options: ["int", "boolean only", "String only", "void"],
    answer: "A",
    explanation: "إذا كانت الدالة تعيد عدداً صحيحاً، يجب تعيين نوع الإرجاع كـ <code>int</code> في رأس تعريف الدالة."
  },
  {
    id: 225,
    category: "Methods & Parameters",
    question: "Which method header is suitable for returning a double value?",
    code: "",
    options: [
      "static int void calculateArea()",
      "static double calculateArea()",
      "return double calculateArea()",
      "static void calculateArea()"
    ],
    answer: "B",
    explanation: "لكي تعود الدالة بقيمة عشرية مزدوجة الدقة (double)، يجب كتابة <code>double</code> كنوع الإرجاع قبل اسم الدالة: <code>static double calculateArea()</code>."
  },
  {
    id: 226,
    category: "Methods & Parameters",
    question: "Which statement correctly returns the value of variable sum?",
    code: "",
    options: ["print return sum;", "send sum;", "return sum;", "sum return;"],
    answer: "C",
    explanation: "الصيغة البرمجية الصحيحة لإرجاع القيمة هي استخدام الكلمة المفتاحية <code>return</code> متبوعة مباشرة بالمتغير <code>sum;</code>."
  },
  {
    id: 227,
    category: "Operators & Math",
    question: "Which operator is commonly used when calculating factorial?",
    code: "",
    options: ["*", "+", "%", "-"],
    answer: "A",
    explanation: "المضروب (Factorial) لأي عدد هو حاصل ضرب الأعداد التنازلية المتعاقبة بدءاً من ذلك العدد وحتى الواحد، والرمز المستخدم للضرب هو <code>*</code>."
  },
  {
    id: 228,
    category: "Methods & Parameters",
    question: "What is the purpose of a method that calculates the sum of an array?",
    code: "",
    options: [
      "To add all array elements",
      "To find the data type only",
      "To reverse the array only",
      "To delete the array"
    ],
    answer: "A",
    explanation: "تقوم دالة جمع عناصر المصفوفة بالمرور على جميع الخانات وإضافتها معاً لإنتاج المجموع الكلي للقيم."
  },
  {
    id: 229,
    category: "Methods & Parameters",
    question: "Which variable is commonly used to store the total while summing an array?",
    code: "",
    options: ["className", "sum", "indexOf", "Scanner"],
    answer: "B",
    explanation: "الاسم <code>sum</code> هو تسمية معبرة وقياسية لتعيين العداد التراكمي (Accumulator) المخصص لجمع القيم."
  },
  {
    id: 230,
    category: "Methods & Parameters",
    question: "What is the sum of the array {2, 4, 6}?",
    code: "int[] arr = {2, 4, 6};",
    options: ["8", "12", "10", "6"],
    answer: "B",
    explanation: "عملية جمع عادية لعناصر المصفوفة: <code>2 + 4 + 6 = 12</code>."
  },
  {
    id: 231,
    category: "Methods & Parameters",
    question: "What should a method for finding the largest number in an array return?",
    code: "",
    options: [
      "The minimum value only",
      "The array length only",
      "The first index always",
      "The maximum value"
    ],
    answer: "D",
    explanation: "لإيجاد أكبر رقم، نقوم بالبحث عن القيمة القصوى (Maximum Value) المتواجدة بالمصفوفة ثم نقوم بإرجاعها."
  },
  {
    id: 232,
    category: "Methods & Parameters",
    question: "For the array {3, 9, 2, 5}, what is the largest number?",
    code: "int[] arr = {3, 9, 2, 5};",
    options: ["5", "2", "3", "9"],
    answer: "D",
    explanation: "الرقم <code>9</code> هو القيمة الأكبر على الإطلاق مقارنة بالأرقام الأخرى 3 و 2 و 5."
  },
  {
    id: 233,
    category: "Methods & Parameters",
    question: "What does a method that reverses a string do?",
    code: "",
    options: [
      "Adds two strings only",
      "Converts all letters to numbers",
      "Removes all vowels",
      "Changes the order of characters from last to first"
    ],
    answer: "D",
    explanation: "عكس السلسلة النصية يعني الترتيب الخلفي لحروفها بحيث يصبح الحرف الأخير هو الأول، والحرف قبل الأخير هو الثاني، وهكذا."
  },
  {
    id: 234,
    category: "Methods & Parameters",
    question: "Which expression is commonly used to check if a number is even?",
    code: "",
    options: ["number * 2 == 0", "number / 2 == 0", "number % 2 == 0", "number + 2 == 0"],
    answer: "C",
    explanation: "المعامل <code>% 2 == 0</code> يختبر ما إذا كان باقي قسمة العدد على 2 يساوي صفر، وهو الكود السليم لتصنيف الأعداد الزوجية."
  },
  {
    id: 235,
    category: "Methods & Parameters",
    question: "What should the character-checking method return or print for the number 7?",
    code: "",
    options: ["Odd", "Prime only", "Zero", "Even"],
    answer: "A",
    explanation: "بما أن الرقم 7 لا يقبل القسمة على 2 بدون باقٍ <code>(7 % 2 == 1)</code>، فهو يصنف كعدد فردي (Odd)."
  },
  {
    id: 236,
    category: "Methods & Parameters",
    question: "Which expression calculates the cube of n?",
    code: "",
    options: ["n / 3", "n * 3", "n * n * n", "n + n + n"],
    answer: "C",
    explanation: "مكعب الرقم (Cube) هو ناتج ضرب الرقم في نفسه مرتين متتاليتين، أي: <code>n * n * n</code>."
  },
  {
    id: 237,
    category: "Methods & Parameters",
    question: "What is the goal of a method that finds the minimum of three numbers?",
    code: "",
    options: [
      "To multiply all numbers",
      "To reverse the numbers",
      "To return the smallest number",
      "To return the largest number"
    ],
    answer: "C",
    explanation: "البحث عن الأصغر (Minimum) يهدف لمقارنة المدخلات وتحديد القيمة الصغرى من بينها وإرجاعها."
  },
  {
    id: 238,
    category: "Methods & Parameters",
    question: "What is the minimum value among 8, 3, and 5?",
    code: "",
    options: ["5", "3", "8", "16"],
    answer: "B",
    explanation: "الرقم <code>3</code> هو القيمة الصغرى بالمقارنة مع 8 و 5."
  }
];
