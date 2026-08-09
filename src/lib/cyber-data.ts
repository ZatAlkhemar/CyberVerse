export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type QuizQuestion = {
  id: string;
  type: "mcq" | "truefalse" | "fill";
  prompt: string;
  options?: string[];
  answer: string;
  explanation: string;
};

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  summary: string;
  article: string[];
  commands: { label: string; code: string }[];
  notes: string[];
  resources: { label: string; href: string }[];
  quiz: QuizQuestion[];
};

export type Course = {
  id: string;
  title: string;
  arabicTitle: string;
  description: string;
  instructor: string;
  icon: string;
  difficulty: Difficulty;
  hours: number;
  lessonCount: number;
  lessons: Lesson[];
};

const mkQuiz = (topic: string, pairs: [string, string[], string, string][]): QuizQuestion[] =>
  pairs.map(([prompt, options, answer, explanation], i) => ({
    id: `${topic}-q${i + 1}`,
    type: options.length === 2 ? "truefalse" : "mcq",
    prompt,
    options,
    answer,
    explanation,
  }));

const lesson = (
  id: string,
  title: string,
  minutes: number,
  summary: string,
  article: string[],
  commands: { label: string; code: string }[],
  notes: string[],
  quiz: QuizQuestion[],
): Lesson => ({
  id,
  title,
  minutes,
  summary,
  article,
  commands,
  notes,
  resources: [
    { label: `${title} — Cheat Sheet (PDF)`, href: "#" },
    { label: "External reading", href: "#" },
  ],
  quiz,
});

