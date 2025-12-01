import Link from 'next/link'
import React, { useEffect, useState } from 'react'

const Ready = ({ sessionId }) => {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchResult = async () => {
      if (!sessionId) {
        setError('Session ID topilmadi');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`http://127.0.0.1:8081/api/tryon/${sessionId}/`, {
          method: 'GET',
          headers: {
            'Authorization': `Token e46e2f3458500fd7f793795faf216f418524e5c1`,
          },
        });

        if (!response.ok) {
          throw new Error('Server xatosi');
        }

        const data = await response.json();
        console.log('Result data:', data);

        if (data.status === 'success' && data.result_image_url) {
          setImageUrl(data.result_image_url);
        } else {
          throw new Error('Rasm URL topilmadi');
        }
      } catch (err) {
        setError(err.message || 'Xatolik yuz berdi');
        console.error('Xatolik:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [sessionId]);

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

      <div className='flex flex-col items-center h-[70vh] px-5 mt-5'>
          <div>
            <h4 className='text-[15px] font-[700] text-[#9C9C9C] text-center mb-3'>Tayyor</h4>
            {loading ? (
              <div className='h-[260px] w-[100%] flex items-center justify-center'>
                <p className='text-[#9C9C9C]'>Yuklanmoqda...</p>
              </div>
            ) : error ? (
              <div className='h-[260px] w-[100%] flex items-center justify-center'>
                <p className='text-red-500'>{error}</p>
              </div>
            ) : imageUrl ? (
              <img src={imageUrl} className='h-[260px] w-[100%] object-contain' alt="Result" />
            ) : (
              <img src="./assets/images/Rectangle 196.png" className='h-[260px] w-[100%]' alt="" />
            )}
          </div>
        {/* <Link href={'/ready'} className='mt-5 text-white font-[700] text-[20px] bg-[#00BFC6] px-[8px] rounded-[16px]'>Yaratish</Link> */}
      </div>

    </div>
  )
}

export default Ready