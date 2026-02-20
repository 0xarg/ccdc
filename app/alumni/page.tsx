'use client'

import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
import { PageHero } from "@/components/shared/PageHero";
import alumniHero from "@/assets/mou-hero.jpg";
import { Navbar } from "@/components/Navbar";
import AlumniOutcomesContent from "@/components/alumni/AlumniOutcomesContent";

const Alumni = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PageHero
        breadcrumb="Home / Alumni"
        title="Alumni"
        backgroundImage={alumniHero}
      />

      <AlumniOutcomesContent />

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default Alumni;
