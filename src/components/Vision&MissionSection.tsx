import Image from "next/image";
import { FC } from "react";

const VisionAndMissionSection: FC = () => {
  return (
    <section className="bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 items-center text-center">
        <Image
          width={500}
          height={300}
          src="/vision&mission-bg.jpg"
          alt="Doğum Günü Partisi"
          className="rounded-lg w-full mx-auto md:mx-0"
        />
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Misyonumuz & Vizyonumuz
          </h2>
          <h3 className="font-bold">Misyonumuz</h3>
          <p className="mb-2">
            Her yaştan birey için hayalindeki doğum günü partisini gerçeğe
            dönüştürmek. Yaratıcı konseptlerle, kişiye özel dokunuşlarla ve en
            ince detaylara gösterilen özenle unutulmaz anlar tasarlamak.
          </p>
          <h3 className="font-bold">Vizyonumuz</h3>
          <p>
            Türkiye’nin dört bir yanında doğum günü denince akla gelen ilk
            organizasyon markası olmak. Her etkinlikte mutluluğu, kaliteyi ve
            özgünlüğü bir arada sunarak sektörde fark yaratmak.
          </p>
        </div>
      </div>
    </section>
  );
};
export default VisionAndMissionSection;
