'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Link from 'next/link';
import { getTelegramUser } from '@/utils/telegram';
import { HiHeart, HiCash, HiTicket } from 'react-icons/hi';
import { BiSolidDollarCircle } from "react-icons/bi";

export default function ProfilePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const telegramUser = getTelegramUser();
    if (telegramUser) {
      setIsLoggedIn(true);
      setUser(telegramUser);
    }
  }, []);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-white">
        <header className={`bg-[#479FCD] text-white px-4 py-3 flex items-center justify-start`}>
          <div className="flex items-center gap-2 ">
            <img src="./assets/images/logo.png" alt="my look" className=' h-18' />
          </div>
        </header>

        <div className="bg-[#479FCD] rounded-b-3xl text-white px-4 py-6">
          <h1 className="text-2xl font-semibold mb-2">Kiring yoki ro'yhatdan o'ting</h1>
          <p className="text-sm text-white mb-6">
            Xarid qilish, onlayn kiyib ko'rish va shaxsly kiyinish uslubingizni yaratish uchun
          </p>

          <Link
            href="/profile/login"
            className="mb-6 inline-block bg-[#7DD3FF] text-white text-center py-3 rounded-[20px] h-10 px-4 text-sm font-medium"
          >
            Kirish yoki ro'yhatdan o'tish
          </Link>

          <div className="flex gap-4 mb-6">
            <div className="flex-1 bg-[#51B0E2] rounded-lg p-4 ">
              <div className="text-2xl mb-1">
                <HiHeart className='h-10 w-10 text-white' />
              </div>
              <h3 className="text-xl font-medium">Sevimlilor</h3>
              <p className="text-xs font-light">7 mahsulotlar</p>
            </div>
            <div className="flex-1 bg-[#51B0E2] rounded-lg p-4">
              <BiSolidDollarCircle className='h-10 w-10 text-white mb-1' />
              <h3 className="text-xl font-medium">Balans</h3>
              <p className="text-xs font-light">350 000 so'm</p>
            </div>
          </div>
        </div>
        <div className="space-y-1">
          <div className="px-4 py-1 my-2 bg-[#F1F1F1] rounded-[20px] w-[90%] mx-auto text-[#B1B1B1]">Til</div>
          <div className="px-4 py-1 my-2 bg-[#F1F1F1] rounded-[20px] w-[90%] mx-auto text-[#B1B1B1]">Yordam</div>
          <div className="px-4 py-1 my-2 bg-[#F1F1F1] rounded-[20px] w-[90%] mx-auto text-[#B1B1B1]">Ilova haqida</div>
          <div className="px-4 py-1 my-2 bg-[#F1F1F1] rounded-[20px] w-[90%] mx-auto text-[#B1B1B1]">Onlayn kiyib ko'rish</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header
        leftContent={
          <div className="flex flex-col items-start">
            <span className="text-base font-semibold">
              {user?.first_name || 'User'} {user?.last_name || ''}
            </span>
            <span className="text-xs text-gray-200">Profilga o'ting</span>
          </div>
        }
      />

      <div className="px-4 py-6">
        <div className="flex gap-4 mb-6">
          <div className="flex-1 bg-gray-50 rounded-lg p-4 text-center">
            <HiHeart className='h-8 w-8 mx-auto mb-1 text-gray-700' />
            <div className="text-sm font-medium">0 Sevimlilor</div>
          </div>
          <div className="flex-1 bg-gray-50 rounded-lg p-4 text-center">
            <HiCash className='h-8 w-8 mx-auto mb-1 text-gray-700' />
            <div className="text-sm font-medium">0 Bolons</div>
          </div>
          <div className="flex-1 bg-gray-50 rounded-lg p-4 text-center">
            <HiTicket className='h-8 w-8 mx-auto mb-1 text-gray-700' />
            <div className="text-sm font-medium">Promokod</div>
          </div>
        </div>

        <div className="space-y-1">
          <div className="px-4 py-3 bg-gray-50 rounded-lg">Buyurtmalar</div>
          <div className="px-4 py-3 bg-gray-50 rounded-lg">Mening garderobim</div>
          <div className="px-4 py-3 bg-gray-50 rounded-lg">Tanlangan brend va do'konlar</div>
          <div className="px-4 py-3 bg-gray-50 rounded-lg">Mening sharhlarim</div>
          <div className="px-4 py-3 bg-gray-50 rounded-lg">Til</div>
          <div className="px-4 py-3 bg-gray-50 rounded-lg">Yordam</div>
          <div className="px-4 py-3 bg-gray-50 rounded-lg">Ilova haqida</div>
          <div className="px-4 py-3 bg-gray-50 rounded-lg">Onlayn kiyib ko'rish</div>
        </div>
      </div>
    </div>
  );
}

