"use client"
import { Phone, Mail, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/shared/PageHero";
import { ContentSection } from "@/components/shared/ContentSection";
import { AIChatbot } from "@/components/AIChatbot";
import { Button } from "@/components/ui/button";
import studentServicesHero from "@/assets/student-services-hero.jpg"
import SubNavigation from "@/components/shared/SubNavigation";
import supportServices from "@/assets/student-services-1.png"
import library from "@/assets/library.png"
import parking from "@/assets/parking.png"
import campusSafety from "@/assets/campus-safety.png"
const subNavItems = [
  { label: "Policies", href: "/student-services/policies" },
  { label: "Library", href: "https://proxy.lirn.net/ColumbiaCollege" },
  { label: "CANVAS", href: "https://ccdc.instructure.com/login/canvas" },
];
const StudentServices = () => {
  const [otherServicesOpen, setOtherServicesOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <PageHero
        breadcrumb="Home / Student Services"
        title="Student Services"
        backgroundImage={studentServicesHero}
      />
      <SubNavigation items={subNavItems} />

      <div className="section-padding">
        <div className="container-wide">
          {/* Our Comprehensive Support Services */}
          <ContentSection>
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
              <div className="flex-1 space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  Our Comprehensive Support Services
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  A wide range of services and resources are available to help you succeed academically, personally, and professionally. Our dedicated team is here to support you throughout your journey at Columbia College and beyond.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Career Services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Academic Support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Counseling Services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>International Student Services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Job Fair Information & Preparation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Tutoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Graduation Services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Student Career Information Form (SCIF)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Simulators</span>
                  </li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  We are committed to providing a supportive and enriching environment for all our students. Whether you need academic assistance, career guidance, or personal support, we are here to help. Visit our offices or contact us to learn more about how we can assist you.
                </p>
                <div className="space-y-2">
                  <a href="mailto:beauy@ccdc.edu" className="flex items-center gap-2 text-primary hover:underline">
                    <Mail className="w-4 h-4" />
                      studentservices@ccdc.edu
                  </a>
                  <a href="tel:7032060508" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                    <Phone className="w-4 h-4" />
                    (703) 206-0508
                  </a>
                </div>
              </div>
              <div className="flex-1">
                <div className="relative rounded-2xl overflow-hidden shadow-elegant-lg">
                  <img
                    src={supportServices.src}
                    alt="Student Services"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </ContentSection>

          {/* On-Campus Job Opportunities */}
          <ContentSection>
            <div className="bg-section-light rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">
                On-Campus Job Opportunities for International Students
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Columbia College is committed to helping international students find meaningful on-campus employment opportunities that complement their academic pursuits. These positions are designed to provide valuable work experience, enhance your skills, and contribute to your overall college experience.
              </p>
              <ul className="space-y-2 text-muted-foreground mb-6">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Active participation in the work-study program.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Availability of on-campus job openings.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Assistance with resume building and interview preparation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Opportunities to develop professional skills and network with faculty and staff.</span>
                </li>
              </ul>
              <div className="space-y-2 mb-6">
                <a href="mailto:beauy@ccdc.edu" className="flex items-center gap-2 text-primary hover:underline">
                  <Mail className="w-4 h-4" />
                  beauy@ccdc.edu
                </a>
                <a href="tel:7032060508" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                  <Phone className="w-4 h-4" />
                 (703) 206-0508
                </a>
              </div>
              <Button asChild className="bg-primary hover:bg-primary-dark text-white rounded-full">
                <a href="/admissions/how-to-apply?tab=On-Campus+Employment+(F-1+Student+Visa)" >
                  VISIT CAMPUS JOBS
                </a>
              </Button>
            </div>
          </ContentSection>

          {/* Library Section */}
          <ContentSection id="library-resources">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
              <div className="flex-1 order-2 lg:order-1">
                <div className="relative rounded-2xl overflow-hidden shadow-elegant-lg">
                  <img
                    src={library.src}
                    alt="Library"
                    className="w-full h-auto"
                  />
                </div>
              </div>
              <div className="flex-1 space-y-6 order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  Library
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  The library and its resources are an integral part of the academic experience at Columbia College. We offer a wide range of books, journals, databases, and digital resources to support your research and learning needs. Our library staff is dedicated to assisting you in finding the information you need to succeed.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>One-Stop Shop for all your academic needs.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Access to a vast collection of online and print resources.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Study spaces, computer labs, and Wi-Fi access.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Research assistance and workshops.</span>
                  </li>
                </ul>
                <div>
                  <p className="text-muted-foreground font-medium mb-2">Student resources for academic success:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>Online Catalog</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>Databases</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>E-books</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>Journals</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>Multimedia</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>Online Tutoring</span>
                    </li>
                  </ul>
                </div>
                <Button asChild className="bg-primary hover:bg-primary-dark text-white rounded-full">
                  <a href="https://proxy.lirn.net/ColumbiaCollege" target="_blank" rel="noopener noreferrer">
                    VISIT LIBRARY
                  </a>
                </Button>
              </div>
            </div>
          </ContentSection>

          {/* Parking Section */}
          <ContentSection>
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
              <div className="flex-1 space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  Parking
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Dedicated parking areas are available for students, faculty, and staff. Please ensure you adhere to all posted parking regulations to avoid any citations. Information regarding parking permits and fees can be found on our website.
                </p>
                  <div className="space-y-2 mb-6">
                <a href="mailto:beauy@ccdc.edu" className="flex items-center gap-2 text-primary hover:underline">
                  <Mail className="w-4 h-4" />
                  studentservices@ccdc.edu
                </a>
                <a href="tel:7032060508" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                  <Phone className="w-4 h-4" />
                 (703) 206-0508
                </a>
              </div>
              </div>
              <div className="flex-1">
                <div className="relative rounded-2xl overflow-hidden shadow-elegant-lg">
                  <img
                    src={parking.src}
                    alt="Parking"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </ContentSection>

          {/* Campus Safety & Security Report */}
          <ContentSection>
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
              <div className="flex-1 order-2 lg:order-1">
                <div className="relative rounded-2xl overflow-hidden shadow-elegant-lg">
                  <img
                    src={campusSafety.src}
                    alt="Campus Safety"
                    className="w-full h-auto"
                  />
                </div>
              </div>
              <div className="flex-1 space-y-6 order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  Campus Safety & Security Report
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Columbia College is committed to maintaining a safe and secure campus environment for all students, faculty, and staff. The Campus Safety & Security Report provides detailed information on campus safety policies, emergency procedures, and crime statistics.
                </p>
                
              </div>
            </div>
          </ContentSection>

          {/* Other Services - Accordion */}
          <ContentSection>
            <div className="border border-border rounded-2xl overflow-hidden">
              <button
                onClick={() => setOtherServicesOpen(!otherServicesOpen)}
                className="w-full flex items-center justify-between p-6 md:p-8 bg-section-light hover:bg-muted/50 transition-colors"
              >
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                  Other Services
                </h2>
                {otherServicesOpen ? (
                  <ChevronUp className="w-6 h-6 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-muted-foreground" />
                )}
              </button>
              
              {otherServicesOpen && (
                <div className="p-6 md:p-8 space-y-12">
                  {/* Transcript & Official Documents */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-serif font-bold text-foreground">
                      Transcript & Official Documents
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Columbia College provides students and graduates with access to official records and verification documents. Requests are processed through the <strong>Registrar Office</strong> and must be submitted with complete information to ensure timely processing.
                    </p>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">Available documents include:</p>
                      <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
                        <li><strong>Transcript</strong> An official record of academic coursework and grades completed at Columbia College.</li>
                        <li><strong>Letter of Enrollment Verification</strong> that you are currently enrolled as a student, including program and enrollment status details.</li>
                        <li><strong>Tuition Statement Certificate</strong> An official statement of tuition fees charged and payments made, often used for financial or tax purposes.</li>
                        <li><strong>Verification Letter</strong> General confirmation letters for enrollment, graduation, program details, or other specific information requested by employers, institutions, or agencies.</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">How to Request</p>
                      <ol className="space-y-1 text-muted-foreground list-decimal list-inside">
                        <li>Complete the <a href="/contact?topic=Document%20Request%20Form" className="text-primary hover:underline">Document Request Form</a>.</li>
                        <li>Submit the request with any required fees. Visit the <a href="/admissions/tuition-costs" className="text-primary hover:underline">Tuition &amp; Costs</a> page for more info.</li>
                        <li>Allow <strong>3–5 business days</strong> for standard processing. Expedited services may be available for an additional fee.</li>
                        <li>Documents may be picked up in person, mailed to a designated address, or emailed if permitted. Visit the <a href="/admissions/tuition-costs" className="text-primary hover:underline">Tuition &amp; Costs</a> page for mailing fees.</li>
                      </ol>
                    </div>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">Notes</p>
                      <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                        <li>Requests will not be processed if there are outstanding financial obligations to the College.</li>
                        <li>Proper identification is required when picking up documents in person.</li>
                        <li>Third-party requests must include a signed consent form from the student.</li>
                      </ul>
                    </div>
                  </div>

                  {/* Lost & Found */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-serif font-bold text-foreground">
                      Lost & Found
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      The <strong>Lost and Found</strong> department is located in the <strong>Admissions Office</strong>.
                    </p>
                    <div className="text-muted-foreground space-y-2">
                      <p><strong>🕘 Hours of Operation:</strong><br />Monday through Friday, <strong>9:00 a.m. – 5:00 p.m.</strong></p>
                      <p>Students, faculty, staff, and visitors are encouraged to inquire about <strong>lost or misplaced items</strong> during office hours.</p>
                      <p><strong>📞 Contact:</strong><br />Visit in person or call the office at <strong>(703) 206-0508.</strong></p>
                    </div>
                  </div>

                  {/* Constitution Day */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-serif font-bold text-foreground">
                      Constitution Day
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      <strong>September 17</strong> is designated as <strong>Constitution Day and Citizenship Day</strong> to commemorate the signing of the U.S. Constitution in Philadelphia on September 17, 1787.
                    </p>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">🗽 Background</p>
                      <p className="text-muted-foreground leading-relaxed">
                        The late Senator <strong>Robert C. Byrd</strong>, a former West Virginia Democrat and Congress’ unofficial Constitutional scholar, noted that American students often lack sufficient knowledge about the U.S. Constitution.
                      </p>
                      <p className="text-muted-foreground leading-relaxed mt-3">
                        In <strong>December 2004</strong>, Senator Byrd proposed an amendment — passed by both the House and the Senate — requiring educational institutions that receive federal funds to hold an <strong>educational program about the U.S. Constitution</strong> each year on September 17 (or the nearest weekday if it falls on a weekend).
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">🎓 Columbia College Observance</p>
                      <p className="text-muted-foreground leading-relaxed">
                        Columbia College holds <strong>annual events</strong> to commemorate Constitution Day and promote student awareness of the U.S. Constitution.
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">📚 Resources</p>
                      <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                        <li><a href="https://www.archives.gov/commemorative-events/constitution-day" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">National Archives</a> – Constitution Day activities and materials</li>
                        <li><a href="https://www.loc.gov/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Library of Congress</a> – Information and educational resources</li>
                        <li><a href="https://www.humanities.gov/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">National Endowment for the Humanities</a> – Additional materials and programs</li>
                      </ul>
                      <p className="text-muted-foreground mt-4">
                        These resources provide valuable information to help students and educators engage with the history and significance of the U.S. Constitution.
                      </p>
                    </div>
                  </div>

                  {/* Health Insurance */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-serif font-bold text-foreground">
                      Health Insurance
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Columbia College is excited to announce that enrollment for the Minimum Essential Health Plan through Brown & Brown is now available! Please <a href="https://www.bbrown.com/us/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">click here</a> to learn more information and enroll your insurance plan.
                    </p>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">Monthly Premiums:</p>
                      <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Student: $100.00</li>
                        <li>Student + Spouse: $290.98</li>
                        <li>Tuition Statement Certificate: $280.98</li>
                        <li>Family: $386.33</li>
                      </ul>
                    </div>
                    <div className="text-muted-foreground">
                      <p><strong>Contact:</strong></p>
                      <p>👩‍💼 Nori Thomas</p>
                      <p>📧 Email: <a href="mailto:nori.thomas@bbrown.com" className="text-primary hover:underline">nori.thomas@bbrown.com</a></p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ContentSection>
        </div>
      </div>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default StudentServices;
