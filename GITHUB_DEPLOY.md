# GitHub Pages ga Deploy Qilish Bo'yicha Qo'llanma 🚀

Agar siz saytni GitHub Pages ga joylashtirganda CSS yoki rasmlar ko'rinmayotgan bo'lsa, quyidagi qadamlarni bajaring.

## 1-qadam: `.nojekyll` fayli (Juda muhim!)

GitHub Pages odatda Jekyll degan statik sayt generatorini ishlatadi. Bu generator `_` bilan boshlanadigan papkalarni (masalan `_css` yoki ba'zi resource papkalarni) o'qimaydi. 
Bizning loyihamizda bu muammo bo'lmasligi uchun `.nojekyll` fayli bo'lishi shart.

**Tekshirish:**
Loyiha papkasida `.nojekyll` nomli bo'sh fayl borligiga ishonch hosil qiling. Men allaqachon yaratib qo'ydim.

## 2-qadam: Fayl Yo'llarini To'g'irlash

GitHub Pages da sayt `username.github.io/repo-nomi/` ko'rinishida ochiladi. 
Agar siz fayl yo'llarida `./css/style.css` ishlatsangiz, ba'zida muammo bo'lishi mumkin. 
Shuning uchun eng ishonchli yo'l - oddiy `css/style.css` (slashsiz va nuqtasiz).

**Men barcha HTML fayllarni quyidagicha to'g'irladim:**
- `href="./css/style.css"` -> `href="css/style.css"`
- `src="./js/script.js"` -> `src="js/script.js"`

Bu GitHub Pages da 100% ishlashi kerak.

## 3-qadam: Deploy Qilish (Buyruqlar)

Terminalni oching va quyidagi buyruqlarni ketma-ket yozing:

```bash
# 1. O'zgarishlarni qo'shish
git add .

# 2. Commit qilish
git commit -m "Fix paths for GitHub Pages deployment"

# 3. GitHub ga yuklash
git push origin main
```

*(Agar `main` o'rniga `master` bo'lsa, `git push origin master` deb yozing)*

## 4-qadam: GitHub Sozlamalari

1. GitHub dagi repositoryingizga kiring.
2. **Settings** -> **Pages** bo'limiga o'ting.
3. **Source** bo'limida `Deploy from a branch` tanlangan bo'lsin.
4. **Branch** qismida `main` (yoki `master`) va `/ (root)` ni tanlang.
5. **Save** tugmasini bosing.

Bir necha daqiqadan so'ng saytingiz `https://sizning-username.github.io/repo-nomi/` manzilida to'liq dizayn bilan ochiladi! 🎉

## ❗️ Agar hali ham o'xshamasa:

Brauzer keshini tozalang (**Ctrl + Shift + R**) yoki Incognito rejimida ochib ko'ring. Ba'zida brauzer eski buzilgan CSS ni eslab qoladi.
