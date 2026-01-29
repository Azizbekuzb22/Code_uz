# Code Uz - Dasturlash Ta'lim Platformasi 🚀

## 📌 Loyiha Haqida

**Code Uz** - bu O'zbekcha dasturlash darslarini onlayn o'rganish uchun zamonaviy va interaktiv platforma. Bu loyiha faqat **Frontend** texnologiyalari bilan yaratilgan va hech qanday backend'ga muhtoj emas!

### ✨ Xususiyatlar

- 🎨 **Zamonaviy Dizayn**: Glassmorphism, gradient ranglar va yumshoq animatsiyalar
- 📱 **To'liq Responsive**: Barcha qurilmalarda (telefon, planshet, kompyuter) mukammal ishlaydi
- 🌓 **Tungi/Kunduzgi Rejim**: Foydalanuvchi o'zi tanlagan rejimda ishlashi mumkin
- 🎓 **50+ Darslar**: Python, C++, JavaScript, CSS, PHP, Flutter, Java/Spring bo'yicha
- 📝 **Testlar**: Har bir til bo'yicha interaktiv testlar
- 💾 **LocalStorage**: Barcha ma'lumotlar brauzerda saqlanadi
- 🔍 **Qidiruv**: Video darslarni tez topish imkoniyati
- 👤 **Profil**: Shaxsiy profil, saqlanganlar, test natijalari
- 💬 **Izohlar**: Har bir video ostida izoh qoldirish imkoniyati

## 🛠️ Texnologiyalar

- **HTML5** - Struktura
- **CSS3** - Dizayn va animatsiyalar
- **Vanilla JavaScript** - Mantiq va interaktivlik
- **React 18** - Course sahifasida video grid uchun (ixtiyoriy)
- **Font Awesome 6.4** - Ikonkalar

## 📦 O'rnatish va Ishga Tushirish

### 1-usul: To'g'ridan-to'g'ri ochish

```bash
# Loyihani yuklab oling
cd c:\Users\Xusanbek\Desktop\instagram

# index.html faylini brauzerda oching
# Oddiy ikki marta bosing yoki
start index.html
```

### 2-usul: Live Server bilan (Tavsiya etiladi)

```bash
# VS Code da Live Server extensionini o'rnating
# index.html faylini ochib, "Go Live" tugmasini bosing
```

### 3-usul: Python HTTP Server

```bash
# Loyiha papkasida terminalni oching
python -m http.server 8000

# Brauzerda ochish:
http://localhost:8000
```

## 🎯 Ishlatish

### Kirish

1. Loyihani brauzerda ochganingizda avtomatik ravishda **Login** sahifasiga yo'naltirilasiz
2. **Demo Kirish** tugmasini bosing - bu sizni tizimga avtomatik kiritadi
3. Yoki email/parol kiritib, "Kirish" tugmasini bosing

### Asosiy Funksiyalar

#### 📚 Darslarni ko'rish
- **Bosh sahifa** - eng so'nggi videolar ko'rsatiladi
- **Kurslar** - Python, C++, JS, CSS, PHP, Flutter, Java bo'yicha filterlangan darslar
- **Video kartochkasi** - har bir video ustiga bosilganda to'liq sahifaga o'tiladi

#### ✅ Videolarni belgilash
- Har bir videodan keyin "Ko'rilgan" deb belgilash mumkin
- Ko'rilgan videolar yashil belgisi bilan ko'rsatiladi
- Dashboard'da o'zlashtirish progress bar'i mavjud

#### 📝 Test topshirish
- **Testlar** bo'limiga o'ting
- Kerakli tilni tanlang (Python, C++, JS, CSS, PHP)
- Har bir test 30 soniyalik vaqt bilan cheklangan
- Test yakunida natija ko'rsatiladi va profilingizda saqlanadi

#### 👤 Profil
- **Profil** sahifasida:
  - Saqlanganlar - saqlab qo'yilgan videolar
  - Test natijalari - topshirgan testlaringiz
  - Top reyting - eng yaxshi natijalaringiz

