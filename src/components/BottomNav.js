'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HiHeart, HiUser } from 'react-icons/hi2';
import { GoHomeFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi2";

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', Icon: GoHomeFill, label: 'Bosh sahifa' },
    // { href: '/favorites', Icon: HiHeart, label: 'Sevimlilar' },
    // { href: '/cart', Icon: HiShoppingBag, label: 'Savat' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#F1F1F1] rounded-t-3xl border-t border-gray-200 flex items-center justify-between py-2 px-5 z-50">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.Icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-4 py-2 text-gray-300`}
          >
            <Icon className="h-8 w-8" />
          </Link>
        );
      })}
      <Link
        href={'/profile'}
        className={`flex flex-col items-center gap-1  py-2`}
      >
        <img src="./assets/images/logo profil 02 3.png" alt="my look" className=' h-8' />
      </Link>
    </nav>
  );
}