export const courses: Course[] = [
  {
    id: "linux",
    title: "Linux",
    arabicTitle: "أساسيات لينكس",
    description:
      "ابدأ رحلتك من الصفر مع نظام لينكس: الأوامر الأساسية، نظام الملفات، المستخدمون والصلاحيات، وأدوات البحث داخل الملفات التي يعتمد عليها محللو الأمن يوميًا.",
    instructor: "Eng. Mariam Adel",
    icon: "Terminal",
    difficulty: "Beginner",
    hours: 8,
    lessonCount: 20,
    lessons: [
      lesson(
        "introduction",
        "Introduction to Linux",
        12,
        "ما هو لينكس ولماذا يعتمد عليه محللو الأمن السيبراني.",
        [
          "لينكس هو نظام تشغيل مفتوح المصدر يشغّل أغلب الخوادم وأجهزة الشبكات في العالم، ولهذا فإن أي محلل أمن سيبراني يتعامل معه يوميًا.",
          "في هذا الدرس نتعرف على بنية النظام، الفرق بين التوزيعات، ولماذا تعتبر الـ Terminal هي أقوى أداة في يد المحلل.",
        ],
        [
          { label: "معرفة إصدار النظام", code: "uname -a" },
          { label: "المستخدم الحالي", code: "whoami" },
        ],
        ["الـ Terminal ليست خيارًا إضافيًا، هي بيئة العمل الأساسية داخل الـ SOC."],
        mkQuiz("linux-intro", [
          [
            "Which command shows the current logged-in user?",
            ["whoami", "pwd", "ls", "cd"],
            "whoami",
            "الأمر whoami يعرض اسم المستخدم الحالي في الجلسة.",
          ],
          [
            "Linux is an open-source operating system.",
            ["True", "False"],
            "True",
            "لينكس مفتوح المصدر ويمكن لأي شخص الاطلاع على شفرته.",
          ],
          [
            "Which command prints the current working directory?",
            ["pwd", "dir", "path", "cwd"],
            "pwd",
            "pwd اختصار لـ print working directory.",
          ],
        ]),
      ),
      lesson(
        "file-system",
        "Linux File System",
        15,
        "هيكل المجلدات في لينكس وأين توجد ملفات السجلات.",
        [
          "يبدأ نظام الملفات في لينكس من الجذر /، وتتفرع منه مجلدات لكل منها وظيفة: /etc للإعدادات، /var/log للسجلات، /home لمجلدات المستخدمين.",
          "معرفة أماكن السجلات أمر حاسم أثناء التحقيق في الحوادث الأمنية.",
        ],
        [
          { label: "عرض محتوى مجلد السجلات", code: "ls -lah /var/log" },
          { label: "الانتقال بين المجلدات", code: "cd /etc && ls" },
        ],
        ["ملفات auth.log و syslog هما أول ما يفتحه المحلل عند الاشتباه في اختراق."],
        mkQuiz("linux-fs", [
          [
            "Where are most system log files stored?",
            ["/var/log", "/etc", "/home", "/bin"],
            "/var/log",
            "مجلد /var/log هو المكان الافتراضي لسجلات النظام.",
          ],
          [
            "The root of the Linux file system is represented by /",
            ["True", "False"],
            "True",
            "كل المسارات تبدأ من الجذر /.",
          ],
        ]),
      ),
      lesson(
        "users",
        "Users & Groups",
        14,
        "إدارة المستخدمين والمجموعات وفهم ملف passwd.",
        [
          "كل مستخدم في لينكس له UID ومجموعة أساسية، وتُخزَّن بياناته في /etc/passwd بينما تُخزَّن كلمات المرور المشفّرة في /etc/shadow.",
          "التحقيق في حساب مشبوه يبدأ عادة بمراجعة المستخدمين الذين أُنشئوا حديثًا.",
        ],
        [
          { label: "عرض المستخدمين", code: "cat /etc/passwd | cut -d: -f1" },
          { label: "إضافة مستخدم", code: "sudo useradd -m analyst" },
        ],
        ["ظهور مستخدم جديد بصلاحيات root علامة إنذار قوية."],
        mkQuiz("linux-users", [
          [
            "Which file stores encrypted user passwords?",
            ["/etc/shadow", "/etc/passwd", "/etc/hosts", "/var/log/auth.log"],
            "/etc/shadow",
            "كلمات المرور المشفّرة تُخزَّن في /etc/shadow لأسباب أمنية.",
          ],
        ]),
      ),
      lesson(
        "permissions",
        "Permissions & chmod",
        16,
        "قراءة صلاحيات الملفات وتعديلها بأمان.",
        [
          "الصلاحيات في لينكس تتكون من ثلاث فئات: المالك، المجموعة، والآخرين، ولكل فئة صلاحيات قراءة وكتابة وتنفيذ.",
          "الصلاحيات الخاطئة (مثل 777) من أكثر أسباب تصعيد الصلاحيات شيوعًا.",
        ],
        [
          { label: "عرض الصلاحيات", code: "ls -l /var/www" },
          { label: "تعديل الصلاحيات", code: "chmod 640 report.txt" },
        ],
        ["القيمة 4 = قراءة، 2 = كتابة، 1 = تنفيذ."],
        mkQuiz("linux-perm", [
          [
            "What does chmod 640 grant to the group?",
            ["Read only", "Read and write", "Execute only", "Nothing"],
            "Read only",
            "الرقم 4 يعني قراءة فقط للمجموعة.",
          ],
          [
            "chmod 777 is a safe production setting.",
            ["True", "False"],
            "False",
            "777 تمنح الجميع كل الصلاحيات وهي ممارسة خطرة.",
          ],
        ]),
      ),
      lesson(
        "grep",
        "Searching with grep",
        13,
        "البحث داخل ملفات السجلات باستخدام grep.",
        [
          "grep هي الأداة الأسرع لاستخراج الأدلة من ملفات ضخمة، وتدعم التعبيرات النمطية Regex.",
          "دمج grep مع الأنابيب pipes يمنحك قدرة تحليلية كبيرة دون أي أدوات إضافية.",
        ],
        [
          { label: "البحث عن محاولات دخول فاشلة", code: 'grep "Failed password" /var/log/auth.log' },
          { label: "عدّ النتائج", code: 'grep -c "Failed password" /var/log/auth.log' },
        ],
        ["استخدم -i لتجاهل حالة الأحرف و -n لعرض رقم السطر."],
        mkQuiz("linux-grep", [
          [
            "Which grep flag counts matching lines?",
            ["-c", "-n", "-i", "-v"],
            "-c",
            "الخيار -c يطبع عدد الأسطر المطابقة.",
          ],
        ]),
      ),
    ],
  },
  {
    id: "networking",
    title: "Networking",
    arabicTitle: "أساسيات الشبكات",
    description:
      "افهم كيف تتحرك البيانات عبر الشبكة: نموذج OSI، البروتوكولات، المنافذ، وكيف يستغل المهاجمون ضعف تصميم الشبكات.",
    instructor: "Eng. Omar Fathy",
    icon: "Network",
    difficulty: "Beginner",
    hours: 7,
    lessonCount: 18,
    lessons: [
      lesson(
        "osi-model",
        "The OSI Model",
        14,
        "الطبقات السبع وكيف نستخدمها في التحقيق.",
        [
          "نموذج OSI يقسم الاتصال إلى سبع طبقات، من الطبقة المادية حتى طبقة التطبيقات.",
          "تحديد الطبقة التي حدث فيها الهجوم يختصر وقت التحقيق بشكل كبير.",
        ],
        [{ label: "عرض الاتصالات النشطة", code: "ss -tulpn" }],
        ["الطبقة السابعة (Application) هي مسرح معظم هجمات الويب."],
        mkQuiz("net-osi", [
          [
            "How many layers does the OSI model have?",
            ["7", "5", "4", "9"],
            "7",
            "نموذج OSI يتكون من سبع طبقات.",
          ],
          [
            "Which protocol translates domain names to IP addresses?",
            ["DNS", "HTTP", "FTP", "SSH"],
            "DNS",
            "بروتوكول DNS مسؤول عن ترجمة أسماء النطاقات إلى عناوين IP.",
          ],
        ]),
      ),
      lesson(
        "tcp-ip",
        "TCP/IP & Ports",
        15,
        "المنافذ الشائعة ومعناها الأمني.",
        [
          "TCP يوفر اتصالًا موثوقًا عبر مصافحة ثلاثية، بينما UDP أسرع لكنه بلا ضمان تسليم.",
          "معرفة المنافذ الشائعة تساعدك على اكتشاف الخدمات غير المتوقعة على الخادم.",
        ],
        [
          { label: "فحص المنافذ المفتوحة محليًا", code: "ss -ltn" },
          { label: "اختبار اتصال بمنفذ", code: "nc -zv 10.0.0.5 22" },
        ],
        ["22 = SSH، 80 = HTTP، 443 = HTTPS، 3389 = RDP."],
        mkQuiz("net-tcp", [
          [
            "Which port does HTTPS use by default?",
            ["443", "80", "22", "53"],
            "443",
            "المنفذ 443 هو الافتراضي لـ HTTPS.",
          ],
          [
            "UDP guarantees packet delivery.",
            ["True", "False"],
            "False",
            "UDP بروتوكول بلا اتصال ولا يضمن التسليم.",
          ],
        ]),
      ),
      lesson(
        "firewalls",
        "Firewalls & Segmentation",
        13,
        "كيف تحمي الجدران النارية الشبكة وتحد من انتشار الهجوم.",
        [
          "الجدار الناري يفلتر الحركة بناءً على قواعد المصدر والوجهة والمنفذ.",
          "تقسيم الشبكة Segmentation يمنع المهاجم من التحرك الجانبي بحرية.",
        ],
        [{ label: "عرض قواعد الجدار الناري", code: "sudo ufw status verbose" }],
        ["مبدأ Least Privilege ينطبق على الشبكات كما ينطبق على المستخدمين."],
        mkQuiz("net-fw", [
          [
            "Network segmentation mainly limits which attacker behavior?",
            ["Lateral movement", "Phishing", "Password reuse", "Social engineering"],
            "Lateral movement",
            "التقسيم يمنع التحرك الجانبي بين الأنظمة.",
          ],
        ]),
      ),
    ],
  },
  {
    id: "logs",
    title: "Logs Analysis",
    arabicTitle: "تحليل السجلات",
    description:
      "تعلّم كيف تقرأ سجلات النظام والتطبيقات، وتربط الأحداث ببعضها لبناء خط زمني دقيق للحادثة الأمنية.",
    instructor: "Eng. Nour Hassan",
    icon: "ScrollText",
    difficulty: "Intermediate",
    hours: 6,
    lessonCount: 12,
    lessons: [
      lesson(
        "log-basics",
        "Understanding Log Formats",
        14,
        "بنية السجل: الوقت، المصدر، الحدث، النتيجة.",
        [
          "كل سطر في السجل يحكي جزءًا من القصة: متى، من أين، ماذا حدث، وما النتيجة.",
          "توحيد التوقيت UTC عبر كل الأنظمة شرط أساسي لبناء خط زمني صحيح.",
        ],
        [
          {
            label: "عيّنة سجل تدريبي",
            code: "Jun 12 03:14:22 web01 sshd[2211]: Failed password for admin from 203.0.113.44 port 51422",
          },
        ],
        ["اختلاف المناطق الزمنية بين الأجهزة أشهر سبب لأخطاء التحليل."],
        mkQuiz("logs-basics", [
          [
            "Why should all systems use synchronized UTC time?",
            [
              "To build an accurate incident timeline",
              "To save disk space",
              "To speed up the CPU",
              "To encrypt logs",
            ],
            "To build an accurate incident timeline",
            "التوقيت الموحد يسمح بربط الأحداث عبر الأنظمة بدقة.",
          ],
        ]),
      ),
      lesson(
        "auth-logs",
        "Authentication Logs",
        16,
        "اكتشاف هجمات Brute Force من سجلات الدخول.",
        [
          "تكرار Failed password من نفس عنوان IP خلال ثوانٍ مؤشر قوي على هجوم تخمين كلمات المرور.",
          "الخطورة تتضاعف إذا تبع سلسلة المحاولات الفاشلة سطر Accepted password.",
        ],
        [
          {
            label: "استخراج أكثر العناوين محاولة",
            code: 'grep "Failed password" auth.log | awk \'{print $11}\' | sort | uniq -c | sort -nr | head',
          },
        ],
        ["نجاح دخول بعد 200 محاولة فاشلة = حادثة مؤكدة وليست إنذارًا كاذبًا."],
        mkQuiz("logs-auth", [
          [
            "Many failed logins followed by one success most likely indicates:",
            [
              "Successful brute force",
              "Normal user behavior",
              "Disk failure",
              "DNS misconfiguration",
            ],
            "Successful brute force",
            "هذا النمط الكلاسيكي يدل على نجاح هجوم تخمين.",
          ],
        ]),
      ),
      lesson(
        "correlation",
        "Event Correlation",
        18,
        "ربط أحداث من مصادر مختلفة في قصة واحدة.",
        [
          "الربط يعني وضع أحداث الشبكة والنظام والتطبيق على محور زمني واحد.",
          "القصة المكتملة تجيب على: نقطة الدخول، ما فعله المهاجم، وما البيانات المتأثرة.",
        ],
        [{ label: "فرز الأحداث زمنيًا", code: "sort -k1,3 combined.log | less" }],
        ["ابدأ دائمًا من أقدم حدث مشبوه وليس من آخر إنذار."],
        mkQuiz("logs-corr", [
          [
            "The first goal of correlation is to determine:",
            ["The initial access point", "The server brand", "The log size", "The admin name"],
            "The initial access point",
            "تحديد نقطة الدخول هو أساس التحقيق.",
          ],
        ]),
      ),
    ],
  },
  {
    id: "wireshark",
    title: "Wireshark",
    arabicTitle: "تحليل حزم الشبكة",
    description:
      "حلل حركة الشبكة باستخدام Wireshark: الفلاتر، تتبع الجلسات، واستخراج الأدلة من ملفات pcap تدريبية.",
    instructor: "Eng. Omar Fathy",
    icon: "Radar",
    difficulty: "Intermediate",
    hours: 6,
    lessonCount: 15,
    lessons: [
      lesson(
        "capture-basics",
        "Capturing Traffic",
        13,
        "كيف تبدأ التقاط الحزم وتحفظه بأمان.",
        [
          "Wireshark يلتقط الحزم المارة على واجهة الشبكة ويعرضها بشكل مفصّل لكل طبقة.",
          "في بيئة التدريب نستخدم ملفات pcap جاهزة وآمنة بدل الالتقاط الحي.",
        ],
        [{ label: "التقاط عبر سطر الأوامر", code: "tshark -i eth0 -w capture.pcap" }],
        ["لا تلتقط حركة شبكة لا تملك صلاحية تحليلها."],
        mkQuiz("ws-capture", [
          [
            "Which file format stores captured packets?",
            ["pcap", "csv", "docx", "iso"],
            "pcap",
            "صيغة pcap هي المعيار لحفظ الحزم الملتقطة.",
          ],
        ]),
      ),
      lesson(
        "display-filters",
        "Display Filters",
        15,
        "أهم الفلاتر التي تختصر ساعات من التحليل.",
        [
          "الفلاتر تسمح لك بعزل حركة بروتوكول أو عنوان معين خلال ثوانٍ.",
          "إتقان خمسة فلاتر فقط يغطي معظم سيناريوهات التحقيق اليومية.",
        ],
        [
          { label: "حركة بروتوكول DNS", code: "dns" },
          { label: "حركة عنوان معين", code: "ip.addr == 203.0.113.44" },
          { label: "طلبات HTTP فقط", code: "http.request" },
        ],
        ["استخدم Follow TCP Stream لقراءة الجلسة كاملة."],
        mkQuiz("ws-filters", [
          [
            "Which filter shows only HTTP requests?",
            ["http.request", "tcp.port==80", "ip.src", "dns.qry"],
            "http.request",
            "الفلتر http.request يعزل الطلبات فقط.",
          ],
        ]),
      ),
    ],
  },
  {
    id: "phishing",
    title: "Phishing Awareness",
    arabicTitle: "الوعي بالتصيّد",
    description:
      "تعرّف على أساليب التصيّد الحديثة، وكيف تحلل رسالة مشبوهة من الترويسة حتى الرابط النهائي.",
    instructor: "Eng. Mariam Adel",
    icon: "Fish",
    difficulty: "Beginner",
    hours: 4,
    lessonCount: 10,
    lessons: [
      lesson(
        "phishing-types",
        "Types of Phishing",
        11,
        "Spear phishing، Whaling، Smishing وغيرها.",
        [
          "التصيّد العام يستهدف أعدادًا كبيرة، بينما Spear Phishing يستهدف شخصًا بعينه برسالة مصمّمة خصيصًا له.",
          "Whaling يستهدف المدراء التنفيذيين لأن صلاحياتهم أعلى.",
        ],
        [{ label: "فحص ترويسة الرسالة", code: "cat message.eml | grep -i 'Received:'" }],
        ["الرسالة العاجلة التي تطلب إجراءً فوريًا هي أشهر علامة تحذيرية."],
        mkQuiz("ph-types", [
          [
            "Phishing that targets one specific person is called:",
            ["Spear phishing", "Smishing", "Vishing", "Pharming"],
            "Spear phishing",
            "Spear phishing هو التصيّد الموجّه لشخص محدد.",
          ],
        ]),
      ),
      lesson(
        "email-analysis",
        "Analyzing a Suspicious Email",
        14,
        "خطوات فحص الرسالة والروابط والمرفقات بأمان.",
        [
          "ابدأ بالترويسة: هل SPF و DKIM و DMARC ناجحة؟ ثم افحص الرابط الحقيقي خلف النص.",
          "لا تفتح المرفقات إلا في بيئة معزولة مخصصة للتحليل.",
        ],
        [{ label: "استخراج الروابط", code: "grep -Eo 'https?://[^\"]+' message.eml | sort -u" }],
        ["اختلاف Display Name عن العنوان الحقيقي مؤشر تصيّد واضح."],
        mkQuiz("ph-analysis", [
          [
            "A failed SPF/DKIM check suggests:",
            ["Possible spoofing", "Strong encryption", "Fast delivery", "Valid sender"],
            "Possible spoofing",
            "فشل التحقق يشير لاحتمال انتحال هوية المرسل.",
          ],
        ]),
      ),
    ],
  },
  {
    id: "incident-response",
    title: "Incident Response",
    arabicTitle: "الاستجابة للحوادث",
    description:
      "دورة حياة الاستجابة للحوادث كاملة: التحضير، الاكتشاف، الاحتواء، الاستئصال، التعافي، والدروس المستفادة، مع كتابة التقرير النهائي.",
    instructor: "Eng. Nour Hassan",
    icon: "ShieldAlert",
    difficulty: "Advanced",
    hours: 9,
    lessonCount: 14,
    lessons: [
      lesson(
        "ir-lifecycle",
        "The IR Lifecycle",
        16,
        "المراحل الست للاستجابة للحوادث.",
        [
          "دورة الاستجابة تبدأ قبل الحادثة بالتحضير وتنتهي بعدها بالدروس المستفادة.",
          "الاحتواء السريع يقلل الضرر، لكن الاستئصال المتسرع قد يدمّر الأدلة.",
        ],
        [{ label: "عزل جهاز مصاب (مثال تدريبي)", code: "sudo ip link set eth0 down" }],
        ["وثّق كل خطوة أثناء تنفيذها، لا بعد انتهاء الحادثة."],
        mkQuiz("ir-life", [
          [
            "Which phase comes immediately after Detection?",
            ["Containment", "Preparation", "Recovery", "Lessons Learned"],
            "Containment",
            "بعد الاكتشاف مباشرة يأتي الاحتواء للحد من الضرر.",
          ],
        ]),
      ),
      lesson(
        "evidence",
        "Evidence Handling",
        15,
        "سلسلة الحيازة والحفاظ على سلامة الأدلة.",
        [
          "كل دليل يجب أن يكون له Hash وسجل حيازة يوضح من تعامل معه ومتى.",
          "العمل دائمًا على نسخة من الدليل وليس على الأصل.",
        ],
        [{ label: "حساب بصمة الملف", code: "sha256sum evidence.pcap" }],
        ["كسر سلسلة الحيازة قد يبطل قيمة الدليل بالكامل."],
        mkQuiz("ir-evidence", [
          [
            "Why compute a hash of collected evidence?",
            [
              "To prove integrity",
              "To compress it",
              "To encrypt it",
              "To make it readable",
            ],
            "To prove integrity",
            "البصمة تثبت أن الدليل لم يتغير.",
          ],
        ]),
      ),
      lesson(
        "reporting",
        "Writing the Incident Report",
        18,
        "هيكل التقرير النهائي الذي يقرأه القرار المتخذ.",
        [
          "التقرير الجيد يبدأ بملخص تنفيذي مختصر ثم الخط الزمني ثم الأدلة ثم التوصيات.",
          "اكتب بلغة واضحة: القارئ قد يكون مديرًا غير تقني.",
        ],
        [{ label: "قالب مبسّط", code: "1. Summary\n2. Timeline\n3. Evidence\n4. Impact\n5. Recommendations" }],
        ["كل ادعاء في التقرير يجب أن يستند إلى دليل مرقّم."],
        mkQuiz("ir-report", [
          [
            "The executive summary should be written for:",
            ["Non-technical decision makers", "Attackers", "Developers only", "Auditors only"],
            "Non-technical decision makers",
            "الملخص التنفيذي موجّه لصنّاع القرار.",
          ],
        ]),
      ),
    ],
  },
];

