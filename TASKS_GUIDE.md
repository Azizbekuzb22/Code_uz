# 📋 Topshiriq Boshqaruvi Tizimi - Qo'llanma

## 🎯 Umumiy Ma'lumot

Bu tizimda siz:
- ✅ **Admin** sifatida topshiriqlar yaratishingiz mumkin
- ✅ **Foydalanuvchilar** topshiriqlarni ko'rish va tashlashingiz mumkin
- ✅ **Admin** tashlashlarni ko'rib baholashingiz mumkin

---

## 👨‍💼 ADMIN UCHUN: Topshiriqlar Yaratish

### 1️⃣ Admin Panelga Kirish
```
Email:    admin@codeuz.com
Parol:    Admin@12345
```

### 2️⃣ "Topshiriqlar" Bo'limiga O'tish
- Sidebar'da **"Topshiriqlar"** linkini bosing

### 3️⃣ Yangi Topshiriq Qo'shish
1. **"Yangi Topshiriq"** tugmasini bosing
2. Quyidagi ma'lumotlarni kiriting:

#### Talab Qilinadigan Maydonlar:

| Maydon | Misal | Tavsifi |
|--------|-------|---------|
| **Nomi** | Python Asoslari | Topshiriqning nomi |
| **Tavsifi** | List va Dictionary operatsiyalari | Qisqa tavsif |
| **Toliq Talablar** | Berilgan ma'lumotdan... | Batafsil talablar va misol |
| **Qiyinchilik** | Oson / O'rtacha / Qiyin | Murakkablik darajasi |
| **Ballar** | 100 | Maksimal ball soni |
| **Vaqti tugadi** | 2026-02-28 | Topshiriq sanasi |

### 4️⃣ Misol

```
Nomi: Python List operatsiyalari
Tavsifi: Ro'yxat bilan ishlaymiz
Talablar: 
  - Berilgan sonlar ro'yxatini o'sish tartibida tartiblang
  - Ro'yxatdagi eng katta va eng kichik sonni toping
  - Ro'yxatdan takrorlangan sonlarni olib tashlang
  - Misol: [3, 1, 4, 1, 5] → [1, 3, 4, 5]
Qiyinchilik: Oson
Ballar: 50
Vaqti tugadi: 2026-02-28
```

### 5️⃣ Topshiriqlarni Boshqarish
- **Tahrirla**: Qiyinchilik, nomi, hokazo o'zgartirish
- **O'chirish**: Topshiriqni to'liq o'chirish

---

## 👤 FOYDALANUVCHI UCHUN: Topshiriqlarni Bajarish

### 1️⃣ Topshiriqlar Sahifasiga O'tish
- Menu → **"Topshiriqlar"** (yoki `/tasks.html`)

### 2️⃣ Topshiriq Ko'rish
1. Istalgan topshiriq kartochkasida **"Ko'rish"** tugmasini bosing
2. Topshiriqning:
   - Nomi
   - Tavsifi
   - Toliq talablari
   - Bahalash balli
   - Deadline
   - Ko'rinadi

### 3️⃣ Topshiriqni Tashlash
1. **"Tashlash"** tugmasini bosing
2. Modal oynada:
   - **Javob**: Kodingizni yoki javobingizni yozing
   - **Izohlar**: Qilgan ishingiz haqida eslatma (ixtiyoriy)
3. **"Tashlash"** tugmasini bosing

### 4️⃣ Statuslarni Kuzatish

| Status | Ma'nosi |
|--------|---------|
| 🕐 **Kutilmoqda** | Topshiriq taslash vaqti keldi |
| ✈️ **Tashlandi** | Tashlashdiniz, admin baholashini kuting |
| ✅ **Baholandi** | Admin bahosi va fikri ko'rsatiladi |

---

## 👨‍🏫 ADMIN UCHUN: Tashlashlarni Baholash

### 1️⃣ "Tashlashlar" Bo'limiga O'tish
- Sidebar'da **"Tashlashlar"** linkini bosing

