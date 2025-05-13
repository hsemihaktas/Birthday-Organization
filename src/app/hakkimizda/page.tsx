import AboutSection from "../../components/AboutSection";
import WhyUs from "../../components/WhyUs";
import TeamSection from "../../components/TeamSection";
import React from "react";
import VisionAndMissionSection from "@/components/Vision&MissionSection";

const AboutPage = () => {
  return (
    <main className="bg-white text-gray-800">
      <AboutSection />
      <WhyUs />
      <VisionAndMissionSection />
      <TeamSection />

    </main>
  );
};

export default AboutPage;
