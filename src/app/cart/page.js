'use client';

import Header from '@/components/Header';
import Link from 'next/link';

export default function CartPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className={`bg-[#479FCD] text-white px-4 py-3 flex items-center justify-between`}>
        <div className="flex items-center gap-2 ">
          <div className="flex flex-col items-start">
            <span className="text-2xl font-bold">Manzil</span>
            <span className="text-sm font-light">Toshkent sh Chilonzor</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <img src="./assets/images/logo.png" alt="my look" className=' h-18' />
        </div>
      </header>

      <div className="px-4 py-8 text-center bg-[#479FCD] rounded-b-3xl text-white">
        <h1 className="text-2xl font-semibold mb-2">Savat bo'sh</h1>
        <p className="text-sm  mb-3">
          Hali kiyim tanlamadingiz
        </p>

        <Link
          href="/"
          className="inline-block bg-[#7DD3FF] text-white text-center py-3 rounded-[20px] h-10 px-4 text-sm font-medium"
        >
          Xaridni boshlash
        </Link>
      </div>

      <div className="px-4 py-4">
        <h2 className="text-lg font-semibold mb-3">Tavsiyalar</h2>
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="bg-gray-100 rounded-lg aspect-square flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors"
            >
              <span className="text-gray-400 text-sm">Mahsulot {item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

