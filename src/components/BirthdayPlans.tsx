import { FC } from "react";
import Image from "next/image";
import Link from "next/link";

const plans = [
  {
    name: "Standart",
    price: "15,000 ₺",
    people: "20 kişiye kadar",
    features: [
      "Masa ve sandalye süslemesi",
      "Balon dekorasyonu",
      "Doğum günü pastası (1 kaylı)",
      "Müzik yayını (USB/CD)",
      "Online Davetiye",
    ],
    buttonLabel: "Rezervasyon Yap",
  },
  {
    name: "Premium",
    price: "30,000 ₺",
    people: "40 kişiye kadar",
    features: [
      "Tema süslemeleri",
      "Balon kemeri & giriş takı",
      "Doğum günü pastası (2 katlı)",
      "DJ performansı",
      "Online Davetiye",
      "Fotoğraf çekimi",
      "Palyaço"
    ],
    buttonLabel: "Rezervasyon Yap",
  },
  {
    name: "Lüks",
    price: "45,000 ₺",
    people: "75 kişiye kadar",
    features: [
      "Kişiye özel tema süslemeleri",
      "Balon dekoru ve arka plan tasarımı",
      "Özel tasarım doğum günü pastası",
      "Profesyonel DJ",
      "Baskılı davetiye (adetli)",
      "Fotoğraf çekimi",
      "Palyaço",
      "Animasyon Ekibi"
    ],
    buttonLabel: "Rezervasyon Yap",
  },
];

const BirthdayPlans: FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-5 flex justify-center">
          <Image
            width={500}
            height={300}
            src="/cake.jpg"
            alt="Doğum günü pastası"
            className="rounded-xl shadow-lg w-full max-w-md md:max-w-lg"
          />
        </div>
        <div className="md:col-span-7">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            🎂 Kutlamalar Burada Başlar!
          </h2>
          <p className="text-gray-600 mb-8">
            Hayalini kurduğun doğum günü partisi tam karşında. Üç farklı paketle eğlenceye sen karar ver!
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {plans.map((plan, index) => (
              <div
                key={index}
                className="flex flex-col justify-between bg-white p-6 rounded-xl border border-gray-300 shadow-sm hover:shadow-md hover:-translate-y-1 transition"
              >
                <div>
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <p className="text-2xl font-bold text-rose-700">{plan.price}</p>
                  <p className="text-sm text-gray-600 mb-4">{plan.people}</p>
                  <ul className="text-sm text-gray-600 space-y-1 mb-6 min-h-[100px]">
                    {plan.features.map((feature, i) => (
                      <li key={i}>✔ {feature}</li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/rezervasyon"
                  className="mt-auto w-full bg-rose-500 text-white py-2 rounded hover:bg-rose-700 hover:scale-[1.02] transition-transform text-center"
                >
                  {plan.buttonLabel}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BirthdayPlans;
