'use client';

import Header from '@/components/Header';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const clothesFileInputRef = useRef(null);
  const [personImage, setPersonImage] = useState(null);
  const [clothImage, setClothImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleDivClick = () => {
    fileInputRef.current?.click();
  };

  const handleClothesDivClick = () => {
    clothesFileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPersonImage(file);
      setError(null);
    }
  };

  const handleClothesFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setClothImage(file);
      setError(null);
    }
  };

  const login = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8081/api/login/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
  "username": "860689788",
  "password": "860689788"
}),
      });

      if (!response.ok) {
        throw new Error('Login xatosi');
      }

      const data = await response.json();
      console.log('Login muvaffaqiyatli:', data);
      return data.token; // Token qaytariladi
    } catch (err) {
      throw new Error('Login qilishda xatolik: ' + err.message);
    }
  };

  const handleSubmit = async () => {
    if (!personImage || !clothImage) {
      setError('Iltimos, ikkala rasmni ham yuklang');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Avval login qilamiz
      // const token = await login();

      // Keyin tokenni ishlatib tryon APIga request yuboramiz
      const formData = new FormData();
      formData.append('person_image', personImage);
      formData.append('cloth_image', clothImage);

      const response = await fetch('http://127.0.0.1:8081/api/tryon/', {
        method: 'POST',
        headers: {
          'Authorization': `Token e46e2f3458500fd7f793795faf216f418524e5c1`, // Token header sifatida yuboriladi
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Server xatosi');
      }

      const data = await response.json();
      console.log('Muvaffaqiyatli yuborildi:', data);
      
      // session_id ni olish va /ready pagega o'tkazish
      if (data.session_id) {
        router.push(`/ready?session_id=${data.session_id}`);
      } else {
        throw new Error('session_id topilmadi');
      }
      
    } catch (err) {
      setError(err.message || 'Xatolik yuz berdi');
      console.error('Xatolik:', err);
    } finally {
      setLoading(false);
    }
  };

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
          <input
            type="file"
            ref={fileInputRef}
            accept="image/png,image/jpg,image/jpeg"
            onChange={handleFileChange}
            className="hidden"
          />
          <div
            onClick={handleDivClick}
            className='bg-[#F5F5F5] w-[100%] h-[100px] rounded-[16px] mb-5 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#E5E5E5] transition-colors'
          >
            {personImage ? (
              <>
                <img src='./assets/images/Group 47.png' className='w-[35px] h-[35px]' />
                <p className='text-xs text-[#00BFC6] mt-1'>{personImage.name}</p>
              </>
            ) : (
              <>
                <img src='./assets/images/Group 47.png' className='w-[35px] h-[35px]' />
                <p>yuklash uchun bosing</p>
              </>
            )}
          </div>
          <h3 className='text-[15px] font-[700] text-[#9C9C9C] mb-3'>Kiyim rasmi</h3>
          <input
            type="file"
            ref={clothesFileInputRef}
            accept="image/png,image/jpg,image/jpeg"
            onChange={handleClothesFileChange}
            className="hidden"
          />
          <div
            onClick={handleClothesDivClick}
            className='bg-[#F5F5F5] w-[100%] h-[100px] rounded-[16px] mb-5 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#E5E5E5] transition-colors'
          >
            {clothImage ? (
              <>
                <img src='./assets/images/Group 45.png' className='w-[35px] h-[35px]' />
                <p className='text-xs text-[#00BFC6] mt-1'>{clothImage.name}</p>
              </>
            ) : (
              <>
                <img src='./assets/images/Group 45.png' className='w-[35px] h-[35px]' />
                <p>yuklash uchun bosing</p>
              </>
            )}
          </div>

          <p className='text-[#9C9C9C] font-[300] text-[10px] text-center'>
            Yaxshi natija uchun tanangiz rasmda to'liq ko'rinsin. <br />
            <Link href={'/create'} className='underline'>Namuna bilan tanishing </Link>
          </p>
          
          {error && (
            <p className='mt-3 text-red-500 text-sm text-center'>{error}</p>
          )}
          
          <button
            onClick={handleSubmit}
            disabled={loading || !personImage || !clothImage}
            className={`mt-5 text-white font-[700] text-[20px] px-[8px] rounded-[16px] ${
              loading || !personImage || !clothImage
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-[#00BFC6] hover:bg-[#00A8B0]'
            } transition-colors`}
          >
            {loading ? 'Yuklanmoqda...' : 'Yaratish'}
          </button>
        </div>
      </div>
    </div>
  );
}

