import BirthdayPlans from "@/components/BirthdayPlans";
import CallToAction from "@/components/CallToAction";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyUs />
      <BirthdayPlans />
      <CallToAction />
    </main>
  )
}