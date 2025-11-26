'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { getTelegramUser } from '@/utils/telegram';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Agar foydalanuvchi allaqachon kirgan bo'lsa, profilga yo'naltirish
    const user = getTelegramUser();
    if (user) {
      router.push('/profile');
    }
  }, [router]);

  const handleLogin = () => {
    setIsLoading(true);
    
    // Telegram Web App orqali autentifikatsiya
    if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      
      // Backend'ga autentifikatsiya so'rovini yuborish kerak
      // Hozircha demo versiya
      setTimeout(() => {
        setIsLoading(false);
        router.push('/profile');
        router.refresh();
      }, 500);
    } else {
      // Telegram Web App emas, oddiy kirish
      setTimeout(() => {
        setIsLoading(false);
        router.push('/profile');
        router.refresh();
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className={`bg-[#479FCD] text-white px-4 py-3 flex items-center justify-center`}>
        <div className="flex items-center gap-2 ">
          <img src="/assets/images/logo.png" alt="my look" className=' h-18' />
        </div>
      </header>

      <div className="bg-[#479FCD] rounded-b-3xl text-white px-4 py-6 mb-4">
        <h1 className="text-2xl font-semibold mb-2">Kiring yoki ro'yhatdan o'ting</h1>
        <p className="text-sm text-white mb-6">
          Xarid qilish, onlayn kiyib ko'rish va shaxsly kiyinish uslubingizni yaratish uchun
        </p>

        <button
          onClick={handleLogin}
          disabled={isLoading}
          className="mb-6 w-full bg-[#7DD3FF] text-white py-3 rounded-[20px] h-12 text-sm font-medium disabled:opacity-50"
        >
          {isLoading ? 'Yuklanmoqda...' : 'Kirish yoki ro\'yhatdan o\'tish'}
        </button>
      </div>

      <div className="px-4">
      <div className="space-y-1">
          <div className="px-4 py-1 my-2 bg-[#F1F1F1] rounded-[20px] w-[90%] mx-auto text-[#B1B1B1]">Til</div>
          <div className="px-4 py-1 my-2 bg-[#F1F1F1] rounded-[20px] w-[90%] mx-auto text-[#B1B1B1]">Yordam</div>
          <div className="px-4 py-1 my-2 bg-[#F1F1F1] rounded-[20px] w-[90%] mx-auto text-[#B1B1B1]">Ilova haqida</div>
          <div className="px-4 py-1 my-2 bg-[#F1F1F1] rounded-[20px] w-[90%] mx-auto text-[#B1B1B1]">Onlayn kiyib ko'rish</div>
        </div>
      </div>
    </div>
  );
}

