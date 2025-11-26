# my look - Fashion Marketplace

AI asosidagi kiyib ko'rish imkoniyatiga ega ilk fashion marketplace. Telegram Web App sifatida ishlaydi.

## Xususiyatlar

- 🏠 **Bosh sahifa** - Mahsulotlar katalogi va qidiruv
- ❤️ **Sevimlilar** - Tanlangan mahsulotlar ro'yxati
- 🛒 **Savat** - Xarid qilish uchun savat
- 👤 **Profil** - Foydalanuvchi profili va sozlamalar

## Texnologiyalar

- **Next.js 16** - React framework
- **Tailwind CSS 4** - CSS framework
- **Comfortaa Font** - Google Fonts
- **Telegram Web App API** - Telegram integratsiyasi

## O'rnatish

```bash
npm install
```

## Ishga tushirish

Development mode:
```bash
npm run dev
```

Production build:
```bash
npm run build
npm start
```

## Telegram Web App sifatida ishlatish

1. Botni [@BotFather](https://t.me/botfather) orqali yarating
2. `/newapp` buyrug'i bilan yangi Web App yarating
3. Web App URL'ni kiriting (masalan: `https://yourdomain.com`)
4. Botni ishga tushiring

## Struktura

```
src/
├── app/
│   ├── page.js              # Bosh sahifa
│   ├── layout.js            # Asosiy layout
│   ├── globals.css          # Global stillar
│   ├── profile/
│   │   ├── page.js          # Profil sahifasi
│   │   └── login/
│   │       └── page.js      # Login sahifasi
│   ├── favorites/
│   │   └── page.js          # Sevimlilar sahifasi
│   └── cart/
│       └── page.js          # Savat sahifasi
├── components/
│   ├── Header.js            # Header komponenti
│   ├── BottomNav.js         # Pastki navigatsiya
│   └── SearchBar.js         # Qidiruv maydoni
└── utils/
    └── telegram.js          # Telegram Web App utilities
```

## Rivojlantirish

Loyiha mobile-first dizayn bilan yaratilgan va Telegram Web App uchun optimallashtirilgan.

## Muallif

my look team
