import React from 'react';
import PackagesSection from '@/components/PackagesSection';
import PackageComparisonTable from '@/components/PackageComparisonTable';

const PaketlerPage: React.FC = () => {
  return (
    <main>
      <PackagesSection />
      <PackageComparisonTable />
    </main>
  );
};

export default PaketlerPage;