export const getCourse = (id: string) => courses.find((c) => c.id === id);
export const getLesson = (courseId: string, lessonId: string) =>
  getCourse(courseId)?.lessons.find((l) => l.id === lessonId);

export type Challenge = {
  id: string;
  title: string;
  category: string;
  difficulty: Difficulty;
  minutes: number;
  xp: number;
  description: string;
  scenario: string;
  objectives: string[];
  files: string[];
  hints: { text: string; cost: number }[];
  flag: string;
};

export const challenges: Challenge[] = [
  {
    id: "hidden-user",
    title: "The Hidden User",
    category: "Linux",
    difficulty: "Beginner",
    minutes: 20,
    xp: 100,
    description: "أحد الخوادم يحتوي على حساب مستخدم أُنشئ خارج ساعات العمل. اعثر على اسمه.",
    scenario:
      "فريق العمليات لاحظ نشاطًا غريبًا على الخادم web01 يوم الجمعة الساعة 3 فجرًا. لديك نسخة تدريبية من ملف passwd وسجل auth.",
    objectives: [
      "افحص ملف passwd التدريبي",
      "قارن وقت الإنشاء مع سجل auth",
      "استخرج اسم المستخدم المشبوه",
    ],
    files: ["passwd_sample.txt", "auth_sample.log"],
    hints: [
      { text: "ابدأ بالأوامر cat و cut لعرض أسماء المستخدمين.", cost: 0 },
      { text: "المستخدم المشبوه له UID أعلى من 1000 ولا يملك مجلد home طبيعي.", cost: 20 },
      { text: "اسم المستخدم يبدأ بحرف s ويشبه اسم خدمة نظام.", cost: 40 },
    ],
    flag: "CYBERVERSE{svc_backup}",
  },
  {
    id: "brute-force",
    title: "Knock Knock",
    category: "Logs",
    difficulty: "Beginner",
    minutes: 25,
    xp: 100,
    description: "حدد عنوان IP الذي نفّذ هجوم تخمين كلمات مرور ناجح.",
    scenario:
      "سجل auth.log التدريبي يحتوي على آلاف المحاولات. مطلوب تحديد العنوان الذي نجح أخيرًا في الدخول.",
    objectives: ["عدّ المحاولات لكل IP", "ابحث عن Accepted password", "أرسل العنوان كـ flag"],
    files: ["auth_bruteforce.log"],
    hints: [
      { text: "استخدم grep مع awk و sort و uniq.", cost: 0 },
      { text: "العنوان ضمن نطاق 203.0.113.0/24.", cost: 20 },
      { text: "المحاولة الناجحة حدثت الساعة 03:41.", cost: 40 },
    ],
    flag: "CYBERVERSE{203.0.113.44}",
  },
  {
    id: "base-layers",
    title: "Layers of Base",
    category: "Encoding",
    difficulty: "Beginner",
    minutes: 15,
    xp: 100,
    description: "نص مشفّر بعدة طبقات من Base64. فك التشفير واستخرج العلم.",
    scenario: "وُجدت هذه السلسلة داخل تعليق في صفحة ويب تدريبية.",
    objectives: ["حدد نوع الترميز", "فك الطبقات بالترتيب", "استخرج النص النهائي"],
    files: ["encoded.txt"],
    hints: [
      { text: "علامة = في نهاية النص تدل على Base64.", cost: 0 },
      { text: "عدد الطبقات ثلاث.", cost: 20 },
      { text: "الطبقة الأخيرة ROT13 وليست Base64.", cost: 40 },
    ],
    flag: "CYBERVERSE{decode_me_twice}",
  },
  {
    id: "packet-hunt",
    title: "Packet Hunter",
    category: "Networking",
    difficulty: "Intermediate",
    minutes: 35,
    xp: 250,
    description: "استخرج اسم النطاق الذي اتصل به الجهاز المصاب من ملف pcap تدريبي.",
    scenario: "ملف pcap تدريبي يحتوي على حركة DNS و HTTP لجهاز مشتبه به.",
    objectives: ["افتح الملف في Wireshark", "طبّق فلتر dns", "حدد النطاق غير المألوف"],
    files: ["training_capture.pcap"],
    hints: [
      { text: "الفلتر dns يعزل استعلامات الأسماء.", cost: 0 },
      { text: "النطاق يستخدم امتداد .xyz.", cost: 20 },
      { text: "الاستعلام تكرر كل 60 ثانية بالضبط (Beaconing).", cost: 40 },
    ],
    flag: "CYBERVERSE{c2-beacon.xyz}",
  },
  {
    id: "broken-auth",
    title: "Broken Login",
    category: "Web",
    difficulty: "Intermediate",
    minutes: 30,
    xp: 250,
    description: "تطبيق ويب تدريبي يكشف معلومات حساسة في استجابة الخطأ.",
    scenario: "نسخة تدريبية معزولة من صفحة تسجيل دخول تحتوي على ثغرة في رسائل الخطأ.",
    objectives: ["قارن رسائل الخطأ", "حدد المستخدم الصحيح", "استخرج العلم"],
    files: ["responses.txt"],
    hints: [
      { text: "اختلاف نص الخطأ يكشف وجود المستخدم.", cost: 0 },
      { text: "المستخدم الصحيح هو حساب إداري.", cost: 20 },
      { text: "ابحث عن كلمة enumeration في الاستجابة.", cost: 40 },
    ],
    flag: "CYBERVERSE{user_enumeration}",
  },
  {
    id: "deleted-file",
    title: "Deleted But Not Gone",
    category: "Forensics",
    difficulty: "Hard" as unknown as Difficulty,
    minutes: 45,
    xp: 500,
    description: "استعد ملفًا محذوفًا من نسخة قرص تدريبية واستخرج محتواه.",
    scenario: "صورة قرص تدريبية صغيرة تحتوي على ملف نصي حُذف قبل التقاط الصورة.",
    objectives: ["افحص الصورة بأدوات النصوص", "استخرج السلاسل المقروءة", "اعثر على العلم"],
    files: ["disk_training.img"],
    hints: [
      { text: "الأمر strings نقطة بداية ممتازة.", cost: 0 },
      { text: "العلم مكتوب داخل ملف بامتداد txt.", cost: 20 },
      { text: "استخدم grep -a للبحث داخل البيانات الثنائية.", cost: 40 },
    ],
    flag: "CYBERVERSE{carved_from_disk}",
  },
  {
    id: "weak-cipher",
    title: "Caesar's Mistake",
    category: "Cryptography",
    difficulty: "Beginner",
    minutes: 15,
    xp: 100,
    description: "رسالة مشفّرة بإزاحة بسيطة. فك التشفير.",
    scenario: "رسالة داخلية تدريبية استُخدم فيها تشفير قيصر بدل التشفير الحقيقي.",
    objectives: ["حدد نوع التشفير", "جرّب الإزاحات", "استخرج العلم"],
    files: ["cipher.txt"],
    hints: [
      { text: "عدد الإزاحات الممكنة 25 فقط.", cost: 0 },
      { text: "الإزاحة رقم فردي أقل من 10.", cost: 20 },
      { text: "الإزاحة هي 7.", cost: 40 },
    ],
    flag: "CYBERVERSE{shift_seven}",
  },
  {
    id: "osint-profile",
    title: "Public Footprint",
    category: "OSINT",
    difficulty: "Intermediate",
    minutes: 30,
    xp: 250,
    description: "اجمع معلومات عن موظف وهمي من مصادر تدريبية مفتوحة.",
    scenario: "ملف تدريبي يحاكي منشورات عامة لموظف في شركة NovaTech الوهمية.",
    objectives: ["اربط الحسابات ببعضها", "حدد المسمى الوظيفي", "استخرج اسم القسم"],
    files: ["public_posts.json"],
    hints: [
      { text: "ابدأ من اسم المستخدم المتكرر.", cost: 0 },
      { text: "القسم مذكور في توقيع أحد المنشورات.", cost: 20 },
      { text: "القسم هو Finance.", cost: 40 },
    ],
    flag: "CYBERVERSE{finance_dept}",
  },
];

