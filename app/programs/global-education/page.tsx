import { CheckCircle, Phone, Mail, MapPin, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import ContentSection from "@/components/shared/ContentSection";
import { Badge } from "@/components/ui/badge";
import { Accordion } from "@/components/ui/accordion";
import ProgramAccordionItem from "@/components/global-education/ProgramAccordian";
import { globalPrograms } from "@/data/globalEducationPrograms";
import globalEducationHero from "@/assets/gep-hero.jpg";
const programsSubNav = [
  { label: "Program Finder", href: "/programs/finder" },
  { label: "Global Education Programs", href: "/programs/global-education" },
  { label: "Online Learning", href: "/programs/online-learning" },
  { label: "Faculty", href: "/programs/faculty" },
];

const GlobalEducation = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PageHero
        breadcrumb="Programs"
        title="Global Education Programs"
        backgroundImage={globalEducationHero}
      />

      <SubNavigation items={programsSubNav} />

      {/* Intro Section */}
      <ContentSection>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4">International Students Welcome</Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              Study Abroad in the U.S. with Columbia College
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Columbia College offers programs tailored for students from overseas. Whether you are looking for an exchange program, working in the U.S. as an Au Pair, or pursuing your academic and career goals, Columbia College always has a suitable course and program available for you!
            </p>
            <div className="flex flex-wrap gap-4">
              {["SEVP Certified", "I-20 Eligible", "CPT/OPT Available"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop"
              alt="International students"
              className="rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </ContentSection>

      {/* All Programs as Accordions */}
      <ContentSection variant="muted" title="Our Programs">
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-0">
            {globalPrograms.map((program) => (
              <ProgramAccordionItem key={program.id} program={program} />
            ))}
          </Accordion>
        </div>
      </ContentSection>

      {/* Application Process */}
      <ContentSection title="General Application Process">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-6">
            {[
              { step: 1, title: "Initial Inquiry", description: "Reach out to Columbia College with your interests in our Global Education Programs." },
              { step: 2, title: "Information & Evaluation", description: "We provide program details, review your background, and evaluate your eligibility." },
              { step: 3, title: "Application", description: "Once approved, you will follow the detailed application process specific to your program." },
              { step: 4, title: "Program Launch", description: "After your application is accepted, you are welcomed to Columbia College to begin your program." },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ContentSection>

      {/* Contact Section */}
      <ContentSection variant="muted" title="Contact">
        <div className="max-w-5xl mx-auto">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-foreground">Global Education Center (GEC)</h3>
              <p className="text-muted-foreground flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Address: 8081 Wolftrap Rd, Vienna, VA 22182</span>
              </p>
              <p className="text-muted-foreground flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>Telephone: +1 (703) 429-0590</span>
              </p>
              <p className="text-muted-foreground flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                <span>Homepage: <a href="https://www.ccdcj1.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.ccdcj1.com</a></span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-border bg-background">
                <p className="text-sm font-semibold text-foreground mb-2">1. J-1 Exchange Visitor</p>
                <p className="text-sm text-muted-foreground mb-1">Kelly Ahn, Professor</p>
                <a href="mailto:kellya@ccdc.edu" className="text-sm text-primary hover:underline">
                  kellya@ccdc.edu
                </a>
              </div>
              <div className="p-4 rounded-xl border border-border bg-background">
                <p className="text-sm font-semibold text-foreground mb-2">2. Professional Training Program</p>
                <p className="text-sm text-muted-foreground mb-1">Soon (Grace) Yang, GEC Director</p>
                <a href="mailto:gracey@ccdc.edu" className="text-sm text-primary hover:underline">
                  gracey@ccdc.edu
                </a>
              </div>
              <div className="p-4 rounded-xl border border-border bg-background">
                <p className="text-sm font-semibold text-foreground mb-2">3. 1+1+1 Program: Online + On-Campus + OPT</p>
                <p className="text-sm text-muted-foreground mb-1">SooBong (Paul) Kim, Global Program Director</p>
                <a href="mailto:paulk@ccdc.edu" className="text-sm text-primary hover:underline">
                  paulk@ccdc.edu
                </a>
              </div>
            </div>
          </div>
        </div>
      </ContentSection>

      <Footer />
    </div>
  );
};

export default GlobalEducation;
