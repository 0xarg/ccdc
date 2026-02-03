'use client'
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/shared/PageHero";
import { ContentSection } from "@/components/shared/ContentSection";
import { AIChatbot } from "@/components/AIChatbot";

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

const Alumni = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <PageHero
        breadcrumb="Home / Alumni"
        title="Alumni"
        // backgroundImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80"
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
            {employers.map((employer, index) => (
              <div
                key={employer.name}
                className="bg-background rounded-xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-border"
              >
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-3 text-primary font-bold text-sm">
                  {employer.initial}
                </div>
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
            {/* Video Embed Placeholder */}
            <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-black/60 to-black/40">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <p className="text-white/80 text-sm">Meet our DLT student, Cuong Nhat Nguyen</p>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <span className="text-white/60 text-xs">Watch on</span>
                <span className="text-white text-xs font-semibold">YouTube</span>
              </div>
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

            {/* Video Embed Placeholder */}
            <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-2xl order-1 md:order-2">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/80 to-primary/60">
                <div className="text-center">
                  <div className="absolute top-4 left-4 right-4">
                    <p className="text-white/90 text-sm text-left">Alumni Video Message | Columbia College Culinary A...</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-white font-serif text-2xl">CULINARY ARTS</p>
                    <p className="text-white/80 text-lg">PROGRAM</p>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mt-6 cursor-pointer hover:scale-110 transition-transform backdrop-blur-sm">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white text-sm">T.T.'S EXPERIENCE</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <span className="text-white/60 text-xs">Watch on</span>
                        <span className="text-white text-xs font-semibold">YouTube</span>
                      </div>
                      <span className="text-white font-bold">THANAPH</span>
                    </div>
                  </div>
                </div>
              </div>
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
