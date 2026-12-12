# ASALIM — v1

Asal uchun tayyorlangan elegant, single-page romantik sovg'a sayti.

## Ishga tushirish
1. ZIP faylni kompyuterga oching.
2. `index.html` faylini Chrome yoki boshqa brauzerda oching.
3. Kirish tugmasini bosing va sahifani ko'ring.

## Shaxsiylashtirish
- `index.html` ichidagi maktub matnini o'zingizning so'zlaringiz bilan almashtiring.
- Hero qismidagi `.hero-image-placeholder` joyiga o'zingiz tanlagan suratni qo'ying.
- Timeline ichidagi namunaviy voqealar va sanalarni o'zgartiring.
- Galereyaga suratlarni sahifadagi `Surat qo'shish` tugmasi orqali tanlang.

## Muhim maxfiylik eslatmasi
`noindex` metategi qidiruv tizimlarida indekslanishni so'rab cheklaydi, ammo bu parol himoyasi emas. Havolaga ega bo'lgan har kim ochishi mumkin. Haqiqiy maxfiylik uchun server tomonida autentifikatsiya/parol himoyasi kerak.

## Texnik ma'lumot
HTML, CSS va Vanilla JavaScript. Google Fonts internet orqali yuklanadi; internet bo'lmasa tizim shriftlari ishlatiladi. Galereyaga yuklangan rasmlar hozircha faqat joriy sahifa sessiyasida ko'rinadi va serverga yuborilmaydi.


## Interaktiv savollar
`index.html` ichida `id="questions"` bo‘limi qo‘shilgan. Savollar va javoblar `script.js` dagi
`romanticQuestions` massivida joylashgan. Dizayn va animatsiyalar `style.css` oxiridagi
`ASALIM — INTERACTIVE ROMANTIC QUESTIONS` qismida. Savol matni yoki javoblarni o‘zgartirish
uchun `romanticQuestions` ichidagi matnlarni tahrirlang.