### 2️⃣ Tashlashlarni Filtrda Ko'rish
- **Barcha tashlashlar**: Hamma
- **Baholangan**: Allaqachon ball qo'yilgan
- **Kutilmoqda**: Baholash kerak

### 3️⃣ Tashlashni Baholash
1. "Baholash" tugmasini bosing
2. Foydalanuvchining tashlashini ko'ring
3. Qo'ying:
   - **Baho** (0-100): Masalan, 85
   - **Fikr va Maslahatlar**: Foydalanuvchiga fikr yozing

#### Baholash Misollar:

```
✅ A (90-100): Ajoyib! Barcha talablar qondirildi, kod toza
✅ B (80-89): Yaxshi. Kichik xatoliklar bor
✅ C (70-79): Qabul. Asosiy talablar qondirildi
❌ F (0-69): Qayta ko'rish kerak
```

### 4️⃣ Foydalanuvchi Tomonidan Ko'rish
- Foydalanuvchi "Topshiriqlar" sahifasida baloni va fikirni ko'radi

---

## 📊 Statistika

### Admin Bosh Sahifasida:
- **Jami Topshiriqlar**: Yaratilgan topshiriqlar soni
- **Tashlashlar**: Jami tashlash soni
- **Baholangan**: Ball qo'yilgan tashlashlar

---

## 🔍 Qidirish va Filtrlash

### Topshiriq Qidirish
```
Sahifa: Topshiriqlar
- Qidirish: "Python" yozib topshiriqlarni toping
```

### Tashlashlarni Filtrlash
```
Sahifa: Admin → Tashlashlar
- Qidirish: Foydalanuvchi nomi
- Filtrlash: Baholagan / Kutilmoqda
```

---

## ⚙️ Texnik Tafsilotlar

### Saqlash Joyi
- Topshiriqlar: `localStorage.tasks`
- Tashlashlar: `localStorage.submissions_[email]`

### Tashlash Objekti
```javascript
{
  taskId: "task_id",
  text: "Javob metni",
  notes: "Qilgan izohlar",
  submittedAt: "01/28/2026, 14:30:45",
  graded: false,
  grade: 0,
  feedback: ""
}
```

---

## 📋 Maqsadli Vaqtlar

Topshiriq yaratishda deadline qo'ying:
- **Oson**: 3-4 kun
- **O'rtacha**: 5-7 kun
- **Qiyin**: 7-10 kun

---

## ✅ Checklist: Topshiriq Yaratish

- [ ] Nomi noto'g'ri emasmi?
- [ ] Talablar aniq yozilganmi?
- [ ] Ballar belgilangan-mi?
- [ ] Deadline belgilangan-mi?
- [ ] Qiyinchilik tanlangan-mi?
- [ ] "Qo'shish" tugmasini bosdingizmi?

---

## 🐛 Muammolar

### ❓ Topshiriq ko'rinib tursa, tashlash bo'lmaymidi
**Yechim**: 
- Foydalanuvchi kirilganini tekshiring
- Tasks sahifasini qayta yuklang (F5)

### ❓ Tashlashni ko'ra olmayapman
**Yechim**:
- "Tashlashlar" tabiga o'ting
- Qidiruv filtriga nomi kiriting
- "Kutilmoqda" filtrni sinab ko'ring

### ❓ Baholash saqlanib tursa, tashlash ko'rinib turmadi
**Yechim**:
- Brauzer cache ni tozalang
- Sahifani qayta yuklang

---

## 🎓 Eng Yaxshi Amaliyotlar

1. **Aniq Talablar**: Qanday qilishi kerakligini aniq yozing
2. **Vaqtni Realista Belgilang**: Foydalanuvchiga yetarli vaqt bering
3. **Tezda Baholang**: Tashlashni 24-48 soat ichida baholab oling
4. **Konstruktiv Fikr**: Salbiy fikr bilan birga yechim taklif qiling

---

**Savollar bo'lsa**: admin@codeuz.com ga murojaat qiling

*Oxirgi yangilanish: 28-Yanvar, 2026*
