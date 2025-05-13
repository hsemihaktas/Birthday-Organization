import { FC } from "react";

const Navbar: FC = () => {
  return (
    <header className="bg-white shadow-sm">
  <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
    {/* Logo */}
    <div className="flex items-center gap-2">
      <span className="text-rose-500 text-xl">🎂</span>
      <span className="font-semibold text-lg text-gray-800">Kutla Bizimle</span>
    </div>

    {/* Menü */}
    <nav className="hidden md:flex items-center gap-6">
      <a href="#home" className="text-gray-800 font-medium hover:text-rose-500 transition">Ana Sayfa</a>
      <a href="#paketler" className="text-gray-600 font-medium hover:text-rose-500 transition">Paketlerimiz</a>
      <a href="#galeri" className="text-gray-600 font-medium hover:text-rose-500 transition">Galeri</a>
      <a href="#hakkimizda" className="text-gray-600 font-medium hover:text-rose-500 transition">Hakkımızda</a>
      <a href="#iletisim" className="text-gray-600 font-medium hover:text-rose-500 transition">İletişim</a>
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
