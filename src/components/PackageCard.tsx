import React from 'react';

interface ExtraFeature {
  name: string;
  included: boolean;
}

interface PackageCardProps {
  name: string;
  tag: string;
  price: string;
  people: string;
  features: string[];
}

const PackageCard: React.FC<PackageCardProps> = ({ name, tag, price, people, features }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200 flex flex-col justify-between h-full">
      {/* İçerik alanı */}
      <div className="flex flex-col flex-grow">
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold">{name}</h2>
          <span className="text-sm text-white bg-rose-500 px-2 py-1 rounded">{tag}</span>
        </div>
        <p className="text-3xl font-bold text-rose-700 mb-2">{price}</p>
        <p className="text-sm text-gray-600 mb-4">{people}</p>
        <ul className="space-y-2 text-sm mb-6">
          {features.map((item, i) => (
            <li key={i} className="text-green-600">✔ {item}</li>
          ))}
        </ul>
      </div>

      {/* Sabitlenmiş buton */}
      <button className="mt-auto bg-rose-500 hover:bg-rose-700 text-white py-2 rounded">
        Hemen Rezervasyon Yap
      </button>
    </div>
  );
};

export default PackageCard;
