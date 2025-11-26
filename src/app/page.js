'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import Link from 'next/link';

export default function Home() {
  const [activeTab, setActiveTab] = useState('Erkak');
  const [language, setLanguage] = useState('uz');

  const categories = [
    { name: 'Kurtka', id: 1 },
    { name: 'Fudbolka', id: 2 },
    { name: 'Shim', id: 3 },
    { name: 'Sviter', id: 4 },
  ];

  const tabs = [
    { name: 'Bola', id: 1, color: '#FFE84F' },
    { name: 'Ayol', id: 2, color: '#FF95CA' },
    { name: 'Erkak', id: 3, color: '#7DD3FF' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <header className={`bg-[#00BFC6] text-white px-4 py-3 flex items-center justify-between`}>
        <div className="flex items-end gap-2 ">
          <img src="./assets/images/sfg 1.png" alt="my look" className=' h-[24px]' />
          <span className=' text-white text-[13px] font-[400]'>AI Studio</span>
        </div>
        <div className="flex items-center gap-2">
          {/* <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            className=" py-1 px-2 rounded-full text-white appearance-none cursor-pointer"
          >
            <option value="uz">
              <span><img src="./assets/images/Rectangle 189.jpg" alt="my look" className=' h-[31px]' /></span>
            </option>
            <option value="ru">
              <img src="./assets/images/Rectangle 190.jpg" alt="my look" className=' h-[31px]' />
            </option>
          </select> */}
          <button className="text-sm  px-3 py-1 rounded-[40px]">
            <img src="./assets/images/Group 51.png" alt="my look" className=' h-[24px]' />
          </button>
        </div>
      </header>

      <SearchBar showDescription={true} />

      <div className="px-4 py-2 h-[60vh]">
        <div className='flex flex-col items-center justify-center h-[100%]'>
            <img src='./assets/images/image 2.png' className='w-[74px] h-[74px]'/>
            <h4 className='text-[#9C9C9C] font-[700] text-[15px]'>Hali look yaratmadingiz</h4>
            <p className='text-[#9C9C9C] font-[300] text-[10px]'>Barcha ishlaringiz shu yerda paydo bo‘ladi</p>
            <Link href={'/create'} className='mt-5 text-white font-[700] text-[20px] bg-[#00BFC6] px-[8px] rounded-[16px]'>Yaratishni boshlash</Link>
        </div>
        {/* <div className="mb-6">
          <div className="flex gap-2 mb-4 justify-between">
            <h2 className="text-lg font-semibold mb-3">Katalog</h2>
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  // onClick={() => setActiveTab(tab)}
                  className="px-1 py-1 text-sm rounded-[10px] h-6 w-12 text-center text-white"
                  style={{ backgroundColor: tab.color }}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto -mx-4 px-4">
            <div className="flex gap-3 min-w-max">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="bg-gray-100 rounded-lg p-4 h-24 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors flex-shrink-0 whitespace-nowrap min-w-[120px]"
                >
                  <span className="text-sm font-medium">{category.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Barchasi</h2>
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
        </div> */}
      </div>
    </div>
  );
}
