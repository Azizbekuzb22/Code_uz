# Admin Panel - Foydalanuvchi Qo'llanmasi

## Admin Panelga Kirish Yo'li

### 1. **Birinchi Marta: Admin Hisob Yaratish**

#### Qadamlar:
1. **Login sahifasiga o'ting**: `login.html`
2. **"Admin Hisob" bo'limini topib, "Admin Hisob Yaratish" tugmasini bosing**
3. Admin hisob avtomatik yaratiladi
4. Shaytiga ma'lumot ko'rsatiladi:
   - **Email**: `admin@codeuz.com`
   - **Parol**: `Admin@12345`

---

### 2. **Admin Panelga Kirish**

#### Yo'li 1: Login orqali
1. Login sahifasiga o'ting: `login.html`
2. Quyidagi ma'lumotlarni kiriting:
   - **Email**: `admin@codeuz.com`
   - **Parol**: `Admin@12345`
3. **"Kirish" tugmasini bosing**
4. ✅ Siz avtomatik Admin Panelga o'tkazilasiz (`admin.html`)

#### Yo'li 2: To'g'ridan-to'g'ri
- Admin hisobiga kirgan bo'lsa, sidebar'da **"Admin Panel"** link chiqadi
- Uni bosib Admin Panelga kiring

---

## Admin Panel Funksiyalari

### 📊 **Bosh Sahifa (Dashboard)**
Asosiy statistikani ko'rish:
- **Jami Foydalanuvchilar** - Barcha ro'yxatdan o'tgan foydalanuvchilar soni
- **Bugun Ro'yxatdan O'tganlar** - Bugun yangi ro'yxatdan o'tganlar
- **Jami Videolar Ko'rildi** - Barcha foydalanuvchilar ko'rgan videolar
- **Jami Testlar** - Bajarilgan testlar soni

---

### 👥 **Foydalanuvchilar Boshqaruvi**

#### Barcha Foydalanuvchilarni Ko'rish
- Jadvalda barcha ro'yxatdan o'tgan foydalanuvchilar ko'rsatiladi
- **Sahifalar**: 10 ta foydalanuvchi bir sahifada
- **Qidirish**: Ism yoki email bo'yicha qidirishingiz mumkin

#### Foydalanuvchi Qo'shish
1. **"Yangi Foydalanuvchi" tugmasini bosing**
2. Quyidagi ma'lumotlarni kiriting:
   - **Ism**: Foydalanuvchining ismi
   - **Email**: Foydalanuvchining emaili
   - **Parol**: Kuchli parol (kamida 8 ta belgi, raqam, harf, maxsus belgi)
3. **"Qo'shish" tugmasini bosing**

#### Foydalanuvchini Tahrirla
1. Foydalanuvchi qatoridagi **"Tahrir" tugmasini bosing**
2. Ism va parolni o'zgartirishingiz mumkin:
   - **Ismni o'zgartirish**: Yangi ism kiriting
   - **Parolni o'zgartirish**: Yangi parol kiriting (bo'sh qoldirsa, eskilar qoladi)
3. **"Saqlash" tugmasini bosing**

#### Foydalanuvchini O'chirish
1. Foydalanuvchi qatoridagi **"O'chirish" tugmasini bosing**
2. Tasdiqlang - foydalanuvchi o'chiriladi

---

### 📋 **Faoliyat Jurnali (Activity)**
- Barcha foydalanuvchilarin faoliyatini ko'rish
- Ro'yxatdan o'tish sanalarini tekshirish
- Foydalanuvchilar qachon ro'yxatdan o'tganini bilish

---

## Muhim Ma'lumotlar

### 🔐 **Parol Talablari**
Admin panel foydalanuvchilar uchun kuchli parollar talab qilinadi:
- ✅ Kamida 8 ta belgisi
- ✅ Boshqa harf (A-Z)
- ✅ Kichik harf (a-z)
- ✅ Raqam (0-9)
- ✅ Maxsus belgi (!@#$%^&* va hokazolar)

**Misol**: `Admin@12345` ✅ (Qabul qilinadi)

### 💾 **Ma'lumotlar Saqlash**
- Barcha foydalanuvchi ma'lumotlari brauzer'da `localStorage`'da saqlanadi
- Foydalanuvchi profili saqlanadi:
  - Ism
  - Email
  - Parol (hashed bo'lmasa, darhol hashlang)
  - Ro'yxatdan o'tish sanasi
  - Profil rasmi
  - Rol (user/admin)

### 🔑 **Default Admin Hisob**
```
Email:    admin@codeuz.com
Parol:    Admin@12345
Rol:      admin
```

---

## Tez Yo'llari

| Vazifa | Yo'li |
|--------|-------|
| Admin panelga kirish | Login → admin@codeuz.com:Admin@12345 |
| Yangi foydalanuvchi qo'shish | Foydalanuvchilar → "Yangi Foydalanuvchi" |
| Foydalanuvchi qidirish | Qidirish maydoniga ism/email kiriting |
| Statistika ko'rish | Bosh Sahifa tabiga o'ting |
| Faoliyat ko'rish | Faoliyat tabiga o'ting |

---

## Savollar va Muammolar

### ❓ Admin hisob yaratilmadi
**Yechim**: 
1. Browser konsoli (F12) -> LocalStorage ni tekshiring
2. `localStorage.getItem('registeredUsers')` buyrug'ini jarayondan o'tkazib ko'ring
3. Agar bossh bo'lsa, yangi hisob yarating

### ❓ Parolni unutdim
**Yechim**:
1. Browser consoli (F12) ni oching
2. Quyidagi kodni kiritib o'tkazing:
```javascript
const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
const adminUser = users.find(u => u.email === 'admin@codeuz.com');
adminUser.password = 'Admin@12345';
localStorage.setItem('registeredUsers', JSON.stringify(users));
console.log('Parol o\'zgartirildi: Admin@12345');
```

### ❓ Admin panelga kirolmayapman
**Tekshiring**:
1. Email va parol to'g'ri kiritilganmi?
2. Hisobning roli `admin` ekanligini tekshiring
3. Browser `localStorage` ni tozalang va qayta urini

### ❓ Yangi foydalanuvchi qo'shib bo'lmaypman
**Yechim**:
1. Parol barcha talablarga javob berishini tekshiring
2. Email allaqachon ro'yxatdan o'tgan bo'lishi mumkin
3. Browser konsolida xatolarni tekshiring

---

## Xavfsizlik Maslahatlar

⚠️ **Eslab qoling**: Bu demo versiya uchun `localStorage` foydalanilmoqda!

Haqiqiy ilovada:
- ✅ Parollar **hashed** bo'lishi kerak (bcrypt, SHA-256)
- ✅ Admin panelga **HTTPS** orqali kirish kerak
- ✅ Token-based authentication (JWT) ishlatish kerak
- ✅ API endpointlari xavfsiz bo'lishi kerak
- ✅ Rate limiting va CORS tekshiruvlari kerak

---

## Dasturs Manzillari

| Sahifa | URL | Tavsif |
|--------|-----|--------|
| Login | `/login.html` | Kirisish sahifasi |
| Sign Up | `/signup.html` | Ro'yxatdan o'tish |
| Admin Panel | `/admin.html` | Admin boshqaruvi |
| Bosh Sahifa | `/index.html` | Asosiy sahifa |
| Profil | `/profile.html` | Foydalanuvchi profili |

---

**Savollar bo'lsa, admin@codeuz.com ga murojaat qiling** 📧

*Oxirgi yangilanish: 28-Yanvar, 2026*
