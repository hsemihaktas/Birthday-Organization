import { FC } from "react";
import { FaUserTie, FaGift, FaRegSmile } from "react-icons/fa"; 

const features = [
  {
    icon: <FaUserTie size={36} />,
    title: "🎉 Profesyonel Hizmet",
    description: "Etkinliğinizin her detayını sizin yerinize biz düşünüyoruz. Deneyimli ekibimizle kusursuz bir doğum günü organizasyonu sunuyoruz.",
  },
  {
    icon: <FaGift size={36} />,
    title: "🎈 Kişiye Özel Kınlama",
    description: "Her kutlama size özel olmalı! İsteklerinize uygun konseptler ve detaylarla unutulmaz bir doğum günü yaratıyoruz.",
  },
  {
    icon: <FaRegSmile size={36} />,
    title: "📸 Unutulmaz Anlar",
    description: "Sadece bir gün değil, ömür boyu hatırlanacak anılar… Eğlence dolu anları sevdiklerinizle paylaşmanız için yanınızdayız.",
  },
];

const WhyUs: FC = () => {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-2xl md:text-3xl font-semibold mb-10">Neden Bizi Seçmelisiniz?</h2>
      <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto px-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-md transition"
          >
            <div className="flex items-center justify-center text-rose-400 mb-4">{feature.icon}</div>
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-sm text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyUs;