export const getChallenge = (id: string) => challenges.find((c) => c.id === id);

export const challengeCategories = [
  "All",
  "Linux",
  "Networking",
  "Encoding",
  "Logs",
  "Web",
  "Forensics",
  "Cryptography",
  "OSINT",
];

export const levels = [
  { level: 1, name: "Beginner", xp: 0, badge: "Sprout" },
  { level: 2, name: "Learner", xp: 300, badge: "Book" },
  { level: 3, name: "Explorer", xp: 700, badge: "Compass" },
  { level: 4, name: "Analyst", xp: 1200, badge: "Search" },
  { level: 5, name: "SOC Trainee", xp: 1800, badge: "Headphones" },
  { level: 6, name: "SOC Analyst", xp: 2600, badge: "MonitorDot" },
  { level: 7, name: "Threat Hunter", xp: 3600, badge: "Crosshair" },
  { level: 8, name: "Blue Team Specialist", xp: 4800, badge: "Shield" },
  { level: 9, name: "Cyber Defender", xp: 6200, badge: "ShieldCheck" },
  { level: 10, name: "CyberVerse Master", xp: 8000, badge: "Crown" },
];

export const badgeCatalog = [
  { id: "linux-master", name: "Linux Master", description: "أكمل كورس لينكس بالكامل", icon: "Terminal" },
  { id: "networking-hero", name: "Networking Hero", description: "أكمل كورس الشبكات", icon: "Network" },
  { id: "packet-hunter", name: "Packet Hunter", description: "حل تحدي تحليل الحزم", icon: "Radar" },
  { id: "log-detective", name: "Log Detective", description: "حل تحدي تحليل السجلات", icon: "ScrollText" },
  { id: "quiz-champion", name: "Quiz Champion", description: "احصل على 100% في أي اختبار", icon: "Trophy" },
  { id: "ctf-beginner", name: "CTF Beginner", description: "حل أول تحدي CTF", icon: "Flag" },
  { id: "ctf-master", name: "CTF Master", description: "حل 5 تحديات", icon: "Swords" },
  { id: "soc-analyst", name: "SOC Analyst", description: "وصلت إلى المستوى السادس", icon: "ShieldAlert" },
  { id: "incident-solver", name: "Incident Solver", description: "أكمل سيناريو تحقيق كامل", icon: "Siren" },
  { id: "first-certificate", name: "First Certificate", description: "احصل على أول شهادة", icon: "Award" },
];

