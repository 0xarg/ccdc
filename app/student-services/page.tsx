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
                  <a href="https://www.columbiacollege.edu/career-services" className="flex items-center gap-2 text-primary hover:underline">
                    <ExternalLink className="w-4 h-4" />
                    www.columbiacollege.edu/career-services
                  </a>
                  <a href="tel:7022020030" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                    <Phone className="w-4 h-4" />
                    (702) 202-0030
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
                <a href="https://www.columbiacollege.edu/jobs" className="flex items-center gap-2 text-primary hover:underline">
                  <ExternalLink className="w-4 h-4" />
                  www.columbiacollege.edu/jobs
                </a>
                <a href="tel:7022020030" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                  <Phone className="w-4 h-4" />
                  (702) 202-0030
                </a>
              </div>
              <Button className="bg-primary hover:bg-primary-dark text-white rounded-full">
                VISIT CAMPUS JOBS
              </Button>
            </div>
          </ContentSection>

          {/* Library Section */}
          <ContentSection>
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
                <Button className="bg-primary hover:bg-primary-dark text-white rounded-full">
                  VISIT LIBRARY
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
                <div className="space-y-2">
                  <a href="https://www.columbiacollege.edu/parking" className="flex items-center gap-2 text-primary hover:underline">
                    <ExternalLink className="w-4 h-4" />
                    www.columbiacollege.edu/parking
                  </a>
                  <a href="tel:7022020030" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                    <Phone className="w-4 h-4" />
                    (702) 202-0030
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
                <a href="https://www.columbiacollege.edu/safety" className="flex items-center gap-2 text-primary hover:underline">
                  <ExternalLink className="w-4 h-4" />
                  www.columbiacollege.edu/safety
                </a>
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
                      Columbia College provides official records and graduation documents to current and former students. To request official records, please submit a request to the Registrar Office. Documents will be submitted with a processing fee.
                    </p>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">Available documents include:</p>
                      <ul className="space-y-1 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Transcript of Records</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Letter of Enrollment Verification for visa, loan, or employment.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Tuition Statement/Certificate of Fees, for those charged and payments made.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Medical/Dental/Other Confirmation letters for enrollment, program, or other specific employment status or exigencies.</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">How to Request:</p>
                      <ol className="space-y-1 text-muted-foreground list-decimal list-inside">
                        <li>Complete the <a href="#" className="text-primary hover:underline">Student Request Form</a></li>
                        <li>Submit the form to the Registrar Office.</li>
                        <li>A J-1/F-1/SEVIS visa student may be able to use this form for additional J-1/F-1/SEVIS visa related documents.</li>
                        <li>Documents may be picked up at the Registrar Office or mailed to your home address.</li>
                      </ol>
                    </div>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">Note:</p>
                      <ul className="space-y-1 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Requests will be processed if there are no outstanding financial obligations to the college.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Transcript of Records required when picking up any official document.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Third-party requests require a signed consent form from the student.</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Lost & Found */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-serif font-bold text-foreground">
                      Lost & Found
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      The Lost & Found is located at the Registrar Office, handling lost and found items on campus.
                    </p>
                    <div className="text-muted-foreground">
                      <p className="font-medium">Office of the Registrar</p>
                      <p>900 E. Karen Ave, Suite 200</p>
                      <p>Las Vegas, NV 89109</p>
                      <p>Monday – Friday, 8:00 am – 5:00 pm</p>
                    </div>
                    <div className="space-y-2">
                      <a href="mailto:registrar@ccdc.edu" className="flex items-center gap-2 text-primary hover:underline">
                        <Mail className="w-4 h-4" />
                        registrar@ccdc.edu
                      </a>
                      <a href="tel:7022020030" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                        <Phone className="w-4 h-4" />
                        (702) 202-0030
                      </a>
                    </div>
                  </div>

                  {/* Constitution Day */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-serif font-bold text-foreground">
                      Constitution Day
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      September 17th designated as Constitution Day and Citizenship Day to commemorate the signing of the U.S. Constitution in Philadelphia on September 17, 1787.
                    </p>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">Background</p>
                      <p className="text-muted-foreground leading-relaxed">
                        The U.S. Constitution is the supreme law of the United States. It is the oldest written national constitution in continuous use and the longest, surviving document of its kind. It was drafted by delegates to the Constitutional Convention in Philadelphia during the summer of 1787. The U.S. Constitution was ratified by the required number of states on June 21, 1788. The U.S. Constitution went into effect on March 4, 1789.
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">Columbia College Observance</p>
                      <p className="text-muted-foreground leading-relaxed">
                        Columbia College celebrates Constitution Day by providing information to students about the U.S. Constitution, its history, and its significance.
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">Resources</p>
                      <ul className="space-y-1 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>National Archives - Constitution Day and Citizenship Day</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Library of Congress - Information on the U.S. Constitution</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>National Archives - Bill of Rights</span>
                        </li>
                      </ul>
                      <p className="text-muted-foreground mt-4">
                        These resources provide valuable information to help students and faculty engage with the history and significance of the U.S. Constitution.
                      </p>
                    </div>
                  </div>

                  {/* Health Insurance */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-serif font-bold text-foreground">
                      Health Insurance
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Columbia College requires all students to have health insurance that is valid for the duration of their studies. Students can enroll in the college's health insurance plan or provide proof of comparable coverage.
                    </p>
                    <div>
                      <p className="text-muted-foreground font-medium mb-2">Monthly Breakdown</p>
                      <ul className="space-y-1 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Students: $100.00</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Dependents: $50.00</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Faculty: $75.00</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>Staff: $75.00</span>
                        </li>
                      </ul>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Columbia College does not provide on-campus housing. We encourage students to make their own arrangements for off-campus housing.
                    </p>
                    <div className="space-y-2">
                      <a href="https://www.columbiacollege.edu/housing" className="flex items-center gap-2 text-primary hover:underline">
                        <ExternalLink className="w-4 h-4" />
                        www.columbiacollege.edu/housing
                      </a>
                      <a href="tel:7022020030" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                        <Phone className="w-4 h-4" />
                        (702) 202-0030
                      </a>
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
