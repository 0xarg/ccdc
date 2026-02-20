"use client";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
import { PageHero } from "@/components/shared/PageHero";
import { SubNavigation } from "@/components/shared/SubNavigation";
import { ContentSection } from "@/components/shared/ContentSection";
import { GlassCard } from "@/components/shared/GlassCard";
import { PartnerGrid } from "@/components/shared/PartnerGrid";
import mouHero from "../../../assets/mou-hero.jpg";
import potomac from "../../../assets/potomac.jpg";
import strayer from "../../../assets/strayer.jpg";
import Image from "next/image";
import { mouPartners } from "@/lib/cms/content";

const aboutSubNav = [
  { label: "About", href: "/about", isAnchor: false },
  { label: "Mission & Vision", href: "/about#mission-vision", isAnchor: false },
  { label: "Welcome Letter", href: "/about#welcome-letter", isAnchor: false },
  { label: "History", href: "/about#history", isAnchor: false },
  { label: "Accreditation & Affiliations", href: "/about/accreditation", isAnchor: false },
  { label: "Memorandum of Understanding", href: "/about/mou", isAnchor: false },
];

const transferPartners = [
  { name: "University of the Potomac", logo: potomac },
  { name: "Strayer University", logo: strayer },
];

const partnerInstitutions = mouPartners.filter(
  (partner) => partner.name !== "Hyatt Regency Tysons Corner Center"
);

const MOU = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <PageHero
        breadcrumb="About"
        title="Memorandum of Understanding"
        backgroundImage={mouHero}
      />
      
      <SubNavigation items={aboutSubNav} />

      {/* Transfer Opportunities */}
      <ContentSection
        title="Transfer Opportunities for Bachelor's and Master's Degrees"
        subtitle="Columbia College students have the opportunity to continue their education and earn Bachelor's and/or Master's degrees at University of the Potomac & Strayer University."
        variant="light"
      >
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center  gap-8 mb-12">
            {/* One of image is stretched */}

            {transferPartners.map((partner) => (
                <Image key={partner.name} src={partner.logo} alt={partner.name} width={150} height={150} className={partner.name === "University of the Potomac" ? "object-cover" : "object-contain"} />
            ))}
          </div>

          <GlassCard className="text-center">
            <p className="text-muted-foreground leading-relaxed mb-6">
              This pathway is available upon successful completion of an <strong className="text-foreground">Associate Degree</strong> in <strong className="text-foreground">Business Administration</strong> or <strong className="text-foreground">Information Technology</strong> at Columbia College.
            </p>
          </GlassCard>
        </div>
      </ContentSection>

      {/* Partner Institutions */}
      <ContentSection
        title="Partner Institutions"
        subtitle="We have partnerships with over 50 universities worldwide and more than 100 industry partners."
        variant="muted"
      >
        <PartnerGrid partners={ partnerInstitutions} />
      </ContentSection>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default MOU;
