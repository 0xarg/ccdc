import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import ContentSection from "@/components/shared/ContentSection";
import { GraduationCap, Briefcase, Users, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import AIChatbot from "@/components/AIChatbot";
import facultyHero from "@/assets/faculty-hero.jpg";
import Link from "next/link";

const programsSubNav = [
  { label: "Program Finder", href: "/programs/finder" },
  { label: "Global Education Programs", href: "/programs/global-education" },
  { label: "Online Learning", href: "/programs/online-learning" },
  { label: "Faculty", href: "/programs/faculty" },
];

const facultyQualities = [
  {
    icon: BookOpen,
    title: "Teaching & Curriculum",
    description: "Our instructors are skilled educators who create engaging, hands-on learning experiences. They develop curriculum that balances theoretical foundations with practical applications, ensuring students are well-prepared for their careers."
  },
  {
    icon: Briefcase,
    title: "Industry Experience",
    description: "Faculty members bring years of real-world professional experience to the classroom. They have worked in leading organizations, managed teams, and solved complex challenges in their respective fields."
  },
  {
    icon: Users,
    title: "Student Focus",
    description: "Our instructors are dedicated to student success. They provide personalized guidance, mentorship, and support to help each student achieve their educational and career goals."
  }
];

const departments = [
  {
    name: "Culinary Arts",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&h=300&fit=crop&crop=face",
    description: "Instructors at Columbia College's Culinary Arts program are not only culinary school graduates, but have also spent a significant portion of their professional careers in the culinary industry. They bring real-world experience in restaurants, hotels, catering companies, and food service establishments to provide students with practical, industry-relevant training."
  },
  {
    name: "Dental Laboratory Technology",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
    description: "Instructors at Columbia College's Dental Laboratory Technology program have extensive experience in the dental lab industry. They are skilled in the latest CAD/CAM technology and traditional dental lab techniques, covering crown and bridge, dentures, orthodontics, and digital dentistry."
  },
  {
    name: "Massage Therapy",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop&crop=face",
    description: "Instructors at Columbia College's Massage Therapy program bring a strong combination of clinical knowledge, hands-on experience, and a passion for teaching. They are licensed massage therapists with years of practice in various modalities including Swedish massage, deep tissue, and sports massage."
  },
  {
    name: "Cosmetology",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    description: "Instructors at Columbia College's Cosmetology program are passionate about beauty and are dedicated to helping students succeed in the industry. They are licensed cosmetologists with years of salon experience, staying current with the latest trends in hair styling, coloring, and beauty treatments."
  },
  {
    name: "Business Administration",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
    description: "The Business Administration faculty at Columbia College DC bring a combination of academic credentials and real-world business experience. Our instructors have held management positions in various industries including finance, marketing, human resources, and entrepreneurship to prepare students for success in today's competitive marketplace."
  },
  {
    name: "Information Technology",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    description: "The Information Technology instructors at Columbia College DC are IT professionals with hands-on experience in networking, cybersecurity, and systems administration. They hold industry certifications and stay current with emerging technologies to provide students with relevant, up-to-date training."
  },
  {
    name: "Early Childhood Education",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=300&h=300&fit=crop&crop=face",
    description: "Early Childhood Education faculty at Columbia College combine academic expertise with extensive classroom experience. They have worked as lead teachers, directors, and curriculum specialists in childcare centers, preschools, and Head Start programs, bringing practical experience to teacher preparation."
  },
  {
    name: "Technical & Business English",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face",
    description: "Columbia College DC's Technical and Business English instructors are highly qualified professionals with degrees in TESOL or Applied Linguistics. They have years of experience teaching adult learners in professional and academic settings, preparing students for workplace communication."
  },
  {
    name: "English as Second Language (ESL)",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    description: "Instructors in Columbia College's English as a Second Language (ESL) program are experienced teachers with backgrounds in TESOL, Applied Linguistics, or related fields. They are dedicated to helping international students succeed, teaching across multiple levels from beginner to advanced."
  },
  {
    name: "Vocational English as Second Language (VESL)",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    description: "Instructors in Columbia College's Vocational English as Second Language (VESL) program combine English language instruction with career-focused content. They prepare students for specific vocational fields while building English proficiency for workplace success."
  },
  {
    name: "Vocational English as Second Language (VESL) - Online",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face",
    description: "Online VESL instructors at Columbia College deliver the same high-quality vocational English instruction in a flexible online format. They are experienced in online teaching methodologies and educational technology, maintaining high levels of student interaction in the virtual classroom."
  }
];

const Faculty = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PageHero
        breadcrumb="Programs"
        title="Faculty"
        backgroundImage={facultyHero}
      />

      <SubNavigation items={programsSubNav} />

      {/* Expert Faculty Intro */}
      <ContentSection>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              Expert Faculty
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              At Columbia College DC, our faculty members are the cornerstone of our educational excellence. 
              They bring a unique combination of academic knowledge, professional experience, and dedication 
              to student success that sets our programs apart.
            </p>
          </div>

          {/* Faculty Qualities Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {facultyQualities.map((quality, index) => (
              <div 
                key={quality.title}
                className="text-center p-6 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <quality.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{quality.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {quality.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ContentSection>

      {/* Instructors Section */}
      <ContentSection variant="muted">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Instructors
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Meet the dedicated professionals who lead our programs and guide students toward their career goals.
          </p>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          {departments.map((dept, index) => (
            <div 
              key={dept.name}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Avatar */}
                <div className="flex-shrink-0 flex justify-center sm:justify-start">
                  <img
                    src={dept.image}
                    alt={`${dept.name} instructor`}
                    className="w-20 h-20 rounded-full object-cover border-4 border-primary/20"
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3 text-center sm:text-left">
                    {dept.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {dept.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ContentSection>

      {/* CTA Section */}
      <ContentSection>
        <div className="text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-serif text-2xl font-bold mb-4">
            Interested in Teaching at Columbia College?
          </h2>
          <p className="text-muted-foreground mb-6">
            We're always looking for passionate educators to join our team. If you have expertise in your field 
            and a commitment to student success, we'd love to hear from you.
          </p>
          <Button asChild size="lg" className="rounded-full">
            <Link href="/contact?topic=Faculty%20Careers">View Career Opportunities</Link>
          </Button>
        </div>
      </ContentSection>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default Faculty;
