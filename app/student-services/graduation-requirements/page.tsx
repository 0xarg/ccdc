"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import AIChatbot from "@/components/AIChatbot";
import ContentSection from "@/components/shared/ContentSection";
import { Button } from "@/components/ui/button";
import graduationHero from "@/assets/student-services-hero.jpg";
import studentServicesSubNavItems from "../subNavItems";

const GraduationRequirements = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        breadcrumb="Student Services"
        title="Graduation Requirements"
        backgroundImage={graduationHero}
      />
      <SubNavigation items={studentServicesSubNavItems} />

      <ContentSection>
        <div className="max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Graduation Requirements
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Complete the items below to help finalize graduation processing. For any assistance, contact Student Services.
          </p>
        </div>
      </ContentSection>

      <ContentSection>
        <div className="grid gap-8">
          <article className="bg-card border border-border rounded-2xl p-6 md:p-8 space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-primary uppercase tracking-wide">1) Student Career Information (SCI) Form</p>
              <h3 className="font-serif text-2xl font-bold text-foreground">Overview</h3>
              <p className="text-muted-foreground leading-relaxed">
                The Student Career Information (SCI) Form collects graduate employment information and is required to complete graduation processing.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">How to Access</h4>
              <p className="text-muted-foreground leading-relaxed">
                Students must submit the SCI Form before graduation processing can be finalized. For assistance, contact Student Services.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">Related Links</h4>
              <Button asChild className="rounded-full">
                <a
                  href="https://forms.office.com/r/YdzjqBRmZG?origin=lprLink"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open SCI Form
                </a>
              </Button>
            </div>
          </article>

          <article className="bg-card border border-border rounded-2xl p-6 md:p-8 space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-primary uppercase tracking-wide">2) Student Satisfaction Surveys</p>
              <h3 className="font-serif text-2xl font-bold text-foreground">Overview</h3>
              <p className="text-muted-foreground leading-relaxed">
                Student Satisfaction Surveys collect feedback to improve academic programs and student services.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">How to Access</h4>
              <p className="text-muted-foreground leading-relaxed">
                Students are encouraged to complete surveys when requested. Graduate surveys may be required for graduation processing. For assistance, contact Student Services.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">Related Links</h4>
              <Button asChild className="rounded-full">
                <a
                  href="https://forms.office.com/pages/responsepage.aspx?id=oMB8ExKtMUmSr_PcQT3fg-i2i1IEAdxIhHYKro6ZGOJUODhFNU85VVVKSTJJQjBIVEcxOFYxVFk0Vi4u&route=shorturl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Survey
                </a>
              </Button>
            </div>
          </article>
        </div>
      </ContentSection>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default GraduationRequirements;
