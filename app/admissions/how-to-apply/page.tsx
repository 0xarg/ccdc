"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import ContentSection from "@/components/shared/ContentSection";
import QuickInfo from "@/components/QuickInfo";
import AIChatbot from "@/components/AIChatbot";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const subNavItems = [
  { label: "Tuition & Costs", href: "/admissions/tuition" },
  { label: "How to Apply", href: "/admissions/how-to-apply" },
  { label: "Financial Aid", href: "/admissions/financial-aid" },
  { label: "FAFSA & FAQ", href: "/admissions/fafsa-faq" },
];

const sidebarNav = [
  { id: "overview", label: "How to Apply for On-Ground Programs" },
  { id: "visas", label: "Visas" },
  { id: "f1-students", label: "F-1 Students" },
  { id: "f1-application", label: "F-1 Application" },
  { id: "f1-denial", label: "F-1 Application Denial" },
  { id: "f1-orientation", label: "F-1 Orientation" },
  { id: "f1-online-j1", label: "F-1 Online for J-1 Programs" },
  { id: "j1-registration", label: "J-1 Online Registration" },
  { id: "j1-denial", label: "J-1 Application Denial" },
  { id: "maintaining-visa", label: "Maintaining Visa Status" },
];

const admissionsReps = [
  {
    name: "Julie Park",
    title: "Admissions Director",
    description: "Contact for questions about the enrollment process.",
    email: "juliep@ccdc.edu",
    phone: "(703) 206-0508",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face",
    flag: null,
  },
  {
    name: "Brisilda Lekorgo",
    title: "Admissions Representative",
    description: "From Albania. Contact for questions about the enrollment process.",
    email: "brosildal@ccdc.edu",
    phone: "(240) 687-8045",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
    flag: "🇦🇱",
  },
  {
    name: "Faisal Amarkhil",
    title: "Admissions Representative",
    description: "From Afghanistan. Contact for enrollment assistance.",
    email: "faisala@ccdc.edu",
    phone: "(571) 552-2655",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    flag: "🇦🇫",
  },
  {
    name: "Nargis Azizi",
    title: "Admissions Representative",
    description: "From Afghanistan. Contact for enrollment assistance.",
    email: "nargisa@ccdc.edu",
    phone: "(703) 843-5026",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=150&h=150&fit=crop&crop=face",
    flag: "🇦🇫",
  },
  {
    name: "Andrea De Pablo",
    title: "Admissions Representative",
    description: "From Spain. Contact for enrollment assistance.",
    email: "andreap@ccdc.edu",
    phone: "(703) 202-0203",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    flag: "🇪🇸",
  },
  {
    name: "Joy Uthenphan",
    title: "Admissions Representative & DLT Program Assistant",
    description: "From Thailand. Specializes in the Dental Laboratory Technology program.",
    email: "joyu@ccdc.edu",
    phone: "(703) 943-6163",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face",
    flag: "🇹🇭",
  },
];

