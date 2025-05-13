import React from 'react';
import PackageCard from './PackageCard';

const packages = [
  {
    name: 'Standart Parti',
    tag: 'Ekonomik',
    price: '5.000 ₺',
    people: '20 kişiye kadar',
    features: [
      'Masa ve sandalye süslemesi',
      'Balon dekorasyonu',
      'Doğum günü pastası (1 katlı)',
      'Müzik yayını (USB/CD)',
      'Online Davetiye',
    ],
    extras: [
      { name: 'Fotoğraf çekimi', included: false },
      { name: 'Palyaço', included: false },
      { name: 'Animasyon Ekibi', included: false },
    ],
  },
  {
    name: 'Premium Parti',
    tag: 'Tavsiye Edilen',
    price: '9.000 ₺',
    people: '40 kişiye kadar',
    features: [
      'Tema süslemeleri',
      'Balon kemeri & giriş takı',
      'Doğum günü pastası (2 katlı)',
      'DJ Performansı',
      'Online Davetiye',
    ],
    extras: [
      { name: 'Fotoğraf çekimi', included: true },
      { name: 'Palyaço', included: true },
      { name: 'Animasyon Ekibi', included: false },
    ],
  },
  {
    name: 'Lüks Parti',
    tag: 'Premium',
    price: '15.000 ₺',
    people: '75 kişiye kadar',
    features: [
      'Kişiye özel tema tasarımı',
      'Balon dekoru ve arka plan tasarımı',
      'Özel tasarım doğum günü pastası',
      'Profesyonel DJ',
      'Baskılı davetiye (adetli)',
    ],
    extras: [
      { name: 'Fotoğraf çekimi', included: true },
      { name: 'Palyaço', included: true },
      { name: 'Animasyon Ekibi', included: true },
    ],
  },
];

const PackagesSection: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <h1 className="text-4xl font-bold text-center mb-4">Doğum Günü Paketlerimiz</h1>
      <p className="text-center text-gray-600 mb-10">
        Her yaştan doğum günü partisi için en uygun paketleri sunuyoruz. Hemen size en uygun olanı seçin!
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {packages.map((pkg, index) => (
          <PackageCard key={index} {...pkg} />
        ))}
      </div>
    </section>
  );
};

export default PackagesSection;
