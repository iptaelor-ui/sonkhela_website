import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import WhySonkhela from "@/components/WhySonkhela";
import LoanCalculator from "@/components/LoanCalculator";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <WhySonkhela />
      <LoanCalculator />
      <Testimonials />
      <FAQ />
    </>
  );
}
