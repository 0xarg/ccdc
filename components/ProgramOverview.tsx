import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";

const programLinks = [{
  label: "Certificate Programs",
  href: "/programs/finder?degreeType=Certificate"
}, {
  label: "Associate Degrees",
  href: "/programs/finder?degreeType=Associates+Degree"
}, {
  label: "Online Learning",
  href: "/programs/online-learning"
}, {
  label: "Global Education Programs",
  href: "/programs/global-education"
}, {
  label: "On-Campus Employment",
  href: "/admissions/how-to-apply?tab=On-Campus+Employment+(F-1+Student+Visa)"
}, {
  label: "Tuition & Costs",
  href: "/admissions/tuition-costs"
}, {
  label: "Financial Aid",
  href: "/admissions"
}];

export const ProgramsOverview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Video Section - Takes 3 columns */}
          <div className="lg:col-span-3">
            <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
              <iframe src="https://player.vimeo.com/video/228118020?h=6674f44a98" className="w-full h-full" frameBorder="0" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen title="Columbia College Overview" />
            </div>
          </div>

          {/* Program Links - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-1">
            {programLinks.map(link => (
              <Link key={link.label} href={link.href} className="group flex items-center gap-3 py-2 text-lg font-semibold text-foreground hover:text-primary transition-colors">
                <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Action Buttons - Full width centered */}
        <div className="flex flex-wrap gap-6 mt-8 items-center justify-center">
          <Link href="/about" className="inline-flex items-center gap-3 px-8 h-12 bg-primary text-white font-medium rounded-full hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
            Learn More
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a href="https://maps.google.com/?q=8620+Georgia+Ave+Silver+Spring+MD" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 h-12 bg-white border-2 border-foreground text-foreground font-medium rounded-full hover:bg-foreground hover:text-background transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
            <MapPin className="w-5 h-5" />
            Visit Our School
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProgramsOverview;
