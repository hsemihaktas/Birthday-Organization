import { FC } from "react";

const teamMembers = [
  {
    name: "Kişi 1",
    role: "Organizasyon Direktörü",
    description: "Organizasyon deneyimiyle doğum günü partinizin kusursuz olmasını sağlıyoruz.",
  },
  {
    name: "Kişi 2",
    role: "Organizasyon Uzmanı",
    description: "Doğum günü partinizin her detayını düşünerek, hayalinizdeki kutlamayı gerçekleştiriyoruz.",
  },
  {
    name: "Kişi 3",
    role: "Fotoğraf & Video Uzmanı",
    description: "Anılarınızı ölümsüzleştirmek için profesyonel fotoğraf ve video çekimleri yapıyoruz.",
  },
  {
    name: "Kişi 4",
    role: "Fotoğraf & Video Uzmanı",
    description: "Anılarınızı ölümsüzleştirmek için profesyonel fotoğraf ve video çekimleri yapıyoruz.",
  },
];

const TeamSection: FC = () => {
  return (
    <section className="max-w-5xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-semibold mb-6">Ekibimiz</h2>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 text-center">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="p-6 rounded-xl border border-gray-300 shadow-sm"
          >
            <h3 className="font-bold">{member.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{member.role}</p>
            <p className="text-sm">{member.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
