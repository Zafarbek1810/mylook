import Link from 'next/link'
import React from 'react'

const CreateLook = () => {
  return (
    <div>
      <header className={`bg-[#00BFC6] text-white px-4 py-3 flex items-center justify-between h-[100px] rounded-b-3xl`}>
        <div className="flex items-center gap-2 ">
          <div className="flex  items-center gap-2">
            <img src="./assets/images/Group 51.png" alt="my look" className=' h-[24px]' />
            <span className="text-[15px] font-bold">Salom, Jahongir</span>
          </div>
        </div>

        <div className="flex items-end gap-2 ">
          <img src="./assets/images/sfg 1.png" alt="my look" className=' h-[24px]' />
          <span className=' text-white text-[13px] font-[400]'>AI Studio</span>
        </div>
      </header>

      <div className='flex flex-col items-center h-[70vh] px-5'>
        <div className='flex items-center justify-center h-[100%]'>
          <div>
            <h4 className='text-[15px] font-[700] text-[#9C9C9C] text-center mb-3'>Sizning rasmingiz</h4>
            <img src="./assets/images/Rectangle 209.png" className='h-[260px] w-[100%]' alt="" />
          </div>
          <div>
            <h4 className='text-[15px] font-[700] text-[#9C9C9C] text-center mb-3'>Kiyim rasmi</h4>
            <img src="./assets/images/Rectangle 200.png" className='h-[260px] w-[100%]' alt="" />
          </div>
        </div>

        <p className='text-[10px] font-[300] text-center text-[#9C9C9C]'>Yaxshi natija uchun tanangiz rasmda to‘liq ko‘rinsin. <br /><Link href={'/'} className='underline'>Namuna bilan tanishing</Link> </p>

        <Link href={'/ready'} className='mt-5 text-white font-[700] text-[20px] bg-[#00BFC6] px-[8px] rounded-[16px]'>Yaratish</Link>
      </div>

    </div>
  )
}

export default CreateLook