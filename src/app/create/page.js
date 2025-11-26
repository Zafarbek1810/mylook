'use client';

import Header from '@/components/Header';
import Link from 'next/link';

export default function CartPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className={`bg-[#00BFC6] text-white px-4 py-3 flex items-center justify-between`}>
        <div className="flex items-center gap-2 ">
          <div className="flex  items-center gap-2">
            <img src="./assets/images/Group 51.png" alt="my look" className=' h-[24px]' />
            <span className="text-[15px] font-bold">Salom, Jahongir</span>
          </div>
        </div>

        <div className="flex items-center gap-2 ">
          <img src="./assets/images/Rectangle 189.jpg" alt="my look" className=' h-[31px] rounded-[50%]' />
        </div>
      </header>

      <div className="px-4 py-8 text-center bg-[#00BFC6] rounded-b-3xl text-white">
        <div className='bg-white rounded-[33px] py-5 flex justify-center'>
          <img src="./assets/images/Group 50.png" alt="my look" className=' ' />
        </div>
      </div>

      <div className="px-4 py-2 ">
        <div className='flex flex-col items-center justify-center h-[100%] my-5'>
          <h3 className='text-[15px] font-[700] text-[#9C9C9C] mb-3'>Sizning rasmingiz</h3>
          <Link href={'/imgYou'} className='bg-[#F5F5F5] w-[100%] h-[100px] rounded-[16px] mb-5 flex flex-col items-center justify-center text-center'>
            <img src='./assets/images/Group 47.png' className='w-[35px] h-[35px]' />
            <p>yuklash uchun bosing</p>
          </Link>
          <h3 className='text-[15px] font-[700] text-[#9C9C9C] mb-3'>Kiyim rasmi</h3>
          <Link href={'/imgClothes'} className='bg-[#F5F5F5] w-[100%] h-[100px] rounded-[16px] mb-5 flex flex-col items-center justify-center text-center'>
            <img src='./assets/images/Group 45.png' className='w-[35px] h-[35px]' />
            <p>yuklash uchun bosing</p>
          </Link>

          <p className='text-[#9C9C9C] font-[300] text-[10px] text-center'>
            Yaxshi natija uchun tanangiz rasmda to‘liq ko‘rinsin. <br />
            <Link href={'/create'} className='underline'>Namuna bilan tanishing </Link>
          </p>
          <Link href={'/create'} className='mt-5 text-white font-[700] text-[20px] bg-[#00BFC6] px-[8px] rounded-[16px]'>Yaratish</Link>
        </div>
      </div>
    </div>
  );
}

