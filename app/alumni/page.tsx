'use client'
import Navbar2 from "@/components/Navbar2";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/shared/PageHero";
import { ContentSection } from "@/components/shared/ContentSection";
import { AIChatbot } from "@/components/AIChatbot";
import Image, { StaticImageData } from "next/image";
import barrelBushelLogo from "@/assets/alumni/barrel-bushel.jpg";
import commonwealthLogo from "@/assets/alumni/commonwealth.jpg";
import designCuisineLogo from "@/assets/alumni/design-cuisine.jpg";
import fairfaxLogo from "@/assets/alumni/fairfax.jpg";
import hairCutteryLogo from "@/assets/alumni/hair-cuttery.jpg";
import handStoneLogo from "@/assets/alumni/hand-stone.jpg";
import infiniaDentalLogo from "@/assets/alumni/infinia-dental.jpg";
import kinderCareLogo from "@/assets/alumni/kinder-care.png";
import marriottLogo from "@/assets/alumni/marriott.jpg";
import massageEnvyLogo from "@/assets/alumni/massage-envy.jpg";
import meritSchoolLogo from "@/assets/alumni/merit-school.jpg";
import nandosLogo from "@/assets/alumni/nandos.jpg";
import protechLogo from "@/assets/alumni/protech.jpg";
import cheesecakeFactoryLogo from "@/assets/alumni/the-Cheesecake-factory  .jpg";
import PageHeroNoImage from "@/components/shared/PageHeroNoImage";

const employers = [
  { name: "Marriott", initial: "M" },
  { name: "The Cheesecake Factory", initial: "C" },
  { name: "Fairfax County", initial: "F" },
  { name: "KinderCare", initial: "K" },
  { name: "Nando's", initial: "N" },
  { name: "Hand & Stone", initial: "H" },
  { name: "ME", initial: "ME" },
  { name: "Hair Cuttery", initial: "HC" },
  { name: "Commonwealth Brewing Co", initial: "CB" },
  { name: "DC Design Cuisine", initial: "DC" },
  { name: "Sister2", initial: "S2" },
  { name: "Barrel&Bushel", initial: "BB" },
  { name: "South House", initial: "SH" },
  { name: "Tiki Thai", initial: "TT" },
  { name: "ChoSun Huatoll", initial: "CH" },
  { name: "Unident", initial: "U" },
  { name: "Protech", initial: "P" },
  { name: "Lintec", initial: "L" },
  { name: "Infinia", initial: "I" },
  { name: "Star", initial: "S" },
  { name: "Damoon", initial: "D" },
  { name: "Blue Ribbon", initial: "BR" },
  { name: "Nob School Kids", initial: "NS" },
];

const alumniLogos: { fileName: string; image: StaticImageData }[] = [
  { fileName: "barrel-bushel", image: barrelBushelLogo },
  { fileName: "commonwealth", image: commonwealthLogo },
  { fileName: "design-cuisine", image: designCuisineLogo },
  { fileName: "fairfax", image: fairfaxLogo },
  { fileName: "hair-cuttery", image: hairCutteryLogo },
  { fileName: "hand-stone", image: handStoneLogo },
  { fileName: "infinia-dental", image: infiniaDentalLogo },
  { fileName: "kinder-care", image: kinderCareLogo },
  { fileName: "marriott", image: marriottLogo },
  { fileName: "massage-envy", image: massageEnvyLogo },
  { fileName: "merit-school", image: meritSchoolLogo },
  { fileName: "nandos", image: nandosLogo },
  { fileName: "protech", image: protechLogo },
  { fileName: "the-Cheesecake-factory", image: cheesecakeFactoryLogo },
];

const normalizeForMatch = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const tokenize = (value: string) =>
  normalizeForMatch(value).split(" ").filter(Boolean);

