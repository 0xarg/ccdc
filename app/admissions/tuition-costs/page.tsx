import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/shared/PageHero";
import { SubNavigation } from "@/components/shared/SubNavigation";
import { ContentSection } from "@/components/shared/ContentSection";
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
      totalSessions: "7–8",
      perSession: "Based on course selections",
      tuitionTotal: "$27,200",
    },
    certificate: {
      totalSessions: "6",
      totalHours: "1022",
      perSession: "Based on course selections",
      tuitionTotal: "$16,770",
    },
    costs: "$400",
  },
  {
    program: "Dental Laboratory Technology",
    associateDegree: {
      totalSessions: "7–8",
      perSession: "Based on course selections",
      tuitionTotal: "$29,795",
    },
    certificate: {
      totalSessions: "6",
      totalHours: "1200",
      perSession: "Based on course selections",
      tuitionTotal: "$19,800",
    },
    costs: "$1,500",
  },
  {
    program: "Business Administration",
    associateDegree: {
      totalSessions: "7–8",
      perSession: "$2,880",
      tuitionTotal: "$22,080",
    },
    certificate: {
      totalSessions: "",
      totalHours: "",
      perSession: "",
      tuitionTotal: "",
    },
    costs: "",
  },
  {
    program: "Early Childhood Education",
    associateDegree: {
      totalSessions: "7–8",
      perSession: "$2,880",
      tuitionTotal: "$22,080",
    },
    certificate: {
      totalSessions: "",
      totalHours: "",
      perSession: "",
      tuitionTotal: "",
    },
    costs: "",
  },
  {
    program: "Information Technology",
    associateDegree: {
      totalSessions: "7–8",
      perSession: "$2,880",
      tuitionTotal: "$22,080",
    },
    certificate: {
      totalSessions: "",
      totalHours: "",
      perSession: "",
      tuitionTotal: "",
    },
    costs: "",
  },
  {
    program: "Technical & Business English",
    associateDegree: {
      totalSessions: "7–8",
      perSession: "$2,880",
      tuitionTotal: "$22,080",
    },
    certificate: {
      totalSessions: "",
      totalHours: "",
      perSession: "",
      tuitionTotal: "",
    },
    costs: "",
  },
  {
    program: "Cosmetology",
    associateDegree: {
      totalSessions: "",
      perSession: "",
      tuitionTotal: "",
    },
    certificate: {
      totalSessions: "5",
      totalHours: "1000",
      perSession: "$2,380",
      tuitionTotal: "$11,900",
    },
    costs: "$1,500",
  },
  {
    program: "Massage Therapy",
    associateDegree: {
      totalSessions: "",
      perSession: "",
      tuitionTotal: "",
    },
    certificate: {
      totalSessions: "3",
      totalHours: "600",
      perSession: "$3,400",
      tuitionTotal: "$10,200",
    },
    costs: "$330",
  },
  {
    program: "English as Second Language (ESL) – Intensive",
    associateDegree: {
      totalSessions: "",
      perSession: "",
      tuitionTotal: "",
    },
    certificate: {
      totalSessions: "6",
      totalHours: "",
      perSession: "$1,840",
      tuitionTotal: "$11,040",
    },
    costs: "",
  },
  {
    program: "Vocational English as Second Language (VESL) – Intensive",
    associateDegree: {
      totalSessions: "",
      perSession: "",
      tuitionTotal: "",
    },
    certificate: {
      totalSessions: "6",
      totalHours: "",
      perSession: "$1,840",
      tuitionTotal: "$11,040",
    },
    costs: "",
  },
  {
    program: "Vocational English as Second Language (VESL) – Part-Time",
    associateDegree: {
      totalSessions: "",
      perSession: "",
      tuitionTotal: "",
    },
    certificate: {
      totalSessions: "6",
      totalHours: "",
      perSession: "$990",
      tuitionTotal: "$5,940",
    },
    costs: "",
  },
  {
    program: "Intensive TOEFL Prep",
    associateDegree: {
      totalSessions: "",
      perSession: "",
      tuitionTotal: "",
    },
    certificate: {
      totalSessions: "1",
      totalHours: "",
      perSession: "",
      tuitionTotal: "$1,235",
    },
    costs: "",
  },
];

