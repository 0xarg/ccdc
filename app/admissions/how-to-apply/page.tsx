import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import ContentSection from "@/components/shared/ContentSection";
import AIChatbot from "@/components/AIChatbot";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone } from "lucide-react";
import julie from "@/assets/julie-park.jpg";
import brisilda from "@/assets/brisilda-lekorgo.jpg";
import faisal from "@/assets/faisal-amarkhil.jpg";
import nargis from "@/assets/nargis-azizi.jpg";
import andrea from "@/assets/andrea-de-pablo.jpg";
import joy from "@/assets/joy-uthenphan.jpg";
import howToApplyHero from "@/assets/how-to-apply-hero.jpg";

const subNavItems = [
  { label: "Tuition & Costs", href: "/admissions/tuition-costs" },
  { label: "How to Apply", href: "/admissions/how-to-apply" },
  { label: "Financial Aid", href: "/admissions/financial-aid" },
  { label: "FAFSA & FAQ", href: "/admissions/fafsa-faq" },
];

const admissionsReps = [
  {
    name: "Julie Park",
    title: "Admissions Director",
    description: "Contact for questions about the enrollment process.",
    email: "juliep@ccdc.edu",
    phone: "(703) 206-0508",
    image: julie,
    flag: null,
  },
  {
    name: "Brisilda Lekorgo",
    title: "Admissions Representative",
    description: "From Albania. Contact for questions about the enrollment process.",
    email: "brosildal@ccdc.edu",
    phone: "(240) 687-8045",
    image: brisilda,
    flag: "🇦🇱",
  },
  {
    name: "Faisal Amarkhil",
    title: "Admissions Representative",
    description: "From Afghanistan. Contact for enrollment assistance.",
    email: "faisala@ccdc.edu",
    phone: "(571) 552-2655",
    image: faisal,
    flag: "🇦🇫",
  },
  {
    name: "Nargis Azizi",
    title: "Admissions Representative",
    description: "From Afghanistan. Contact for enrollment assistance.",
    email: "nargisa@ccdc.edu",
    phone: "(703) 843-5026",
    image: nargis,
    flag: "🇦🇫",
  },
  {
    name: "Andrea De Pablo",
    title: "Admissions Representative",
    description: "From Spain. Contact for enrollment assistance.",
    email: "andreap@ccdc.edu",
    phone: "(703) 202-0203",
    image: andrea,
    flag: "🇪🇸",
  },
  {
    name: "Joy Uthenphan",
    title: "Admissions Representative & DLT Program Assistant",
    description: "From Thailand. Specializes in the Dental Laboratory Technology program.",
    email: "joyu@ccdc.edu",
    phone: "(703) 943-6163",
    image: joy,
    flag: "🇹🇭",
  },
];

const HowToApply = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHero
        breadcrumb="Admissions & Tuition"
        title="How To Apply"
        backgroundImage={howToApplyHero}
      />
      <SubNavigation items={subNavItems} />

      <main className="flex-1">
        <ContentSection>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="w-full flex-wrap h-auto gap-2 bg-transparent p-0 mb-8">
              <TabsTrigger 
                value="overview" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Domestic (U.S. Citizens & Permanent Residents)
              </TabsTrigger>
              <TabsTrigger 
                value="veterans" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Veterans
              </TabsTrigger>
              <TabsTrigger 
                value="f1-students-visa" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                F-1 Student Visa         
                </TabsTrigger>
              <TabsTrigger 
                value="f1-transfer-in" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
F-1 Student Visa (Transfer-In with I-20)              </TabsTrigger>
              <TabsTrigger 
                value="f1-change-of-status" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
               F-1 Student Visa (Change of Status)
              </TabsTrigger>
              <TabsTrigger 
                value="f1-orientation" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
               F-1 Student Visa (1+1+1 Program)
              </TabsTrigger>
              <TabsTrigger 
                value="j1-online" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                J-1 Exchange Visitor (College/University Student)
              </TabsTrigger>
              <TabsTrigger 
                value="j1-registration" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
               J-1 Exchange Visitor (Professor / Research Scholar)
              </TabsTrigger>
              <TabsTrigger 
                value="j1-student-intern" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
               J-1 Exchange Visitor (Student Intern)
              </TabsTrigger>
              <TabsTrigger 
                value="j1-au-pair" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
               J-1 Exchange Visitor (Au Pair)
              </TabsTrigger>
              <TabsTrigger 
                value="on-campus-employment" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
               On-Campus Employment (F-1 Student Visa)
              </TabsTrigger>
              <TabsTrigger 
                value="maintaining-visa" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
               Maintaining Visa Status
              </TabsTrigger>
             
            </TabsList>

            {/* Domestic (U.S. Citizens & Permanent Residents) */}
            <TabsContent value="overview" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Domestic (U.S. Citizens & Permanent Residents)</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 1: Application</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Submit required documents at <a href="/admissions/application-for-admission" className="text-primary underline">Application for Admission</a> and <a href="/admissions/student-enrollment-agreement" className="text-primary underline">Student Enrollment Agreement</a></li>
                      <li>Submit a high school diploma or proof of graduation from a high school or the equivalent certified by the State Department of Education
</li>
                       <li>Copy of passport or permanent resident card (if you are a veteran, please submit a copy of your military ID)</li>
                        <li>Pay application fee</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 2: Placement Test</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>If you need to take a placement test, you should take the CaMLA (Cambridge Michigan Language Assessments) test. You will receive information from our Admissions staff regarding how to complete the CaMLA test.</li>
                     
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 3: Pay Tuition & Fees</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Make payments in person or online by wire. Find out more about our tuition.</li>
                      <li>If you study at the main campus, purchase a parking tag if needed.</li>
                      <li>Purchase or rent your books from the bookstore.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Financial Assistance</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Apply for <a href="/admissions/financial-aid" className="text-primary underline">Financial Aid</a>
</li>
                      <li>If you are looking for Veteran Education Benefits, scroll down to  <span className="font-bold">Veterans</span> section
