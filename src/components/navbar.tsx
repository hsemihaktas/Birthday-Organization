"use client";

import { FC } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar: FC = () => {
  const pathname = usePathname();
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

        {/* Menü */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className={`font-medium transition ${
              pathname === "/" ? "text-rose-500" : "text-gray-800 hover:text-rose-500"
            }`}
          >
            Ana Sayfa
          </Link>
          <Link
            href="/paketler"
             className={`font-medium transition ${
              pathname === "/paketler" ? "text-rose-500" : "text-gray-800 hover:text-rose-500"
            }`}
          >
            Paketlerimiz
          </Link>
          <a
            href="/galeri"
             className={`font-medium transition ${
              pathname === "/galeri" ? "text-rose-500" : "text-gray-800 hover:text-rose-500"
            }`}
          >
            Galeri
          </a>
          <a
            href="/hakkimizda"
             className={`font-medium transition ${
              pathname === "/hakkimizda" ? "text-rose-500" : "text-gray-800 hover:text-rose-500"
            }`}
          >
            Hakkımızda
          </a>
          <a
            href="/iletisim"
             className={`font-medium transition ${
              pathname === "/iletisim" ? "text-rose-500" : "text-gray-800 hover:text-rose-500"
            }`}
          >
            İletişim
          </a>
        </nav>

        {/* CTA Butonu */}
        <a
          href="#rezervasyon"
          className="ml-4 bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-md text-sm font-semibold transition"
        >
          Rezervasyon Yap
        </a>
      </div>
    </header>
  );
};

export default Navbar;