const getLogoForEmployer = (employerName: string): StaticImageData | undefined => {
  const employerNormalized = normalizeForMatch(employerName);
  const employerTokens = new Set(tokenize(employerName));
  let bestMatch: { score: number; image: StaticImageData } | undefined;

  for (const logo of alumniLogos) {
    const logoNormalized = normalizeForMatch(logo.fileName);
    const logoTokens = tokenize(logo.fileName);

    if (
      employerNormalized === logoNormalized ||
      employerNormalized.includes(logoNormalized) ||
      logoNormalized.includes(employerNormalized)
    ) {
      return logo.image;
    }

    let overlapCount = 0;
    for (const token of logoTokens) {
      if (employerTokens.has(token)) overlapCount += 1;
    }

    if (!bestMatch || overlapCount > bestMatch.score) {
      bestMatch = { score: overlapCount, image: logo.image };
    }
  }

  return bestMatch && bestMatch.score > 0 ? bestMatch.image : undefined;
};

const employersWithLogos = employers.map((employer) => ({
  ...employer,
  logo: getLogoForEmployer(employer.name),
}));

const Alumni = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar2 />
      
      {/* <PageHero
        breadcrumb="Home / Alumni"
        title="Alumni"
        // backgroundImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80"
      /> */}
  <PageHeroNoImage
        breadcrumb="Home / Alumni"
        title="Alumni"
      />
      {/* Introduction */}
      <ContentSection disableAnimation>
        <div className="max-w-4xl">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Columbia College DC graduates are making their mark in a wide range of industries. We're proud to partner with employers who recognize the skills, dedication, and professionalism of our students. Below are just some of the companies and job titles our alumni have gone on to achieve after graduation.
          </p>
        </div>
      </ContentSection>

      {/* Employer Logos Grid */}
      <section className="py-16 bg-white">
        <div className="container-wide">
          <div 
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
          >
            {employersWithLogos.map((employer) => (
              <div
                key={employer.name}
                className="bg-background rounded-xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-border"
              >
                {employer.logo ? (
                  <div className="w-16 h-16 rounded-full bg-white border border-border flex items-center justify-center mb-3 overflow-hidden p-1">
                    <Image
                      src={employer.logo}
                      alt={`${employer.name} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-3 text-primary font-bold text-sm">
                    {employer.initial}
                  </div>
                )}
                <p className="text-xs font-medium text-muted-foreground leading-tight">
                  {employer.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alumni Testimonial 1 - Cuong Nhat Nguyen */}
      <section className="py-20 bg-muted/30">
        <div className="container-wide">
          <div 
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube-nocookie.com/embed/2Sn1r-b6Yig"
                title="Dental Laboratory Technology Graduate at Protech Dental Studio"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                Dental Laboratory Technology Graduate at Protech Dental Studio
              </h2>
              <blockquote className="text-muted-foreground leading-relaxed italic">
                "Attending the Dental Laboratory Technology program at Columbia College was one of the best decisions I ever made. The hands-on training, supportive instructors, and rigorous coursework prepared me for every challenge I would face in the field. I graduated with the skills, confidence, and connections to pursue my dream career."
              </blockquote>
              <p className="text-foreground font-medium">
                — Cuong Nhat "Henry" Nguyen, <span className="text-muted-foreground font-normal">Dental Laboratory Technology Graduate</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Alumni Testimonial 2 - Thanaphon Theerarat */}
      <section className="py-20 bg-white">
        <div className="container-wide">
          <div 
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            {/* Content */}
            <div className="space-y-6 order-2 md:order-1">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                Culinary Arts Graduate at Barrel and Bushel (Hyatt Regency Tysons Corner)
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I graduated from Columbia College last summer and now work full time at the Hyatt Regency Tysons Corner in the Barrel & Bushel kitchen. The internship I got through the College's partnership with Hyatt helped me build real skills and transition smoothly into a professional kitchen.
                </p>
                <p>
                  Columbia College gave me strong training—especially knife skills and hands-on practice—that made everything easier. If you want to become a chef, I highly recommend Columbia College.
                </p>
              </div>
              <p className="text-foreground font-medium">
                — Thanaphon Theerarat (T.T.), <span className="text-muted-foreground font-normal">Culinary Arts Graduate</span>
              </p>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl order-1 md:order-2">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube-nocookie.com/embed/TmHzf1rdf1w"
                title="Culinary Arts Graduate at Barrel and Bushel (Hyatt Regency Tysons Corner)"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default Alumni;