const HowToApply = () => {
  const [activeSection, setActiveSection] = useState("overview");

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">How to Apply for On-Ground Programs</h2>
              <p className="text-muted-foreground mb-6">An Overview</p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Step 1: Pay Fees</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Registration Fee of $150 must be paid by each new student at the time of initial enrollment.</li>
                  <li>A non-refundable International Student Services Fee of $300 is paid by international students with F-1 visas transferring into Columbia College.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Step 2: Complete & Submit Forms</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Download all relevant forms.</li>
                  <li>Submit completed forms to the Admissions department.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Step 3: Provide Transcripts / Credentials</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Official documents, transcripts, and/or credentials are required for all new and transfer students.</li>
                  <li>A Translation document is required for non-English transcripts or credentials.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Step 4: International Students</h3>
                <p className="text-muted-foreground mb-2">International students must go through additional steps. Please see the following sections:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Visas</li>
                  <li>F-1 Students</li>
                  <li>F-1 Application</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Step 5: Prior to First Day</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>All students must sign the Enrollment Agreement & attend a student orientation.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Step 6: Complete First Year</h3>
                <p className="text-muted-foreground mb-2">New students must complete certain procedures during their first year of registration.</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>All new students must sign a release form permitting the release of confidential records, unless the student qualifies for the Educational Rights and Privacy Act.</li>
                  <li>Complete required documentation for credit-granting purposes.</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "visas":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">Visas</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">J-1</h3>
                <p className="text-muted-foreground mb-4">J-1 is the exchange student visa status. To be eligible for a J-1 visa, students must be studying in the U.S. while being sponsored by an organization in the Department of State's Exchange Visitor Program.</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>To apply for a <strong>J-1 Exchange Visa</strong>, students must be sponsored by the partner organization in the student's home country.</li>
                  <li>The DS-2019 form is the document required for applying for the J-1 Exchange Visa. It is issued by the U.S. Department of State to J-1 visa students.</li>
                  <li>Information regarding a student's DS-2019 is handled by the partner organization in the student's home country.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">F-1</h3>
                <p className="text-muted-foreground mb-4">F-1 is the student visa status. To be eligible for an F-1 visa, students must be studying in the U.S. while being enrolled in an academic program.</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>To apply for an <strong>F-1 Student Visa</strong>, students must apply through a U.S. school that is certified by Student and Exchange Visitor Program (SEVP).</li>
                  <li>The I-20 form is the document required for applying for the F-1 Student Visa. It is issued by the school's International Student Office.</li>
                  <li>For information regarding a student's I-20, please contact the International Student Office.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Change of Status from J-1 to F-1</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Students on J-1 visas can change their visa status while living in the United States.</li>
                  <li>To apply for the change of status, the student must first leave the J-1 partner organization's program.</li>
                  <li>The J-1 partner organization will end the student's current program and the student will fall out of status.</li>
                  <li>The student can then apply for the new visa status through the new school.</li>
                  <li>Columbia College DC will provide an I-20 document with "change of status" indicated on the form.</li>
                  <li>An application for the F-1 Student Visa must be filed while the student is living in the United States.</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "f1-students":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">F-1 Students</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Transfer-in With I-20</h3>
                <p className="text-muted-foreground mb-4">Students currently in the United States with an F-1 visa who wish to continue studying can transfer from their current school to Columbia College DC.</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Submit a request for your SEVIS record to your previous school.</li>
                  <li>The I-20 Transfer In Form must be submitted with appropriate signatures from the previous school.</li>
                  <li>Once Columbia College DC receives the student's SEVIS record, a new I-20 can be issued.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Change of Status</h3>
                <p className="text-muted-foreground mb-4">Students may apply to Columbia College DC for a change of status while living in the U.S.</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>If you are currently living in the United States and studying as a J-1 student, you can change your visa status.</li>
                  <li>After leaving the J-1 partner organization's program, the student falls out of status.</li>
                  <li>The student can then apply for the new visa through Columbia College DC.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">On-Campus Employment</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>F-1 students are eligible for on-campus employment.</li>
                  <li>Students must not work more than <strong>20 hours per week</strong> while school is in session.</li>
                  <li>Students may work <strong>full-time during breaks</strong>, such as the summer.</li>
                  <li>Students who work more than 20 hours per week while school is in session will be in violation of their visa status.</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "f1-application":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">F-1 Application</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Applying for a New F-1 Student Visa</h3>
                <p className="text-muted-foreground mb-4">Students living outside of the United States can apply for a new F-1 Student Visa through Columbia College DC.</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Step 1: Submit Required Documents</h3>
                <p className="text-muted-foreground mb-3">The following documents must be submitted to obtain an I-20 form from Columbia College DC:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>I-20 Request Form</li>
                  <li>Copy of Passport (information page)</li>
                  <li>Bank Statement (must show a balance of at least $15,500 USD)</li>
                  <li>Sponsor Affidavit (if the bank statement is not in the student's name)</li>
                  <li>High School Diploma or equivalent (translated to English if necessary)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Step 2: Pay Fees</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Registration Fee of $150</li>
                  <li>International Student Services Fee of $300 (non-refundable)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Step 3: Receive I-20</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Once all documents and fees are received, Columbia College DC will issue an I-20 form.</li>
                  <li>The I-20 will be mailed to the student's address or picked up in person.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Step 4: Pay SEVIS Fee</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>The SEVIS Fee of $350 must be paid online at <a href="https://www.fmjfee.com" className="text-primary underline hover:text-primary-dark" target="_blank" rel="noopener noreferrer">www.fmjfee.com</a>.</li>
                  <li>Students must save the receipt as proof of payment.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Step 5: Schedule Visa Interview</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Schedule a visa interview at the nearest U.S. Embassy or Consulate.</li>
                  <li>Bring all required documents to the interview, including the I-20, passport, SEVIS fee receipt, bank statements, and acceptance letter.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Step 6: Travel to the U.S.</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Once the visa is approved, students can travel to the United States.</li>
                  <li>Students may enter the U.S. up to 30 days before the program start date indicated on the I-20.</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "f1-denial":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">F-1 Application Denial</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Visa Denial</h3>
                <p className="text-muted-foreground mb-4">If a student's visa application is denied at the Embassy:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>The student should review the denial letter to understand the reason for the denial.</li>
                  <li>Common reasons include: insufficient financial proof, ties to home country not demonstrated, or incomplete documentation.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Reapplying After Denial</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Students may reapply for a visa after a denial.</li>
                  <li>It is recommended to address the specific reason(s) for the denial before reapplying.</li>
                  <li>Additional documentation or evidence may be required.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Refund Policy for Visa Denial</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>If a student is denied a visa, they may be eligible for a partial refund.</li>
                  <li>The International Student Services Fee of $300 is <strong>non-refundable</strong>.</li>
                  <li>Tuition and other fees may be refunded upon request with proof of visa denial.</li>
                  <li>Contact the Admissions Office for more information on refunds.</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "f1-orientation":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">F-1 Orientation</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Mandatory Orientation</h3>
                <p className="text-muted-foreground mb-4">All new F-1 students must attend an International Student Orientation before classes begin.</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Orientation is typically held one week before classes begin.</li>
                  <li>Students will receive information about the orientation date and time upon arrival.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">What to Bring</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Passport</li>
                  <li>I-20 Document</li>
                  <li>I-94 Arrival/Departure Record</li>
                  <li>Visa Stamp (in passport)</li>
                  <li>Proof of U.S. Address</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Topics Covered</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Immigration regulations and maintaining F-1 status</li>
                  <li>Academic policies and expectations</li>
                  <li>Campus resources and student services</li>
                  <li>Health and safety information</li>
                  <li>Cultural adjustment tips</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "f1-online-j1":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">F-1 Online for J-1 Programs</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Overview</h3>
                <p className="text-muted-foreground mb-4">J-1 exchange students can take online courses through Columbia College DC while maintaining their J-1 visa status.</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Online courses are offered to J-1 students through partner organizations.</li>
                  <li>Students remain under the sponsorship of their J-1 partner organization.</li>
                  <li>Columbia College DC provides the online coursework.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Available Programs</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>English as a Second Language (ESL)</li>
                  <li>Business Administration</li>
                  <li>Computer Applications</li>
                  <li>Other programs may be available upon request</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">How to Enroll</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Contact your J-1 partner organization to express interest.</li>
                  <li>The partner organization will coordinate with Columbia College DC.</li>
                  <li>Once enrolled, students will receive login credentials for the online learning platform (Canvas).</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Benefits</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Flexible scheduling - study at your own pace</li>
                  <li>Access to quality U.S. education</li>
                  <li>Earn credits toward a certificate or degree</li>
                  <li>Maintain your J-1 status while studying online</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "j1-registration":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">J-1 Online Registration</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Registration Process</h3>
                <p className="text-muted-foreground mb-4">J-1 students registering for online courses must complete the following steps:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Complete the J-1 Online Registration Form (available from your partner organization)</li>
                  <li>Submit required documents to your J-1 partner organization</li>
                  <li>Partner organization will forward materials to Columbia College DC</li>
                  <li>Columbia College DC will process the registration</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Required Documents</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Completed J-1 Online Registration Form</li>
                  <li>Copy of DS-2019</li>
                  <li>Copy of Passport (information page)</li>
                  <li>Copy of Visa Stamp</li>
                  <li>Previous academic transcripts or diplomas (if applicable)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">After Registration</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Students will receive Canvas login credentials via email</li>
                  <li>Access to online courses begins on the session start date</li>
                  <li>Technical support is available for any issues with the online platform</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Payment</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Tuition and fees are handled through the J-1 partner organization</li>
                  <li>Contact your partner organization for specific payment information</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "j1-denial":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">J-1 Application Denial</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Visa Denial</h3>
                <p className="text-muted-foreground mb-4">If a J-1 visa application is denied at the U.S. Embassy or Consulate:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Contact your J-1 partner organization immediately.</li>
                  <li>Review the denial letter to understand the specific reason(s) for the denial.</li>
                  <li>Your partner organization will guide you on the next steps.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Reapplying After Denial</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Students may reapply for a J-1 visa after a denial.</li>
                  <li>Work with your partner organization to address the reason(s) for denial.</li>
                  <li>Additional documentation may be required for the new application.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Refund Policy</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Refund policies for J-1 students are handled by the partner organization.</li>
                  <li>Columbia College DC does not directly handle refunds for J-1 visa denials.</li>
                  <li>Contact your partner organization directly for information on refunds.</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "maintaining-visa":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">Maintaining Visa Status</h2>
              <p className="text-muted-foreground mb-6">As an international student, you must follow U.S. immigration regulations to maintain your legal visa status:</p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Enroll Full-Time</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Register in a full course of study at all times</li>
                  <li>F-1 visa holders must take at least <strong>12 credits per session</strong> or <strong>18 hours per week</strong></li>
                  <li>Failure to do so will result in termination of F-1 status</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Attend Classes</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Excessive absences are reported to SEVIS under USCIS rules</li>
                  <li>If you cannot attend due to illness or another valid reason, submit a doctor's note or medical appointment notice promptly</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Keep Your Passport Valid</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Your passport must remain valid for the duration of your program</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Maintain a Valid I-20</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>If your program extends beyond your current I-20 expiration date, you must apply for an extension <strong>before it expires</strong></li>
                  <li>Visit the International Students Office for the extension process</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Work Authorization</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>You may not work off-campus without <a href="#" className="text-primary underline hover:text-primary-dark">prior authorization</a> from both USCIS and the International Students Office</li>
                  <li>Unauthorized employment is a violation of your visa status</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Report Address Changes</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Update your address with both <a href="#" className="text-primary underline hover:text-primary-dark">USCIS</a> and the International Students Office <strong>within 10 days of moving</strong></li>
                  <li>Failure to report may result in penalties, including fines or jail time</li>
                </ul>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHero
        breadcrumb="Admissions & Tuition"
        title="How To Apply"
      />
      <SubNavigation items={subNavItems} />

      <main className="flex-1">
        <ContentSection>
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
            {/* Sticky Sidebar Navigation */}
            <aside className="hidden lg:block">
              <nav className="sticky top-24 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4 px-3">
                  Topics
                </p>
                {sidebarNav.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                      activeSection === item.id
                        ? "bg-primary text-primary-foreground font-medium"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </aside>

            {/* Mobile Dropdown Navigation */}
            <div className="lg:hidden mb-6">
              <select
                value={activeSection}
                onChange={(e) => setActiveSection(e.target.value)}
                className="w-full p-3 rounded-lg border border-border bg-background text-foreground"
              >
                {sidebarNav.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Content Area */}
            <div className="min-h-[60vh]">
              {renderContent()}
            </div>
          </div>
        </ContentSection>

        {/* Admissions Representatives */}
        <ContentSection variant="dark" title="Admissions Representatives">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {admissionsReps.map((rep) => (
              <Card key={rep.name} className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <img
                      src={rep.image}
                      alt={rep.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-white/30"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-white">{rep.name}</h3>
                        {rep.flag && <span className="text-lg">{rep.flag}</span>}
                      </div>
                      <p className="text-white/80 text-sm mb-1">{rep.title}</p>
                      <p className="text-white/60 text-sm mb-3">{rep.description}</p>
                      <div className="flex flex-col gap-1 text-sm">
                        <a
                          href={`mailto:${rep.email}`}
                          className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          {rep.email}
                        </a>
                        <a
                          href={`tel:${rep.phone}`}
                          className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                          {rep.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ContentSection>

        <QuickInfo />
      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default HowToApply;
