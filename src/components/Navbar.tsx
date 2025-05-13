"use client";

import { FC, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar: FC = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const linkClasses = (href: string) =>
    `font-medium transition ${
      pathname === href
        ? "text-rose-500"
        : "text-gray-800 hover:text-rose-500"
    }`;

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-rose-500 text-xl">🎂</span>
          <span className="font-semibold text-lg text-gray-800">
            Kutla Bizimle
          </span>
        </div>

        {/* Masaüstü Menü */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className={linkClasses("/")}>
            Ana Sayfa
          </Link>
          <Link href="/paketler" className={linkClasses("/paketler")}>
            Paketlerimiz
          </Link>
          <Link href="/hakkimizda" className={linkClasses("/hakkimizda")}>
            Hakkımızda
          </Link>
          <Link href="/iletisim" className={linkClasses("/iletisim")}>
            İletişim
          </Link>
          <Link
            href="/rezervasyon"
            className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-md text-sm font-semibold transition"
          >
            Rezervasyon Yap
          </Link>
        </nav>

        {/* Mobil Hamburger Butonu */}
        <button
          className="md:hidden text-2xl text-gray-800"
          onClick={toggleMenu}
          aria-label="Menüyü Aç/Kapat"
        >
          {isMenuOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobil Menü (Animasyonlu ve Ortalanmış) */}
      <div
        className={`md:hidden transition-all duration-700 ease-in-out overflow-hidden ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col items-center gap-4 py-6 bg-white">
          <Link href="/" className={linkClasses("/")}>
            Ana Sayfa
          </Link>
          <Link href="/paketler" className={linkClasses("/paketler")}>
            Paketlerimiz
          </Link>
          <Link href="/hakkimizda" className={linkClasses("/hakkimizda")}>
            Hakkımızda
          </Link>
          <Link href="/iletisim" className={linkClasses("/iletisim")}>
            İletişim
          </Link>
          <Link
            href="/rezervasyon"
            className="mt-2 bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-md text-sm font-semibold transition text-center"
          >
            Rezervasyon Yap
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
