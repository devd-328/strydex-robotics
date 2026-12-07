import { Footer } from "@/components/Footer";
import { GaitTrace } from "@/components/GaitTrace";
import { Header } from "@/components/Header";
import { Audiences } from "@/components/sections/Audiences";
import { Clinics } from "@/components/sections/Clinics";
import { Conditions } from "@/components/sections/Conditions";
import { Founder } from "@/components/sections/Founder";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Impact } from "@/components/sections/Impact";
import { ProductTour } from "@/components/sections/ProductTour";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { Recovery } from "@/components/sections/Recovery";

export default function Home() {
  return (
    <>
      <GaitTrace />
      <Header />
      <main id="main">
        <Hero />
        <ProofStrip />
        <ProductTour />
        <HowItWorks />
        <Recovery />
        <Conditions />
        <Impact />
        <Founder />
        <Clinics />
        <Audiences />
      </main>
      <Footer />
    </>
  );
}
