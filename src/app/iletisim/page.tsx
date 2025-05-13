// src/app/iletisim/page.tsx

export default function IletisimPage() {
  return (
    <section className="min-h-screen py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-rose-600">
          İletişime Geçin
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Aklınıza takılan her şey için bize ulaşabilirsiniz.
        </p>

        <form className="grid gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Adınız"
              className="border border-gray-300 rounded px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
            <input
              type="email"
              placeholder="E-posta"
              className="border border-gray-300 rounded px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
          </div>
          <input
            type="text"
            placeholder="Konu"
            className="border border-gray-300 rounded px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
          <textarea
            placeholder="Mesajınız"
            rows={5}
            className="border border-gray-300 rounded px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-rose-400"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-rose-500 text-white font-semibold py-2 px-6 rounded hover:bg-rose-600 transition"
          >
            Gönder
          </button>
        </form>
      </div>
    </section>
  );
}
