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
  extras: ExtraFeature[];
}

const PackageCard: React.FC<PackageCardProps> = ({ name, tag, price, people, features, extras }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200 flex flex-col">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-xl font-semibold">{name}</h2>
        <span className="text-sm text-white bg-rose-500 px-2 py-1 rounded">{tag}</span>
      </div>
      <p className="text-3xl font-bold text-rose-700 mb-2">{price}</p>
      <p className="text-sm text-gray-600 mb-4">{people}</p>
      <ul className="space-y-2 mb-4 text-sm">
        {features.map((item, i) => (
          <li key={i} className="text-green-600">✔ {item}</li>
        ))}
      </ul>
      <ul className="space-y-1 text-sm text-gray-700">
        {extras.map((extra, i) => (
          <li key={i}>
            {extra.included ? '✔' : '✘'} {extra.name}
          </li>
        ))}
      </ul>
      <button className="mt-6 bg-rose-500 hover:bg-rose-700 text-white py-2 rounded">
        Hemen Rezervasyon Yap
      </button>
    </div>
  );
};

export default PackageCard;
