import Image from "next/image";
import { FC } from "react";

const AboutSection: FC = () => {
  return (
    <section className="bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Hakkımızda</h2>
          <p className="mb-4">
            Renkli anlar, unutulmaz kutlamalar ve sevdiklerinizle dolu özel
            günler… Biz, doğum günü partilerini sadece bir organizasyon olarak
            değil, mutluluğu paylaşma anı olarak görüyoruz.
          </p>
          <p className="mb-4">
            Her yaş grubuna özel konseptlerle planladığımız partilerde;
            süslemelerden pastaya, oyun alanlarından animasyonlara kadar her
            detayı sizin için düşünüyoruz. Hayalinizdeki doğum günü kutlamasını
            gerçeğe dönüştürmek için tutkuyla çalışıyoruz.
          </p>
          <p>
            Profesyonel ekibimiz ve yaratıcı yaklaşımımızla, sadece bir etkinlik
            değil, yıllar boyunca unutulmayacak anılar yaratmayı hedefliyoruz.
          </p>
        </div>
        <Image
          width={500}
          height={300}
          src="/birthday-bg.jpg"
          alt="Doğum Günü Partisi"
          className="rounded-lg"
          priority 
        />
      </div>
    </section>
  );
};
export default AboutSection;
