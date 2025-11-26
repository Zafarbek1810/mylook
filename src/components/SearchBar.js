import { HiMagnifyingGlass } from 'react-icons/hi2';

export default function SearchBar({ placeholder = "mylook'da qidirish", className = "", showDescription = false }) {
  return (
    <div className={`px-4 py-3 bg-[#00BFC6] ${className} rounded-b-3xl`}>
      {/* <div className="relative">
        <input
          type="text"
          placeholder={placeholder}
          className="w-full px-4 py-2 bg-[#FFFFFF] pl-10 border border-gray-300 rounded-[50px] placeholder:text-[#C7C7C7] focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          <HiMagnifyingGlass className="h-5 w-5" />
        </span>
      </div> */}

      <div className='flex align-center h-[150px]'>
        <div className='left w-[60%]'>
          <h3 className='text-[20px] font-[700] text-white'>Kiyimlarni onlayn kiyib ko‘ring</h3>
          <p className="text-sm text-white my-4 font-[300]">
            1 ta rasm - minglab looklar
          </p>
        </div>
        <div className='right w-[40%] relative'>
          <img src='./assets/images/t-shirt.png' className='absolute left-[-30%] bottom-[-10%]' />
          <img src='./assets/images/fvbd 1.png' className='absolute right-[-10%] top-[-10%]' />
        </div>
      </div>
    </div>
  );
}

