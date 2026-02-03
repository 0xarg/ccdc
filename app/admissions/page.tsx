import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/shared/PageHero";
import { SubNavigation } from "@/components/shared/SubNavigation";
import { ContentSection } from "@/components/shared/ContentSection";
import { GlassCard } from "@/components/shared/GlassCard";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, PlayCircle, ArrowRight, Check, FileText } from "lucide-react";
import Link from "next/link";
import admissionsHero from "@/assets/admissions-hero.jpg";
import QuickInfo from "@/components/QuickInfo";
import AIChatbot from "@/components/AIChatbot";

const admissionsSubNav = [
  { label: "Tuition & Costs", href: "/admissions/tuition-costs" },
  { label: "How to Apply", href: "/admissions/how-to-apply" },
  { label: "Financial Aid", href: "/admissions/financial-aid" },
  { label: "FAFSA FAQ", href: "/admissions/fafsa-faq" },
];



const requirements = [
  {
    category: "Copy of Photo ID (Pick one)",
    items: ["Passport", "Driver's license", "State-issued ID"],
  },
  {
    category: "Education History (Pick one)",
    items: ["Diploma / school transcript (at least high school)", "General Equivalency Diploma (GED)", "DD-214 form"],
  },
  {
    category: "Application Fee",
    items: [],
  },
];

const applicationForms = [
  { name: "Enrollment Agreement", domestic: true, international: true, f1: true, changeStatus: true, transfer: true },
  { name: "Admission Application – Domestic", domestic: true, international: true, f1: false, changeStatus: false, transfer: false },
  { name: "Enrollment Acknowledgment – International", domestic: false, international: false, f1: true, changeStatus: true, transfer: true },
  { name: "I-20 Request", domestic: false, international: false, f1: true, changeStatus: true, transfer: true },
  { name: "Affidavit of Support", domestic: false, international: false, f1: true, changeStatus: true, transfer: true },
  { name: "Credit Card Authorization", domestic: false, international: false, f1: true, changeStatus: true, transfer: true },
  { name: "Change of Status Request", domestic: false, international: false, f1: false, changeStatus: true, transfer: false },
  { name: "Deferred Request Admission", domestic: false, international: false, f1: false, changeStatus: true, transfer: false },
  { name: "Change of Status Applicants Agreement", domestic: false, international: false, f1: false, changeStatus: true, transfer: false },
  { name: "Student Transfer Eligibility – International", domestic: false, international: false, f1: false, changeStatus: false, transfer: true },
];

const visaTypes = [
  { key: "domestic", label: "DOMESTIC", sublabel: "- U.S. Citizens\n- Permanent Residents" },
  { key: "international", label: "INTERNATIONAL", sublabel: "J-1 Exchange Visitor\n(Au Pair)" },
  { key: "f1", label: "", sublabel: "F-1 Student Visa\nF-1 Student Visa (1+1+1)\nJ-1 Exchange Visitor (Student)" },
  { key: "changeStatus", label: "", sublabel: "F-1 Student Visa\n(Change of Status)" },
  { key: "transfer", label: "", sublabel: "F-1 Student Visa\n(Transfer-In with I-20)" },
];

const Admissions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <PageHero
        breadcrumb="Admissions And Tuition"
        title="Admissions & Tuition"
        backgroundImage={admissionsHero}
      />
      
      <SubNavigation items={admissionsSubNav} />

      {/* Quick Links & Important Dates */}
      <QuickInfo/>
      {/* Requirements Table */}
      <ContentSection>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-4 px-4 font-bold text-foreground w-1/4">REQUIREMENTS</th>
                <th className="text-left py-4 px-2 font-bold text-foreground">DOMESTIC</th>
                <th className="text-left py-4 px-2 font-bold text-foreground" colSpan={4}>INTERNATIONAL</th>
              </tr>
              <tr className="border-b border-border bg-muted/30">
                <td className="py-3 px-4"></td>
                {visaTypes.map((visa, idx) => (
                  <td key={idx} className="py-3 px-2 text-xs text-muted-foreground whitespace-pre-line">
                    {visa.sublabel}
                  </td>
                ))}
              </tr>
            </thead>
            <tbody>
              {requirements.map((req, idx) => (
                <tr key={idx} className="border-b border-border">
                  <td className="py-4 px-4">
                    <p className="font-semibold text-foreground">{req.category}</p>
                    {req.items.length > 0 && (
                      <ul className="text-sm text-muted-foreground mt-1">
                        {req.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </td>
                  {visaTypes.map((_, i) => (
                    <td key={i} className="py-4 px-2 text-center">
                      <Check className="w-5 h-5 text-foreground mx-auto" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Application Forms Section */}
        <div className="mt-8">
          <h3 className="font-bold text-foreground mb-4">APPLICATION FORMS</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <tbody>
                {applicationForms.map((form, idx) => (
                  <tr key={idx} className="border-b border-border">
                    <td className="py-3 px-4 w-1/4">
                      <Link href="#" className="text-primary hover:underline font-medium">
                        {form.name}
                      </Link>
                    </td>
                    <td className="py-3 px-2 text-center">
                      {form.domestic && <Check className="w-5 h-5 text-foreground mx-auto" />}
                    </td>
                    <td className="py-3 px-2 text-center">
                      {form.international && <Check className="w-5 h-5 text-foreground mx-auto" />}
                    </td>
                    <td className="py-3 px-2 text-center">
                      {form.f1 && <Check className="w-5 h-5 text-foreground mx-auto" />}
                    </td>
                    <td className="py-3 px-2 text-center">
                      {form.changeStatus && <Check className="w-5 h-5 text-foreground mx-auto" />}
                    </td>
                    <td className="py-3 px-2 text-center">
                      {form.transfer && <Check className="w-5 h-5 text-foreground mx-auto" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ContentSection>

      {/* Policy Section */}
      <ContentSection variant="muted">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-muted-foreground leading-relaxed">
              Columbia College is committed to equal opportunity in student admissions. 
              Students who are high school graduates or the equivalent qualify for admission, 
              and can benefit from the College's programs and services. Columbia College 
              offers Associate Degree programs, certificate programs, and non-degree 
              programs, to accommodate students with different educational objectives and 
              backgrounds. Some students may not qualify for programs with more stringent 
              requirements.
            </p>
          </div>
          <div className="border-l-4 border-primary pl-6">
            <p className="font-semibold text-foreground mb-2">Non-Discrimination Policy</p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Columbia College does not discriminate based on 
              race, color, religion, national origin, sex, age, or disability. The College complies 
              with the Civil Rights Act of 1964, related executive orders 11246 and 11375, Title 
              IX of the Education Amendments Act of 1972, Sections 503 and 504 of the 
              Rehabilitation Act of 1973, Section 402 of the Vietnam Era Veteran's Readjustment 
              Assistance Act of 1974, and all Civil Rights Laws of the state of Virginia.
            </p>
          </div>
        </div>
      </ContentSection>

      {/* CTA Section */}
      <ContentSection variant="dark">
        <div className="text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Take the first step toward your future. Apply now or contact our admissions team for guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full">
              Apply Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-foreground hover:bg-white/10 rounded-full">
              Contact Admissions
            </Button>
          </div>
        </div>
      </ContentSection>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default Admissions;
