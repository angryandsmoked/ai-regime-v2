import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhatWeBuild } from "@/components/WhatWeBuild";
import { HowItWorks } from "@/components/HowItWorks";
import { WhoItsFor } from "@/components/WhoItsFor";
import { WhoWeWorkWith } from "@/components/WhoWeWorkWith";
import { RealWork } from "@/components/RealWork";
import { OurEdge } from "@/components/OurEdge";
import { BuildWithUs } from "@/components/BuildWithUs";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <WhatWeBuild />
      <HowItWorks />
      <WhoItsFor />
      <WhoWeWorkWith />
      <RealWork />
      <OurEdge />
      <BuildWithUs />
      <Footer />
    </div>
  );
};

export default Index;