const otherFees = [
  { service: "Application Fee", fee: "$100", info: "First Placement Test included" },
  { service: "International Student Fee", fee: "$200", info: "" },
  { service: "Financial Aid Student Fee", fee: "$100", info: "" },
  { service: "Placement Test", fee: "$25", info: "" },
  { service: "Student ID Card", fee: "$15", info: "" },
  { service: "Parking Permit", fee: "$20 / Session", info: "" },
  { service: "Document Request", fee: "$15", info: "Transcript, Letter of Enrollment, Tuition, Statement Certificate, Verification Letter" },
  { service: "Mailing (Domestic)", fee: "$15/20", info: "Envelope, Documents" },
  { service: "Mailing (Oversea)", fee: "", info: "Charge in accordance with destination" },
  { service: "Express Service", fee: "$10 (Additional)", info: "Next business day service" },
  { service: "I-20 Extension", fee: "$50", info: "" },
  { service: "Supporting Letter", fee: "$50", info: "" },
  { service: "Graduation", fee: "$75", info: "Diploma, Cap, Gown" },
  { service: "Late Registration", fee: "$50", info: "After the last day of registration" },
  { service: "Returned Check", fee: "$35", info: "" },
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


      {/* Tuition & Additional Costs */}
      <ContentSection>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8">
          Tuition & Additional Costs
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-muted/30">
                <th className="text-left py-3 px-4 font-bold text-foreground border-b-2 border-border">Programs</th>
                <th className="text-left py-3 px-4 font-bold text-foreground border-b-2 border-border" colSpan={3}>
                  <div>Associates Degree</div>
                  <div className="text-xs font-normal text-muted-foreground">1 Session = 10 Weeks</div>
                </th>
                <th className="text-left py-3 px-4 font-bold text-foreground border-b-2 border-border" colSpan={4}>
                  <div>Certificate</div>
                  <div className="text-xs font-normal text-muted-foreground">1 Session = 10 Weeks</div>
                </th>
                <th className="text-left py-3 px-4 font-bold text-foreground border-b-2 border-border">
                  <div>+ Costs</div>
                  <div className="text-xs font-normal text-muted-foreground">Student Kit</div>
                </th>
              </tr>
              <tr className="bg-muted/20 border-b border-border">
                <td className="py-2 px-4"></td>
                <td className="py-2 px-4 text-xs text-muted-foreground font-semibold">Total<br/>Sessions</td>
                <td className="py-2 px-4 text-xs text-muted-foreground font-semibold">Per Session</td>
                <td className="py-2 px-4 text-xs text-muted-foreground font-semibold">Tuition<br/>Total</td>
                <td className="py-2 px-4 text-xs text-muted-foreground font-semibold">Total<br/>Sessions</td>
                <td className="py-2 px-4 text-xs text-muted-foreground font-semibold">Total<br/>Hours</td>
                <td className="py-2 px-4 text-xs text-muted-foreground font-semibold">Per Session</td>
                <td className="py-2 px-4 text-xs text-muted-foreground font-semibold">Tuition<br/>Total</td>
                <td className="py-2 px-4 text-xs text-muted-foreground font-semibold"></td>
              </tr>
            </thead>
            <tbody>
              {tuitionData.map((item, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted/10 transition-colors">
                  <td className="py-3 px-4 font-medium text-foreground">{item.program}</td>
                  <td className="py-3 px-4 text-right text-muted-foreground">{item.associateDegree.totalSessions}</td>
                  <td className="py-3 px-4 text-right text-muted-foreground">{item.associateDegree.perSession}</td>
                  <td className="py-3 px-4 text-right text-destructive font-semibold">{item.associateDegree.tuitionTotal}</td>
                  <td className="py-3 px-4 text-right text-muted-foreground">{item.certificate.totalSessions}</td>
                  <td className="py-3 px-4 text-right text-muted-foreground">{item.certificate.totalHours}</td>
                  <td className="py-3 px-4 text-right text-muted-foreground">{item.certificate.perSession}</td>
                  <td className="py-3 px-4 text-right text-destructive font-semibold">{item.certificate.tuitionTotal}</td>
                  <td className="py-3 px-4 text-right text-destructive font-semibold">{item.costs}</td>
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
                  <td className="py-3 px-4 text-right text-primary font-semibold">{item.fee}</td>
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
                <td className="py-3 px-4 text-foreground">Through 25%</td>
                <td className="py-3 px-4 text-right text-muted-foreground">50% of Course Cost</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 px-4 text-foreground">After 25% through 50%</td>
                <td className="py-3 px-4 text-right text-muted-foreground">25% of Course Cost</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 px-4 text-foreground">After 50%</td>
                <td className="py-3 px-4 text-right text-muted-foreground">None</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ul className="space-y-2 text-muted-foreground text-sm">
          <li>• If the school closes, cancels, or discontinues a course or program, the full amount of tuition and fees will be refunded to all enrolled students (within 45 days of the planned start date)</li>
          <li>• Refunds will be determined based on the last attendance date.</li>
          <li>• If a student fails to return to the program by the end of a temporary leave of absence, the refund amount will be determined based on the date of withdrawal or termination and will be paid within 30 days from the last day of leave of absence.</li>
          <li>• All refunds due will be paid within 30 days of the student’s last day of attendance.</li>
          <li>• Purchased books are students’ property and they are not refundable unless they are returned before classes begin.</li>
          <li>• All refunds, when due, are made without requiring a request from the student.</li>
          <li>• Federal Student Aid will be refunded according to the Federal Refund Policy found in the regulations.</li>
          <li>• </li>
          <li>• All credit refunds due to retake after registering at request from the student.</li>
          <li>• Failure: Students will be discharged according to the Institute. Refer to the full policy in the registration.</li>
          <li>•For more information on how withdrawal affects financial aid, please review our <a href="https://studentaid.gov/fafsa" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
               Policies, Rules & Regulations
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
Columbia College has always been prepared, to the greatest extent possible, to respond to hazardous events. That being said, the College has grown increasingly aware of the increased number and kind of potential emergencies and their ability to disrupt operations and jeopardize the safety of faculty, staff and students. Consequently, there is a need to build the capacity to respond to events of greater depth and breadth in their ability to disrupt or even dismantle the College’s capability to perform essential functions. The College is determined to continue to develop and maintain a program that preserves, maintains and reconstitutes its ability to function in an emergency condition.
          </p>
          
          <p>
          Emergency planning, including continuity of operations planning, is a critical function for the College. In addition, it is good business practice. The College must have the capability to continue to conduct certain operations during an emergency and to resume others rapidly and efficiently once the immediate crisis has passed. While the impact of an emergency cannot be predicted, planning for operating under such conditions can mitigate that impact on our people, our facilities and our mission.


          </p>

          <p>
The purpose of the Continuity of Operations Plan (COOP) is the rapid recovery from the effects of a man-made, technological or natural disaster. The COOP covers essential College operations, schools, departments and service areas, including contracted operations. Using an all-hazards approach, the plan ensures that regardless of the event, essential functions will continue to operate and services will continue to be provided to the extent possible to faculty, staff and students. This approach anticipates the full range of potential emergencies, from those that cause the temporary interruption of a single function to the shutdown of the entire campus or region requiring the suspension of all non-essential functions and the relocation of essential functions to an alternative site for an extended period of time.
          </p>
          <p>The mission of the College is teaching, research and public service. The COOP is based on the principle that during an emergency the mission of the College must solely be the preservation of health and life safety, the protection of property, the protection of research and the return to normal or near normal operations as quickly as is feasible. The goal of protecting research is to ensure to the greatest extent possible that nothing is lost while the activities associated with that research are suspended. The COOP establishes policy guidance and procedures to ensure the continued operation of functions deemed to be part of the fundamental mission in the event of an incident that threatens or incapacitates people and operations.

</p>
          <p>
            It is the College’s intention to ensure the continued performance of minimum essential functions on campus during a wide range of potential emergencies and to make provision for alternative facilities if needed. Ultimately, the ability to respond to and recover from emergencies affecting Columbia College’s operations depends on the training, proficiency, and health of its employees, available resources and clarity of leadership. This COOP supports employees and contractors, system users, emergency responders, local and regional emergency management agencies, and the general public during emergencies.


          </p>
        </div>

        <div className="mt-8">
          <h3 className="font-bold text-foreground mb-4">The plan:</h3>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li>• Ensures the capability to implement the COOP both with and without warning.</li>
            <li>• Includes regularly scheduled testing, training, and exercising of agency personnel, equipment, systems, processes, and procedures used to support the agency during a COOP event.
</li>
            <li>• Provides for a regular risk analysis of current alternate operating facilities.
 </li>
            <li>• Identifies and documents temporary operating procedures which enable the performance of essential functions.
 </li>
            <li>• Identifies alternate facilities for the operation of essential functions that maximize our ability to initiate, maintain, and terminate operations as needed.
</li>
            <li>• Promotes the development, maintenance, and annual review of agency COOP capabilities.
</li>
            </ul>
            <br />

            <p className="space-y-2 text-muted-foreground text-sm"> The COOP contains administrative and academic department annexes that allow them, and their respective sub-departments, to define critical assets and functions. The purpose is to assist departments in formulating how they would continue to perform essential functions and preserve critical assets during an emergency as well as to increase the level of departmental involvement in the formulation of the plan. Each department is asked to provide the following information:

</p>
<br />
            <ul className="space-y-2 text-muted-foreground text-sm">

            <li>• General responsibilities and functions
</li>
            <li>• Essential functions critical during emergency mission alterations
 </li>
            <li>• Emergency contact information
</li>
            <li>• Emergency communication plan
</li>
            <li>• Critical information assets (electronic and hard copy), including purpose, responsible person, and impact of loss
</li>
            <li>• Plan for accessing assets during an emergency, including off-site storage and alternative site access
</li>
            <li>• List of essential functions for extended maintenance, including primary, alternate, and second alternate personnel
</li>
            <li>• Protection and interim solutions for essential functions if lost
</li>
            <li>• Departmental leadership succession
</li>
            <li>• Dependencies on other College departments during normal and emergency operations
</li>
            <li>• Dependencies on external providers during normal and emergency operations, including product/service, primary/secondary providers, contact information, and departmental liaison
</li>
            <li>• Impact on the College if goods or services are unavailable for an extended period
</li>
            <li>• Mitigation strategies to lessen emergency impact Recovery steps to return to normal operations
</li>
            <li>• Method for accounting for staff near the incident site and at alternative sites
</li>
            <li>• Special considerations the department may face in an emergency
</li>
          </ul>
        </div>

        <p className="text-muted-foreground text-sm mt-6">
       Information gathered from the departmental annexes is used in the formulation of the College’s comprehensive COOP. The comprehensive COOP also provides policy and guidance to ensure the ability to restore essential functions within the recovery times established by the institution.


        </p>
      </ContentSection>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default TuitionCosts;
