import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import ContentSection from "@/components/shared/ContentSection";
import AIChatbot from "@/components/AIChatbot";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import policiesHero from "@/assets/policies-hero.jpg";

const subNavItems = [
  { label: "Policies", href: "/student-services/policies" },
  { label: "Library", href: "https://proxy.lirn.net/ColumbiaCollege" },
  { label: "CANVAS", href: "https://ccdc.instructure.com/login/canvas" },
];

const Policies = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHero
        breadcrumb="Student Services"
        title="Policies"
        backgroundImage={policiesHero}
      />
      <SubNavigation items={subNavItems} />

      <main className="flex-1">
        <ContentSection disableAnimation>
          <Tabs defaultValue="academic" className="w-full">
            <TabsList className="w-full flex-wrap h-auto gap-2 bg-transparent p-0 mb-8">
              <TabsTrigger 
                value="academic" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Academic Policies
              </TabsTrigger>
              <TabsTrigger 
                value="rights" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Student Rights & Responsibilities
              </TabsTrigger>
              <TabsTrigger 
                value="institutional" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Institutional & Administrative Policies
              </TabsTrigger>
            </TabsList>

            {/* Academic Policies */}
            <TabsContent value="academic" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Academic Policies</h2>
                </div>

                {/* SAP Section */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Satisfactory Academic Progress (SAP)</h3>
                    <p className="text-muted-foreground mb-4">
                      All Columbia College students must comply with Satisfactory Academic Progress (SAP) standards to maintain enrollment and/or remain eligible for federal financial aid. SAP is evaluated every 10 weeks and monitored by the Academic and Financial Aid Offices.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">SAP Overview</h4>
                    <p className="text-muted-foreground mb-3">SAP measures progress in two categories:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li><strong>Qualitative Standard:</strong> Cumulative Grade Point Average (CGPA) — minimum 2.0</li>
                      <li><strong>Quantitative Standard:</strong> Completion within 150% of the program length</li>
                    </ul>
                    <p className="text-muted-foreground mt-3">
                      Students not meeting SAP standards may receive a warning, probation, or dismissal notice.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">SAP Statuses</h4>
                    <div className="space-y-4">
                      <div>
                        <p className="font-semibold">✅ Good Standing</p>
                        <ul className="list-disc pl-6 space-y-1 text-muted-foreground mt-2">
                          <li>CGPA meets or exceeds 2.0</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold">⚠️ Warning</p>
                        <ul className="list-disc pl-6 space-y-1 text-muted-foreground mt-2">
                          <li>CGPA falls below 2.0 for the first session</li>
                          <li>Student remains eligible for financial aid</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold">🟠 Probation</p>
                        <ul className="list-disc pl-6 space-y-1 text-muted-foreground mt-2">
                          <li>CGPA below 2.0 for two consecutive sessions</li>
                          <li>Strongly recommended to meet with the program director</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold">❌ Dismissal</p>
                        <ul className="list-disc pl-6 space-y-1 text-muted-foreground mt-2">
                          <li>CGPA below 2.0 for three consecutive sessions</li>
                          <li>Student is no longer eligible to enroll or receive financial aid</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Financial Aid Eligibility</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Reviewed at the end of each 10-week session</li>
                      <li>Students on warning or probation remain eligible for financial aid</li>
                      <li>Students who fail both qualitative and quantitative standards after two years lose eligibility</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Appeal Process</h4>
                    <p className="text-muted-foreground mb-3">Students may submit a written appeal to the Academic Office. Mitigating circumstances include:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Death of a family member</li>
                      <li>Student illness/injury</li>
                      <li>Other documented circumstances</li>
                    </ul>
                    <p className="text-muted-foreground mt-3 mb-2">Documentation may include:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Death certificate</li>
                      <li>Medical certificate</li>
                      <li>Supporting statements from faculty/staff</li>
                    </ul>
                    <p className="text-muted-foreground mt-3 mb-2">Appeals may result in:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Full reinstatement of financial aid and good standing</li>
                      <li>Denial, requiring readmission without financial aid</li>
                      <li>Placement on probation with restored aid</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">SAP Standards</h4>
                    
                    <div className="mb-4">
                      <h5 className="text-lg font-semibold mb-2">Qualitative Standard</h5>
                      <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Minimum CGPA: 2.0</li>
                        <li>Grades counted: A, B, C, D, F (including repeats)</li>
                        <li>Grades not counted: W, I, AU, T</li>
                      </ul>
                    </div>

                    <div>
                      <h5 className="text-lg font-semibold mb-2">Quantitative Standard</h5>
                      <p className="text-muted-foreground mb-3">Students must complete programs within 150% of the normal length</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Maximum Timeframe</h4>
                    
                    <div className="overflow-x-auto mb-6">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-3 text-left">Program</th>
                            <th className="border border-border p-3 text-left">Completion</th>
                            <th className="border border-border p-3 text-left">Maximum Time</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-border p-3">Business Administration</td>
                            <td className="border border-border p-3">70 weeks</td>
                            <td className="border border-border p-3">105 weeks</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Information Technology</td>
                            <td className="border border-border p-3">70 weeks</td>
                            <td className="border border-border p-3">105 weeks</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Culinary Arts</td>
                            <td className="border border-border p-3">70 weeks</td>
                            <td className="border border-border p-3">105 weeks</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Dental Lab Technology</td>
                            <td className="border border-border p-3">70 weeks</td>
                            <td className="border border-border p-3">105 weeks</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Massage Therapy (Associate)</td>
                            <td className="border border-border p-3">70 weeks</td>
                            <td className="border border-border p-3">105 weeks</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Early Childhood Education</td>
                            <td className="border border-border p-3">70 weeks</td>
                            <td className="border border-border p-3">105 weeks</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Technical & Business English</td>
                            <td className="border border-border p-3">70 weeks</td>
                            <td className="border border-border p-3">105 weeks</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-3 text-left">Certificate Program</th>
                            <th className="border border-border p-3 text-left">Completion</th>
                            <th className="border border-border p-3 text-left">Maximum Time</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-border p-3">VESL</td>
                            <td className="border border-border p-3">60 weeks</td>
                            <td className="border border-border p-3">90 weeks</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Cosmetology</td>
                            <td className="border border-border p-3">60 weeks</td>
                            <td className="border border-border p-3">90 weeks</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Culinary Arts</td>
                            <td className="border border-border p-3">60 weeks</td>
                            <td className="border border-border p-3">90 weeks</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Dental Laboratory Technology</td>
                            <td className="border border-border p-3">60 weeks</td>
                            <td className="border border-border p-3">90 weeks</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Massage Therapy (Certificate)</td>
                            <td className="border border-border p-3">30 weeks</td>
                            <td className="border border-border p-3">45 weeks</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Extended Enrollment</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Available for students needing additional time beyond the program length</li>
                      <li>No financial aid; tuition charged at regular rates</li>
                      <li>Only the most recent grade counts toward CGPA</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Transfer Credits</h4>
                    
                    <div className="mb-4">
                      <h5 className="text-lg font-semibold mb-2">Within the College</h5>
                      <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Credits and CGPA from prior programs apply to new programs</li>
                      </ul>
                    </div>

                    <div>
                      <h5 className="text-lg font-semibold mb-2">From Other Institutions</h5>
                      <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Up to 50% of credits (major and general) may transfer</li>
                        <li>Must have earned a grade of C or better</li>
                        <li>International credits require evaluation by NACES or AICE</li>
                      </ul>
                    </div>

                    <p className="text-muted-foreground mt-4">
                      Transferred credits reduce program length and maximum timeframe accordingly. Grade "T" does not affect CGPA but counts toward earned hours.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Graduation Requirements</h4>
                    <p className="text-muted-foreground mb-3">To graduate, students must:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Complete all required courses within maximum timeframe</li>
                      <li>Achieve a CGPA of at least 2.0</li>
                      <li>Be in good financial standing</li>
                      <li>Complete federal financial aid exit counseling (if applicable)</li>
                      <li>Pass graduation/licensure exam (if applicable for programs such as Cosmetology and Massage Therapy)</li>
                    </ul>
                  </div>
                </div>

                {/* Attendance Policy */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Attendance Policy</h3>
                    <p className="text-muted-foreground mb-4">
                      Students are required to attend all classes regularly, maintaining a minimum of 80% attendance for each session of enrollment. Attendance is recorded by the instructor and kept on file at the school.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">🗓️ Attendance Guidelines</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Students must maintain at least 80% attendance per course session.</li>
                      <li>In case of inclement weather, students will be notified by phone and/or in writing about required attendance or scheduled make-up classes.</li>
                      <li>Attendance records are reviewed and reported to students in writing at the end of each course.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">⚠️ Attendance Probation and Dismissal</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>If a student's attendance falls below 80%, they will be placed on attendance probation.</li>
                      <li>The student must restore attendance to 80% or higher by the end of the next course.</li>
                      <li>Failure to meet the attendance requirement after probation may result in dismissal.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">⏱️ Tardiness and Early Departure</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Students who are late or leave early by 15 minutes or more will be marked as tardy or early departure.</li>
                      <li>Three (3) tardies or early departures equal one absence.</li>
                      <li>Partial attendance is documented to ensure accurate records.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      Maintaining consistent attendance is essential for academic success and compliance with institutional standards.
                    </p>
                  </div>
                </div>

                {/* Transfer of Credit */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Transfer of Credit</h3>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Within the College</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>If a student changes programs or seeks an additional degree/certificate after completing one program, the attempted credits and CGPA will carry over from the beginning of enrollment at the College into the new program.</li>
                      <li>Credits from identical courses completed in the previous program may be fully credited toward the new program's requirements.</li>
                      <li>Students who receive full credit transfer may have an adjusted amount of financial aid for the new program.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">From Other Institutions</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Transfer credits may be awarded for courses completed at institutions that are nationally or regionally accredited (or equivalent).</li>
                      <li>Up to 50% of each category (major and general education) may be transferred, provided the courses were completed with a grade of C or better, and align with Columbia College's course descriptions and outlines.</li>
                    </ul>
                    <p className="text-muted-foreground mt-3 mb-2">To apply:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Domestic students must submit sealed official transcripts.</li>
                      <li>International students must submit a course evaluation from an agency recognized by National Association of Credential Evaluation Services, or Association of International Credential Evaluators.</li>
                      <li>Additional documents such as course descriptions may be required.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Cosmetology & Massage Therapy Programs</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Students in Cosmetology or Massage Therapy with an official transcript and a valid license from another state may transfer up to 50% of required clock hours.</li>
                      <li>Once credits are transferred, the program length and maximum time frame may be reduced, which also affects the student's federal financial aid eligibility.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Grade Awarded</h4>
                    <p className="text-muted-foreground">Transferred courses receive a grade of "T":</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                      <li>Not counted toward qualitative standards (CGPA).</li>
                      <li>Counted toward earned credits/hours.</li>
                    </ul>
                  </div>
                </div>

                {/* Academic Dishonesty/Misconduct */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Academic Dishonesty/Misconduct</h3>
                    <p className="text-muted-foreground mb-4">
                      A student who engages in, or assists with, misconduct shall be subject to disciplinary measures—including reprimand, suspension, or dismissal—when justified, to remedy violations of this policy.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Students shall not cheat during exams or quizzes.</li>
                      <li>Students shall not plagiarize. Plagiarism is defined as presenting the work or ideas of another as one's own in a paper, exam, or other assignment.</li>
                      <li>Students shall not sell or purchase previous examinations or other assignments.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Non-Academic Dishonesty/Misconduct</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Physical and/or psychological abuse, threats, or harassment</li>
                      <li>Initiating any false report, warning, or threat of fire, explosion, or other emergency</li>
                      <li>Unauthorized use, possession, or storage of any weapon, dangerous chemical, or explosive element</li>
                      <li>Disrupting, obstructing, or interfering with college-sponsored events</li>
                      <li>Theft of college equipment, products, or materials</li>
                      <li>Unauthorized possession, use, sale, or distribution of alcoholic beverages or any illegal or controlled substances</li>
                      <li>Gambling or holding lotteries/raffles on campus without proper approval</li>
                      <li>Disorderly, lewd, or obscene conduct</li>
                      <li>Making illegal copies of college software. College software is protected by copyright. Students must not copy institutional software without the copyright holder's permission, install personal software on college computers, or damage/destroy college software or hardware.</li>
                    </ul>
                  </div>
                </div>

                {/* Academic Governance */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Principles of Academic Governance</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>A cooperative process that demands a joint effort between the Vice President/Academic Dean and the faculty of Columbia College, with appropriate participation by students, alumni, and staff.</li>
                      <li>An open process characterized by a courteous, free-flowing exchange of information and opinions between all interested parties.</li>
                      <li>A respectful process that gives increased weight to the opinions of participants who are accountable for the matters under consideration.</li>
                      <li>A comprehensive process that assumes any issue may be relevant to the academic enterprise.</li>
                      <li>A bilateral process that produces policies that apply college-wide and others that apply only to specific colleges or academic units.</li>
                      <li>A responsible process that remains subordinate to governmental authority, the final institutional authority of the Board, and the delegated authority of the President.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">The level of faculty participation in the academic governance process varies. It includes, but is not limited to:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                      <li>Participation in the selection of course materials</li>
                      <li>Participation in the selection of instructional equipment and other educational resources</li>
                      <li>Systematic evaluation and revision of the institutional curriculum</li>
                      <li>Assessment of student learning outcomes</li>
                      <li>Assistance with planning for institutional effectiveness</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Levels of Participation</h4>
                    <div className="space-y-4">
                      <div>
                        <p className="font-semibold">Consultation</p>
                        <p className="text-muted-foreground mt-1">A body of faculty members discusses with and informs the administrator responsible for the decision. This is not a deliberative body; there is no vote. Members express views to inform the administrator's decision.</p>
                      </div>
                      <div>
                        <p className="font-semibold">Advice or Recommendation</p>
                        <p className="text-muted-foreground mt-1">A deliberative body of faculty members votes on and recommends policies or actions to an administrator authorized to make decisions. The administrator is not bound by the recommendation and assumes responsibility for the decision.</p>
                      </div>
                      <div>
                        <p className="font-semibold">Shared Responsibility</p>
                        <p className="text-muted-foreground mt-1">A deliberative body votes and makes recommendations to an administrator. If the two cannot agree and a decision is needed, both recommendations are submitted in writing to the next higher administrative level for resolution.</p>
                      </div>
                      <div>
                        <p className="font-semibold">Delegated Authority</p>
                        <p className="text-muted-foreground mt-1">A deliberative body is authorized to make decisions on specified matters, subject to administrative review, but these decisions are altered only in rare circumstances.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Student Rights & Responsibilities */}
            <TabsContent value="rights" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Student Rights & Responsibilities</h2>
                </div>

                {/* Release of Student Records */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Release of Student Records</h3>
                    <p className="text-muted-foreground mb-4">
                      The Family Educational Rights and Privacy Act (FERPA) provides students with specific rights regarding their educational records:
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Right to inspect and review records</h4>
                    <p className="text-muted-foreground">
                      Students may request to review their education records by submitting a written request to the College Business Office.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Right to request amendment of records</h4>
                    <p className="text-muted-foreground">
                      If a student believes their records are inaccurate or misleading, they may submit a written request describing the specific record(s) to be amended, the desired change, and the justification for the change.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Right to consent to disclosure of personal information</h4>
                    <p className="text-muted-foreground mb-3">
                      Students have the right to consent to the disclosure of personally identifiable information in their education records, except in cases where FERPA permits disclosure without consent.
                    </p>
                    <p className="text-muted-foreground mb-2">Disclosure without consent is allowed to:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>School officials with legitimate educational interests (including employees, contractors, agents, committee members, or students assisting with official tasks).</li>
                      <li>School officials who need access to fulfill professional responsibilities.</li>
                      <li>For release of directory information, unless the student submits a written request to withhold it.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      Students who wish to prevent the release of their directory information must submit a written request to the College.
                    </p>
                  </div>
                </div>

                {/* Student Complaint and Grievance */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Student Complaint and Grievance</h3>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Purpose</h4>
                    <p className="text-muted-foreground">
                      Columbia College is committed to providing a fair, respectful, and transparent learning environment. This policy outlines the formal process for students to raise concerns and ensures timely, professional, and equitable resolution in compliance with state and accreditation standards.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Filing a Formal Complaint</h4>
                    <p className="text-muted-foreground mb-3">To initiate a complaint, students must complete a formal complaint form that includes:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Type of complaint (see categories below)</li>
                      <li>A clear description of the issue or concern</li>
                      <li>Any supporting documentation (if applicable)</li>
                    </ul>
                    <p className="text-muted-foreground mt-4 mb-2">Types of complaints:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li><strong>Academic:</strong> Registration, advising, course content, grading, instruction, or faculty conduct</li>
                      <li><strong>Financial Aid:</strong> Processing, awards, or disbursements</li>
                      <li><strong>Student Services:</strong> Student support services</li>
                      <li><strong>Environmental:</strong> Physical campus environment, health, or safety concerns</li>
                      <li><strong>General:</strong> Any other issues not covered above</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Point of Contact (POC)</h4>
                    <p className="text-muted-foreground mb-3">The form must be submitted to the designated Point of Contact (POC):</p>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-3 text-left">Point of Contact (POC)</th>
                            <th className="border border-border p-3 text-left">Location</th>
                            <th className="border border-border p-3 text-left">Contact Info</th>
                            <th className="border border-border p-3 text-left">Type of Complaint</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-border p-3">Program Coordinator/Director</td>
                            <td className="border border-border p-3">Room 201</td>
                            <td className="border border-border p-3">
                              Academic Programs: <a href="mailto:debbiel@ccdc.edu" className="text-primary underline">debbiel@ccdc.edu</a><br />
                              ESL: <a href="mailto:katerinel@ccdc.edu" className="text-primary underline">katerinel@ccdc.edu</a><br />
                              Online VESL: <a href="mailto:jenniferk@ccdc.edu" className="text-primary underline">jenniferk@ccdc.edu</a><br />
                              VESL: <a href="mailto:vesl@ccdc.edu" className="text-primary underline">vesl@ccdc.edu</a>
                            </td>
                            <td className="border border-border p-3">Academic-related</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Director of Financial Aid</td>
                            <td className="border border-border p-3">Financial Aid Office</td>
                            <td className="border border-border p-3">
                              <a href="mailto:financialaid@ccdc.edu" className="text-primary underline">financialaid@ccdc.edu</a>
                            </td>
                            <td className="border border-border p-3">Finance-related</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Business Officer</td>
                            <td className="border border-border p-3">Business Office</td>
                            <td className="border border-border p-3">
                              <a href="mailto:financialaid@ccdc.edu" className="text-primary underline">financialaid@ccdc.edu</a><br />
                              <a href="mailto:arank@ccdc.edu" className="text-primary underline">arank@ccdc.edu</a>
                            </td>
                            <td className="border border-border p-3">Finance-related</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Director of Student Services</td>
                            <td className="border border-border p-3">Room 201</td>
                            <td className="border border-border p-3">
                              <a href="mailto:studentservices@ccdc.edu" className="text-primary underline">studentservices@ccdc.edu</a>
                            </td>
                            <td className="border border-border p-3">Student Services, Environmental, General (health, safety, facilities, etc.)</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <p className="text-muted-foreground mt-4">
                      The POC will acknowledge receipt of the complaint within 3 business days and provide an estimated timeline for resolution.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Investigation & Resolution Process</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li><strong>Investigation:</strong> The POC will review the complaint, gather information, and consult with appropriate staff.</li>
                      <li><strong>Resolution:</strong> The POC will notify the student of findings and any corrective actions taken.</li>
                      <li><strong>Follow-up:</strong> The POC may check in with the student to confirm the resolution was satisfactory.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Appeal Process</h4>
                    <p className="text-muted-foreground">
                      If the student is not satisfied with the resolution, they may file an appeal. The POC will re-investigate and provide a final institutional response.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">External Appeals</h4>
                    <p className="text-muted-foreground mb-3">
                      If the student remains dissatisfied after the internal process, they may escalate the complaint to external agencies:
                    </p>
                    
                    <div className="space-y-4">
                      <div className="bg-muted p-4 rounded-lg">
                        <p className="font-semibold mb-2">Council on Occupational Education (COE)</p>
                        <p className="text-muted-foreground">
                          7840 Roswell Road, Building 300, Suite 325<br />
                          Atlanta, GA 30350<br />
                          Tel: (770) 396-3898 | Fax: (770) 396-3790<br />
                          <a href="http://www.council.org" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.council.org</a>
                        </p>
                      </div>

                      <div className="bg-muted p-4 rounded-lg">
                        <p className="font-semibold mb-2">State Council of Higher Education for Virginia (SCHEV)</p>
                        <p className="text-muted-foreground">
                          James Monroe Building, 10th Floor<br />
                          101 N. 14th Street, Richmond, VA 23219<br />
                          Tel: (804) 225-2600 | Fax: (804) 225-2604<br />
                          <a href="http://www.schev.edu" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.schev.edu</a>
                        </p>
                      </div>

                      <div className="bg-muted p-4 rounded-lg">
                        <p className="font-semibold mb-2">Commission on English Language Program Accreditation (CEA)</p>
                        <p className="text-muted-foreground">
                          1001 North Fairfax Street, Suite 630<br />
                          Alexandria, VA 22314<br />
                          Tel: (703) 665-3400<br />
                          <a href="http://www.cea-accredit.org" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.cea-accredit.org</a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Filing a Complaint with CEA</h4>
                    <p className="text-muted-foreground mb-3">
                      Students, faculty, staff, or members of the public who believe that Columbia College may not be in compliance with the CEA Standards may file a complaint directly with CEA.
                    </p>
                    <p className="text-muted-foreground mb-2">How to File a Complaint:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Complaints must be written and reference the specific CEA Standard(s) involved.</li>
                      <li>Complaints for non-compliance must describe the nature of the concern.</li>
                      <li>Complaints for failure to report a substantive change must explain how the program has substantively changed since its last review.</li>
                      <li>Complaints must include the complainant's name and contact information.</li>
                      <li>Complaints may be submitted electronically to <a href="mailto:info@cea-accredit.org" className="text-primary underline">info@cea-accredit.org</a> or by mail (address mentioned above).</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Student Rights</h4>
                    <p className="text-muted-foreground">
                      Students who file a complaint will not be subject to retaliation or unfair treatment by the College.
                    </p>
                    <p className="text-muted-foreground mt-3">
                      For questions or assistance, please contact the appropriate POC listed above.
                    </p>
                  </div>
                </div>

                {/* Sexual Harassment */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Prohibition of Sexual Harassment of Students</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Sexual harassment is defined as unwelcome acts of a sexual nature, including sexual advances, requests for sexual favors, and/or other verbal, physical, or written conduct of an intimidating, hostile, or offensive nature, or actions taken in retaliation for reporting such behavior.</li>
                      <li>Sexual harassment can be verbal, written, or physical and ranges from subtle innuendos to derogatory gender-specific comments, physical exposure, assault, or coerced sexual relationships.</li>
                      <li>Sexual harassment is a serious offense. Faculty or staff engaging in, or encouraging, such behavior shall be subject to disciplinary action up to and including dismissal. Students accused of sexual harassment will have the right to due process.</li>
                    </ul>
                  </div>
                </div>

                {/* Drug and Alcohol Policy */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Drug and Alcohol-Free Policy</h3>
                    <p className="text-muted-foreground mb-4">
                      This policy complies with the U.S. Department of Education and the Drug-Free Schools and Communities Act Amendment of 1989, PL 101-226, 20 USC §1145g, and the Higher Education Act of 1965, Section 1213.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Policy</h4>
                    <p className="text-muted-foreground mb-4">
                      It is the policy of Columbia College that the unlawful manufacture, distribution, possession, use, or abuse of alcohol and illicit drugs on the Columbia College campus, any off-campus site, and at any school functions at off-campus locations is strictly prohibited.
                    </p>
                    <p className="text-muted-foreground mb-4">
                      All employees and students are subject to applicable federal, state, and local laws. Violations of this policy will result in disciplinary action in accordance with Columbia College regulations.
                    </p>
                    <p className="text-muted-foreground mb-2">Under Virginia state law, if under the age of 21 it is unlawful to:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Possess or consume alcoholic beverages</li>
                      <li>Misrepresent one's age for the purpose of purchasing alcoholic beverages</li>
                      <li>Use a fake ID to attempt to purchase alcoholic beverages</li>
                      <li>Drink or be intoxicated on campus or in the classroom</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Policy Review</h4>
                    <p className="text-muted-foreground">
                      This policy statement, and any revisions, shall be distributed annually to students and employees. Distribution is the responsibility of the College President.
                    </p>
                  </div>
                </div>

                {/* Disability Policies */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Disability Policies and Procedures</h3>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Rehabilitation Act of 1973 and Americans with Disabilities Act</h4>
                    <p className="text-muted-foreground mb-4">
                      Section 504 of the Rehabilitation Act of 1973 provides protection against discrimination for individuals with disabilities. Students in school settings are covered by the civil rights protections of Section 504, which prohibits disability-based discrimination in all programs and activities at schools receiving federal funding (including federal student aid).
                    </p>
                    <p className="text-muted-foreground mb-4">
                      Title III of the Americans with Disabilities Act also prohibits discrimination based on disability and applies to all public accommodations. Public accommodation includes:
                    </p>
                    <p className="text-muted-foreground mb-4 italic">
                      "A nursery, elementary, secondary, undergraduate, or postgraduate private school, or other place of education."<br />
                      (42 U.S. Code § 12181(7)(J))
                    </p>
                    <p className="text-muted-foreground">
                      Columbia College is considered a public accommodation under this definition.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Definition of Disability</h4>
                    <p className="text-muted-foreground mb-3">
                      A disability is defined as any physical or mental impairment that substantially limits one or more major life activities, such as:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Caring for oneself</li>
                      <li>Performing manual tasks</li>
                      <li>Learning</li>
                      <li>Walking</li>
                      <li>Seeing</li>
                      <li>Hearing</li>
                      <li>Breathing</li>
                      <li>Working</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      "Substantially limited" generally means the individual is unable to perform a major life activity that the average person can perform.
                    </p>
                    <p className="text-muted-foreground mt-4">
                      Disclosure of a disability is the student's choice. Disclosure may not be necessary or appropriate for everyone. However, students seeking auxiliary aid(s) are required to follow the procedure below.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Procedures</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>A student with a disability who needs auxiliary aid(s) must notify the college of the nature of the disabling condition and make the request.</li>
                      <li>It is the student's responsibility—not the college's—to identify the need for auxiliary aid(s) and provide adequate notice to the appropriate college representative.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Request Process</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Contact the Admissions staff of the school to initiate the process.</li>
                      <li>The 504 Coordinator, and if needed, a program coordinator or other school staff, will meet with the student to discuss:
                        <ul className="list-disc pl-6 space-y-1 mt-2">
                          <li>The disability</li>
                          <li>The impact and functional limitations in the academic setting</li>
                        </ul>
                      </li>
                      <li>After the meeting, the student may complete a request form for auxiliary aid(s).</li>
                      <li>The student may also be asked to provide medical or diagnostic documentation supporting the request. Acceptable documentation includes:
                        <ul className="list-disc pl-6 space-y-1 mt-2">
                          <li>A report from a qualified professional explaining:
                            <ul className="list-disc pl-6 space-y-1 mt-1">
                              <li>The disability</li>
                              <li>The impact or functional limitations in an academic setting</li>
                              <li>Suggested auxiliary aid(s) and services</li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Evaluation</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>All requests for auxiliary aid(s), accommodations (e.g., extra time, separate room for exams), and services are evaluated on a case-by-case basis.</li>
                      <li>This includes reviewing documentation and determining the necessity of the requested aid(s) and services.</li>
                      <li>Practical training in vocational programs may take place in various settings; auxiliary aid(s) granted on admission may not apply to all settings.</li>
                      <li>Students with disabilities must still meet the minimum standards of the program and the school.</li>
                      <li>Columbia College may request additional diagnostic information or assessment if deemed necessary.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Decision and Appeals</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>After reviewing the submitted documents and completing any follow-up (e.g., requesting clarification from the student's physician), Columbia College will make an admission decision.</li>
                      <li>If the student disagrees with the decision, they may file a formal complaint with Student Service Department:<br />
                        📧Email: <a href="mailto:studentservices@ccdc.edu" className="text-primary underline">studentservices@ccdc.edu</a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Health and Safety Exemptions */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Health and Safety Exemptions</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Columbia College complies with all requirements of the Family Educational Rights and Privacy Act (FERPA) to protect student information.</li>
                      <li>The College's full FERPA Policy is available in the official school catalog.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">When Disclosure May Occur Without Consent</h4>
                    <p className="text-muted-foreground mb-3">
                      While student information is generally kept confidential, FERPA provides limited exceptions that allow Columbia College to disclose personally identifiable information without student consent.
                    </p>
                    <p className="text-muted-foreground mb-2">Disclosure may occur only when:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>There is imminent danger to the student, other students, or members of the school community.</li>
                      <li>Disclosure is necessary to protect the health and safety of individuals.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      Such actions are rare and taken only under serious circumstances.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Institutional & Administrative Policies */}
            <TabsContent value="institutional" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Institutional & Administrative Policies</h2>
                </div>

                {/* Distance Education */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Distance Education</h3>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">🎯 Purpose & Scope</h4>
                    <p className="text-muted-foreground mb-3">
                      This policy establishes Columbia College's standards for distance education (DE) and hybrid courses in compliance with the Higher Education Opportunity Act (HEOA), Public Law 110-315, and applicable federal, state, and accrediting agency regulations.
                    </p>
                    <p className="text-muted-foreground mb-2">It ensures:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Verification of student identity in distance education.</li>
                      <li>Protection of student privacy.</li>
                      <li>Regular and substantive interaction between students and instructors.</li>
                      <li>Equivalency of distance education programs with in-person programs in content, faculty, and resources.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">✅ Compliance & Identity Verification</h4>
                    <p className="text-muted-foreground mb-3">Columbia College requires verification that the student who enrolls in a course is the same student who:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Submits assignments and examinations.</li>
                      <li>Completes coursework.</li>
                      <li>Receives academic credit.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4 mb-2">Acceptable verification methods include:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>🔑 Secure login and password.</li>
                      <li>📝 Proctored examinations.</li>
                      <li>💡 Emerging technologies or practices effective for identity verification.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      All methods must protect student privacy and comply with applicable laws.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">🔒 Secure Login & Password Policy</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Students receive a Canvas account via invitation or program-issued credentials.</li>
                      <li><strong>Requirement:</strong> Usernames and passwords must not be shared or disclosed.</li>
                      <li>Users are responsible for all activity under their accounts.</li>
                      <li>Sharing credentials or unauthorized use of an account is a violation of College policy.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">🤝 Responsibilities</h4>
                    <div className="space-y-4">
                      <div>
                        <p className="font-semibold">Students:</p>
                        <p className="text-muted-foreground mt-1">Maintain confidentiality of login credentials; complete coursework under their own identity.</p>
                      </div>
                      <div>
                        <p className="font-semibold">Faculty and Staff:</p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-1">
                          <li>Ensure compliance with verification standards.</li>
                          <li>Monitor student progress (login frequency, activity time, and coursework completion).</li>
                          <li>Encourage academic integrity through assignments and evaluations.</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold">Program Directors:</p>
                        <p className="text-muted-foreground mt-1">Oversee adherence to this policy and ensure regular review of distance education practices.</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">⏱️ Faculty Response & Interaction Standards</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Faculty must provide timely responses to student requests within 24 hours during the published course schedule.</li>
                      <li>Courses must include regular and substantive interaction through:
                        <ul className="list-disc pl-6 space-y-1 mt-2">
                          <li>Zoom classes (synchronous).</li>
                          <li>Canvas discussion boards (peer and faculty engagement).</li>
                          <li>Email communication (direct student-faculty interaction).</li>
                        </ul>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">📚 Educational Objectives & Instructional Materials</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Educational objectives are defined in the College Catalog, Student Handbook, and course syllabi.</li>
                      <li>Instructional materials and methods:
                        <ul className="list-disc pl-6 space-y-1 mt-2">
                          <li>Must align with course objectives.</li>
                          <li>Are reviewed and updated regularly.</li>
                          <li>Must incorporate current technology to meet student learning needs.</li>
                        </ul>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">💻 Technology & Training</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Minimum technology requirements for faculty and students are published in the Catalog and handbooks.</li>
                      <li>The College regularly evaluates technology infrastructure to ensure program demands are met.</li>
                      <li>Training provided:
                        <ul className="list-disc pl-6 space-y-1 mt-2">
                          <li>Canvas training for new faculty.</li>
                          <li>Student orientation including online navigation and Canvas access.</li>
                        </ul>
                      </li>
                      <li>Technical support is available to students and faculty during and after classes.</li>
                    </ul>

                    <div className="mt-4">
                      <p className="font-semibold mb-2">Student Requirements:</p>
                      <div className="space-y-3">
                        <div>
                          <p className="font-semibold text-sm">Skills:</p>
                          <ul className="list-disc pl-6 space-y-1 text-muted-foreground mt-1">
                            <li>Basic keyboarding competence</li>
                            <li>Elementary knowledge of their computer operating system</li>
                            <li>Basic knowledge of software and tools (word processor, e-mail, internet browser, and search engine)</li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-sm">Hardware:</p>
                          <ul className="list-disc pl-6 space-y-1 text-muted-foreground mt-1">
                            <li><strong>Required:</strong> computer with access to a common internet network (stable DSL speed 10M down/2M up)</li>
                            <li><strong>Preferred:</strong> headphones and/or headsets</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">📌 Policy Summary</h4>
                    <p className="text-muted-foreground">
                      Columbia College affirms that distance education programs are equivalent to in-person instruction in rigor, objectives, and faculty engagement. This policy supports compliance with federal and accrediting standards, protects student identity and privacy, and ensures the quality and integrity of the College's academic programs.
                    </p>
                  </div>
                </div>

                {/* Recruitment - Incentive Compensation */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Recruitment - Policy on the Prohibition of Incentive Compensation</h3>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Overview and Scope</h4>
                    <p className="text-muted-foreground mb-4">
                      Columbia College complies with Section 487(a)(20) of the Higher Education Act (HEA) and paragraph 3.j.(2) of the DoD Voluntary Education Partnership Memorandum of Understanding (MOU).
                    </p>
                    <p className="text-muted-foreground mb-2">In compliance with these regulations, the College does not provide commission, bonuses, or other incentive payments, whether direct or indirect, based on:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Securing student enrollments</li>
                      <li>Securing federal financial aid (including Tuition Assistance funds)</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      This applies to all individuals or entities engaged in student recruiting, admissions activities, or decisions regarding financial aid awards.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Procedures</h4>
                    <p className="text-muted-foreground mb-3">To ensure compliance:</p>
                    <div className="space-y-4">
                      <div>
                        <p className="font-semibold">1. Determine Compensation</p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                          <li>Identify whether an individual or entity is being paid incentive compensation (e.g., commission, bonus, merit salary adjustment, promotion decision, or other incentive).</li>
                          <li>If no, stop here.</li>
                          <li>If yes, continue to the next.</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold">2. Evaluate the Basis of Payment</p>
                        <p className="text-muted-foreground mt-2 mb-2">Is the payment based (directly or indirectly) on:</p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                          <li>Success in securing enrollments (any activity leading to student admission/matriculation), or</li>
                          <li>Involvement in awarding financial aid?</li>
                        </ul>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                          <li>If no, the payment is permissible.</li>
                          <li>If yes, the payment is prohibited under the Program Integrity Rules. Cease the payment immediately and report the issue.</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold">3. Review Compensation Practices</p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                          <li>Regularly review compensation policies for staff/entities involved in enrollment, admissions, or financial aid.</li>
                          <li>Ensure no prohibited incentive structures are in place.</li>
                        </ul>
                      </div>
                    </div>
                    <p className="text-muted-foreground mt-4">
                      For further details, refer to the U.S. Department of Education guidance.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Exemptions</h4>
                    <p className="text-muted-foreground mb-3">Certain activities are not considered incentive compensation, including:</p>
                    <div className="space-y-4">
                      <div>
                        <p className="font-semibold">1. Marketing & Pre-Enrollment Activities</p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                          <li>Broad information dissemination</li>
                          <li>Advertising to groups of potential students</li>
                          <li>Collecting contact information</li>
                          <li>Screening pre-enrollment information (to confirm program requirements)</li>
                          <li>Verifying application completeness (with final admission decisions made by the institution)</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold">2. Student Support Services (after financial aid is disbursed)</p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                          <li>General student counseling</li>
                          <li>Career counseling</li>
                          <li>Financial aid counseling (including loan management)</li>
                          <li>Online course support (professional services, software, hardware)</li>
                          <li>Academic support services (including tutoring), whether before or after attendance begins</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Sanctions</h4>
                    <p className="text-muted-foreground mb-3">
                      Violations of this policy—including failure to avoid prohibited activities or to obtain necessary approvals—will be addressed according to College policies and procedures.
                    </p>
                    <p className="text-muted-foreground mb-2">Possible disciplinary actions include, but are not limited to:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Corrective action</li>
                      <li>Termination of employment</li>
                    </ul>
                  </div>
                </div>

                {/* Recruitment - High-Pressure Tactics */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Recruitment - High-Pressure Recruitment Tactics and Unsolicited Contacts</h3>
                    <p className="text-muted-foreground mb-4">
                      Columbia College adheres to paragraph 3.j.(3) of the Department of Defense (DoD) Voluntary Education Partnership Memorandum of Understanding (MOU).
                    </p>
                    <p className="text-muted-foreground mb-2">In compliance with this requirement, the College strictly prohibits:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>High-pressure recruitment tactics, including making three or more unsolicited contacts by phone, email, or in person.</li>
                      <li>Same-day recruitment and registration activities intended to secure Service member enrollments.</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      These measures ensure ethical recruitment practices and protect Service members from undue pressure.
                    </p>
                  </div>
                </div>

                {/* Information Security Program */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Establishing and Maintaining Information Security Program</h3>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">IT Administrator Responsibilities</h4>
                    <p className="text-muted-foreground mb-3">
                      The IT Administrator is responsible for maintaining and securing Columbia College's servers, networks, and technical infrastructure, including the systems used to deliver educational services to students.
                    </p>
                    <p className="text-muted-foreground mb-2">Key responsibilities include:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Ensuring reliable accessibility and backup of server data</li>
                      <li>Providing full IT managed services and support</li>
                      <li>Maintaining security, stability, and productivity of college technology</li>
                    </ul>
                    <p className="text-muted-foreground mt-4 mb-2">Managed services include:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Domain control (server management)</li>
                      <li>Network security & disaster recovery</li>
                      <li>User permissions management</li>
                      <li>Data backup</li>
                      <li>IT inventory management</li>
                      <li>Remote desktop support</li>
                      <li>Email security policies (Microsoft)</li>
                      <li>Software license management</li>
                      <li>Printer support</li>
                      <li>IT infrastructure management</li>
                      <li>Firewall & security policy administration</li>
                      <li>Server permissions (for employees)</li>
                      <li>Network cabling</li>
                      <li>Data center/server room maintenance</li>
                      <li>Employee IT support via <a href="mailto:admin@ccdc.edu" className="text-primary underline">admin@ccdc.edu</a></li>
                      <li>Equipment service & maintenance</li>
                      <li>Internet and Wi-Fi service management</li>
                      <li>Data security protocols</li>
                      <li>Computer lab service & maintenance</li>
                      <li>Telephone system support (with Operations Director)</li>
                      <li>Camera system support (with Operations Director)</li>
                      <li>Strategic IT planning</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Operations Director Responsibilities</h4>
                    <p className="text-muted-foreground mb-2">The Operations Director manages:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Telephone system service, maintenance, and repairs</li>
                      <li>Camera system service, maintenance, and repairs</li>
                      <li>Requests for permissions (passwords, cameras, department folders, etc.) based on position and administrative approval</li>
                      <li>Emergency physical resource needs (equipment, supplies, urgent repairs) following the College's purchasing policy</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Network Passwords</h4>
                    <p className="text-muted-foreground">
                      Administrative network passwords are distributed only through hand delivery from the IT Administrator to ensure security.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Emergency Needs</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>All emergency equipment or maintenance needs must be reported immediately and directly to the Operations Director.</li>
                      <li>Emergency requests must also follow standard purchasing policies.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold mb-3">Evaluation and Feedback</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>All IT support requests submitted via <a href="mailto:admin@ccdc.edu" className="text-primary underline">admin@ccdc.edu</a> are tracked and reviewed to ensure continuous improvement of media and IT services.</li>
                      <li>An annual evaluation of IT services and infrastructure is conducted at the Annual Faculty and Staff Meeting.</li>
                      <li>Feedback from evaluations—and other sources—is used to maintain, improve, and update the College's IT and infrastructure plan.</li>
                    </ul>
                  </div>
                </div>

                {/* Technical Infrastructure */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Technical Infrastructure</h3>
                    <p className="text-muted-foreground mb-4">
                      The primary platform used for distance education at Columbia College is CANVAS (Learning Management System).
                    </p>
                    <p className="text-muted-foreground mb-4">
                      When issues arise during the usage of this learning management system, students report to their program staff, and the program staff reports to the director but if/when the issue cannot be resolved, this is then reported to the Strategic Planning office. The Strategic Planning office then contacts the learning management system to report and request to resolve the issue.
                    </p>
                    <p className="text-muted-foreground mb-4">
                      In addition to the learning management system, there is an online library that the College provides access to students. This is a resource provided for students, and some sources are specifically/directly related to his/her field of study. Reporting an issue (that is strictly technical and not about the contents) is to be proceeded with the same procedure of the learning management system issues.
                    </p>
                    <p className="text-muted-foreground mb-4">
                      In terms of the school portal system, starting in March 2024, Columbia College began using Blackbaud as its academic management system. Blackbaud is a student information system and web-based portal used to manage student records, including personal information, course registration, grades, attendance, and overall academic status. The Platform Manager assigns individual roles to staff members, and access permissions vary depending on each employee's role and level of responsibility. By limiting access to a few staff members, Columbia College tries to ensure the privacy, safety, and security of institutional data.
                    </p>
                    <p className="text-muted-foreground mb-4">
                      Columbia College currently has an external vendor that works on/is responsible for the server and any issues related to its website are to be reported to the Operations Office. Once informed, the office contacts the vendor to report and request resolution of the issue.
                    </p>
                    <p className="text-muted-foreground">
                      Columbia College complies with all local, state, and federal laws and regulations. In terms of state regulations, it complies with all Virginia rules and regulations. Periodical building code and health and safety inspection visits by the local government should be current such as elevator/sprinkler and fire. The Strategic Planning office manages those contracts and arranges visits and follow up currently.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </ContentSection>
      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default Policies;
