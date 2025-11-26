import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';

export default function FavoritesPage() {
  return (
    <div className="min-h-screen ">
      <header className={`bg-[#479FCD] text-white px-4 py-3 flex items-center justify-center`}>
        <div className="flex items-center gap-2 ">
          <img src="./assets/images/logo.png" alt="my look" className=' h-18' />
        </div>
      </header>
      <div className="px-4 py-6 text-center bg-[#479FCD]  text-white">
        <h3 className="text-2xl font-bold">Sevimlilar bo‘sh</h3>
        <p className="text-sm font-light mb-2">Didingizga ishonomiz</p>
      </div>

      <SearchBar />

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

