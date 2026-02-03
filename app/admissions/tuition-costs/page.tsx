import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/shared/PageHero";
import { SubNavigation } from "@/components/shared/SubNavigation";
import { ContentSection } from "@/components/shared/ContentSection";
import { QuickInfo } from "@/components/QuickInfo";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { AIChatbot } from "@/components/AIChatbot";
import tuitionCostsHero from "@/assets/tuition-costs-hero.jpg";

const admissionsSubNav = [
  { label: "Tuition & Costs", href: "/admissions/tuition-costs" },
  { label: "How to Apply", href: "/admissions/how-to-apply" },
  { label: "Financial Aid", href: "/admissions/financial-aid" },
  { label: "FAFSA FAQ", href: "/admissions/fafsa-faq" },
];

const tuitionData = [
  {
    program: "Culinary Arts",
    associateDegree: {
      totalSemesters: "7–8",
      preSemesters: "varies",
      tuitionTotal: "$61,600",
      totalSemesters2: "—",
      tuitionFees: "$375",
      totalHours: "var.",
      preSemester: "—",
      tuitionTotal2: "$8,800",
      tutionTotal3: "$440",
    },
  },
  {
    program: "Dental Laboratory Technology",
    associateDegree: {
      totalSemesters: "7–8",
      preSemesters: "estimate",
      tuitionTotal: "$26,730",
      totalSemesters2: "2",
      tuitionFees: "$200",
      totalHours: "—",
      preSemester: "Internship",
      tuitionTotal2: "$18,000",
      tutionTotal3: "$1,500",
    },
  },
  {
    program: "Health Studies | PA Focus",
    associateDegree: {
      totalSemesters: "—",
      preSemesters: "varies",
      tuitionTotal: "$11,500",
      totalSemesters2: "—",
      tuitionFees: "—",
      totalHours: "—",
      preSemester: "—",
      tuitionTotal2: "—",
      tutionTotal3: "—",
    },
  },
  {
    program: "Information Technology",
    associateDegree: {
      totalSemesters: "7–8",
      preSemesters: "12,992",
      tuitionTotal: "$22,350",
      totalSemesters2: "—",
      tuitionFees: "—",
      totalHours: "—",
      preSemester: "—",
      tuitionTotal2: "—",
      tutionTotal3: "—",
    },
  },
  {
    program: "International Business English",
    associateDegree: {
      totalSemesters: "—",
      preSemesters: "varies",
      tuitionTotal: "$11,500",
      totalSemesters2: "—",
      tuitionFees: "—",
      totalHours: "—",
      preSemester: "—",
      tuitionTotal2: "—",
      tutionTotal3: "—",
    },
  },
  {
    program: "Cosmetology",
    associateDegree: {
      totalSemesters: "—",
      preSemesters: "—",
      tuitionTotal: "—",
      totalSemesters2: "2",
      tuitionFees: "$200",
      totalHours: "42,200",
      preSemester: "—",
      tuitionTotal2: "$12,100",
      tutionTotal3: "$1,200",
    },
  },
  {
    program: "Massage Therapy",
    associateDegree: {
      totalSemesters: "—",
      preSemesters: "—",
      tuitionTotal: "—",
      totalSemesters2: "—",
      tuitionFees: "varies",
      totalHours: "$1,600",
      preSemester: "—",
      tuitionTotal2: "$11,155",
      tutionTotal3: "$440",
    },
  },
  {
    program: "English as a Second Language (ESL) – Intensive",
    associateDegree: {
      totalSemesters: "—",
      preSemesters: "—",
      tuitionTotal: "—",
      totalSemesters2: "2",
      tuitionFees: "—",
      totalHours: "$1,600",
      preSemester: "—",
      tuitionTotal2: "$12,100",
      tutionTotal3: "—",
    },
  },
  {
    program: "English as a Second Language (ESL) – Part-time\nConversation ESL | Intensive",
    associateDegree: {
      totalSemesters: "—",
      preSemesters: "—",
      tuitionTotal: "—",
      totalSemesters2: "—",
      tuitionFees: "—",
      totalHours: "$7,500",
      preSemester: "—",
      tuitionTotal2: "$7,500",
      tutionTotal3: "—",
    },
  },
  {
    program: "Vocational ESL Work-based\nVocational English Beginner Program",
    associateDegree: {
      totalSemesters: "—",
      preSemesters: "—",
      tuitionTotal: "—",
      totalSemesters2: "—",
      tuitionFees: "—",
      totalHours: "short",
      preSemester: "—",
      tuitionTotal2: "$6,900",
      tutionTotal3: "—",
    },
  },
  {
    program: "Healthcare TOEFL Prep",
    associateDegree: {
      totalSemesters: "—",
      preSemesters: "—",
      tuitionTotal: "—",
      totalSemesters2: "—",
      tuitionFees: "—",
      totalHours: "—",
      preSemester: "—",
      tuitionTotal2: "—",
      tutionTotal3: "$1,150",
    },
  },
];

