"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import AIChatbot from "@/components/AIChatbot";
import studentServicesSubNavItems from "../subNavItems";
import alumniHero from "@/assets/mou-hero.jpg";
import AlumniOutcomesContent from "@/components/alumni/AlumniOutcomesContent";

const CareerOutcomes = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        breadcrumb="Student Services"
        title="Career Outcomes"
        backgroundImage={alumniHero}
      />
      <SubNavigation items={studentServicesSubNavItems} />

      <AlumniOutcomesContent />

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default CareerOutcomes;
