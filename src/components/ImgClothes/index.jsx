import Link from 'next/link'
import React from 'react'

const ImgClothes = () => {
    return (
        <div className='bg-[#D9D9D9] h-[100vh]'>
            <img src="./assets/images/Rectangle 200.png" alt="" className='w-[100%] h-[auto]' />
            <div className="btns flex justify-between px-5">
                <Link href={'/create'} className='bg-[#B1B1B1] text-white text-[20px] font-[700] rounded-[13px] px-4'>Orqaga</Link>
                <Link href={'/createLook'} className='bg-[#00BFC6] text-white text-[20px] font-[700] rounded-[13px] px-4'>Davom etish</Link>
            </div>
        </div>
    )
}

export default ImgClothes