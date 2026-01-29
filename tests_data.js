const quizData = {
    python: [
        {
            question: "Python-da o'zgaruvchi yaratish uchun qaysi belgi ishlatilmaydi?",
            options: ["_", "a-z", "0-9 (faqat boshida)", "$"],
            correct: 3
        },
        {
            question: "Ro'yxatga element qo'shish uchun qaysi metod ishlatiladi?",
            options: ["add()", "push()", "append()", "insert_end()"],
            correct: 2
        },
        {
            question: "Lug'at (Dictionary) qanday qavslar bilan yaratiladi?",
            options: ["[]", "()", "{}", "<>"],
            correct: 2
        },
        {
            question: "Python-da funksiya qaysi kalit so'z bilan boshlanadi?",
            options: ["func", "def", "function", "define"],
            correct: 1
        },
        {
            question: "Python-da 'pass' operatori nima uchun ishlatiladi?",
            options: ["Tsiklni to'xtatish", "Xatoni o'tkazib yuborish", "Bo'sh blok yaratish", "Funksiyadan qiymat qaytarish"],
            correct: 2
        },
        {
            question: "Python-da massiv (list) uzunligini qaysi funksiya aniqlaydi?",
            options: ["size()", "count()", "len()", "length()"],
            correct: 2
        },
        {
            question: "Qaysi operator darajaga ko'tarish uchun ishlatiladi?",
            options: ["^", "**", "*", "//"],
            correct: 1
        },
        {
            question: "Python-da inheritance (vorislik) qanday amalga oshiriladi?",
            options: ["class B extends A", "class B(A)", "class B : public A", "class B implements A"],
            correct: 1
        },
        {
            question: "Set (to'plam) va List (ro'yxat) ning asosiy farqi nimada?",
            options: ["Set tartibli bo'ladi", "Set-da elementlar takrorlanmaydi", "List-da faqat sonlar bo'ladi", "Farqi yo'q"],
            correct: 1
        },
        {
            question: "F-string yordamida formatlash qaysi qatorda to'g'ri ko'rsatilgan?",
            options: ["f'Hello {name}'", "print('Hello %s' % name)", "print('Hello {}'.format(name))", "f(Hello {name})"],
            correct: 0
        },
        {
            question: "Lambda funksiyasi nima?",
            options: ["Katta funksiya", "Ismsiz (bir qatorli) funksiya", "Matematik kutubxona", "Xato turi"],
            correct: 1
        },
        {
            question: "Range(1, 10, 2) natijasi qanday bo'ladi?",
            options: ["1, 2, 3, ..., 10", "1, 3, 5, 7, 9", "2, 4, 6, 8, 10", "1, 10, 2"],
            correct: 1
        },
        {
            question: "Python-da faylni yopish uchun qaysi metod ishlatiladi?",
            options: ["stop()", "end()", "close()", "exit()"],
            correct: 2
        },
        {
            question: "Try-Except bloki nima uchun ishlatiladi?",
            options: ["Tezlikni oshirish", "Xatolarni ushlash (Handling)", "Ma'lumotlar bazasiga ulanish", "Grafika chizish"],
            correct: 1
        },
        {
            question: "Python-da qaysi tur o'zgarmas (immutable) hisoblanadi?",
            options: ["list", "tuple", "dict", "set"],
            correct: 1
        }
    ],
    cpp: [
        {
            question: "C++ tilida 'main' funksiyasi nima qaytaradi?",
            options: ["void", "int", "float", "string"],
            correct: 1
        },
        {
            question: "C++ tilida ekranga chiqarish operatori qaysi?",
            options: ["cin", "cout", "print", "scanf"],
            correct: 1
        },
        {
            question: "Qaysi biri C++ da izoh qoldirish uchun ishlatiladi?",
            options: ["//", "#", "/* */", "A va C to'g'ri"],
            correct: 3
        },
        {
            question: "C++ tilida o'zgaruvchi xotiradan qancha joy olishini qaysi operator ko'rsatadi?",
            options: ["sizeof()", "size()", "length()", "memory()"],
            correct: 0
        },
        {
            question: "C++ da kursor keyingi qatorga o'tishi uchun nima ishlatiladi?",
            options: ["\\n", "endl", "Barchasi to'g'ri", "\\t"],
            correct: 2
        },
        {
            question: "Qaysi biri loop (takrorlanish) operatori emas?",
            options: ["for", "while", "do-while", "if-else"],
            correct: 3
        },
        {
            question: "Ko'rsatkich (Pointer) nima?",
            options: ["Qiymat saqlovchi o'zgaruvchi", "Xotira manzilini saqlovchi o'zgaruvchi", "Funksiya nomi", "Massiv turi"],
            correct: 1
        },
        {
            question: "STL nima?",
            options: ["Standard Template Library", "Simple Type Language", "Static Toolbox Link", "System Tool List"],
            correct: 0
        },
        {
            question: "Dinamik xotira bilan ishlash uchun qaysi operator ishlatiladi?",
            options: ["malloc", "new", "create", "alloc"],
            correct: 1
        },
        {
            question: "Destruktor qanday belgi bilan boshlanadi?",
            options: ["!", "#", "~", "$"],
            correct: 2
        },
        {
            question: "Vektor (vector) va Massiv (array) ning asosiy farqi nima?",
            options: ["Vektor o'lchami dinamik o'zgaradi", "Massiv tezroq ishlaydi", "Vektor faqat int saqlaydi", "Farqi yo'q"],
            correct: 0
        },
        {
            question: "C++ da 'private' a'zolarga mistol qayerdan kirish mumkin?",
            options: ["Faqat o'sha klass ichidan", "Hamma joydan", "Faqat voris klassdan", "Main funksiyadan"],
            correct: 0
        }
    ],
    js: [
        {
            question: "JavaScript-da 'const' nima vazifani bajaradi?",
            options: ["O'zgarmas e'lon qiladi", "O'zgaruvchidan nusxa oladi", "Xatoni tekshiradi", "Dinamik o'zgaruvchi"],
            correct: 0
        },
        {
            question: "DOM nima?",
            options: ["Document Object Model", "Data Object Model", "Direct Object Management", "Document Output Module"],
            correct: 0
        },
        {
            question: "JavaScript-da asinxronlikni boshqarish uchun nima ishlatiladi?",
            options: ["Promise", "Async/Await", "Callback", "Barchasi to'g'ri"],
            correct: 3
        },
        {
            question: "Qaysi belgi JavaScript-da qat'iy tenglikni bildiradi?",
            options: ["=", "==", "===", "!=="],
            correct: 2
        },
        {
            question: "JavaScript-da array oxiriga element qo'shish uchun qaysi metod ishlatiladi?",
            options: ["pop()", "shift()", "push()", "unshift()"],
            correct: 2
        },
        {
            question: "Brauzerda ogohlantirish oynasini chiqarish uchun nima yoziladi?",
            options: ["msg()", "alert()", "popup()", "print()"],
            correct: 1
        },
        {
            question: "JSON nima?",
            options: ["JavaScript Object Notation", "Java Serial Object News", "JavaScript Offline Network", "Just Simple Object Name"],
            correct: 0
        },
        {
            question: "'let' va 'var' ning asosiy farqi nimada?",
            options: ["var global scope-da ishlaydi", "let block scope-ga ega", "var eskirgan", "Barchasi to'g'ri"],
            correct: 3
        },
        {
            question: "Arrow function (=>) qanday yoziladi?",
            options: ["() -> {}", "function() => {}", "() => {}", "=> {}"],
            correct: 2
        },
        {
            question: "Spread operatori qaysi?",
            options: ["...", "&&", "||", "??"],
            correct: 0
        },
        {
            question: "LocalStorage ma'lumotlari qachon o'chib ketadi?",
            options: ["Brauzer yopilganda", "Kompyuter o'chganda", "Faqat kod bilan o'chirilganda", "1 soatdan keyin"],
            correct: 2
        },
        {
            question: "Map() metodi nima qaytaradi?",
            options: ["Yangi massiv", "Boolean qiymat", "Hech narsa", "Ob'ekt"],
            correct: 0
        },
        {
            question: "Undefined va Null farqi nimada?",
            options: ["Null - qiymat berilmagan, Undefined - bo'sh qiymat", "Undefined - e'lon qilingan lekin qiymat yo'q, Null - ataylab bo'sh qo'yilgan", "Ikkalasi bir xil", "Null raqam hisoblanadi"],
            correct: 1
        }
    ],
    php: [
        {
            question: "PHP kodlari qaysi teglar orasida yoziladi?",
            options: ["<script>", "<?php ?>", "<php>", "<? ?>"],
            correct: 1
        },
        {
            question: "PHP-da o'zgaruvchi qaysi belgi bilan boshlanadi?",
            options: ["#", "$", "@", "&"],
            correct: 1
        },
        {
            question: "Qaysi funksiya massiv elementlari sonini hisoblaydi?",
            options: ["count()", "size()", "length()", "total()"],
            correct: 0
        },
        {
            question: "PHP-da satrlarni (string) birlashtirish uchun nima ishlatiladi?",
            options: ["+", "&", ".", "concat()"],
            correct: 2
        },
        {
            question: "Superglobal o'zgaruvchini ko'rsating:",
            options: ["$GLOBAL", "$_POST", "$_GET", "Barchasi to'g'ri"],
            correct: 3
        },
        {
            question: "Ma'lumotlar bazasiga ulanish uchun qaysi kengaytma ishlatiladi?",
            options: ["MySQLi", "PDO", "SQLite", "A va B to'g'ri"],
            correct: 3
        },
        {
            question: "PHP-da 'echo' va 'print' farqi nimada?",
            options: ["Echo tezroq", "Print qiymat qaytaradi", "Echo bir nechta parametr oladi", "Barchasi to'g'ri"],
            correct: 3
        },
        {
            question: "Include va Require farqi nima?",
            options: ["Require xato bo'lsa kodni to'xtatadi", "Include tezroq", "Farqi yo'q", "Require faqat rasmlar uchun"],
            correct: 0
        },
        {
            question: "Sessiyani boshlash uchun qaysi funksiya chaqiriladi?",
            options: ["session_open()", "session_start()", "start_session()", "begin_session()"],
            correct: 1
        },
        {
            question: "$_GET orqali yuborilgan ma'lumotlar qayerda ko'rinadi?",
            options: ["URL manzilda", "Faqat backendda", "Cookies-da", "Ko'rinmaydi"],
            correct: 0
        },
        {
            question: "PHP-da ternary (uchlik) operatori qanday qisqa yoziladi?",
            options: ["if-else", "$a ? $b : $c", "$a !! $b", "$a == $b"],
            correct: 1
        }
    ],
    css: [
        {
            question: "CSS nima?",
            options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Sheets", "Colorful Style System"],
            correct: 0
        },
        {
            question: "HTML elementining rangini o'zgartirish uchun qaysi xususiyat ishlatiladi?",
            options: ["text-color", "fg-color", "color", "font-color"],
            correct: 2
        },
        {
            question: "Elementning ichki masofasini (padding) qaysi xususiyat belgilaydi?",
            options: ["margin", "padding", "border", "spacing"],
            correct: 1
        },
        {
            question: "ID selektori qaysi belgi bilan boshlanadi?",
            options: [".", "#", "*", "@"],
            correct: 1
        },
        {
            question: "Box-sizing: border-box nima qiladi?",
            options: ["Padding va border-ni o'lchamga qo'shmaydi", "Elementni aylanaga keltirib beradi", "Soyani beradi", "Rangni o'zgartiradi"],
            correct: 0
        },
        {
            question: "Flexbox-da elementlarni markazga keltirish uchun qaysi xususiyat ishlatiladi?",
            options: ["align-items", "justify-content: center", "text-align", "margin: auto"],
            correct: 1
        },
        {
            question: "Positions: absolute va relative farqi?",
            options: ["Absolute - ota elementga bog'liq, Relative - o'z joyiga bog'liq", "Ikkalasi bir xil", "Absolute elementni o'chiradi", "Relative elementni muzlatadi"],
            correct: 0
        },
        {
            question: "Z-index nima uchun kerak?",
            options: ["Ranglar uchun", "Elementlar qatlamini tartiblash (Ustma-ust)", "Kattalashtirish", "Yozuv qalinligi"],
            correct: 1
        },
        {
            question: "Media queries nima uchun ishlatiladi?",
            options: ["Video qo'shish", "Responsiveness (Moslashuvchanlik)", "Shrift o'zgartirish", "SQL ulanish"],
            correct: 1
        },
        {
            question: "CSS-da o'zgaruvchi (variable) qanday e'lon qilinadi?",
            options: ["--var-name: red;", "$var: red;", "@var: red;", "var-red;"],
            correct: 0
        },
        {
            question: "Display: grid-da qatorlarni qaysi xususiyat bilan yaratish mumkin?",
            options: ["grid-columns", "grid-template-rows", "rows", "table-rows"],
            correct: 1
        }
    ]
};
