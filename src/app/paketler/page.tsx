import React from "react";
import PackagesSection from "@/components/PackagesSection";
import PackageComparisonTable from "@/components/PackageComparisonTable";
import FAQList from "@/components/FAQList";

const PaketlerPage: React.FC = () => {
  return (
    <main>
      <PackagesSection />
      <PackageComparisonTable />
      <FAQList />
    </main>
  );
};

export default PaketlerPage;