export const leaderboardSeed = [
  { name: "Yousef Adel", username: "y0usef", xp: 7420, level: 9, courses: 6, challenges: 8, certificates: 5 },
  { name: "Salma Tarek", username: "s4lma", xp: 6180, level: 8, courses: 5, challenges: 7, certificates: 4 },
  { name: "Kareem Nabil", username: "kn4bil", xp: 5240, level: 8, courses: 5, challenges: 6, certificates: 4 },
  { name: "Hana Mostafa", username: "h4na", xp: 4310, level: 7, courses: 4, challenges: 6, certificates: 3 },
  { name: "Ziad Sherif", username: "z14d", xp: 3560, level: 7, courses: 4, challenges: 5, certificates: 3 },
  { name: "Mona Gamal", username: "m0na", xp: 2880, level: 6, courses: 3, challenges: 4, certificates: 2 },
  { name: "Tamer Fouad", username: "t4mer", xp: 2140, level: 5, courses: 3, challenges: 3, certificates: 2 },
  { name: "Rana Ali", username: "r4na", xp: 1620, level: 4, courses: 2, challenges: 2, certificates: 1 },
];

export const testimonials = [
  {
    name: "Salma Tarek",
    role: "طالبة هندسة حاسبات",
    quote:
      "لأول مرة أفهم إزاي بيتم التحقيق في حادثة فعليًا. المحاكاة خلتني أطبق كل اللي اتعلمته بدل ما أحفظه.",
  },
  {
    name: "Kareem Nabil",
    role: "Junior SOC Analyst",
    quote:
      "التحديات مصممة بذكاء، كل تحدي بيعلمك مهارة حقيقية هتستخدمها في الشغل من أول يوم.",
  },
  {
    name: "Hana Mostafa",
    role: "Self Learner",
    quote: "المحتوى عربي وواضح، ونظام الـ XP خلاني ملتزمة بالتعلم كل يوم من غير ملل.",
  },
];

