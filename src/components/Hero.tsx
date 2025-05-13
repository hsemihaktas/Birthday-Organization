import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative bg-center bg-cover bg-no-repeat text-white text-center py-32 px-4"
      style={{ backgroundImage: "url('/birthday-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/20 z-0"></div>

      {/* İçerik */}
      <div className="relative z-10 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Doğum Günü Partisi
        </h1>
        <p className="text-lg mb-6">
          Herelama hir hiqet dos eirganizavson ve urvitēnatārte
          orgāniżasyonunuz. Sarta kārane f’leriitirde heteminigis
        </p>
        <div>
          <Link
            href="/rezervasyon"
            className="bg-rose-500 text-white px-6 py-2 rounded hover:bg-rose-700 transition"
          >
            Rezervasyon Yap
          </Link>
        </div>
      </div>
    </section>
  );
}