</li>
                      <li>If you are an <span className="font-bold">Au pair</span>, please scroll down to section <span className="font-bold">J-1 Exchange Visitor (Au Pair)</span> for more information.
</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 4: Attend Orientation</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>You will be notified the time of location of the new student orientation. Please make sure to modify your schedule to be able to attend the orientation.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 5: Register for Classes</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Meet CCDC academic advisors and register for classes
</li>
                        <li>Attend Class!</li>
                    </ul>
                  </div>

                  
                </div>
              </div>
            </TabsContent>

            {/* Veterans */}
            <TabsContent value="veterans" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Veterans</h2>
                  <p className="text-muted-foreground mb-6">We are honored to serve you at Columbia College. This institution is approved to offer GI Bill®* educational benefits by the Virginia State Approving Agency.</p>
                  <p className="text-muted-foreground mb-6">There are multiple GI Bill® benefits available depending on your service dates, veteran status, and other factors. Below is a guide to help you through the application process.</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">📚 Steps for Your Education</h3>
                    <p className="text-muted-foreground mb-4">The Post 9/11 GI Bill®* is an education benefit provided to individuals who served on active duty on or after September 11, 2001. In many cases, the dependents of an active-duty official can also receive benefits. These benefits are determined by certain criteria: the length of your qualifying active duty, the location of the college campus, how you've taken your courses and your "rate of pursuit" in college. Qualifying students can receive up to 100% tuition reimbursement.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Required Documents for GI Bill®</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>F-G (Financial Guarantee) Letter</li>
                      <li>Copy of Military ID</li>
                      <li>High School Diploma or waiver form</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Applications for Benefits</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>VA students can apply online: <a href="https://www.va.gov/education/how-to-apply/" className="text-primary underline" target="_blank" rel="noopener noreferrer">Apply for Benefits</a></li>
                      <li>If you cannot apply online, call <span className="font-bold">1-888-442-4551</span> to request a mailed application.</li>
                      <li>All VA students must file an application when they first start school:
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                          <li><span className="font-bold">New students (never received benefits):</span>
                            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                              <li>Veterans: VA Form 22-1990</li>
                              <li>Dependents: VA Form 22-5490</li>
                              <li>Transfer of Entitlement (ToE) students: VA Form 22-1990e</li>
                            </ul>
                          </li>
                          <li><span className="font-bold">Previously received benefits:</span>
                            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                              <li>Veterans & ToE: VA Form 22-1995</li>
                              <li>Dependents: VA Form 22-5495</li>
                            </ul>
                          </li>
                          <li>Applying for CH 33 in lieu of or relinquishing another benefit: VA Form 22-1990</li>
                        </ul>
                      </li>
                      <li>Active-duty service members who are eligible for Chapter 33 benefits and have exhausted Tuition Assistance (TA) may request certification to use VA benefits by notifying Columbia College's School Certifying Official before enrolling.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4"><span className="font-bold">Please note:</span> It may take up to 12 weeks for the VA to process an application. Applicants typically receive a certificate of eligibility by mail, which must be submitted to the Admissions Office/Financial Aid to receive benefits.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">🏦 Change of Address & Direct Deposit</h3>
                    <p className="text-muted-foreground mb-4">Keep your address and direct deposit information current.</p>
                    <p className="text-muted-foreground mb-4">Chapters 30, 1606 & 1607 students can use the WAVE system (after logging in to the Main Menu).</p>
                    <p className="text-muted-foreground mb-4">To start or change direct deposit (Chapters 30, 33, 35, 1606, 1607), have the following ready:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Account number</li>
                      <li>9-digit bank routing number</li>
                      <li>Account type (checking/savings)</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">Even with direct deposit, keep your mailing address updated, as official correspondence is sent to your address.</p>
                    <p className="text-muted-foreground mt-4">Students not on WAVE can call <span className="font-bold">1-877-838-2778</span> to manage direct deposit.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">🌐 eBenefits</h3>
                    <p className="text-muted-foreground mb-4">Students are encouraged to register for eBenefits to:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>View up-to-date educational entitlement</li>
                      <li>Update direct deposit and personal info</li>
                      <li>Download VA letters and documents</li>
                      <li>Check payment status (education & disability)</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">Students may register for either a Basic or Premium eBenefits account. To register, they must be enrolled in the Defense Enrollment Eligibility Reporting System (DEERS).</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Monthly Enrollment Verification</h3>
                    <p className="text-muted-foreground mb-4">Students using Chapter 30, 1606, or 1607 benefits must complete a monthly enrollment verification using either:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>WAVE (Web Automated Verification of Enrollment), or</li>
                      <li>IVR (Interactive Voice Response).</li>
                    </ul>
                    <p className="text-muted-foreground mt-4"><span className="font-bold">Note:</span> Chapter 33 and Chapter 35 students are generally not required to verify monthly. The exception is Chapter 35 NCD students, who receive a monthly paper verification (VA Form 22-8979).</p>
                    
                    <div className="mt-6">
                      <h4 className="text-lg font-semibold mb-3">WAVE (preferred method)</h4>
                      <p className="text-muted-foreground mb-4">WAVE allows students to verify enrollment online and offers additional features not available via IVR. Students can access WAVE at: <a href="https://www.va.gov/education/verify-school-enrollment/" className="text-primary underline" target="_blank" rel="noopener noreferrer">https://www.va.gov/education/verify-school-enrollment/</a></p>
                      <p className="text-muted-foreground mb-4">To use WAVE, students must be:</p>
                      <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Enrolled in an approved educational program, and</li>
                        <li>Currently awarded benefits.</li>
                      </ul>
                      <p className="text-muted-foreground mt-4">Through WAVE, students can:</p>
                      <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Verify there has been no change to enrollment</li>
                        <li>Report an enrollment change</li>
                        <li>Update mailing address</li>
                        <li>Set up or change direct deposit information</li>
                        <li>View enrollment dates and monthly benefit amount</li>
                        <li>Check remaining entitlement</li>
                        <li>Sign up for a monthly email reminder</li>
                      </ul>
                    </div>

                    <div className="mt-6">
                      <h4 className="text-lg font-semibold mb-3">IVR (phone-in option)</h4>
                      <p className="text-muted-foreground mb-4">Students may verify enrollment by phone at <span className="font-bold">1-877-823-2378</span>, as long as no changes were made to their enrollment in the previous month.</p>
                      <p className="text-muted-foreground">If changes did occur, students must contact their VA Certifying Official. Payments may be delayed until the change is processed.</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Comparison of Education Programs</h3>
                    <p className="text-muted-foreground mb-4">A full comparison is available on the <a href="https://www.benefits.va.gov/gibill/" className="text-primary underline" target="_blank" rel="noopener noreferrer">GI Bill® Website</a>.</p>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-3 text-left">Program</th>
                            <th className="border border-border p-3 text-left">Eligibility</th>
                            <th className="border border-border p-3 text-left">Benefits for In-Service Students</th>
                            <th className="border border-border p-3 text-left">Entitlement</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-border p-3">CH 33</td>
                            <td className="border border-border p-3">Service members with 90+ aggregate days of active duty after 9/10/01.</td>
                            <td className="border border-border p-3">Eligible after completing 90 days of aggregate service.</td>
                            <td className="border border-border p-3">36 months. May extend to end of term if expires during term. (If there's a kicker, the kicker doesn't extend.)</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">CH 30</td>
                            <td className="border border-border p-3">2 years active duty, 3 years active duty, or 2 years active duty plus 4 years reserves.</td>
                            <td className="border border-border p-3">Payable after 2 years continuous active duty.</td>
                            <td className="border border-border p-3">36 months. May extend to end of term if expires during term. (If there's a kicker, the kicker doesn't extend.)</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">CH 35</td>
                            <td className="border border-border p-3">Veteran's death or permanent and total disability result of service.</td>
                            <td className="border border-border p-3">No.</td>
                            <td className="border border-border p-3">45 months. No extensions. (Except for child in special restorative training)</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">CH 1606</td>
                            <td className="border border-border p-3">Completion of initial active duty for training. Must be active reservist with 6-year obligation.</td>
                            <td className="border border-border p-3">Yes.</td>
                            <td className="border border-border p-3">36 months. No extensions.</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">CH 1607</td>
                            <td className="border border-border p-3">90 days or more active duty support of contingency operation or fulltime National Guard duty responding to national emergency</td>
                            <td className="border border-border p-3">Yes.</td>
                            <td className="border border-border p-3">36 months. No extensions.</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                      <p><span className="font-bold">Note:</span></p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Eligibility criteria are complex. The following statements are general snippets about eligibility criteria. Students should file an application so the Regional Processing Office can determine if they are eligible and the conditions of their eligibility.</li>
                        <li>Refer to the specific benefit for detailed information.</li>
                        <li>48 months maximum under two or more programs.</li>
                      </ul>
                    </div>

                    <p className="text-muted-foreground mt-4 text-sm">GI Bill® is a registered trademark of the U.S. Department of Veterans Affairs (VA). For more information, please visit: <a href="https://www.benefits.va.gov/gibill/" className="text-primary underline" target="_blank" rel="noopener noreferrer">https://www.benefits.va.gov/gibill/</a></p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Helpful Links & Resources</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li><a href="https://www.va.gov/education/how-to-apply/" className="text-primary underline" target="_blank" rel="noopener noreferrer">VA Application System</a></li>
                      <li><a href="https://www.va.gov/find-locations/" className="text-primary underline" target="_blank" rel="noopener noreferrer">VA Facility & Location Finder</a></li>
                      <li>Virginia Department of Veterans Services<br />James Monroe Building, 101 North 14th Street, 17th Floor,<br />Richmond, VA 23219<br />📞 Phone: +1 (804) 786-0286<br />📧 Email: <a href="mailto:info@DVS.virginia.gov" className="text-primary underline">info@DVS.virginia.gov</a></li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">College Contact:</h3>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="font-semibold">👩💼 Sung Kim, School Certifying Official (SCO)</p>
                      <p className="text-muted-foreground mt-2">8620 Westwood Center Drive<br />Vienna, VA 22182</p>
                      <p className="text-muted-foreground mt-2">📞 Phone: +1 (703) 206-0508<br />📧 Email: <a href="mailto:sungk@ccdc.edu" className="text-primary underline">sungk@ccdc.edu</a></p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* F-1 Student Visa */}
            <TabsContent value="f1-students-visa" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">F-1 Student Visa</h2>
                  <p className="text-muted-foreground mb-4">If you live outside the United States and wish to obtain a student visa (F-1), you must request an I-20 form. Follow the steps below to apply to Columbia College and request your I-20.</p>
                  <p className="text-muted-foreground mb-4">If you are unfamiliar with the student visa and I-20 form, click them to learn more.</p>
                  <p className="text-muted-foreground mb-4"><span className="font-bold">Note:</span> This process applies to students applying for a new I-20 from outside the U.S.</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 1: Application</h3>
                    <p className="text-muted-foreground mb-3">Download, complete, print, and sign:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>International Application for Admission</li>
                      <li>Student Enrollment Agreement</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 2: Request I-20</h3>
                    <p className="text-muted-foreground mb-3">Download, complete, print, and sign:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>I-20 Request Form</li>
                      <li>International Student Enrollment Acknowledgement</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 3: Bank Statement</h3>
                    <p className="text-muted-foreground mb-3">All new F-1 international students must show proof of guaranteed funds for their first year of study.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Provide a bank statement dated within six months of the program start date.</li>
                      <li>Ending balance must be over $30,000 for enrollment in an associate degree program.</li>
                      <li>If you have a sponsor: Download and complete the Affidavit of Support, signed by your sponsor.</li>
                      <li>If applying with dependents (F-2 visas), show an additional $5,000 per dependent in your bank balance.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 4: Proof of High School Completion</h3>
                    <p className="text-muted-foreground mb-3">Provide proof of completing a U.S. high school education or its equivalent.</p>
                    <p className="text-muted-foreground mb-3">Acceptable forms include:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Copy of your high school or secondary school diploma, OR</li>
                      <li>Copy of your college or university transcript</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 5: Passport</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Provide a valid copy of your passport</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 6: Application Fees</h3>
                    <p className="text-muted-foreground mb-3">International applicants must submit:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Application fee: $100 (non-refundable)</li>
                      <li>Tuition deposit: $150 (non-refundable)</li>
                      <li>Mailing fee: minimum $80 (non-refundable, varies by location)</li>
                    </ul>
                    <p className="text-muted-foreground mt-3 mb-2 font-semibold">Payment Options:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Credit Card: Submit the Credit Card Authorization Form (includes a $60 foreign transaction fee)</li>
                      <li>Wire Transfer</li>
                    </ul>
                    <div className="bg-muted p-4 rounded-lg mt-4">
                      <p className="text-muted-foreground mb-2 font-semibold">Submit all forms and documents to:</p>
                      <p className="text-muted-foreground">International Student Admissions Office<br />8620 Westwood Center Drive<br />Vienna, VA 22182</p>
                      <p className="text-muted-foreground mt-2">📞 Phone: (703) 206-0508<br />📧 Email: <a href="mailto:admissions@ccdc.edu" className="text-primary underline">admissions@ccdc.edu</a><br />🕒 Office Hours: Monday – Friday, 8:30 AM – 5:00 PM</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 7: Acceptance Letter / I-20</h3>
                    <p className="text-muted-foreground mb-3">Once your documents are reviewed and all requirements are met:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>You will receive your I-20 and Acceptance Letter</li>
                      <li>The I-20 will be mailed to you or you will be contacted to arrange pick-up.</li>
                      <li>Ensure your contact information (home address, email, and phone) is complete on your application.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 8: Pay the SEVIS Fee</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Pay the SEVIS fee at <a href="https://www.fmjfee.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">fmjfee.com</a></li>
                      <li>Don't forget the applicant's name, signature and date on the bottom of original I-20.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 9: Apply for Your F-1 Visa</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Complete the Nonimmigrant Visa Application (Form DS-160) <a href="https://ceac.state.gov/genniv/" className="text-primary underline" target="_blank" rel="noopener noreferrer">here</a></li>
                      <li>Upload a photo that meets official requirements</li>
                      <li>Print the DS-160 confirmation and bring it to your interview</li>
                      <li>Schedule your visa interview</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 10: Prepare for Your Visa Interview</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Check your U.S. Embassy's website for specific document requirements</li>
                      <li>Bring all required documents to your appointment</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 11: Pay Tuition</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Pay 20 weeks of tuition within two weeks of visa approval</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 12: Prepare for Travel and Class Registration</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>You may arrive in the U.S. up to 30 days before your program start date</li>
                      <li>Immediately report your arrival to the school</li>
                      <li>Visit the campus for:
                        <ul className="list-disc pl-6 space-y-1 mt-2">
                          <li>Campus tour</li>
                          <li>Orientation</li>
                          <li>Class registration</li>
                        </ul>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* F-1 Transfer-In */}
            <TabsContent value="f1-transfer-in" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">F-1 Student Visa (Transfer-In with I-20)</h2>
                  <p className="text-muted-foreground mb-4">This process is for students who already have an I-20 and wish to transfer into Columbia College. Follow the steps below.</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 1: Apply to CCDC</h3>
                    <p className="text-muted-foreground mb-3">Download, complete, print, and sign:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>International Application for Admission</li>
                      <li>I-20 Request Form</li>
                      <li>Student Enrollment Acknowledgement</li>
                      <li>Student Enrollment Agreement</li>
                    </ul>
                    <p className="text-muted-foreground mt-4 mb-3">Submit all required documents to the International Student Admissions Office, including:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Valid copy of your passport and F-1 visa</li>
                      <li>Proof of completion of a U.S. high school education or equivalent, or a college transcript</li>
                      <li>Copy of your current I-20</li>
                      <li>Bank statement dated within six months of the program start date
                        <ul className="list-disc pl-6 space-y-1 mt-2">
                          <li>Ending balance must be over $30,000 for enrollment in an associate degree program</li>
                          <li>If you have a sponsor: download and submit a signed Affidavit of Support</li>
                          <li>If applying with dependents (F-2), show an additional $5,000 per dependent in your bank balance</li>
                        </ul>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 2: Application Fees</h3>
                    <p className="text-muted-foreground mb-3">Submit all application fees:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Application fee: $100 (non-refundable)</li>
                      <li>Mailing fee: minimum $80 (non-refundable, varies by delivery location)</li>
                    </ul>
                    <p className="text-muted-foreground mt-3 mb-2 font-semibold">Payment Options:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Credit Card: Submit the Credit Card Authorization Form (includes a $60 foreign transaction fee)</li>
                      <li>Wire Transfer</li>
                    </ul>
                    <div className="bg-muted p-4 rounded-lg mt-4">
                      <p className="text-muted-foreground mb-2 font-semibold">Submit all forms and documents to:</p>
                      <p className="text-muted-foreground">International Student Admissions Office<br />8620 Westwood Center Drive<br />Vienna, VA 22182</p>
                      <p className="text-muted-foreground mt-2">📞 Phone: (703) 206-0508<br />📧 Email: <a href="mailto:admissions@ccdc.edu" className="text-primary underline">admissions@ccdc.edu</a><br />🕒 Office Hours: Monday – Friday, 8:30 AM – 5:00 PM</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 3: Receive Acceptance Letter from CCDC</h3>
                    <p className="text-muted-foreground mb-3">The International Student Admissions Office will issue you following forms within five business days:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Acceptance Letter</li>
                      <li>International Student Transfer Eligibility Form</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 4: Request Transfer out of Current School</h3>
                    <p className="text-muted-foreground">You must sign Section A of the Transfer Eligibility form and give it to your current school, with a copy of your acceptance letter from CCDC.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 5: Receive release of your SEVIS record to CCDC</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Your current school's international student advisor should complete section B of the transfer eligibility form and return it to CCDC's International Students Office.</li>
                      <li>The international Student advisor at your current school should release your SEVIS record (I-20) to Columbia College.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 6: Receive a call or email from CCDC</h3>
                    <p className="text-muted-foreground">When you receive a call or email from us, you may complete your class registration.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 7: New I-20 from CCDC</h3>
                    <p className="text-muted-foreground">You must register for classes and start studying in Columbia College while you wait for your I-20 to be issued.</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* F-1 Change of Status */}
            <TabsContent value="f1-change-of-status" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">F-1 Student Visa (Change of Status)</h2>
                  <p className="text-muted-foreground mb-4">This process is for students who need to change their current non-immigrant visa status to a student visa. Follow the steps below to apply to Columbia College and request an I-20.</p>
                  <p className="text-muted-foreground mb-4">You should schedule an appointment with the International Student Admissions Office to discuss whether a change of status is possible in your case.</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 1: Application</h3>
                    <p className="text-muted-foreground mb-3">Download, complete, print, and sign:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>International Application for Admission</li>
                      <li>Student Enrollment Agreement</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 2: Request I-20</h3>
                    <p className="text-muted-foreground mb-3">Download, complete, print, and sign:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>I-20 Request Form</li>
                      <li>International Student Enrollment Acknowledgement</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 3: Request Change of Status</h3>
                    <p className="text-muted-foreground mb-3">Download, complete, print, and sign:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Change of Status Request Form</li>
                      <li>Change of Status Agreement</li>
                      <li>Request for Deferred Admission</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 4: Bank Statement</h3>
                    <p className="text-muted-foreground mb-3">All new F-1 international students are required to show proof that funds are guaranteed for their first year of study.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Provide a bank statement dated within six months of the program start date</li>
                      <li>Ending balance must be over $30,000 for enrollment in an associate degree program</li>
                      <li>If you have a sponsor: download and submit a signed Affidavit of Support</li>
                      <li>If applying with dependents (F-2), show an additional $5,000 per dependent in your bank balance</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 5: Proof of Completion of High School Education</h3>
                    <p className="text-muted-foreground mb-3">Provide proof of completing a U.S. high school education or its equivalent. Acceptable forms include:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Copy of your high school or secondary school diploma, OR</li>
                      <li>Copy of your college or university transcript</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 6: Passport and Immigration Documents</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Valid copy of your passport</li>
                      <li>Copy of your current visa</li>
                      <li>Submit I-94 form (You can get it <a href="https://i94.cbp.dhs.gov/" className="text-primary underline" target="_blank" rel="noopener noreferrer">here</a>) and any other immigration documentation related to your current status</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 7: Application Fee</h3>
                    <p className="text-muted-foreground mb-3">To apply, international applicants must submit:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Application fee: $100 (non-refundable)</li>
                      <li>Tuition deposit: one session's tuition (non-refundable)</li>
                    </ul>
                    <p className="text-muted-foreground mt-3 mb-2 font-semibold">Payment Options:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Credit Card: Submit the Credit Card Authorization Form (includes a $60 foreign transaction fee)</li>
                      <li>Wire Transfer</li>
                    </ul>
                    <div className="bg-muted p-4 rounded-lg mt-4">
                      <p className="text-muted-foreground mb-2 font-semibold">Submit all forms and documents to:</p>
                      <p className="text-muted-foreground">International Student Admissions Office<br />8620 Westwood Center Drive<br />Vienna, VA 22182</p>
                      <p className="text-muted-foreground mt-2">📞 Phone: (703) 206-0508<br />📧 Email: <a href="mailto:admissions@ccdc.edu" className="text-primary underline">admissions@ccdc.edu</a><br />🕒 Office Hours: Monday – Friday, 8:30 AM – 5:00 PM</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 8: Pay the SEVIS Fee</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Pay the SEVIS fee at <a href="https://www.fmjfee.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">fmjfee.com</a></li>
                      <li>Don't forget the applicant's name, signature and date on the bottom of original I-20.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 9: Apply for Change of Status at USCIS</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Receipt of SEVIS fee to show payment</li>
                      <li>Form I-539, Application to Extend/Change Nonimmigrant Status</li>
                      <li>If you are changing status from B-1, B-2, or F-2 status, you cannot begin your studies for a course of study for a certificate or a diploma prior to approval of their change of status.</li>
                      <li>There is no other factor that requires you to depart the U.S. prior to making a reentry based on a different classification. (ex. A USCIS officer may determine that you should obtain a new visa prior to being readmitted into the U.S.)</li>
                    </ul>
                    <p className="text-muted-foreground mt-4 mb-2 font-semibold">USCIS Resources</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li><a href="https://egov.uscis.gov/processing-times/" className="text-primary underline" target="_blank" rel="noopener noreferrer">USCIS Processing Times</a></li>
                      <li><a href="https://www.uscis.gov/forms" className="text-primary underline" target="_blank" rel="noopener noreferrer">USCIS Forms</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* F-1 1+1+1 Program */}
            <TabsContent value="f1-orientation" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">F-1 Student Visa (1+1+1 Program)</h2>
                  <p className="text-muted-foreground mb-4">This process is for students applying from outside the U.S. for the F-1 1+1+1 Program. Follow the steps below to apply to Columbia College and request an I-20.</p>
                  <p className="text-muted-foreground mb-4">You should contact with our Global Education Center Coordinator to discuss your eligibility for this program</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 1: Eligibility Confirmation</h3>
                    <p className="text-muted-foreground mb-3">You should contact with our Global Education Center Coordinator to discuss your eligibility for this program</p>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="font-semibold mb-2">GEC Coordinator</p>
                      <p className="text-muted-foreground">👨💼 SooBong (Paul) Kim<br />📧 Email: <a href="mailto:paulk@ccdc.edu" className="text-primary underline">paulk@ccdc.edu</a></p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 2: Application</h3>
                    <p className="text-muted-foreground mb-3">Download, complete, print, and sign:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>International Application for Admission</li>
                      <li>Student Enrollment Agreement</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 3: Request I-20</h3>
                    <p className="text-muted-foreground mb-3">Download, complete, print, and sign:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>I-20 Request Form</li>
                      <li>International Student Enrollment Acknowledgement</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 4: Bank Statement</h3>
                    <p className="text-muted-foreground mb-3">All new F-1 international students must show proof of guaranteed funds for their first year of study.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Provide a bank statement dated within six months of the program start date.</li>
                      <li>Ending balance must be over $20,000 for enrollment in an associate degree program.</li>
                      <li>If you have a sponsor: Download and complete the Affidavit of Support, signed by your sponsor.</li>
                      <li>If applying with dependents (F-2 visas), show an additional $5,000 per dependent in your bank balance.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 5: Proof of High School Completion</h3>
                    <p className="text-muted-foreground mb-3">Provide proof of completing a high school education or its equivalent.</p>
                    <p className="text-muted-foreground mb-3">Acceptable forms include:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Copy of your high school transcript/diploma</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 6: Passport</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Provide a valid copy of your passport</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 7: Application Fees</h3>
                    <p className="text-muted-foreground mb-3">International applicants must submit:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Application fee: $100 (non-refundable)</li>
                      <li>Tuition deposit: $150 (non-refundable)</li>
                      <li>Mailing fee: minimum $80 (non-refundable, varies by location)</li>
                    </ul>
                    <p className="text-muted-foreground mt-3 mb-2 font-semibold">Payment Options:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Credit Card: Submit the Credit Card Authorization Form (includes a $60 foreign transaction fee)</li>
                      <li>Wire Transfer</li>
                    </ul>
                    <div className="bg-muted p-4 rounded-lg mt-4">
                      <p className="text-muted-foreground mb-2 font-semibold">Submit all forms and documents to:</p>
                      <p className="text-muted-foreground">International Student Admissions Office<br />8620 Westwood Center Drive<br />Vienna, VA 22182</p>
                      <p className="text-muted-foreground mt-2">📞 Phone: (703) 206-0508<br />📧 Email: <a href="mailto:admissions@ccdc.edu" className="text-primary underline">admissions@ccdc.edu</a><br />🕒 Office Hours: Monday – Friday, 8:30 AM – 5:00 PM</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 8: Acceptance Letter / I-20</h3>
                    <p className="text-muted-foreground mb-3">Once your documents are reviewed and all requirements are met:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>You will receive your I-20 and Acceptance Letter</li>
                      <li>The I-20 will be mailed to you or you will be contacted to arrange pick-up.</li>
                      <li>Ensure your contact information (home address, email, and phone) is complete on your application.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 9: Pay the SEVIS Fee</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Pay the SEVIS fee at <a href="https://www.fmjfee.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">fmjfee.com</a></li>
                      <li>Don't forget the applicant's name, signature and date on the bottom of original I-20.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 10: Apply for Your F-1 Visa</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Complete the Nonimmigrant Visa Application (Form DS-160) <a href="https://ceac.state.gov/genniv/" className="text-primary underline" target="_blank" rel="noopener noreferrer">here</a></li>
                      <li>Upload a photo that meets official requirements</li>
                      <li>Print the DS-160 confirmation and bring it to your interview</li>
                      <li>Schedule your visa interview</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 11: Prepare for Your Visa Interview</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Check your U.S. Embassy's website for specific document requirements</li>
                      <li>Bring all required documents to your appointment</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 12: Pay Tuition</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Pay your tuition within two weeks of visa approval</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 13: Begin Online Studies</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>You will begin Year 1 courses online from their home country using Canvas</li>
                      <li>Access lessons, submit assignments, and interact with instructors virtually</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 14: Transition to On-Campus Study</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>After completing the online classes, you will travel to the U.S. to begin on-campus study at Columbia College</li>
                      <li>Report to Columbia College upon arrival, attend orientation, and register for classes</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* J-1 Exchange Visitor (College/University Student) */}
            <TabsContent value="j1-online" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">J-1 Exchange Visitor (College/University Student)</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 1: Eligibility Confirmation</h3>
                    <p className="text-muted-foreground mb-3">Please contact Columbia College to confirm your eligibility for this program:</p>
                    <div className="bg-muted p-4 rounded-lg mb-4">
                      <p className="font-semibold mb-2">Global Education Center (GEC)</p>
                      <p className="text-muted-foreground">📍 Address: 8081 Wolftrap Rd, Vienna, VA 22182<br />📞 Telephone: +1 (703) 429-0590<br />🌐 Homepage: <a href="http://www.ccdcj1.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.ccdcj1.com</a><br />📧 Email: <a href="mailto:j1@ccdc.edu" className="text-primary underline">j1@ccdc.edu</a></p>
                      <p className="text-muted-foreground mt-2">👩💼 Kelly Ahn, Professor<br />📧 Email: <a href="mailto:kellya@ccdc.edu" className="text-primary underline">kellya@ccdc.edu</a></p>
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="font-semibold mb-2">Seoul Office</p>
                      <p className="text-muted-foreground">📍 Address: #1020, Manhattan Building, Gukjegeumyung-ro 6-gil 33, Yeongdeungpo-gu, Seoul, South Korea<br />📞 Telephone: +82 (2) 579-2296</p>
                      <p className="text-muted-foreground mt-2">👩💼 Lydia Lee, International Program Director<br />📧 Email: <a href="mailto:lydial@ccdc.edu" className="text-primary underline">lydial@ccdc.edu</a></p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 2: Submit Required Documents</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Application form</li>
                      <li>Copy of valid passport</li>
                      <li>Copy of high school or university transcript/diploma</li>
                      <li>Financial statement (minimum $20,000/year)</li>
                      <li>English language proficiency verified by Columbia College (through interview)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 3: Zoom Interview</h3>
                    <p className="text-muted-foreground">After submission of the required $300 program fee, you will attend a Zoom interview scheduled by our International Students Office.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 4: DS-2019 Issuance</h3>
                    <p className="text-muted-foreground">Once approved after interviews, Columbia College will issue Form DS-2019.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 5: Pay SEVIS Fee</h3>
                    <p className="text-muted-foreground">Pay at <a href="https://www.fmjfee.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">fmjfee.com</a>.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 6: Apply for J-1 Visa</h3>
                    <p className="text-muted-foreground">Complete DS-160, upload photo, attend U.S. Embassy visa interview.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 7: Arrival & Orientation</h3>
                    <p className="text-muted-foreground mb-3">Report to Columbia College, attend orientation, and begin your coursework.</p>
                    <p className="text-muted-foreground">For more information, visit our <a href="http://www.ccdcj1.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">Global Education Programs Page</a></p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* J-1 Exchange Visitor (Professor / Research Scholar) */}
            <TabsContent value="j1-registration" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">J-1 Exchange Visitor (Professor / Research Scholar)</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 1: Eligibility Confirmation</h3>
                    <p className="text-muted-foreground mb-3">Please contact to confirm your eligibility for this program:</p>
                    <div className="bg-muted p-4 rounded-lg mb-4">
                      <p className="font-semibold mb-2">Global Education Center (GEC)</p>
                      <p className="text-muted-foreground">📍 Address: 8081 Wolftrap Rd, Vienna, VA 22182<br />📞 Telephone: +1 (703) 429-0590<br />🌐 Homepage: <a href="http://www.ccdcj1.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.ccdcj1.com</a><br />📧 Email: <a href="mailto:j1@ccdc.edu" className="text-primary underline">j1@ccdc.edu</a></p>
                      <p className="text-muted-foreground mt-2">👩💼 Kelly Ahn, Professor<br />📧 Email: <a href="mailto:kellya@ccdc.edu" className="text-primary underline">kellya@ccdc.edu</a></p>
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="font-semibold mb-2">Seoul Office</p>
                      <p className="text-muted-foreground">📍 Address: #1020, Manhattan Building, Gukjegeumyung-ro 6-gil 33, Yeongdeungpo-gu, Seoul, South Korea<br />📞 Telephone: +82 (2) 579-2296</p>
                      <p className="text-muted-foreground mt-2">👩💼 Lydia Lee, International Program Director<br />📧 Email: <a href="mailto:lydial@ccdc.edu" className="text-primary underline">lydial@ccdc.edu</a></p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 2: Submit Required Documents</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Application form</li>
                      <li>Copy of valid passport</li>
                      <li>Copy of college/university transcript/diploma</li>
                      <li>Financial statement (minimum $20,000/year)</li>
                      <li>English language proficiency verified by Columbia College (through interview)</li>
                      <li>Curriculum vitae and cover letter</li>
                      <li>Research proposal (Columbia College would assist)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 3: Zoom Interview</h3>
                    <p className="text-muted-foreground">After submission of the required $300 program fee, you will attend a Zoom interview scheduled by our International Students Office.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 4: DS-2019 Issuance</h3>
                    <p className="text-muted-foreground">Once approved after interviews, Columbia College will issue Form DS-2019.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 5: Host Placement</h3>
                    <p className="text-muted-foreground">Columbia College assists in revising research proposal and secures placement with a U.S. host institution (university, library, museum, or research institute).</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 6: Pay SEVIS Fee</h3>
                    <p className="text-muted-foreground">Pay at <a href="https://www.fmjfee.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">fmjfee.com</a>.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 7: Apply for J-1 Visa</h3>
                    <p className="text-muted-foreground">Complete DS-160, upload photo, attend U.S. Embassy visa interview.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 8: Arrival & Orientation</h3>
                    <p className="text-muted-foreground mb-3">Report to Columbia College, attend orientation, and begin your coursework.</p>
                    <p className="text-muted-foreground">For more information, visit our <a href="http://www.ccdcj1.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">Global Education Programs Page</a></p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* J-1 Exchange Visitor (Student Intern) */}
            <TabsContent value="j1-student-intern" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">J-1 Exchange Visitor (Student Intern)</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 1: Eligibility Confirmation</h3>
                    <p className="text-muted-foreground mb-3">Please contact to confirm your eligibility for this program:</p>
                    <div className="bg-muted p-4 rounded-lg mb-4">
                      <p className="font-semibold mb-2">Global Education Center (GEC)</p>
                      <p className="text-muted-foreground">📍 Address: 8081 Wolftrap Rd, Vienna, VA 22182<br />📞 Telephone: +1 (703) 429-0590<br />🌐 Homepage: <a href="http://www.ccdcj1.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.ccdcj1.com</a><br />📧 Email: <a href="mailto:j1@ccdc.edu" className="text-primary underline">j1@ccdc.edu</a></p>
                      <p className="text-muted-foreground mt-2">👩💼 Kelly Ahn, Professor<br />📧 Email: <a href="mailto:kellya@ccdc.edu" className="text-primary underline">kellya@ccdc.edu</a></p>
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="font-semibold mb-2">Seoul Office</p>
                      <p className="text-muted-foreground">📍 Address: #1020, Manhattan Building, Gukjegeumyung-ro 6-gil 33, Yeongdeungpo-gu, Seoul, South Korea<br />📞 Telephone: +82 (2) 579-2296</p>
                      <p className="text-muted-foreground mt-2">👩💼 Lydia Lee, International Program Director<br />📧 Email: <a href="mailto:lydial@ccdc.edu" className="text-primary underline">lydial@ccdc.edu</a></p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 2: Submit Required Documents</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Application form</li>
                      <li>Copy of valid passport</li>
                      <li>Proof of enrollment at a university outside the U.S. or status as a recent graduate</li>
                      <li>Financial statement (minimum $20,000/year)</li>
                      <li>English language proficiency verified by Columbia College (through interview)</li>
                      <li>Resume or Curriculum Vitae (Columbia College would assist)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 3: Zoom Interview</h3>
                    <p className="text-muted-foreground">After submission of the required $300 program fee, you will attend a Zoom interview scheduled by our International Students Office.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 4: DS-2019 Issuance</h3>
                    <p className="text-muted-foreground">Once approved after interviews, Columbia College will issue Form DS-2019.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 5: Host Placement</h3>
                    <p className="text-muted-foreground">Columbia College assists in revising résumé/CV and secures placement with a U.S. host company.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 6: Pay SEVIS Fee</h3>
                    <p className="text-muted-foreground">Pay at <a href="https://www.fmjfee.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">fmjfee.com</a>.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 7: Apply for J-1 Visa</h3>
                    <p className="text-muted-foreground">Complete DS-160, upload photo, attend U.S. Embassy visa interview.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 8: Arrival & Orientation</h3>
                    <p className="text-muted-foreground mb-3">Report to Columbia College, attend orientation, and begin your coursework.</p>
                    <p className="text-muted-foreground">For more information, visit our <a href="http://www.ccdcj1.com" className="text-primary underline" target="_blank" rel="noopener noreferrer">Global Education Programs Page</a></p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* J-1 Exchange Visitor (Au Pair) */}
            <TabsContent value="j1-au-pair" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">J-1 Exchange Visitor (Au Pair)</h2>
                  <p className="text-muted-foreground mb-4">This program is designed for current J-1 Au Pairs already in the U.S. who need to fulfill their required educational component. Au pairs may enroll in Vocational English (VESL) courses or selected Associate Degree courses at Columbia College.</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Application Process</h3>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 1: Submit Required Documents</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Domestic Application Form</li>
                      <li>Copy of valid passport & J-1 Visa</li>
                      <li>Copy of high school diploma or equivalent</li>
                      <li>Copy of DS-2019</li>
                      <li>Enrollment Agreement</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 2: Submit Required Documents</h3>
                    <p className="text-muted-foreground mb-3">Make payments in person or online by wire. Pricing are based on different options in the following table:</p>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-3 text-left">Class</th>
                            <th className="border border-border p-3 text-left">Hours</th>
                            <th className="border border-border p-3 text-left">Period</th>
                            <th className="border border-border p-3 text-left">Total Hours</th>
                            <th className="border border-border p-3 text-left">Price</th>
                            <th className="border border-border p-3 text-left">Remark</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-border p-3">VESL</td>
                            <td className="border border-border p-3">7.5 hours per week</td>
                            <td className="border border-border p-3">10 weeks</td>
                            <td className="border border-border p-3">75 hours</td>
                            <td className="border border-border p-3">$550</td>
                            <td className="border border-border p-3">First 5 weeks: 2 classes (10 hours/week) = 50 hours; Second 5 weeks: 1 class (5 hours/week) = 25 hours</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Associate Program</td>
                            <td className="border border-border p-3">1 Associate class per week, 1 VESL class a week</td>
                            <td className="border border-border p-3">10 weeks</td>
                            <td className="border border-border p-3">75 hours</td>
                            <td className="border border-border p-3">$860</td>
                            <td className="border border-border p-3">If students start from B session, they take VESL first and then associate degree for the next A session (15 weeks).</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-4">
                      <li>If you study at the main campus, purchase a parking tag if needed.</li>
                      <li>Purchase or rent your books from the bookstore.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 3: Orientation</h3>
                    <p className="text-muted-foreground">You will be notified the time of location of the new student orientation. Please make sure to modify your schedule to be able to attend the orientation.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 4: Register for Classes</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Meet CCDC academic advisors and register for classes</li>
                      <li>Attend class!</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* On-Campus Employment */}
            <TabsContent value="on-campus-employment" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">On-Campus Employment (F-1 Student Visa)</h2>
                  <p className="text-muted-foreground mb-4">Looking to gain work experience while studying? International students can apply for on-campus jobs! They are a great way to build your resume, connect with the campus community, and earn extra income.</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">What You Need to Know</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li><strong>Where you can work:</strong> On-campus jobs include positions within the school (like library or office support) and services on campus such as the bookstore or cafeteria.</li>
                      <li><strong>How many hours:</strong>
                        <ul className="list-disc pl-6 space-y-1 mt-2">
                          <li>During the semester → up to 20 hours per week.</li>
                          <li>During breaks and vacation → up to 40 hours per week.</li>
                        </ul>
                      </li>
                      <li><strong>Eligibility:</strong> You must be an enrolled student to work on campus.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">How to Apply</h3>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 1: Share Your Resume</h3>
                    <p className="text-muted-foreground">Send your resume to our International Student Advisor to get started.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 2: Interview</h3>
                    <p className="text-muted-foreground">If selected, Human Resources will contact you with interview details.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Step 3: Job Offer</h3>
                    <p className="text-muted-foreground mb-4">Students who are successful in the interviews will receive an official job offer, including job duties and next steps.</p>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="font-semibold mb-2">International Student Advisor</p>
                      <p className="text-muted-foreground">👨💼 BongWook Yoon<br />📍 Address: 8620 Westwood Center Drive, Vienna, VA 22182<br />📞 Telephone: +1 (703) 206-0508<br />📧 Email: <a href="mailto:beauy@ccdc.edu" className="text-primary underline">beauy@ccdc.edu</a></p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Maintaining Visa Status */}
            <TabsContent value="maintaining-visa" className="mt-0">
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
                      <li>You may not work off-campus without prior authorization from both USCIS and the International Students Office</li>
                      <li>Unauthorized employment is a violation of your visa status</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Report Address Changes</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Update your address with both USCIS and the International Students Office <strong>within 10 days of moving</strong></li>
                      <li>Failure to report may result in penalties, including fines or jail time</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </ContentSection>

        {/* Admissions Representatives */}
        <ContentSection variant="dark" title="Admissions Representatives">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {admissionsReps.map((rep) => (
              <Card key={rep.name} className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <img
                      src={rep.image.src}
                      alt={rep.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-white/30"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                        {rep.name}
                        {rep.flag && <span>{rep.flag}</span>}
                      </h3>
                      <p className="text-white/60 text-sm font-medium">{rep.title}</p>
                      <p className="text-white/80 text-sm mt-2">{rep.description}</p>
                      <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
                        <a
                          href={`mailto:${rep.email}`}
                          className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          {rep.email}
                        </a>
                        <a
                          href={`tel:${rep.phone.replace(/[^0-9]/g, '')}`}
                          className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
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

      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default HowToApply;