export const faqs = [
  {
    q: "هل المنصة مناسبة للمبتدئين تمامًا؟",
    a: "نعم، مسار Beginner يبدأ من الصفر ولا يفترض أي خبرة سابقة في الأنظمة أو الشبكات.",
  },
  {
    q: "هل البيئة التدريبية آمنة؟",
    a: "كل الملفات والسجلات وملفات الشبكة داخل المنصة بيانات تدريبية مُصنّعة وآمنة تمامًا، ولا توجد أي أنظمة حقيقية.",
  },
  {
    q: "هل أحصل على شهادة؟",
    a: "بعد إنهاء أي مسار تعليمي بالكامل يتم إصدار شهادة تحتوي على معرّف فريد ورمز QR للتحقق.",
  },
  {
    q: "هل المحتوى عربي أم إنجليزي؟",
    a: "الشرح بالعربية والمصطلحات التقنية بالإنجليزية، ويمكنك تبديل لغة الواجهة من الإعدادات.",
  },
  {
    q: "كيف يتم حساب النقاط والمستويات؟",
    a: "كل نشاط يمنحك XP: إنهاء درس، اجتياز اختبار، حل تحدي. ومع تراكم النقاط ترتقي عبر عشرة مستويات.",
  },
];

export const xpRules = [
  { label: "Finish Lesson", xp: 20 },
  { label: "Pass Quiz", xp: 40 },
  { label: "Perfect Quiz", xp: 80 },
  { label: "Finish Course", xp: 200 },
  { label: "Easy Challenge", xp: 100 },
  { label: "Medium Challenge", xp: 250 },
  { label: "Hard Challenge", xp: 500 },
  { label: "Daily Login", xp: 20 },
];

export const totalLessons = courses.reduce((s, c) => s + c.lessons.length, 0);