const otherFees = [
  { service: "Application Fee", fee: "$100", info: "Non-refundable for all students" },
  { service: "International Student Fee", fee: "$300", info: "" },
  { service: "F-1 and M-1 Student Fee", fee: "$150", info: "" },
  { service: "Placement Test", fee: "N/C", info: "" },
  { service: "Make-Up Exam", fee: "$50", info: "" },
  { service: "Parking Permit", fee: "$20 / Semester", info: "" },
  { service: "Exam with proctor", fee: "$70", info: "Student applies for deferment, distance learning, and make-up tests" },
  { service: "Sending Documents", fee: "$100+", info: "Envelope / Documents" },
  { service: "Re-activation (old)", fee: "", info: "Change to active status after 1 month off" },
  { service: "I-20 issue or", fee: "$200", info: "" },
  { service: "Supplementary Letter", fee: "$30", info: "" },
  { service: "Express Service", fee: "$50 (additional)", info: "Next business day service" },
  { service: "Graduation", fee: "$35", info: "Faculty, Cap, Tassel" },
  { service: "Late Registration", fee: "$100", info: "After the last day of registration" },
  { service: "Returned Check", fee: "$30", info: "" },
];

const TuitionCosts = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <PageHero
        breadcrumb="Admissions And Tuition /"
        title="Tuition & Costs"
        backgroundImage={tuitionCostsHero}
      />
      
      <SubNavigation items={admissionsSubNav} />

      {/* Quick Links & Important Dates */}
      <QuickInfo />

      {/* Tuition & Additional Costs */}
      <ContentSection>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8">
          Tuition & Additional Costs
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-3 px-2 font-bold text-foreground">Programs</th>
                <th className="text-left py-3 px-2 font-bold text-foreground" colSpan={3}>
                  <div>Associate Degree</div>
                  <div className="text-xs font-normal text-muted-foreground">(Credit Program)</div>
                </th>
                <th className="text-left py-3 px-2 font-bold text-foreground" colSpan={4}>
                  <div>Certificate</div>
                  <div className="text-xs font-normal text-muted-foreground">(Non-credit/CEU/non-CEU)</div>
                </th>
                <th className="text-left py-3 px-2 font-bold text-foreground">
                  <div>e-Courses</div>
                  <div className="text-xs font-normal text-muted-foreground">(Per Course)</div>
                </th>
              </tr>
              <tr className="border-b border-border bg-muted/30">
                <td className="py-2 px-2"></td>
                <td className="py-2 px-2 text-xs text-muted-foreground">Total<br/>Semesters</td>
                <td className="py-2 px-2 text-xs text-muted-foreground">Pre-Semesters<br/>Total</td>
                <td className="py-2 px-2 text-xs text-muted-foreground">Tuition<br/>Total</td>
                <td className="py-2 px-2 text-xs text-muted-foreground">Total<br/>Semesters</td>
                <td className="py-2 px-2 text-xs text-muted-foreground">Tuition<br/>Fees</td>
                <td className="py-2 px-2 text-xs text-muted-foreground">Pre-Semester<br/>Total</td>
                <td className="py-2 px-2 text-xs text-muted-foreground">Tuition<br/>Total</td>
                <td className="py-2 px-2 text-xs text-muted-foreground">Tuition<br/>Total</td>
              </tr>
            </thead>
            <tbody>
              {tuitionData.map((item, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="py-3 px-2 font-medium text-foreground whitespace-pre-line">{item.program}</td>
                  <td className="py-3 px-2 text-muted-foreground">{item.associateDegree.totalSemesters}</td>
                  <td className="py-3 px-2 text-muted-foreground">{item.associateDegree.preSemesters}</td>
                  <td className="py-3 px-2 text-primary font-semibold">{item.associateDegree.tuitionTotal}</td>
                  <td className="py-3 px-2 text-muted-foreground">{item.associateDegree.totalSemesters2}</td>
                  <td className="py-3 px-2 text-muted-foreground">{item.associateDegree.tuitionFees}</td>
                  <td className="py-3 px-2 text-muted-foreground">{item.associateDegree.preSemester}</td>
                  <td className="py-3 px-2 text-primary font-semibold">{item.associateDegree.tuitionTotal2}</td>
                  <td className="py-3 px-2 text-primary font-semibold">{item.associateDegree.tutionTotal3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>

      {/* Other Fees */}
      <ContentSection variant="muted">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8">
          Other Fees
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-3 px-4 font-bold text-foreground">Service</th>
                <th className="text-left py-3 px-4 font-bold text-foreground">Fee</th>
                <th className="text-left py-3 px-4 font-bold text-foreground">Info</th>
              </tr>
            </thead>
            <tbody>
              {otherFees.map((item, idx) => (
                <tr key={idx} className="border-b border-border">
                  <td className="py-3 px-4 text-foreground">{item.service}</td>
                  <td className="py-3 px-4 text-primary font-semibold">{item.fee}</td>
                  <td className="py-3 px-4 text-muted-foreground text-sm">{item.info}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>

      {/* Global Education Programs */}
      <ContentSection>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
          Global Education Programs
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Visit our{" "}
          <Link href="/programs/global-education" className="text-primary hover:underline font-medium">
            Global Education Programs
          </Link>
          {" "}for schedule of J-1 The Columbia and consortia global educational programs.
        </p>
      </ContentSection>

      {/* Cancellation & Return Policy */}
      <ContentSection variant="muted">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
          Cancellation & Return Policy
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          The College will return unspent application fee paid by the student within a full 60% refund within 14 days of the covered period. If the student drops out early, before the first day of 
          classes and written cancellation is provided to the Institute within three days of the signing of the contract, the student shall be entitled to a full refund of tuition charges, less the 
          amount of $100 for a non-refundable application fee.
        </p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-3 px-4 font-bold text-foreground">Proportion of Total Course Time for Withdrawal Date</th>
                <th className="text-left py-3 px-4 font-bold text-foreground">Tuition Refund</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-3 px-4 text-foreground">0% or Less</td>
                <td className="py-3 px-4 text-muted-foreground">100% of tuition Cost</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 px-4 text-foreground">After 0% through 50%</td>
                <td className="py-3 px-4 text-muted-foreground">25% of Tuition Cost</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 px-4 text-foreground">After 50%</td>
                <td className="py-3 px-4 text-muted-foreground">0</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ul className="space-y-2 text-muted-foreground text-sm">
          <li>• If the school closes, students in attendance are entitled to refund; but the extent of tuition refund to be calculated in accordance with the school's refund policy and Columbia will also 
            reimburse application fees charged.</li>
          <li>• Balance of any pre-term refund based upon administrative costs.</li>
          <li>• If payment is received from the program by means of sending or wire at the entrance, the return of payment will be taken from based on the extent of the same or sent via similar means will 
            be paid within 30 days of the request or date of return.</li>
          <li>• All instructional due at the just date of the first day of the course for the total day students.</li>
          <li>• We reserve the right to request/require a right to the last returned deadline costs only to the school is now not taught.</li>
          <li>• All credit refunds due to retake after registering at request from the student.</li>
          <li>• Failure: Students will be discharged according to the Institute. Refer to the full policy in the registration.</li>
          <li>• For more information in areas of balance of fees, funds or operations, visit{" "}
            <a href="https://studentaid.gov/fafsa" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
              https://studentaid.gov/fafsa
              <ExternalLink className="w-3 h-3" />
            </a>
          </li>
        </ul>
      </ContentSection>

      {/* Continuity of Operations Plan (COOP) */}
      <ContentSection>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
          Continuity of Operations Plan (COOP)
        </h2>
        
        <div className="prose prose-gray max-w-none text-muted-foreground leading-relaxed space-y-4">
          <p>
            Columbia College has emergency plans prepared for the present incident to respond to natural emergencies. The College faculty, the Columbia Administration are creating a campus-wide review of 
            all of the potential emergency or other planning for school-based emergency preparedness testing of time-offs and natural disasters, which include wildcat, fires and natural disasters. The college is 
            committed to the safety of all of the Faculty, Staff and Members of Staff at Columbia. The full-time positions of Emergency Management are assigned to the Office of Student Life and Vice President of 
            Academic Affairs. Part of this effort involved identifying a plan for emergency and national resources. The plan, entitled the "Continuity of Operations Plan" (COOP), provides guidance on how to 
            maintain open emergency services, such as admissions and record management, with critical student and staff support services, particularly when normal operations are disrupted. It follows 
            that the plan shall include resources for a response to a natural outbreak and disasters, and will develop a public response plan with action expected for emergency, mitigation and recovery support in 
            addressing the campus during the wider social problems right to the local impact in our society for medical and national security.
          </p>
          
          <p>
            This document is to certify and all Columbia students and the College's students on the faculty and staff within the College's mission to: educate, evaluate, The COOP serves essential College operations 
            includes student admissions and records along with internal communications, life grant for the financial aid operations (including federal and State financial aid programs), Columbia provides key support for the campus 
            infrastructure at regular to emergency management testing to maintain any changes to billing, collection, staff appointments and all operations. These are the basic elements of a structured and 
            focused on a plan to ensure the consistency of the response to critical areas of the campus through all states following the steps of a natural emergency for the actions of the college will at all times ensure safe 
            operating areas during times and outside of the normal operations at the Campus.
          </p>

          <p>
            The Institute has in Facility Standards in handling such a natural event. The COVID19 issue has received the full focus of response plans at any of the Students and faculty to help students transition 
            online as needed during the emergency (especially on campuses). The purpose of the response shall be made within 24 hours of any change in student status and student financial aid for emergency educational recovery 
            options when necessary. Columbia will support this process and when students need additional time and they have an extension of financial assistance available. The COOP would deliver to establish what immediate access to any 
            issues that have been documented and would offer full medical support to full emergency procedures for the actions in emergency in campus procedures at the National Emergency (the full area covered by the 
            campus school's plan) for up to 18 months after the initial first full-time students up until emergency has been placed. This document is in conjunction with our resources in support a strategic manner without lack of access to 
            campus student education.
          </p>
        </div>

        <div className="mt-8">
          <h3 className="font-bold text-foreground mb-4">The plan:</h3>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li>• Process for support to give emergency, the COOP shall be at each active, receiving and</li>
            <li>• Our planning will not exclude building, sharing and establishing of support to ensure the registered and quarterly requirements and resources needed to support the emergency during the COOP event.</li>
            <li>• Protection, for each to not meet required educational guidelines after each day on the first of the internal natural services.</li>
            <li>• The COOP will be used to support full resources and full actions as needed in the COOP plan;</li>
            <li>• When the faculty, the Columbia College staff are placed of operating it in the school of the request on to support facilities and maintenance systems for the actions to this 
              documentation on to family level how the Columbia shall be registered to such Students' programs with care full services for future financial or any physical plan of physical devices and devices of 
              management of the internal staff for procedures that need to satisfy full of Student support. Prevention.</li>
            <li>• General response to be not planned;</li>
            <li>• Financial line be addressed and responses:</li>
            <li>• All campus resources are full at full compliance;</li>
            <li>• Provide full information on the internal and work in emergency systems, and have the active power and impact of loss.</li>
            <li>• Plan for managing issues during an emergency. Including all the damage and where the coverage</li>
            <li>• Emergency and plans and the notice to receive the actions shall.</li>
            <li>• Facility able to resume any on emergency after the impact.</li>
            <li>• Documentation of the College's procedures during and or within the response time.</li>
            <li>• Documentation and resources for college, Faculty and emergency class. For actions including registered to full emergency-level only and such coverage; Prevention and Departmental needs</li>
            <li>• All resources and need all operations on campus during a planned response</li>
            <li>• Space, or availability of an accessible campus to all emergencies.</li>
          </ul>
        </div>

        <p className="text-muted-foreground text-sm mt-6">
          In case of a major emergency the financial aid resources should be based in CollegeAdministrators only. The campus wide information of COOP allows each of the program is up until the address 
          all student requirements. Students who have the need of any time of need, should be handled by the Institute.
        </p>
      </ContentSection>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default TuitionCosts;
