import { FC } from "react";
import { FaPhoneAlt } from "react-icons/fa";

const CallToAction: FC = () => {
  return (
    <section className="bg-rose-500 text-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Sizin İçin Hazırız!
        </h2>
        <p className="text-lg mb-8">
          Hayalinizdeki doğum günü kutlaması sadece bir tık uzağınızda. Hemen bize ulaşın!
        </p>
        <a
          href="tel:+905555555555"
          className="inline-flex items-center gap-2 bg-white text-rose-600 font-semibold py-3 px-6 rounded-full shadow hover:bg-rose-100 transition"
        >
          <FaPhoneAlt />
          Hemen Ara
        </a>
      </div>
    </section>
  );
};

export default CallToAction;
