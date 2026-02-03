import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import ContentSection from "@/components/shared/ContentSection";
import AIChatbot from "@/components/AIChatbot";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import financialAidHero from "@/assets/financial-aid-hero.jpg";

const subNavItems = [
  { label: "Tuition & Costs", href: "/admissions/tuition-costs" },
  { label: "How to Apply", href: "/admissions/how-to-apply" },
  { label: "Financial Aid", href: "/admissions/financial-aid" },
  { label: "FAFSA & FAQ", href: "/admissions/fafsa-faq" },
];

const FinancialAid = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHero
        breadcrumb="Admissions & Tuition"
        title="Financial Aid"
        backgroundImage={financialAidHero}
      />
      <SubNavigation items={subNavItems} />

      <main className="flex-1">
        <ContentSection>
          <Tabs defaultValue="eligibility" className="w-full">
            <TabsList className="w-full flex-wrap h-auto gap-2 bg-transparent p-0 mb-8">
              <TabsTrigger 
                value="eligibility" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Eligibility Requirements for FAFSA
              </TabsTrigger>
              <TabsTrigger 
                value="applying" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Applying for Financial Aid
              </TabsTrigger>
              <TabsTrigger 
                value="deadlines" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Financial Aid Deadlines
              </TabsTrigger>
              <TabsTrigger 
                value="grants" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Grants & Scholarships
              </TabsTrigger>
              <TabsTrigger 
                value="loans" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Loans and Requirements
              </TabsTrigger>
              <TabsTrigger 
                value="verification" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Verification
              </TabsTrigger>
              <TabsTrigger 
                value="policies" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Policies, Rules & Regulations
              </TabsTrigger>
              <TabsTrigger 
                value="forms" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Forms
              </TabsTrigger>
              <TabsTrigger 
                value="resources" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
              >
                Resources
              </TabsTrigger>
            </TabsList>

            {/* Eligibility Requirements for FAFSA */}
            <TabsContent value="eligibility" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Eligibility Requirements for FAFSA (2025–26 Award Year)</h2>
                  <p className="text-muted-foreground mb-6">To be eligible for federal student aid, you must meet the following requirements:</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Basic Eligibility</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Demonstrate financial need for need-based federal aid programs</li>
                      <li>Be a U.S. citizen or an eligible noncitizen (see below)</li>
                      <li>Have a valid Social Security number (except students from the Republic of the Marshall Islands, Federated States of Micronesia, or the Republic of Palau)</li>
                      <li>Be enrolled or accepted as a regular student in an eligible degree or certificate program</li>
                      <li>Maintain satisfactory academic progress (SAP)</li>
                      <li>Provide consent for your federal tax information to be transferred into your FAFSA form</li>
                      <li>Sign the FAFSA certification statement confirming you are not in default on a federal loan, do not owe money on a federal grant, and will use aid for educational purposes</li>
                      <li>Show you are qualified to pursue a college or career education</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Citizenship & Eligible Noncitizens</h3>
                    <p className="text-muted-foreground mb-4">Many non-U.S. citizens qualify for federal student aid. You are considered an eligible noncitizen if:</p>
                    
                    <p className="text-muted-foreground mb-2 font-semibold">You are:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>A U.S. national (including natives of American Samoa or Swains Island), or</li>
                      <li>A U.S. permanent resident (I-151, I-551, or I-551C "green card")</li>
                    </ul>

                    <p className="text-muted-foreground mb-2 font-semibold">Or you have an Arrival-Departure Record (I-94) showing one of these statuses:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Refugee</li>
                      <li>Asylum Granted</li>
                      <li>Conditional Resident Alien</li>
                      <li>Cuban-Haitian Entrant (Status Pending)</li>
                      <li>Conditional Entrant (valid only if issued before April 1, 1980)</li>
                      <li>Victim of human trafficking (T-visa holder: T-2, T-3, T-4, etc.)</li>
                      <li>Parolee (paroled into the U.S. for at least one year, with evidence of intent to become a citizen or permanent resident)</li>
                    </ul>

                    <p className="text-muted-foreground mb-2 font-semibold">Not Eligible:</p>
                    <p className="text-muted-foreground mb-2">You are not eligible for federal aid if you have any of the following statuses:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>F-1 or F-2 student visa</li>
                      <li>J-1 or J-2 exchange visitor visa</li>
                      <li>B-1 or B-2 visitor visa</li>
                      <li>G-series visa (international organizations)</li>
                      <li>H- or L-series visa (temporary employment)</li>
                      <li>Notice of Approval to Apply for Permanent Residence (I-171 or I-464)</li>
                      <li>I-94 stamped "Temporary Protected Status (TPS)"</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Does bankruptcy affect eligibility?</h3>
                    <p className="text-muted-foreground mb-4">Your bankruptcy status does not affect your financial need calculation for financial aid.</p>
                    <p className="text-muted-foreground mb-2">However, before aid can be awarded, you must submit one of the following to the Office of Financial Aid:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>A copy of your "Meeting of the Creditors" letter, which you can obtain from your attorney or the court</li>
                      <li>Or another document showing that your education loans are NOT included in the bankruptcy</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">Contact your attorney or the court if you need help obtaining this documentation.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Satisfactory Academic Progress (SAP)</h3>
                    <p className="text-muted-foreground mb-4">Federal and state regulations require students receiving aid to maintain satisfactory academic progress toward completing their program. SAP is measured using qualitative and quantitative standards:</p>
                    
                    <h4 className="text-lg font-semibold mb-3">Standards</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Maintain a minimum GPA of 2.0 (C average)</li>
                      <li>Complete at least two-thirds (67%) of attempted coursework</li>
                      <li>Degree-seeking students must complete their program within 150% of the published length (e.g., a maximum of 90 attempted units to complete a 60-unit associate degree)</li>
                      <li>ESL students must complete their program within the regular published program length</li>
                    </ul>
                    <p className="text-muted-foreground mb-4"><strong>Note:</strong> Students must meet all SAP standards listed above to keep receiving financial aid.</p>

                    <h4 className="text-lg font-semibold mb-3">Attendance & Evaluation</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Certificate program students must enroll in at least 18 credit hours/week</li>
                      <li>Associate degree students must enroll in at least 12 credits/term</li>
                      <li>SAP is evaluated every 10 weeks by the academic and financial aid offices</li>
                      <li>Students not meeting SAP will receive a warning, probation, or dismissal notice</li>
                      <li>Students may still enroll and receive aid unless officially dismissed by the college</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Additional Notes</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Students missing class due to medical reasons must submit a doctor's note</li>
                      <li>Missing a final exam prevents progression to the next level, regardless of attendance or other performance</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Student Responsibilities</h4>
                    <p className="text-muted-foreground">Students are responsible for monitoring their own SAP and maintaining eligibility. The Financial Aid Office provides regular evaluations and notifications if you fall below standards.</p>
                    <p className="text-muted-foreground mt-2"><strong>Note:</strong> The SAP policy for financial aid recipients differs from the College's academic progress policies managed by the Counseling Department.</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Applying for Financial Aid */}
            <TabsContent value="applying" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Applying for Financial Aid</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Create Your FSA ID: How to Set Up a StudentAid.gov Account</h3>
                    <p className="text-muted-foreground mb-4">To create a StudentAid.gov account (FSA ID) with a username and password, follow these steps:</p>
                    <ol className="list-decimal pl-6 space-y-2 text-muted-foreground">
                      <li>Go to <a href="https://studentaid.gov/fsa-id/create-account/launch" className="text-primary underline" target="_blank" rel="noopener noreferrer">Create Account</a></li>
                      <li>Provide your name, date of birth, and Social Security number (if applicable)</li>
                      <li>Choose a unique username</li>
                      <li>Enter your email address</li>
                      <li>Create a strong password</li>
                      <li>Enter your mailing address</li>
                      <li>Enter your mobile phone number</li>
                      <li>You can opt to register your phone to receive one-time secure codes if you forget your username or password</li>
                      <li>You'll need to provide either your email or mobile number and opt into messaging before continuing</li>
                      <li>Select your communication preferences</li>
                      <li>Complete the challenge questions and answers for security purposes</li>
                      <li>Review, confirm, and verify your information</li>
                      <li>Agree to the terms and conditions</li>
                      <li>Enable two-step verification by verifying your email and/or mobile phone (you can also use an authenticator app)</li>
                      <li>Write down and save your back-up code</li>
                    </ol>
                    <p className="text-muted-foreground mt-4">If you don't have a Social Security number, visit <a href="https://studentaid.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">StudentAid.gov</a> to learn more about creating an account without an SSN.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">How to Apply for FAFSA</h3>
                    <p className="text-muted-foreground mb-4">Follow these steps to complete your FAFSA:</p>
                    <ol className="list-decimal pl-6 space-y-2 text-muted-foreground">
                      <li>Go to <a href="https://www.fafsa.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.fafsa.gov</a> and click Start New Form</li>
                      <li>Complete and electronically submit the Free Application for Federal Student Aid (FAFSA)</li>
                      <li>Use Federal School Code <strong>041273</strong> for Columbia College</li>
                      <li>Refer to Columbia College's FAFSA deadline</li>
                    </ol>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Information You Need to Complete the FAFSA</h3>
                    <p className="text-muted-foreground mb-4">Before starting your Free Application for Federal Student Aid (FAFSA®), you will need the following information and documents to complete:</p>
                    
                    <h4 className="text-lg font-semibold mb-3">For the 2025–2026 FAFSA:</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Your Social Security Number</li>
                      <li>Your A-Number (if you're not a U.S. citizen)</li>
                      <li>Your most recent federal income tax returns, records of child support received, and your current balances of cash, savings, and checking accounts</li>
                      <li><strong>Note:</strong> You must provide consent and approval to disclose your federal tax information to be eligible for federal aid</li>
                      <li>Bank statements and records of investments, including net worth of investments, businesses, and farms (if applicable)</li>
                      <li>Records of untaxed income (if applicable)</li>
                      <li>Your FSA ID (username and password) to log in at StudentAid.gov and submit the FAFSA electronically</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Do I Need to File FAFSA Every Year?</h3>
                    <p className="text-muted-foreground mb-4">✅ <strong>Yes!</strong> You must submit a FAFSA renewal each academic year, even if your financial situation hasn't changed. The FAFSA that launched on January 1, 2025 is for the 2025–2026 award year, which covers the period from July 1, 2025 through June 30, 2026. If you'll be enrolled in school during this time, you need to fill out the FAFSA again.</p>
                    
                    <h4 className="text-lg font-semibold mb-3">To renew your FAFSA:</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Go to <a href="https://studentaid.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">studentaid.gov</a> and select Login</li>
                      <li>You'll have the option to complete a FAFSA Renewal, which carries over much of your previous year's data</li>
                      <li>If you provided your email address on last year's FAFSA, you'll also receive an email notification about FAFSA Renewal</li>
                      <li>Filing a Renewal FAFSA is faster and easier than completing a new FAFSA</li>
                      <li>You'll need your FSA ID username and password to access and renew your FAFSA</li>
                      <li>If you haven't set up your FSA ID yet, you can create it <a href="https://studentaid.gov/fsa-id/create-account/launch" className="text-primary underline" target="_blank" rel="noopener noreferrer">here</a></li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Haven't filed taxes or no income?</h3>
                    <p className="text-muted-foreground mb-4">The FAFSA allows you to indicate your tax filing status accurately:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>If you plan to file taxes but haven't yet, select "Will File" and estimate your income for the tax-related questions</li>
                      <li>If you didn't work and have no income, select "Not Going to File"</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">Additionally, report any cash support you received from a friend or relative (other than your parents, if you are a dependent student).</p>
                    <p className="text-muted-foreground">Cash support includes payments made on your behalf, such as rent or utility bills paid directly by someone else.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Which parent to list?</h3>
                    <p className="text-muted-foreground mb-4">When completing the FAFSA, you must report the information of the parent you lived with the most during the 12 months prior to completing the FAFSA.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>It does not matter which parent claims you as a dependent for tax purposes</li>
                      <li>If you didn't live with either parent or lived equally with both, report information for the parent who provided you with the most financial support during the past 12 months</li>
                      <li>If neither parent provided support in the past year, report the parent who provided the most recent support</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Am I dependent or independent student?</h3>
                    <p className="text-muted-foreground mb-4">For the 2025–2026 award year, you are automatically considered an independent student for federal student aid purposes if you meet one or more of the criteria listed by the U.S. Department of Education.</p>
                    <p className="text-muted-foreground mb-4">According to federal regulations, you are considered a dependent student for financial aid purposes unless you meet certain criteria.</p>
                    
                    <p className="text-muted-foreground mb-2 font-semibold">You are considered independent if you:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Are married</li>
                      <li>Have a child or legal dependent</li>
                      <li>Are a veteran of the U.S. Armed Forces</li>
                      <li>Are a ward of the court</li>
                      <li>Have already earned a bachelor's degree</li>
                      <li>Are 24 years of age or older</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">If you do not meet these criteria but believe you should be considered independent, you can appeal to a financial aid counselor for a possible adjustment.</p>
                    <p className="text-muted-foreground mt-2">To review the full list of criteria, visit: <a href="https://www.studentaid.gov/dependency" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.studentaid.gov/dependency</a></p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Financial Aid Deadlines */}
            <TabsContent value="deadlines" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Financial Aid Deadlines</h2>
                  <p className="text-muted-foreground mb-6">The 2025–26 Free Application for Federal Student Aid (FAFSA®) form is now available. Complete the form to apply for financial aid for college attendance between July 1, 2025, and June 30, 2026.</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Important Deadlines</h3>
                    <p className="text-muted-foreground mb-4">To be considered for financial aid for the 2025–26 award year, you must meet the deadlines.</p>
                    <div className="bg-primary/10 border-l-4 border-primary p-4 rounded-r-lg">
                      <p className="text-lg font-semibold">📅 Deadlines are 10 days before the start of each session.</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Grants & Scholarships */}
            <TabsContent value="grants" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Grants & Scholarships</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Federal Pell Grant</h3>
                    <p className="text-muted-foreground mb-4">A Federal Pell Grant is a form of financial aid that does not need to be repaid.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Typically awarded to undergraduate students who have not yet earned a bachelor's or professional degree</li>
                      <li>Award amounts for 2025–26 range from $767 to $7,395 per year, based on financial need (determined by FAFSA and the Federal Pell Grant Schedule)</li>
                      <li>To renew, you must file the FAFSA each year, demonstrate continued financial need, and maintain Satisfactory Academic Progress (SAP)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Columbia College Scholarship (FSEOG)</h3>
                    <p className="text-muted-foreground mb-4">The Columbia College Scholarship (Federal Supplemental Educational Opportunity Grant) provides need-based grants to assist low-income students in covering the costs of post-secondary education. This award does not need to be repaid.</p>
                    
                    <h4 className="text-lg font-semibold mb-3">Eligibility Requirements</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>✅ Must be a U.S. citizen or eligible non-citizen</li>
                      <li>✅ Must file a Free Application for Federal Student Aid (FAFSA) prior to the school's FAFSA deadline</li>
                      <li>✅ Must be enrolled full-time or part-time in a certificate or associate degree program (ESL program excluded)</li>
                      <li>✅ Must demonstrate significant financial need with the lowest Student Aid Index (SAI)</li>
                      <li>✅ Award amounts are determined by program tuition on the disbursement date at the start of the term</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Award Amount</h4>
                    <p className="text-muted-foreground mb-2">Up to $4,000 per year, based on:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Student's financial need</li>
                      <li>Date of application</li>
                      <li>Availability of funds</li>
                      <li>Financial Aid Office policies</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Selection Process</h4>
                    <p className="text-muted-foreground mb-2">Columbia College follows these steps when selecting recipients:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Students are ranked by SAI, starting with those at zero or negative SAI</li>
                      <li>Remaining scholarship funds after initial disbursements are distributed to eligible students in subsequent sessions</li>
                      <li>In the final session of an award year, any remaining funds are awarded to eligible FSEOG recipients with the lowest SAI who did not already receive Pell Grants</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Application Process</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>The Columbia College Scholarship application process is more competitive than the Federal Pell Grant process</li>
                      <li>Priority funding is awarded to students with the greatest financial need</li>
                      <li>To be eligible for a Columbia College Scholarship, students must complete the Free Application for Federal Student Aid (FAFSA) at <a href="http://studentaid.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">http://studentaid.gov</a></li>
                      <li>Students who qualify for a Federal Pell Grant and demonstrate financial need may receive the Columbia College Scholarship (subject to available funding)</li>
                      <li>If approved, the student's tuition account will be credited by the Financial Aid Office</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">School Scholarships</h3>
                    <p className="text-muted-foreground mb-4">Columbia College also offers school-based scholarships for eligible students:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Students with excellent academic records may qualify</li>
                      <li>The Presidential Scholarship is awarded to low-income VESL (Vocational ESL) students</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Financial Aid Comparison</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-3 text-left">Type of Aid</th>
                            <th className="border border-border p-3 text-left">Amount</th>
                            <th className="border border-border p-3 text-left">Eligibility / Notes</th>
                            <th className="border border-border p-3 text-left">Repayment Required</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-border p-3">Federal Pell Grant</td>
                            <td className="border border-border p-3">Up to $7,395 per academic year (50 weeks)</td>
                            <td className="border border-border p-3">Available to eligible students based on financial need</td>
                            <td className="border border-border p-3">No</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Columbia College Scholarship</td>
                            <td className="border border-border p-3">$100 to $4,000 (first academic year)</td>
                            <td className="border border-border p-3">Awarded to students with the greatest need (except ESL students)</td>
                            <td className="border border-border p-3">No</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Presidential Grant</td>
                            <td className="border border-border p-3">Up to $2,166</td>
                            <td className="border border-border p-3">A type of scholarship awarded to low-income VESL (Vocational ESL) students</td>
                            <td className="border border-border p-3">No</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Application Form</h3>
                    <p className="text-muted-foreground mb-2">Scholarship/Grant Application: Fill out this form to apply Columbia College Scholarship and/or Presidential Grant</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Loans and Requirements */}
            <TabsContent value="loans" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Loans and Requirements</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Federal Direct Loans</h3>
                    <p className="text-muted-foreground mb-4">Federal Direct Loans are low-interest student loans with flexible repayment options:</p>
                    
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                      <li><strong>Subsidized Loans:</strong> For undergraduate students with demonstrated financial need. The U.S. Department of Education pays interest while you're in school and during the grace period.</li>
                      <li><strong>Unsubsidized Loans:</strong> Available to undergraduate and graduate students regardless of financial need. You are responsible for all interest.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">150% Rule for Subsidized Loans</h3>
                    <p className="text-muted-foreground mb-4">As of July 1, 2013, first-time borrowers can only receive Subsidized Loans for up to 150% of their program's published length. After this limit, the interest subsidy ends.</p>
                    
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Applies to students who have never borrowed before, or who repaid all prior loans.</li>
                      <li>Students changing majors, dropping, or retaking classes excessively are most impacted.</li>
                      <li>This is based on credit hours completed, not just attempted.</li>
                    </ul>
                    
                    <p className="text-muted-foreground">More details: <a href="https://studentaid.gov/understand-aid/types/loans/subsidized-unsubsidized#subsidized-time-limit" className="text-primary underline" target="_blank" rel="noopener noreferrer">Direct Subsidized Loan Time Limitation</a>.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">How to Apply for Direct Loans</h3>
                    <ol className="list-decimal pl-6 space-y-2 text-muted-foreground">
                      <li>Submit the FAFSA and include Columbia College School Code: <strong>041273</strong>.</li>
                      <li>Complete Entrance Counseling and the Master Promissory Note (MPN).</li>
                      <li>Submit a Direct Loan Request Form to the Financial Aid Department.</li>
                      <li>You will be notified of approval after eligibility is confirmed.</li>
                    </ol>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Direct Loan Details</h3>
                    <div className="overflow-x-auto mb-6">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-3 text-left">Loan Type</th>
                            <th className="border border-border p-3 text-left">Interest Rate</th>
                            <th className="border border-border p-3 text-left">Annual Amount</th>
                            <th className="border border-border p-3 text-left">Notes</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-border p-3">Subsidized</td>
                            <td className="border border-border p-3">6.39%</td>
                            <td className="border border-border p-3">Up to $3,500 (less 1.057% origination fee)</td>
                            <td className="border border-border p-3">Interest paid by Dept. while in school.</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Unsubsidized (independent)</td>
                            <td className="border border-border p-3">6.39%</td>
                            <td className="border border-border p-3">Up to $6,000 (less 1.057% fee)</td>
                            <td className="border border-border p-3">Borrower pays all interest.</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Unsubsidized (dependent)</td>
                            <td className="border border-border p-3">6.39%</td>
                            <td className="border border-border p-3">Up to $2,000 (less 1.057% fee)</td>
                            <td className="border border-border p-3">Borrower pays all interest.</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Loan without financial need?</h3>
                    <p className="text-muted-foreground mb-4"><strong>Yes</strong> — you can always apply for a Direct Stafford Loan.</p>
                    <p className="text-muted-foreground">Neither of these loans is based on financial need; they are available to help cover your educational expenses regardless of income level.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">PLUS Loans (Parent Loans)</h3>
                    <p className="text-muted-foreground mb-4">The Federal Direct Parent PLUS Loan helps parents of dependent students pay for college.</p>
                    
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                      <li>Credit-based, with a fixed 8.94% interest rate (plus 4.228% origination fee).</li>
                      <li>Interest accrues immediately.</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">How to Apply for PLUS Loans</h4>
                    <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-6">
                      <li>Submit the FAFSA (include School Code: <strong>041273</strong>).</li>
                      <li>Parent completes PLUS Loan Application, Entrance Counseling, and MPN.</li>
                      <li>Submit PLUS Loan Request Form to the Financial Aid Department.</li>
                      <li>A credit check is performed. If approved, eligibility is confirmed, and you will be notified.</li>
                    </ol>

                    <h4 className="text-lg font-semibold mb-3">Parent Eligibility</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                      <li>✅ Biological, adoptive, or step-parent of a dependent undergraduate student.</li>
                      <li>✅ No adverse credit history (or obtain an eligible endorser).</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Notes</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Parents borrowing for more than one student must complete a separate MPN for each.</li>
                      <li>Credit issues can be resolved with an endorser (cannot be the student).</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Entrance & Exit Counseling</h3>
                    
                    <h4 className="text-lg font-semibold mb-3">Entrance Counseling</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                      <li>✅ Required for all first-time borrowers.</li>
                      <li>✅ Explains loan terms, repayment obligations, and borrower rights.</li>
                      <li>✅ Complete online: <a href="https://studentaid.gov/entrance-counseling/" className="text-primary underline" target="_blank" rel="noopener noreferrer">Entrance Counseling</a>.</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Master Promissory Note (MPN)</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                      <li>✅ Legal agreement to repay loans and interest.</li>
                      <li>✅ Explains terms, interest, deferment, and cancellation options.</li>
                      <li>✅ Complete online: <a href="https://studentaid.gov/mpn/" className="text-primary underline" target="_blank" rel="noopener noreferrer">Master Promissory Note (MPN)</a>.</li>
                      <li>✅ Usually valid for up to 10 years for additional loans.</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Exit Counseling</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>✅ Required before you graduate, withdraw, or drop below half-time.</li>
                      <li>✅ Prepares you for repayment and explains responsibilities.</li>
                      <li>✅ Complete online: <a href="https://studentaid.gov/exit-counseling/" className="text-primary underline" target="_blank" rel="noopener noreferrer">Exit Counseling</a>.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Additional Information</h3>
                    
                    <h4 className="text-lg font-semibold mb-3">Average Student Loan Debt (2024)</h4>
                    <p className="text-muted-foreground mb-6">💲 $6,807 at graduation</p>

                    <h4 className="text-lg font-semibold mb-3">Cohort Default Rate (CDR)</h4>
                    <p className="text-muted-foreground mb-6">The CDR measures the percentage of borrowers who default on federal loans within three years of entering repayment. Rates are updated annually by the U.S. Department of Education.</p>

                    <h4 className="text-lg font-semibold mb-3">NSLDS (National Student Loan Data System)</h4>
                    <p className="text-muted-foreground mb-4">The NSLDS provides a centralized view of your federal loan and grant data.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Access: <a href="https://nsldsfap.ed.gov/" className="text-primary underline" target="_blank" rel="noopener noreferrer">NSLDS Student Access</a>.</li>
                      <li>Note: Loan data is shared with authorized agencies, lenders, and institutions.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Verification */}
            <TabsContent value="verification" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Verification</h2>
                  <p className="text-muted-foreground mb-4">The U.S. Department of Education requires schools to verify the accuracy of information provided on the FAFSA.</p>
                  <p className="text-muted-foreground mb-6">Verification ensures that federal student aid is awarded equitably and in compliance with federal law.</p>
                  
                  <p className="text-muted-foreground mb-2">Students are selected for verification by the Federal Processor and notified via their Student Aid Index (SAI).</p>
                  <p className="text-muted-foreground mb-6">Columbia College may also select students if conflicting information is identified.</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Verification Process</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Students selected for verification will see a notice on their Student Aid Report (SAR).</li>
                      <li>Notification is typically sent within 3–4 business days after filing the FAFSA.</li>
                      <li>The Financial Aid Office receives the FAFSA results and contacts students by phone and/or email, sending a Verification Letter and Worksheet.</li>
                      <li>The letter will list all required documents, which must be submitted along with the worksheet.</li>
                      <li>Submit all signed documents to the Financial Aid Office at least 30 days before the start of your next payment period.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Elements That May Be Verified</h3>
                    <p className="text-muted-foreground mb-4">The following FAFSA data elements may require verification:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Adjusted Gross Income</li>
                      <li>Income Earned from Work</li>
                      <li>U.S. Income Tax Paid</li>
                      <li>Untaxed Portions of IRA Distributions</li>
                      <li>Untaxed Portions of Pensions</li>
                      <li>IRA Deductions and Payments</li>
                      <li>Tax-Exempt Interest Income</li>
                      <li>Education Credits</li>
                      <li>Foreign Income Exempt from Federal Taxation</li>
                      <li>Family Size</li>
                      <li>Identity</li>
                      <li>Statement of Educational Purpose (SEP)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Verification Groups (2025–26)</h3>
                    <p className="text-muted-foreground mb-4">For the 2025–2026 award year, there are three FAFSA verification groups.</p>
                    <p className="text-muted-foreground mb-6">The Office of Financial Aid will tell you which group you've been assigned to and what documents you need to submit.</p>

                    <h4 className="text-lg font-semibold mb-3">V1 – Standard</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                      <li>IRS Tax Return Transcript for 2023 (for both student and spouse/parents if applicable)</li>
                      <li>Income earned from work (IRS W-2 forms)</li>
                      <li>Family size</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">V4 – Custom</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                      <li>Valid, unexpired government-issued photo ID (e.g., U.S. passport, driver's license, state ID)</li>
                      <li>Statement of Educational Purpose (SEP)</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">V5 – Aggregate</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                      <li>All documents required for V1 and V4</li>
                    </ul>

                    <p className="text-muted-foreground mb-6"><strong>Note:</strong> If you did not file a 2023 tax return, you must provide documentation from the IRS confirming that a 2023 income tax return was not filed.</p>

                    <p className="text-muted-foreground mb-2">You may also need to submit the following:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Columbia College Independent or Dependent Verification Worksheet</li>
                      <li>Any additional documents requested as part of the Verification Process</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Income Information for Tax Filers</h3>
                    <p className="text-muted-foreground mb-4">If FAFSA data was not transferred directly from the IRS:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Submit an 2023 Federal IRS Tax Return Transcript (request using IRS Form 4506-T at <a href="http://www.irs.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.irs.gov</a>) or a signed copy of the filed tax return with schedules.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Income Information for Non-Tax Filers</h3>
                    <p className="text-muted-foreground mb-4">If not required to file taxes:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Submit a signed statement certifying:
                        <ul className="list-disc pl-6 space-y-1 mt-2">
                          <li>You were not required to file for 2023</li>
                          <li>Your sources and amounts of income</li>
                        </ul>
                      </li>
                      <li>Provide W-2s (or equivalents) for each source of 2023 income</li>
                      <li>Verification of non-filing (dated on/after October 1, 2024)</li>
                    </ul>
                    <p className="text-muted-foreground">For residents of U.S. territories or Freely Associated States, substitute documentation is acceptable.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">If W-2 is Not Available</h3>
                    <p className="text-muted-foreground mb-4">If a W-2 is missing:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Request a replacement from your employer</li>
                      <li>Or submit a signed statement including income amounts, sources, and explanation for why W-2 is unavailable</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">How to Request an IRS Tax Return Transcript</h3>
                    <p className="text-muted-foreground mb-4">To request your Federal Income Tax Return Transcript (not a Tax Account Transcript) from the IRS, choose one of the following methods. This service is free of charge.</p>
                    
                    <h4 className="text-lg font-semibold mb-3">Option 1: Online (Immediate)</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Go to <a href="http://www.irs.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.irs.gov</a> and click Get Your Tax Record.</li>
                      <li>Select Get Transcript Online.</li>
                      <li>Request the Return Transcript (not the Account Transcript).</li>
                      <li>To use this service, you must have:
                        <ul className="list-disc pl-6 space-y-1 mt-2">
                          <li>A valid email address</li>
                          <li>A text-enabled mobile phone in your name (pay-as-you-go plans not accepted)</li>
                          <li>Specific financial account numbers (e.g., credit card, mortgage, or auto loan)</li>
                        </ul>
                      </li>
                      <li>The transcript will display online after completing the IRS's two-step authentication.</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Option 2: Online (Mailed Transcript)</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Go to <a href="http://www.irs.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.irs.gov</a> and click Get Your Tax Record.</li>
                      <li>Select Get Transcript by Mail and request the Return Transcript.</li>
                      <li>The transcript will arrive within 10 business days.</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Option 3: Telephone (Mailed Transcript)</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Call IRS at 1-800-908-9946</li>
                      <li>The transcript will arrive within 10 business days.</li>
                    </ul>

                    <p className="text-muted-foreground mb-3 font-semibold">If the above options don't work:</p>

                    <h4 className="text-lg font-semibold mb-3">Option 4: Paper Request (Form 4506T-EZ or 4506-T)</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Complete IRS Form 4506T-EZ or 4506-T.</li>
                      <li>(Download 4506T-EZ here.)</li>
                      <li>Mail or fax the completed form to the appropriate IRS address or fax number listed on page 2 of the form.</li>
                      <li>Transcripts are generally mailed within 5–10 business days after the IRS processes your request.</li>
                      <li>If the information on your form does not match IRS records, you will be notified that your transcript cannot be provided.</li>
                    </ul>

                    <p className="text-muted-foreground mb-3 font-semibold">If the IRS cannot provide your tax transcript:</p>
                    <p className="text-muted-foreground mb-2">You must submit all four of the following documents to Columbia College:</p>
                    <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>A signed copy of your prior year tax return</li>
                      <li>Printed IRS web pages showing the error message(s)</li>
                      <li>A completed and signed copy of Form 4506T-EZ</li>
                      <li>The IRS response to your 4506T-EZ, signed and dated by you</li>
                    </ol>

                    <p className="text-muted-foreground">For tax non-filers, use IRS Form 4506-T and check box #7 ("Verification of Non-filing").</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Corrections & Updates</h3>
                    <p className="text-muted-foreground mb-4">Students may correct FAFSA information:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>On the SAR (sign and return)</li>
                      <li>Online at <a href="https://fafsa.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">fafsa.gov</a></li>
                    </ul>
                    <p className="text-muted-foreground">📌 Dependent students must have a parent signature on corrections affecting parental information.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Deadlines & Consequences</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>New & renewal students must submit verification documents before the start of the new session.</li>
                      <li>Late submissions: at least 30 days before the next payment period.</li>
                      <li>📌 Federal aid cannot be disbursed until verification is complete.</li>
                    </ul>

                    <p className="text-muted-foreground mb-2 font-semibold">If not completed:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>You must deposit a check for half-session tuition and fees, held until verification is complete</li>
                      <li>If completed in time, the check is returned</li>
                      <li>If not, the check is deposited toward tuition</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Contact Information</h3>
                    <p className="text-muted-foreground mb-2">Submit verification documents by mail, fax, or email:</p>
                    <p className="text-muted-foreground">📧 <a href="mailto:financialaid@ccdc.edu" className="text-primary underline">financialaid@ccdc.edu</a></p>
                    <p className="text-muted-foreground">📞 (703) 206-0508</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Policies, Rules & Regulations */}
            <TabsContent value="policies" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Policies, Rules & Regulations</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">How is financial aid decided?</h3>
                    <p className="text-muted-foreground mb-4">If you meet the basic eligibility criteria for federal student aid, the Financial Aid Office at your college or career school determines how much aid you're eligible to receive.</p>
                    
                    <p className="text-muted-foreground mb-2">Your eligibility depends on:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Your Student Aid Index (SAI) (from the 2025–26 FAFSA)</li>
                      <li>Your year in school</li>
                      <li>Your enrollment status (full-time, part-time, etc.)</li>
                      <li>The cost of attendance (COA) at your school</li>
                    </ul>

                    <p className="text-muted-foreground mb-2">Here's how the Financial Aid Office calculates your aid:</p>
                    <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>They determine your school's Cost of Attendance (COA).</li>
                      <li>They consider your SAI (or EFC).</li>
                      <li>They subtract your SAI/EFC from the COA to determine your financial need and the amount of need-based aid you can receive.</li>
                      <li>To calculate your non-need-based aid, they subtract any aid already awarded from your COA.</li>
                    </ol>

                    <p className="text-muted-foreground mb-2 font-semibold">Formula:</p>
                    <div className="bg-muted p-4 rounded-lg mb-4">
                      <p className="font-mono text-center">Cost of Attendance (COA) – Student Aid Index (SAI) = Financial Need</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Awarding of Federal (Title IV) Funds</h3>
                    <p className="text-muted-foreground mb-4">All Title IV funds are awarded based on information provided in the FAFSA. You must complete the FAFSA to be eligible: <a href="https://fafsa.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">fafsa.gov</a></p>
                    
                    <p className="text-muted-foreground mb-4">The 2025–2026 school year covers July 1, 2025 – June 30, 2026. The federal expiration date for this award year is June 30, 2026.</p>
                    
                    <p className="text-muted-foreground mb-4">Once the FAFSA is processed, the school receives an Institutional Student Information Record (ISIR) summarizing your FAFSA. Awards are made on a first-come, first-served basis.</p>
                    
                    <p className="text-muted-foreground mb-2">Based on your enrollment, an estimated Cost of Attendance (COA) is assigned for packaging purposes. COA includes:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Tuition and Fees</li>
                      <li>Books and Supplies</li>
                      <li>Personal Expenses</li>
                      <li>Transportation Costs</li>
                      <li>Room and Board</li>
                    </ul>

                    <p className="text-muted-foreground mb-4">The Student Aid Index (SAI) is an eligibility index number calculated from your FAFSA. Colleges use the SAI to determine how much federal aid you qualify for.</p>
                    
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Most tax information is transferred directly from the IRS to the FAFSA if you consent.</li>
                      <li>Some applicants may need to manually provide tax information.</li>
                    </ul>

                    <p className="text-muted-foreground mb-2">Need-based aid is awarded if you demonstrate financial need and meet all other eligibility criteria.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>You cannot receive more need-based aid than your demonstrated need.</li>
                    </ul>

                    <p className="text-muted-foreground mb-2 font-semibold">Formula:</p>
                    <div className="bg-muted p-4 rounded-lg mb-4">
                      <p className="font-mono text-center">Cost of Attendance (COA) - Student Aid Index (SAI) = Financial Need</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Packaging Methodology for Undergraduate Students</h3>
                    <p className="text-muted-foreground mb-4">Pell Grants are automatically awarded based on your SAI and the U.S. Department of Education's Pell tables.</p>
                    
                    <p className="text-muted-foreground mb-2">Columbia College Scholarship eligibility is determined based on the following:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>U.S. citizen or eligible non-citizen</li>
                      <li>FAFSA filed by school's deadline</li>
                      <li>Enrolled full-time or part-time in a certificate or associate program (ESL excluded)</li>
                      <li>Demonstrated significant financial need with a low SAI</li>
                      <li>Award amounts depend on program tuition on the disbursement date at the start of the term.</li>
                    </ul>

                    <p className="text-muted-foreground mb-4">All institutionally awarded scholarships and merit-based grants are included in the aid package.</p>
                    
                    <p className="text-muted-foreground">Eligibility for Subsidized and/or Unsubsidized Direct Loans is calculated and added to your package if applicable.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Financial Aid Rights & Responsibilities</h3>
                    <p className="text-muted-foreground mb-2">Academic sessions at Columbia College for the 2025–2026 year are designated as:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>2025 Summer B</li>
                      <li>2025 Fall</li>
                      <li>2025 Winter</li>
                      <li>2026 Spring I</li>
                      <li>2026 Spring II</li>
                      <li>2026 Summer A</li>
                    </ul>

                    <p className="text-muted-foreground mb-4">Financial aid is based on your demonstrated financial need (as calculated from your FAFSA) and your estimated costs. Awards depend on whether you are enrolled part-time or full-time for each 25-week payment period.</p>
                    
                    <p className="text-muted-foreground mb-4">Once school begins each payment period, your grants and scholarships are applied directly to your student account.</p>
                    
                    <p className="text-muted-foreground mb-2">Pell and Columbia College Scholarship amounts are estimated based on:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Pending federal funding confirmation</li>
                      <li>Verification of your reported financial information and your Student Aid Index (SAI)</li>
                    </ul>

                    <p className="text-muted-foreground mb-4">Loan funds are applied only after you sign the required promissory note(s) and complete Entrance Counseling.</p>
                    
                    <p className="text-muted-foreground mb-2">First-time borrowers of Federal Direct Student Loans must complete an MPN and Entrance Counseling at: <a href="https://studentloans.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">studentloans.gov</a>.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Counseling helps you understand your rights and obligations as a borrower.</li>
                      <li>Master Promissory Note (MPN): <a href="https://studentaid.gov/mpn/" className="text-primary underline" target="_blank" rel="noopener noreferrer">studentaid.gov/mpn/</a></li>
                      <li>Entrance Counseling: <a href="https://studentaid.gov/entrance-counseling/" className="text-primary underline" target="_blank" rel="noopener noreferrer">studentaid.gov/entrance-counseling/</a></li>
                    </ul>

                    <p className="text-muted-foreground mb-2">Student and parent borrowers of Title IV and HEA loans:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Columbia College reports loan information to the National Student Loan Data System (NSLDS).</li>
                      <li>Data is accessible by guaranty agencies, lenders, and authorized schools.</li>
                    </ul>

                    <p className="text-muted-foreground mb-4">Loan-eligible students wishing to purchase books and supplies with a credit balance may request this during the first week of classes (before refunds are processed).</p>
                    
                    <p className="text-muted-foreground mb-2">Any outside funding sources (e.g., private scholarships, grants) must be reported to the Financial Aid Office.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Adjustments may be made, typically by reducing loan amounts.</li>
                    </ul>

                    <p className="text-muted-foreground mb-2">Exit Counseling is required at <a href="https://studentloans.gov/exit-counseling" className="text-primary underline" target="_blank" rel="noopener noreferrer">studentloans.gov/exit-counseling</a> before you:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Graduate</li>
                      <li>Leave school</li>
                      <li>Drop below half-time enrollment</li>
                    </ul>
                    <p className="text-muted-foreground mb-4">This counseling prepares you for loan repayment and explains your responsibilities.</p>

                    <p className="text-muted-foreground mb-4">Students must maintain Satisfactory Academic Progress (SAP) as defined by Columbia College to continue receiving aid.</p>
                    
                    <p className="text-muted-foreground mb-2">All aid is subject to verification of the information you submitted.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>You or your parents may be required to complete the IRS Data Retrieval process or submit federal tax transcripts.</li>
                    </ul>

                    <p className="text-muted-foreground mb-4">A billing statement is mailed before each session; payment is due by the start of the new session.</p>
                    
                    <p className="text-muted-foreground mb-2">Aid offers are valid for one academic year.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>You must file a new FAFSA each year.</li>
                      <li>Your aid may vary from year to year depending on need and eligibility.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Financial Aid Professional Judgment</h3>
                    
                    <h4 className="text-lg font-semibold mb-3">Introduction & Purpose</h4>
                    <p className="text-muted-foreground mb-4">The FAFSA Simplification Act (the Act) updated rules for professional judgment under section 479A of the HEA.</p>
                    
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li><strong>Special Circumstances:</strong> Changes in financial situations (e.g., job loss) that justify adjustments to Cost of Attendance (COA) or Student Aid Index (SAI).</li>
                      <li><strong>Unusual Circumstances:</strong> Unique situations (e.g., human trafficking, refugee status, parental abuse/abandonment, incarceration) that justify adjusting a student's dependency status (dependency override).</li>
                    </ul>

                    <p className="text-muted-foreground mb-4">A student may qualify for both special and unusual circumstances.</p>
                    <p className="text-muted-foreground mb-4">Financial Aid Administrators (FAAs) may adjust aid on a case-by-case basis, with proper documentation.</p>
                    <p className="text-muted-foreground mb-6">See GEN-22-15 for full guidance on changes implemented beginning with the 2025–26 Award Year.</p>

                    <h4 className="text-lg font-semibold mb-3">Examples of Special Circumstances</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Change in employment status, income, or assets</li>
                      <li>Change in housing status (e.g., homelessness)</li>
                      <li>Tuition expenses at an elementary/secondary school</li>
                      <li>Additional family members in college</li>
                      <li>Uncovered medical, dental, or nursing home expenses</li>
                      <li>Child or dependent care expenses</li>
                      <li>Severe disability of the student or household member</li>
                      <li>Other documented changes affecting cost or ability to pay</li>
                    </ul>

                    <p className="text-muted-foreground mb-2">The Head Financial Aid Administrator is responsible for making reasonable, fully documented decisions.</p>
                    <p className="text-muted-foreground mb-6">All decisions are final; there is no appeal process.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Dependency Status and Overrides</h3>
                    
                    <h4 className="text-lg font-semibold mb-3">Unusual Circumstances</h4>
                    <p className="text-muted-foreground mb-4">Under HEA Sec. 480(d)(9), additional unusual circumstances may justify overriding dependency status if the student cannot contact parents or contact poses a risk.</p>
                    
                    <p className="text-muted-foreground mb-2">Examples include:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Human trafficking (Trafficking Victims Protection Act of 2000)</li>
                      <li>Refugee or asylum status</li>
                      <li>Parental abandonment or estrangement</li>
                      <li>Student or parental incarceration</li>
                    </ul>

                    <p className="text-muted-foreground mb-6">These situations do not disqualify a student from being classified as homeless or at-risk youth.</p>

                    <h4 className="text-lg font-semibold mb-3">Conditions That Do Not Warrant Override</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Parents refuse to contribute financially</li>
                      <li>Parents refuse to provide FAFSA or verification information</li>
                      <li>Parents do not claim the student as a dependent for tax purposes</li>
                      <li>Student claims total self-sufficiency</li>
                    </ul>

                    <p className="text-muted-foreground mb-6">An aid administrator may override only from dependent to independent, not the reverse.</p>

                    <h4 className="text-lg font-semibold mb-3">Requesting a Dependency Override</h4>
                    <p className="text-muted-foreground mb-2">To request an override:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Submit a written explanation of your circumstances.</li>
                      <li>Include independent third-party documentation (e.g., letters from social workers, clergy, counselors, doctors familiar with your situation).</li>
                      <li>Include your federal income tax transcripts for the current and prior year.</li>
                      <li>Send all documentation to the Office of Student Financial Assistance.</li>
                      <li>You will receive a written response within 10 business days.</li>
                    </ul>

                    <p className="text-muted-foreground">Dependency overrides are valid for one year only; continued eligibility must be re-verified annually.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Estimated Cost of Attendance (COA)</h3>
                    <p className="text-muted-foreground mb-4">Below are standard estimates for full-time Cost of Attendance (COA) for the 2025–2026 Award Year.</p>
                    <p className="text-muted-foreground mb-6">These can be adjusted for variations in tuition rates.</p>

                    <h4 className="text-lg font-semibold mb-3">Certificate Programs</h4>
                    <div className="overflow-x-auto mb-6">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-3 text-left">Budget Item</th>
                            <th className="border border-border p-3 text-left">VESL</th>
                            <th className="border border-border p-3 text-left">Massage Therapy</th>
                            <th className="border border-border p-3 text-left">Dental Lab Tech</th>
                            <th className="border border-border p-3 text-left">Culinary Arts</th>
                            <th className="border border-border p-3 text-left">Cosmetology</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-border p-3">Tuition</td>
                            <td className="border border-border p-3">$9,200</td>
                            <td className="border border-border p-3">$10,200</td>
                            <td className="border border-border p-3">$16,500</td>
                            <td className="border border-border p-3">$12,040</td>
                            <td className="border border-border p-3">$11,900</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Housing & Meals</td>
                            <td className="border border-border p-3">$18,185</td>
                            <td className="border border-border p-3">$10,911</td>
                            <td className="border border-border p-3">$18,185</td>
                            <td className="border border-border p-3">$18,185</td>
                            <td className="border border-border p-3">$18,185</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Personal Expenses</td>
                            <td className="border border-border p-3">$4,729</td>
                            <td className="border border-border p-3">$2,837</td>
                            <td className="border border-border p-3">$4,729</td>
                            <td className="border border-border p-3">$4,729</td>
                            <td className="border border-border p-3">$4,729</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Transportation</td>
                            <td className="border border-border p-3">$2,365</td>
                            <td className="border border-border p-3">$1,419</td>
                            <td className="border border-border p-3">$2,365</td>
                            <td className="border border-border p-3">$2,365</td>
                            <td className="border border-border p-3">$2,365</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Books & Supplies</td>
                            <td className="border border-border p-3">$680</td>
                            <td className="border border-border p-3">$330</td>
                            <td className="border border-border p-3">$1,500</td>
                            <td className="border border-border p-3">$400</td>
                            <td className="border border-border p-3">$1,500</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Obtaining a License</td>
                            <td className="border border-border p-3">N/A</td>
                            <td className="border border-border p-3">$405</td>
                            <td className="border border-border p-3">N/A</td>
                            <td className="border border-border p-3">N/A</td>
                            <td className="border border-border p-3">$304</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Financial Aid Student Fee</td>
                            <td className="border border-border p-3">N/A</td>
                            <td className="border border-border p-3">N/A</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Application Fee</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                          </tr>
                          <tr className="bg-muted font-semibold">
                            <td className="border border-border p-3">Total COA</td>
                            <td className="border border-border p-3">$35,258</td>
                            <td className="border border-border p-3">$26,202</td>
                            <td className="border border-border p-3">$43,478</td>
                            <td className="border border-border p-3">$37,918</td>
                            <td className="border border-border p-3">$39,182</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h4 className="text-lg font-semibold mb-3">Associate Programs</h4>
                    <div className="overflow-x-auto mb-6">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-3 text-left">Budget Item</th>
                            <th className="border border-border p-3 text-left">Dental Lab Tech</th>
                            <th className="border border-border p-3 text-left">Culinary Arts</th>
                            <th className="border border-border p-3 text-left">Business Admin</th>
                            <th className="border border-border p-3 text-left">Information Tech</th>
                            <th className="border border-border p-3 text-left">Technical & Business English</th>
                            <th className="border border-border p-3 text-left">Early Childhood Education</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-border p-3">Tuition</td>
                            <td className="border border-border p-3">$22,085</td>
                            <td className="border border-border p-3">$18,560</td>
                            <td className="border border-border p-3">$14,400</td>
                            <td className="border border-border p-3">$14,400</td>
                            <td className="border border-border p-3">$14,400</td>
                            <td className="border border-border p-3">$14,400</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Housing & Meals</td>
                            <td className="border border-border p-3">$18,185</td>
                            <td className="border border-border p-3">$18,185</td>
                            <td className="border border-border p-3">$18,185</td>
                            <td className="border border-border p-3">$18,185</td>
                            <td className="border border-border p-3">$18,185</td>
                            <td className="border border-border p-3">$18,185</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Personal Expenses</td>
                            <td className="border border-border p-3">$4,729</td>
                            <td className="border border-border p-3">$4,729</td>
                            <td className="border border-border p-3">$4,729</td>
                            <td className="border border-border p-3">$4,729</td>
                            <td className="border border-border p-3">$4,729</td>
                            <td className="border border-border p-3">$4,729</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Transportation</td>
                            <td className="border border-border p-3">$2,365</td>
                            <td className="border border-border p-3">$2,365</td>
                            <td className="border border-border p-3">$2,365</td>
                            <td className="border border-border p-3">$2,365</td>
                            <td className="border border-border p-3">$2,365</td>
                            <td className="border border-border p-3">$2,365</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Books & Supplies</td>
                            <td className="border border-border p-3">$1,500</td>
                            <td className="border border-border p-3">$400</td>
                            <td className="border border-border p-3">$1,803</td>
                            <td className="border border-border p-3">$1,803</td>
                            <td className="border border-border p-3">$1,803</td>
                            <td className="border border-border p-3">$1,803</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Financial Aid Student Fee</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Application Fee</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                            <td className="border border-border p-3">$100</td>
                          </tr>
                          <tr className="bg-muted font-semibold">
                            <td className="border border-border p-3">Total COA</td>
                            <td className="border border-border p-3">$49,063</td>
                            <td className="border border-border p-3">$44,438</td>
                            <td className="border border-border p-3">$41,681</td>
                            <td className="border border-border p-3">$41,681</td>
                            <td className="border border-border p-3">$41,681</td>
                            <td className="border border-border p-3">$41,681</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Federal Aid Refund & Return of Title IV Funds (R2T4) Policy</h3>
                    
                    <h4 className="text-lg font-semibold mb-3">Purpose</h4>
                    <p className="text-muted-foreground mb-2">This policy explains how federal Title IV funds are handled when a student withdraws from all courses.</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Title IV aid is awarded assuming the student attends the entire payment period.</li>
                      <li>If you withdraw before completing 60% of the period, you may owe back part of the aid.</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">How Withdrawal Affects Financial Aid</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>If you withdraw before completing 60% of the payment period, only the earned portion of Title IV aid is retained; the rest is returned.</li>
                      <li>After 60% completion, all aid for the period is considered earned.</li>
                      <li>If you never begin attendance, all Title IV aid is canceled.</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Withdrawal Date</h4>
                    <p className="text-muted-foreground mb-4">Your withdrawal date for R2T4 purposes is your last date of attendance (with academic engagement) as documented.</p>

                    <h4 className="text-lg font-semibold mb-3">Credit Balances</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Any pending credit balances are held until the R2T4 calculation is complete.</li>
                      <li>If entitled to a credit balance, it will be disbursed within 14 days of calculation.</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">R2T4 Calculation Steps</h4>
                    <p className="text-muted-foreground mb-2 font-semibold">Step 1: Identify Title IV Aid</p>
                    <p className="text-muted-foreground mb-4">Total Title IV aid disbursed (or could have been disbursed) at time of withdrawal.</p>

                    <p className="text-muted-foreground mb-2 font-semibold">Step 2: Percentage of Aid Earned</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Days completed ÷ Total days in period (excluding breaks &gt;5 days) = % completed</li>
                      <li>If ≥ 60%, 100% of aid is earned.</li>
                    </ul>

                    <p className="text-muted-foreground mb-2 font-semibold">Step 3: Earned Aid</p>
                    <p className="text-muted-foreground mb-4">Total aid × % completed = Earned aid</p>

                    <p className="text-muted-foreground mb-2 font-semibold">Step 4: Unearned Aid to Be Returned</p>
                    <p className="text-muted-foreground mb-4">Disbursed aid – Earned aid = Unearned aid to return</p>

                    <h4 className="text-lg font-semibold mb-3">Order of Funds Returned</h4>
                    <p className="text-muted-foreground mb-2">If funds must be returned, they are applied in this order:</p>
                    <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Unsubsidized Federal Stafford Loans</li>
                      <li>Subsidized Federal Stafford Loans</li>
                      <li>Federal PLUS Loans</li>
                      <li>Federal Pell Grants</li>
                      <li>Columbia College Scholarship</li>
                    </ol>

                    <h4 className="text-lg font-semibold mb-3">Responsibilities</h4>
                    <p className="text-muted-foreground mb-2 font-semibold">School Responsibilities</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Inform students about this policy.</li>
                      <li>Identify affected students and calculate R2T4.</li>
                      <li>Notify students of any balance owed.</li>
                      <li>Return unearned Title IV aid within 45 days.</li>
                      <li>Notify borrower of Post-Withdrawal Disbursement eligibility if applicable.</li>
                    </ul>

                    <p className="text-muted-foreground mb-2 font-semibold">Student Responsibilities</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Understand this policy and how withdrawing affects your aid.</li>
                      <li>Pay any outstanding balance due to R2T4.</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Loan Repayment</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Loan grace period starts on withdrawal date or drop below half-time.</li>
                      <li>Contact your servicer about repayment arrangements.</li>
                      <li>Non-repayment may make you ineligible for future aid and put you in default.</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Consequences of Withdrawal</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>Outstanding balances to Columbia College or Department of Education must be resolved before future enrollment or transcript release.</li>
                      <li>Withdrawals may affect your Satisfactory Academic Progress (SAP) and future aid eligibility.</li>
                    </ul>

                    <h4 className="text-lg font-semibold mb-3">Policy Updates</h4>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                      <li>This policy is reviewed and updated regularly.</li>
                      <li>You are responsible for complying with the most current version.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">HEOA Consumer Information</h3>
                    <p className="text-muted-foreground">Learn more about the Higher Education Opportunity Act (HEOA) at:</p>
                    <p className="text-muted-foreground">🌐 <a href="https://www2.ed.gov/" className="text-primary underline" target="_blank" rel="noopener noreferrer">U.S. Department of Education</a></p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Forms */}
            <TabsContent value="forms" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Forms</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Verification Forms</h3>
                    <p className="text-muted-foreground mb-4 font-semibold">2025–2026 Award Year</p>
                    
                    <div className="overflow-x-auto mb-6">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-3 text-left">Worksheet Type</th>
                            <th className="border border-border p-3 text-left">Notes</th>
                            <th className="border border-border p-3 text-left">Forms</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-border p-3">Dependent Verification Worksheet</td>
                            <td className="border border-border p-3">If selected for verification by federal processor (studentaid.gov), Financial Aid will not accept a copy of Tax Returns.</td>
                            <td className="border border-border p-3">
                              <div className="space-y-1">
                                <div><a href="#" className="text-primary underline">V1 Worksheet</a></div>
                                <div><a href="#" className="text-primary underline">V4 Worksheet</a></div>
                                <div><a href="#" className="text-primary underline">V5 Worksheet</a></div>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">Independent Verification Worksheet</td>
                            <td className="border border-border p-3">If selected for verification by federal processor (studentaid.gov), Financial Aid will not accept a copy of Tax Returns.</td>
                            <td className="border border-border p-3">
                              <div className="space-y-1">
                                <div><a href="#" className="text-primary underline">V1 Worksheet</a></div>
                                <div><a href="#" className="text-primary underline">V4 Worksheet</a></div>
                                <div><a href="#" className="text-primary underline">V5 Worksheet</a></div>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Other Forms</h3>
                    <p className="text-muted-foreground mb-4 font-semibold">2025–2026 Award Year</p>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-3 text-left">Form Name</th>
                            <th className="border border-border p-3 text-left">Link</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-border p-3">001 Financial Aid Student Enrollment Acknowledgement</td>
                            <td className="border border-border p-3">
                              <a href="#" className="text-primary underline">001 Enrollment Acknowledgement</a>
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">004 Direct Loan Request Form</td>
                            <td className="border border-border p-3">
                              <a href="#" className="text-primary underline">004 Direct Loan Request Form</a>
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-border p-3">005 PLUS Loan Request Form</td>
                            <td className="border border-border p-3">
                              <a href="#" className="text-primary underline">005 PLUS Loan Request Form</a>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Resources */}
            <TabsContent value="resources" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-4">Resources</h2>
                </div>

                <div className="space-y-6">
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li><a href="#" className="text-primary underline" target="_blank" rel="noopener noreferrer">Federal Student Aid Estimator</a></li>
                    <li><a href="#" className="text-primary underline" target="_blank" rel="noopener noreferrer">Federal Student Aid YouTube Channel</a></li>
                    <li><a href="#" className="text-primary underline" target="_blank" rel="noopener noreferrer">FAFSA FAQ</a></li>
                  </ul>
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

export default FinancialAid;
