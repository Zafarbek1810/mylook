'use client';

import { Comfortaa } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import { useEffect } from 'react';
import { initTelegramWebApp } from '@/utils/telegram';
import { usePathname } from 'next/navigation';

const comfortaa = Comfortaa({
  variable: "--font-comfortaa",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  useEffect(() => {
    initTelegramWebApp();
  }, []);
  const pathname = usePathname();

  return (
    <html lang="uz">
      <head>
        <title>my look - Fashion Marketplace</title>
        <meta name="description" content="AI asosidagi kiyib ko'rish imkoniyatiga ega ilk fashion marketplace" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <script src="https://telegram.org/js/telegram-web-app.js" defer></script>
      </head>
      <body
        className={`${comfortaa.variable} antialiased bg-white `}
      >
        <div className="max-w-md mx-auto min-h-screen">
          {children}
        </div>
          {(pathname==='/imgYou' || pathname==='/imgClothes') ? <></> : <BottomNav />}
      </body>
    </html>
  );
}