#### 🔍 Qidiruv
- Yuqoridagi qidiruv maydonchi orqali video qidirish
- Yoki maxsus **Qidiruv** sahifasiga o'ting

#### 💡 Dasturchi maslahatlari
- "Dasturchi maslahatlari" bo'limida:
- Bosqichma-bosqich yo'l xaritasi
- Progress tracker
- Foydali resurslar

## 📂 Loyiha Strukturasi

```
instagram/
├── index.html              # Bosh sahifa
├── login.html             # Kirish sahifasi
├── signup.html            # Ro'yxatdan o'tish
├── course.html            # Kurs sahifasi
├── watch.html             # Video tomosha qilish
├── quiz.html              # Test sahifasi
├── tests.html             # Testlar ro'yxati
├── profile.html           # Profil sahifasi
├── search.html            # Qidiruv sahifasi
├── developer.html         # Dasturchi yo'l xaritasi
├── contact.html           # Bog'lanish sahifasi
├── css/
│   ├── style.css         # Asosiy dizayn
│   └── quiz.css          # Test dizayni
└── js/
    ├── script.js         # Asosiy mantiq
    ├── videos.js         # Video ma'lumotlari
    ├── tests_data.js     # Test savollari
    ├── quiz.js           # Test mantiq
    ├── devpath.js        # Developer path tracker
    └── react-app.js      # React komponentlar
```

## 🎨 Dizayn Xususiyatlari

### Rang Palitra
- **Primary**: `#00d2ff` (Ko'k)
- **Secondary**: `#ff007a` (Pushti)
- **Background**: `#0a0a0b` (Qora)
- **Surface**: `rgba(25, 25, 28, 0.7)` (Qorong'i)

### Animatsiyalar
- **Fade In** - sahifa ochilganda
- **Slide Up** - elementlar paydo bo'lganda
- **Floating** - ikonkalar
- **Hover Effects** - kartalar ustiga olib borganda
- **Typewriter** - hero matnda

### Responsive Breakpoints
- **Mobile**: < 576px
- **Tablet**: < 768px
- **Desktop**: < 992px

## 🔧 Ma'lumotlar Saqlash

Barcha ma'lumotlar `localStorage` da saqlanadi:

```javascript
// Kirgan foydalanuvchi
localStorage.setItem('isLoggedIn', 'true')
localStorage.setItem('currentUser', JSON.stringify({ email }))

// Ko'rilgan videolar
localStorage.setItem('watchedVideos', JSON.stringify([...videoIds]))

// Saqlanganlar
localStorage.setItem('savedVideos', JSON.stringify([...videoIds]))

// Test natijalari
localStorage.setItem('quizResults', JSON.stringify([...results]))

// Mavzu (tungi/kunduzgi)
localStorage.setItem('theme', 'dark')
```

## 🚀 Kelajakda Qo'shiladigan Funksiyalar

- [ ] Backend API integratsiyasi
- [ ] Real-time izohlar
- [ ] Video yuklash imkoniyati
- [ ] Sertifikatlar
- [ ] Gamifikatsiya (badges, levels)
- [ ] Social login (Google, GitHub)
- [ ] PWA (Progressive Web App)
- [ ] Offline rejim

## 👨‍💻 Muallif

**Azizbekuzb**
- GitHub: [@Azizbekuzb22](https://github.com/Azizbekuzb22)
- Telegram: [@Azikbo](https://t.me/Azikbo)
- Manzil: Jizzax, Zomin, O'zbekiston

## 📄 Litsenziya

Bu loyiha shaxsiy ta'lim maqsadlari uchun yaratilgan. Erkin foydalaning va o'zgartiring!

## 🙏 Minnatdorchilik

- Font Awesome - ikonkalar uchun
- YouTube - video platformasi
- Google Fonts - shriftlar uchun

---

**Eslatma**: Bu loyiha faqat frontend qismi bo'lib, hech qanday backend yoki ma'lumotlar bazasiga muhtoj emas. Barcha ma'lumotlar LocalStorage'da saqlanadi.

Savollar bo'lsa, [contact.html](contact.html) sahifasidan bog'laning! 🚀
