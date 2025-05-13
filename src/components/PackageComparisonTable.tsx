import React from 'react';

const PackageComparisonTable: React.FC = () => {
  const data = [
    ['Masa/Sandalye Süsleme', '✔', '✔', '✔'],
    ['Balon Süslemesi', '✔', '✔', '✔'],
    ['Doğum Günü Pastası', '1 katlı', '2 katlı', 'Özel tasarım'],
    ['DJ / Müzik Yayını', 'USB/CD', 'DJ', 'Profesyonel DJ'],
    ['Online Davetiye', '✔', '✔', '✘'],
    ['Baskılı Davetiye', '✘', '✘', '✔'],
    ['Fotoğraf Çekimi', '✘', '✔', '✔'],
    ['Palyaço', '✘', '✔', '✔'],
    ['Animasyon Ekibi', '✘', '✘', '✔'],
  ];

  return (
    <section className="py-12 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-6">Paket Karşılaştırma Tablosu</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-center">Özellik</th>
              <th className="border p-2">Standart</th>
              <th className="border p-2">Premium</th>
              <th className="border p-2">Lüks</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="text-center">
                {row.map((cell, i) => (
                  <td key={i} className="border p-2">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default PackageComparisonTable;
