# Code Uz - Dasturlash Platforma

Ozbekcha dasturlash darslari uchun interaktiv platforma.

## Xususiyatlari

- 🎓 Python, C++, JavaScript, PHP, Flutter darslari
- 📹 Video tomosha qilish
- 🧪 Viktorinalar va testlar
- 🎨 Rang rejimi (Tungi/Kunduzgi)
- 💾 Ko'rilgan videolarni saqlash
- 💬 Izohlar va fikrlar

## Qo'llaniladigan Texnologiyalar

- HTML5
- CSS3
- JavaScript (Vanilla)
- Font Awesome Icons
- LocalStorage (ma'lumot saqlash)

## O'rnatish va Ishlatish

1. Fayllarni yuklab oling
2. `index.html` ni brauzerdagi ochib qo'ying
3. Login/Signup qiling
4. Videolarni to'mosha qilyapring!

## Deploymentning qadamlari

### GitHub Pages'ga deploy qilish:

```bash
git init
git add .
git commit -m "Initial commit - Code Uz platform"
git branch -M main
git remote add origin https://github.com/USERNAME/REPONAME.git
git push -u origin main
```

**GitHub'da Settings bo'limiga o'ting:**
1. Pages sekmaga bosing
2. Branch: `main` tanlang
3. Folder: `/ (root)` tanlang
4. Save bosing

Saytingiz `https://USERNAME.github.io/REPONAME` da ochiladi.

## Fayl Tuzilishi

```
instagram/
├── index.html          # Bosh sahifa
├── login.html          # Login
├── signup.html         # Ro'yxatdan o'tish
├── course.html         # Kurslar
├── watch.html          # Video tomosha qilish
├── profile.html        # Profil
├── search.html         # Qidiruv
├── quiz.html           # Viktorina
├── tests.html          # Testlar
├── css/
│   ├── style.css       # Asosiy stillar
│   └── quiz.css        # Viktorina stillar
├── js/
│   ├── script.js       # Asosiy logika
│   ├── videos.js       # Video ma'lumotlari
│   ├── quiz.js         # Viktorina logikasi
│   └── tests_data.js   # Test ma'lumotlari
└── README.md
```

## Muammolarni Tuzatish

**Agar videoları ko'rsatilmasa:**
- Browser console'ni ochib (F12) xatolarni tekshiring
- YouTube video ID'larini tekshiring

**Agar login'da muammo bo'lsa:**
- LocalStorage bo'sh bo'lishi mumkin
- Avval signup qilips ko'ring

## Litsenziya

MIT License

## Muallif

Created for learning purposes - Code Uz Platform
