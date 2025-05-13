import { FC } from "react";
import { FaInstagram, FaFacebookF, FaPhone } from "react-icons/fa";

const Footer: FC = () => {
  return (
    <footer className="bg-rose-50 text-gray-800 py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Marka */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-rose-600">KutlaBizimle</h2>
          <p className="text-sm text-gray-600">
            Hayatınızdaki özel anları birlikte unutulmaz kılalım.
          </p>
        </div>

        {/* Sosyal Medya */}
        <div className="flex gap-4">
          <a
            href="#"
            className="text-rose-500 hover:text-rose-700 transition"
            aria-label="Instagram"
          >
            <FaInstagram size={20} />
          </a>
          <a
            href="#"
            className="text-rose-500 hover:text-rose-700 transition"
            aria-label="Facebook"
          >
            <FaFacebookF size={20} />
          </a>
          <a
            href="tel:+905555555555"
            className="text-rose-500 hover:text-rose-700 transition"
            aria-label="Telefon"
          >
            <FaPhone size={20} />
          </a>
        </div>
      </div>

      {/* Telif */}
      <div className="text-center text-xs text-gray-500 mt-6">
        © {new Date().getFullYear()} KutlaBizimle. Tüm hakları saklıdır.
      </div>
    </footer>
  );
};

export default Footer;
