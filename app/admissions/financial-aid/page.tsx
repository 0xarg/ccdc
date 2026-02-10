"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import ContentSection from "@/components/shared/ContentSection";
import AIChatbot from "@/components/AIChatbot";
import { cn } from "@/lib/utils";
import financialAidHero from "@/assets/financial-aid-hero.jpg";

const subNavItems = [
  { label: "Tuition & Costs", href: "/admissions/tuition-costs" },
  { label: "How to Apply", href: "/admissions/how-to-apply" },
  { label: "Financial Aid", href: "/admissions/financial-aid" },
  { label: "FAFSA & FAQ", href: "/admissions/fafsa-faq" },
];

const sidebarNav = [
  { id: "eligibility", label: "Eligibility Requirements for FAFSA" },
  { id: "applying", label: "Applying for Financial Aid" },
  { id: "deadlines", label: "Financial Aid Deadlines" },
  { id: "grants", label: "Grants & Scholarships" },
  { id: "loans", label: "Loans and Requirements" },
  { id: "verification", label: "Verification" },
  { id: "policies", label: "Policies, Rules & Regulations" },
  { id: "forms", label: "Forms" },
  { id: "resources", label: "Resources" },
];

const FinancialAid = () => {
  const [activeSection, setActiveSection] = useState("eligibility");

  const renderContent = () => {
    switch (activeSection) {
      case "eligibility":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">Eligibility Requirements for FAFSA (2025–26 Award Year)</h2>
              <p className="text-muted-foreground mb-6">To be eligible for federal student aid, you must:</p>
            </div>

            <div className="space-y-6">
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Demonstrate financial need for need-based federal aid programs.</li>
                <li>Be a U.S. citizen or an eligible noncitizen (see below).</li>
                <li>Have a valid Social Security number (except students from the Republic of the Marshall Islands, Federated States of Micronesia, or the Republic of Palau).</li>
                <li>Be enrolled or accepted as a regular student in an eligible degree or certificate program.</li>
                <li>Maintain satisfactory academic progress (SAP).</li>
                <li>Provide consent for your federal tax information to be transferred into your FAFSA form.</li>
                <li>Sign the FAFSA certification statement confirming you are not in default on a federal loan, do not owe money on a federal grant, and will use aid for educational purposes.</li>
                <li>Show you are qualified to pursue a college or career education.</li>
              </ul>

              <div>
                <h3 className="text-xl font-semibold mb-3">Citizenship & Eligible Noncitizens</h3>
                <p className="text-muted-foreground mb-4">Many non-U.S. citizens qualify for federal student aid. You are considered an eligible noncitizen if:</p>
                
                <p className="text-muted-foreground mb-2 font-semibold">You are:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li>A U.S. national (including natives of American Samoa or Swains Island), or</li>
                  <li>A U.S. permanent resident (I-151, I-551, or I-551C "green card").</li>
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
                  <li>Maintain a minimum GPA of 2.0 (C average).</li>
                  <li>Complete at least two-thirds (67%) of attempted coursework.</li>
                  <li>Degree-seeking students must complete their program within 150% of the published length (e.g., a maximum of 90 attempted units to complete a 60-unit associate degree).</li>
                  <li>ESL students must complete their program within the regular published program length.</li>
                </ul>
                <p className="text-muted-foreground mb-4"><strong>Note:</strong> Students must meet all SAP standards listed above to keep receiving financial aid.</p>

                <h4 className="text-lg font-semibold mb-3">Attendance & Evaluation</h4>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li>Certificate program students must enroll in at least 18 credit hours/week.</li>
                  <li>Associate degree students must enroll in at least 12 credits/term.</li>
                  <li>SAP is evaluated every 10 weeks by the academic and financial aid offices.</li>
                  <li>Students not meeting SAP will receive a warning, probation, or dismissal notice.</li>
                  <li>Students may still enroll and receive aid unless officially dismissed by the college.</li>
                </ul>

                <h4 className="text-lg font-semibold mb-3">Additional Notes</h4>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li>Students missing class due to medical reasons must submit a doctor's note.</li>
                  <li>Missing a final exam prevents progression to the next level, regardless of attendance or other performance.</li>
                </ul>

                <h4 className="text-lg font-semibold mb-3">Student Responsibilities</h4>
                <p className="text-muted-foreground">Students are responsible for monitoring their own SAP and maintaining eligibility. The Financial Aid Office provides regular evaluations and notifications if you fall below standards.</p>
                <p className="text-muted-foreground mt-2"><strong>Note:</strong> The SAP policy for financial aid recipients differs from the College's academic progress policies managed by the Counseling Department.</p>
              </div>
            </div>
          </div>
        );

      case "applying":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">Applying for Financial Aid</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Create Your FSA ID: How to Set Up a StudentAid.gov Account</h3>
                <p className="text-muted-foreground mb-4">To create a StudentAid.gov account (FSA ID) with a username and password, follow these steps:</p>
                <ol className="list-decimal pl-6 space-y-2 text-muted-foreground">
                  <li>Go to Create Account.</li>
                  <li>Provide your name, date of birth, and Social Security number (if applicable).</li>
                  <li>Choose a unique username.</li>
                  <li>Enter your email address.</li>
                  <li>Create a strong password.</li>
                  <li>Enter your mailing address.</li>
                  <li>Enter your mobile phone number.</li>
                  <li>You can opt to register your phone to receive one-time secure codes if you forget your username or password.</li>
                  <li>You'll need to provide either your email or mobile number and opt into messaging before continuing.</li>
                  <li>Select your communication preferences.</li>
                  <li>Complete the challenge questions and answers for security purposes.</li>
                  <li>Review, confirm, and verify your information.</li>
                  <li>Agree to the terms and conditions.</li>
                  <li>Enable two-step verification by verifying your email and/or mobile phone.</li>
                  <li>You can also use an authenticator app.</li>
                  <li>Write down and save your back-up code.</li>
                </ol>
                <p className="text-muted-foreground mt-4">If you don't have a Social Security number, visit StudentAid.gov to learn more about creating an account without an SSN.</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">How to Apply for FAFSA</h3>
                <p className="text-muted-foreground mb-4">Follow these steps to complete your FAFSA:</p>
                <ol className="list-decimal pl-6 space-y-2 text-muted-foreground">
                  <li>Go to www.fafsa.gov and click Start New Form.</li>
                  <li>Complete and electronically submit the Free Application for Federal Student Aid (FAFSA).</li>
                  <li>Use Federal School Code 041273 for Columbia College.</li>
                  <li>Refer to Columbia College's FAFSA deadline.</li>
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
                  <li>(Note: You must provide consent and approval to disclose your federal tax information to be eligible for federal aid.)</li>
                  <li>Bank statements and records of investments, including net worth of investments, businesses, and farms (if applicable)</li>
                  <li>Records of untaxed income (if applicable)</li>
                  <li>Your FSA ID (username and password) to log in at StudentAid.gov and submit the FAFSA electronically</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Do I Need to File FAFSA Every Year?</h3>
                <p className="text-muted-foreground mb-4">✅ Yes! You must submit a FAFSA renewal each academic year, even if your financial situation hasn't changed. The FAFSA that launched on January 1, 2025 is for the 2025–2026 award year, which covers the period from July 1, 2025 through June 30, 2026. If you'll be enrolled in school during this time, you need to fill out the FAFSA again.</p>
                
                <h4 className="text-lg font-semibold mb-3">To renew your FAFSA:</h4>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Go to studentaid.gov and select Login.</li>
                  <li>You'll have the option to complete a FAFSA Renewal, which carries over much of your previous year's data.</li>
                  <li>If you provided your email address on last year's FAFSA, you'll also receive an email notification about FAFSA Renewal.</li>
                  <li>Filing a Renewal FAFSA is faster and easier than completing a new FAFSA.</li>
                  <li>You'll need your FSA ID username and password to access and renew your FAFSA.</li>
                  <li>If you haven't set up your FSA ID yet, you can create it here.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Haven't filed taxes or no income?</h3>
                <p className="text-muted-foreground mb-4">The FAFSA allows you to indicate your tax filing status accurately:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>If you plan to file taxes but haven't yet, select "Will File" and estimate your income for the tax-related questions.</li>
                  <li>If you didn't work and have no income, select "Not Going to File".</li>
                </ul>
                <p className="text-muted-foreground mt-4">Additionally, report any cash support you received from a friend or relative (other than your parents, if you are a dependent student).</p>
                <p className="text-muted-foreground">Cash support includes payments made on your behalf, such as rent or utility bills paid directly by someone else.</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Which parent to list?</h3>
                <p className="text-muted-foreground mb-4">When completing the FAFSA, you must report the information of the parent you lived with the most during the 12 months prior to completing the FAFSA.</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>It does not matter which parent claims you as a dependent for tax purposes.</li>
                  <li>If you didn't live with either parent or lived equally with both, report information for the parent who provided you with the most financial support during the past 12 months.</li>
                  <li>If neither parent provided support in the past year, report the parent who provided the most recent support.</li>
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
                <p className="text-muted-foreground mt-2">To review the full list of criteria, visit: www.studentaid.gov/dependency</p>
              </div>
            </div>
          </div>
        );

      case "deadlines":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">Financial Aid Deadlines</h2>
              <p className="text-muted-foreground mb-6">The 2025–26 Free Application for Federal Student Aid (FAFSA®) form is now available. Complete the form to apply for financial aid for college attendance between July 1, 2025, and June 30, 2026.</p>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-muted-foreground mb-4">To be considered for financial aid for the 2025–26 award year, you must meet the deadlines.</p>
                <div className="bg-primary/10 border-l-4 border-primary p-4 rounded-r-lg">
                  <p className="text-lg font-semibold">📅 Deadlines are 10 days before the start of each session.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case "grants":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">Grants & Scholarships</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Federal Pell Grant</h3>
                <p className="text-muted-foreground mb-4">A Federal Pell Grant is a form of financial aid that does not need to be repaid.</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Typically awarded to undergraduate students who have not yet earned a bachelor's or professional degree.</li>
                  <li>Award amounts for 2025–26 range from $767 to $7,395 per year, based on financial need (determined by FAFSA and the Federal Pell Grant Schedule).</li>
                  <li>To renew, you must file the FAFSA each year, demonstrate continued financial need, and maintain Satisfactory Academic Progress (SAP).</li>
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
                  <li>Students are ranked by SAI, starting with those at zero or negative SAI.</li>
                  <li>Remaining scholarship funds after initial disbursements are distributed to eligible students in subsequent sessions.</li>
                  <li>In the final session of an award year, any remaining funds are awarded to eligible FSEOG recipients with the lowest SAI who did not already receive Pell Grants.</li>
                </ul>

                <h4 className="text-lg font-semibold mb-3">Application Process</h4>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li>The Columbia College Scholarship application process is more competitive than the Federal Pell Grant process.</li>
                  <li>Priority funding is awarded to students with the greatest financial need.</li>
                  <li>To be eligible for a Columbia College Scholarship, students must complete the Free Application for Federal Student Aid (FAFSA) at <a href="mailto:http://studentaid.gov" className="text-primary underline">http://studentaid.gov</a>.</li>
                  <li>Students who qualify for a Federal Pell Grant and demonstrate financial need may receive the Columbia College Scholarship (subject to available funding).</li>
                  <li>If approved, the student's tuition account will be credited by the Financial Aid Office.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">School Scholarships</h3>
                <p className="text-muted-foreground mb-4">Columbia College also offers school-based scholarships for eligible students:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Students with excellent academic records may qualify.</li>
                  <li>The Presidential Scholarship is awarded to low-income VESL (Vocational ESL) students.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Application Form:</h3>
                <p className="text-muted-foreground">Scholarship/Grant Application: Fill out this form to apply Columbia College Scholarship and/or Presidential Grant</p>
              </div>
            </div>
          </div>
        );

      case "loans":
        return (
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
                
                <p className="text-muted-foreground">More details: Direct Subsidized Loan Time Limitation.</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">How to Apply for Direct Loans</h3>
                <ol className="list-decimal pl-6 space-y-2 text-muted-foreground">
                  <li>Submit the FAFSA and include Columbia College School Code: 041273.</li>
                  <li>Complete Entrance Counseling and the Master Promissory Note (MPN).</li>
                  <li>Submit a Direct Loan Request Form to the Financial Aid Department.</li>
                  <li>You will be notified of approval after eligibility is confirmed.</li>
                </ol>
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
                  <li>Submit the FAFSA (include School Code: 041273).</li>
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
                  <li>✅ Complete online: Entrance Counseling.</li>
                </ul>

                <h4 className="text-lg font-semibold mb-3">Master Promissory Note (MPN)</h4>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li>✅ Legal agreement to repay loans and interest.</li>
                  <li>✅ Explains terms, interest, deferment, and cancellation options.</li>
                  <li>✅ Complete online: Master Promissory Note (MPN).</li>
                  <li>✅ Usually valid for up to 10 years for additional loans.</li>
                </ul>

                <h4 className="text-lg font-semibold mb-3">Exit Counseling</h4>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>✅ Required before you graduate, withdraw, or drop below half-time.</li>
                  <li>✅ Prepares you for repayment and explains responsibilities.</li>
                  <li>✅ Complete online: Exit Counseling.</li>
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
                  <li>Access: NSLDS Student Access.</li>
                  <li>Note: Loan data is shared with authorized agencies, lenders, and institutions.</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "verification":
        return (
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
                <h3 className="text-xl font-semibold mb-3">Contact Information</h3>
                <p className="text-muted-foreground mb-2">Submit verification documents by mail, fax, or email:</p>
                <p className="text-muted-foreground">📧 <a href="mailto:financialaid@ccdc.edu" className="text-primary underline">financialaid@ccdc.edu</a></p>
                <p className="text-muted-foreground">📞 (703) 206-0508</p>
              </div>
            </div>
          </div>
        );

      case "policies":
        return (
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

                <p className="text-muted-foreground font-semibold">Formula:</p>
                <p className="text-muted-foreground">Cost of Attendance (COA) – Student Aid Index (SAI) = Financial Need</p>
              </div>
            </div>
          </div>
        );

      case "forms":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">Forms</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Verification Forms</h3>
                <p className="text-muted-foreground mb-4">2025–2026 Award Year</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Dependent Verification Worksheet (V1, V4, V5)</li>
                  <li>Independent Verification Worksheet (V1, V4, V5)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Other Forms</h3>
                <p className="text-muted-foreground mb-4">2025–2026 Award Year</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>001 Financial Aid Student Enrollment Acknowledgement</li>
                  <li>004 Direct Loan Request Form</li>
                  <li>005 PLUS Loan Request Form</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "resources":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">Resources</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Helpful Links</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Federal Student Aid: <a href="mailto:https://studentaid.gov" className="text-primary underline">https://studentaid.gov</a></li>
                  <li>FAFSA Application: <a href="mailto:https://www.fafsa.gov" className="text-primary underline">https://www.fafsa.gov</a></li>
                  <li>National Student Loan Data System: <a href="mailto:https://nsldsfap.ed.gov" className="text-primary underline">https://nsldsfap.ed.gov</a></li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Contact Financial Aid Office</h3>
                <p className="text-muted-foreground mb-2">For questions about financial aid:</p>
                <p className="text-muted-foreground">📧 <a href="mailto:financialaid@ccdc.edu" className="text-primary underline">financialaid@ccdc.edu</a></p>
                <p className="text-muted-foreground">📞 (703) 206-0508</p>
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
        title="Financial Aid"
        backgroundImage={financialAidHero}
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
      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default FinancialAid;
