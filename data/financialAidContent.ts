// CMS-Compatible Content for Financial Aid Page
// Every piece of content on this page can be modified here

import { ContentBlock, TabContent } from "./howToApplyContent";

export const financialAidTabs: TabContent[] = [
  {
    id: 'eligibility',
    label: 'Eligibility Requirements for FAFSA (2025–26 Award Year)',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Eligibility Requirements for FAFSA (2025–26 Award Year)',
      },
      {
        type: 'paragraph',
        content: 'To be eligible for federal student aid, you must:',
      },
      {
        type: 'list',
        items: [
          { content: 'Demonstrate financial need for need-based federal aid programs.' },
          { content: 'Be a U.S. citizen or an eligible noncitizen (see below).' },
          { content: 'Have a valid Social Security number (except students from the Republic of the Marshall Islands, Federated States of Micronesia, or the Republic of Palau).' },
          { content: 'Be enrolled or accepted as a regular student in an eligible degree or certificate program.' },
          { content: 'Maintain satisfactory academic progress (SAP).' },
          { content: 'Provide consent for your federal tax information to be transferred into your FAFSA form.' },
          { content: 'Sign the FAFSA certification statement confirming you are not in default on a federal loan, do not owe money on a federal grant, and will use aid for educational purposes.' },
          { content: 'Show you are qualified to pursue a college or career education.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Citizenship & Eligible Noncitizens',
      },
      {
        type: 'paragraph',
        content: 'Many non-U.S. citizens qualify for federal student aid. You are considered an eligible noncitizen if:',
      },
      {
        type: 'paragraph',
        content: 'You are:',
      },
      {
        type: 'list',
        items: [
          { content: 'A U.S. national (including natives of American Samoa or Swains Island), or' },
          { content: 'A U.S. permanent resident (I-151, I-551, or I-551C "green card").' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Or you have an Arrival-Departure Record (I-94) showing one of these statuses:',
      },
      {
        type: 'list',
        items: [
          { content: 'Refugee' },
          { content: 'Asylum Granted' },
          { content: 'Conditional Resident Alien' },
          { content: 'Cuban-Haitian Entrant (Status Pending)' },
          { content: 'Conditional Entrant (valid only if issued before April 1, 1980)' },
          { content: 'Victim of human trafficking (T-visa holder: T-2, T-3, T-4, etc.)' },
          { content: 'Parolee (paroled into the U.S. for at least one year, with evidence of intent to become a citizen or permanent resident)' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Not Eligible:',
      },
      {
        type: 'paragraph',
        content: 'You are not eligible for federal aid if you have any of the following statuses:',
      },
      {
        type: 'list',
        items: [
          { content: 'F-1 or F-2 student visa' },
          { content: 'J-1 or J-2 exchange visitor visa' },
          { content: 'B-1 or B-2 visitor visa' },
          { content: 'G-series visa (international organizations)' },
          { content: 'H- or L-series visa (temporary employment)' },
          { content: 'Notice of Approval to Apply for Permanent Residence (I-171 or I-464)' },
          { content: 'I-94 stamped "Temporary Protected Status (TPS)"' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Does bankruptcy affect eligibility?',
      },
      {
        type: 'paragraph',
        content: 'Your bankruptcy status does not affect your financial need calculation for financial aid.',
      },
      {
        type: 'paragraph',
        content: 'However, before aid can be awarded, you must submit one of the following to the Office of Financial Aid:',
      },
      {
        type: 'list',
        items: [
          { content: 'A copy of your "Meeting of the Creditors" letter, which you can obtain from your attorney or the court' },
          { content: 'Or another document showing that your education loans are NOT included in the bankruptcy' },
          { content: 'Contact your attorney or the court if you need help obtaining this documentation.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Satisfactory Academic Progress (SAP)',
      },
      {
        type: 'paragraph',
        content: 'Federal and state regulations require students receiving aid to maintain satisfactory academic progress toward completing their program. SAP is measured using qualitative and quantitative standards:',
      },
      {
        type: 'heading',
        level: 4,
        content: 'Standards',
      },
      {
        type: 'list',
        items: [
          { content: 'Maintain a minimum GPA of 2.0 (C average).' },
          { content: 'Complete at least two-thirds (67%) of attempted coursework.' },
          { content: 'Degree-seeking students must complete their program within 150% of the published length (e.g., a maximum of 90 attempted units to complete a 60-unit associate degree).' },
          { content: 'ESL students must complete their program within the regular published program length.' },
        ],
      },
      {
        type: 'note',
        content: 'Note: Students must meet all SAP standards listed above to keep receiving financial aid.',
      },
      {
        type: 'heading',
        level: 4,
        content: 'Attendance & Evaluation',
      },
      {
        type: 'list',
        items: [
          { content: 'Certificate program students must enroll in at least 18 credit hours/week.' },
          { content: 'Associate degree students must enroll in at least 12 credits/term.' },
          { content: 'SAP is evaluated every 10 weeks by the academic and financial aid offices.' },
          { content: 'Students not meeting SAP will receive a warning, probation, or dismissal notice.' },
          { content: 'Students may still enroll and receive aid unless officially dismissed by the college.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Additional Notes',
      },
      {
        type: 'list',
        items: [
          { content: 'Students missing class due to medical reasons must submit a doctor\'s note.' },
          { content: 'Missing a final exam prevents progression to the next level, regardless of attendance or other performance.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Student Responsibilities',
      },
      {
        type: 'paragraph',
        content: 'Students are responsible for monitoring their own SAP and maintaining eligibility. The Financial Aid Office provides regular evaluations and notifications if you fall below standards.',
      },
      {
        type: 'note',
        content: 'Note: The SAP policy for financial aid recipients differs from the College\'s academic progress policies managed by the Counseling Department.',
      },
    ],
  },
  {
    id: 'applying',
    label: 'Applying for Financial Aid',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Applying for Financial Aid',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Create Your FSA ID: How to Set Up a StudentAid.gov Account',
      },
      {
        type: 'paragraph',
        content: 'To create a StudentAid.gov account (FSA ID) with a username and password, follow these steps:',
      },
      {
        type: 'list',
        items: [
          { content: 'Go to Create Account.' },
          { content: 'Provide your name, date of birth, and Social Security number (if applicable).' },
          { content: 'Choose a unique username.' },
          { content: 'Enter your email address.' },
          { content: 'Create a strong password.' },
          { content: 'Enter your mailing address.' },
          { content: 'Enter your mobile phone number.' },
          { content: 'You can opt to register your phone to receive one-time secure codes if you forget your username or password.' },
          { content: 'You\'ll need to provide either your email or mobile number and opt into messaging before continuing.' },
          { content: 'Select your communication preferences.' },
          { content: 'Complete the challenge questions and answers for security purposes.' },
          { content: 'Review, confirm, and verify your information.' },
          { content: 'Agree to the terms and conditions.' },
          { content: 'Enable two-step verification by verifying your email and/or mobile phone.' },
          { content: 'You can also use an authenticator app.' },
          { content: 'Write down and save your back-up code.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'If you don\'t have a Social Security number, visit StudentAid.gov to learn more about creating an account without an SSN.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'How to Apply for FAFSA',
      },
      {
        type: 'paragraph',
        content: 'Follow these steps to complete your FAFSA:',
      },
      {
        type: 'list',
        items: [
          { content: 'Go to www.fafsa.gov and click Start New Form.' },
          { content: 'Complete and electronically submit the Free Application for Federal Student Aid (FAFSA).' },
          { content: 'Use Federal School Code 041273 for Columbia College.' },
          { content: 'Refer to Columbia College\'s FAFSA deadline.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Information You Need to Complete the FAFSA',
      },
      {
        type: 'paragraph',
        content: 'Before starting your Free Application for Federal Student Aid (FAFSA®), you will need the following information and documents to complete:',
      },
      {
        type: 'paragraph',
        content: 'For the 2025–2026 FAFSA:',
      },
      {
        type: 'list',
        items: [
          { content: 'Your Social Security Number' },
          { content: 'Your A-Number (if you\'re not a U.S. citizen)' },
          { content: 'Your most recent federal income tax returns, records of child support received, and your current balances of cash, savings, and checking accounts' },
          { content: '(Note: You must provide consent and approval to disclose your federal tax information to be eligible for federal aid.)' },
          { content: 'Bank statements and records of investments, including net worth of investments, businesses, and farms (if applicable)' },
          { content: 'Records of untaxed income (if applicable)' },
          { content: 'Your FSA ID (username and password) to log in at StudentAid.gov and submit the FAFSA electronically' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Do I Need to File FAFSA Every Year?',
      },
      {
        type: 'paragraph',
        content: '✅ Yes! You must submit a FAFSA renewal each academic year, even if your financial situation hasn\'t changed. The FAFSA that launched on January 1, 2025 is for the 2025–2026 award year, which covers the period from July 1, 2025 through June 30, 2026. If you\'ll be enrolled in school during this time, you need to fill out the FAFSA again.',
      },
      {
        type: 'paragraph',
        content: 'To renew your FAFSA:',
      },
      {
        type: 'list',
        items: [
          { content: 'Go to studentaid.gov and select Login.' },
          { content: 'You\'ll have the option to complete a FAFSA Renewal, which carries over much of your previous year\'s data.' },
          { content: 'If you provided your email address on last year\'s FAFSA, you\'ll also receive an email notification about FAFSA Renewal.' },
          { content: 'Filing a Renewal FAFSA is faster and easier than completing a new FAFSA.' },
          { content: 'You\'ll need your FSA ID username and password to access and renew your FAFSA.' },
          { content: 'If you haven\'t set up your FSA ID yet, you can create it here.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Haven\'t filed taxes or no income?',
      },
      {
        type: 'paragraph',
        content: 'The FAFSA allows you to indicate your tax filing status accurately:',
      },
      {
        type: 'list',
        items: [
          { content: 'If you plan to file taxes but haven\'t yet, select "Will File" and estimate your income for the tax-related questions.' },
          { content: 'If you didn\'t work and have no income, select "Not Going to File".' },
          { content: 'Additionally, report any cash support you received from a friend or relative (other than your parents, if you are a dependent student).' },
          { content: 'Cash support includes payments made on your behalf, such as rent or utility bills paid directly by someone else.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Which parent to list?',
      },
      {
        type: 'paragraph',
        content: 'When completing the FAFSA, you must report the information of the parent you lived with the most during the 12 months prior to completing the FAFSA.',
      },
      {
        type: 'list',
        items: [
          { content: 'It does not matter which parent claims you as a dependent for tax purposes.' },
          { content: 'If you didn\'t live with either parent or lived equally with both, report information for the parent who provided you with the most financial support during the past 12 months.' },
          { content: 'If neither parent provided support in the past year, report the parent who provided the most recent support.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Am I dependent or independent student?',
      },
      {
        type: 'paragraph',
        content: 'For the 2025–2026 award year, you are automatically considered an independent student for federal student aid purposes if you meet one or more of the criteria listed by the U.S. Department of Education.',
      },
      {
        type: 'paragraph',
        content: 'According to federal regulations, you are considered a dependent student for financial aid purposes unless you meet certain criteria.',
      },
      {
        type: 'paragraph',
        content: 'You are considered independent if you:',
      },
      {
        type: 'list',
        items: [
          { content: 'Are married' },
          { content: 'Have a child or legal dependent' },
          { content: 'Are a veteran of the U.S. Armed Forces' },
          { content: 'Are a ward of the court' },
          { content: 'Have already earned a bachelor\'s degree' },
          { content: 'Are 24 years of age or older' },
        ],
      },
      {
        type: 'paragraph',
        content: 'If you do not meet these criteria but believe you should be considered independent, you can appeal to a financial aid counselor for a possible adjustment.',
      },
      {
        type: 'paragraph',
        content: 'To review the full list of criteria, visit: www.studentaid.gov/dependency',
      },
    ],
  },
  {
    id: 'deadlines',
    label: 'Financial Aid Deadlines',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Financial Aid Deadlines',
      },
      {
        type: 'paragraph',
        content: 'The 2025–26 Free Application for Federal Student Aid (FAFSA®) form is now available. Complete the form to apply for financial aid for college attendance between July 1, 2025, and June 30, 2026.',
      },
      {
        type: 'paragraph',
        content: 'To be considered for financial aid for the 2025–26 award year, you must meet the deadlines.',
      },
      {
        type: 'paragraph',
        content: '📅 Deadlines are 10 days before the start of each session.',
      },
    ],
  },
  {
    id: 'grants-scholarships',
    label: 'Grants & Scholarships',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Grants & Scholarships',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Federal Pell Grant',
      },
      {
        type: 'paragraph',
        content: 'A Federal Pell Grant is a form of financial aid that does not need to be repaid.',
      },
      {
        type: 'list',
        items: [
          { content: 'Typically awarded to undergraduate students who have not yet earned a bachelor\'s or professional degree.' },
          { content: 'Award amounts for 2025–26 range from $767 to $7,395 per year, based on financial need (determined by FAFSA and the Federal Pell Grant Schedule).' },
          { content: 'To renew, you must file the FAFSA each year, demonstrate continued financial need, and maintain Satisfactory Academic Progress (SAP).' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Columbia College Scholarship (FSEOG)',
      },
      {
        type: 'paragraph',
        content: 'The Columbia College Scholarship (Federal Supplemental Educational Opportunity Grant) provides need-based grants to assist low-income students in covering the costs of post-secondary education. This award does not need to be repaid.',
      },
      {
        type: 'heading',
        level: 4,
        content: 'Eligibility Requirements',
      },
      {
        type: 'list',
        items: [
          { content: '✅ Must be a U.S. citizen or eligible non-citizen' },
          { content: '✅ Must file a Free Application for Federal Student Aid (FAFSA) prior to the school\'s FAFSA deadline' },
          { content: '✅ Must be enrolled full-time or part-time in a certificate or associate degree program (ESL program excluded)' },
          { content: '✅ Must demonstrate significant financial need with the lowest Student Aid Index (SAI)' },
          { content: '✅ Award amounts are determined by program tuition on the disbursement date at the start of the term' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Award Amount',
      },
      {
        type: 'paragraph',
        content: 'Up to $4,000 per year, based on:',
      },
      {
        type: 'list',
        items: [
          { content: 'Student\'s financial need' },
          { content: 'Date of application' },
          { content: 'Availability of funds' },
          { content: 'Financial Aid Office policies' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Selection Process',
      },
      {
        type: 'paragraph',
        content: 'Columbia College follows these steps when selecting recipients:',
      },
      {
        type: 'list',
        items: [
          { content: 'Students are ranked by SAI, starting with those at zero or negative SAI.' },
          { content: 'Remaining scholarship funds after initial disbursements are distributed to eligible students in subsequent sessions.' },
          { content: 'In the final session of an award year, any remaining funds are awarded to eligible FSEOG recipients with the lowest SAI who did not already receive Pell Grants.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Application Process',
      },
      {
        type: 'list',
        items: [
          { content: 'The Columbia College Scholarship application process is more competitive than the Federal Pell Grant process.' },
          { content: 'Priority funding is awarded to students with the greatest financial need.' },
          { content: 'To be eligible for a Columbia College Scholarship, students must complete the Free Application for Federal Student Aid (FAFSA) at http://studentaid.gov.' },
          { content: 'Students who qualify for a Federal Pell Grant and demonstrate financial need may receive the Columbia College Scholarship (subject to available funding).' },
          { content: 'If approved, the student\'s tuition account will be credited by the Financial Aid Office.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'School Scholarships',
      },
      {
        type: 'paragraph',
        content: 'Columbia College also offers school-based scholarships for eligible students:',
      },
      {
        type: 'list',
        items: [
          { content: 'Students with excellent academic records may qualify.' },
          { content: 'The Presidential Scholarship is awarded to low-income VESL (Vocational ESL) students.' },
        ],
      },
      {
        type: 'table',
        tableData: {
          headers: ['Type of Aid', 'Amount', 'Eligibility / Notes', 'Repayment Required'],
          rows: [
            {
              'Type of Aid': 'Federal Pell Grant',
              'Amount': 'Up to $7,395 per academic year (50 weeks)',
              'Eligibility / Notes': 'Available to eligible students based on financial need',
              'Repayment Required': 'No',
            },
            {
              'Type of Aid': 'Columbia College Scholarship',
              'Amount': '$100 to $4,000 (first academic year)',
              'Eligibility / Notes': 'Awarded to students with the greatest need (except ESL students)',
              'Repayment Required': 'No',
            },
            {
              'Type of Aid': 'Presidential Grant',
              'Amount': 'Up to $2,166',
              'Eligibility / Notes': 'A type of scholarship awarded to low-income VESL (Vocational ESL) students',
              'Repayment Required': 'No',
            },
          ],
        },
      },
      {
        type: 'paragraph',
        content: 'Application Form: Scholarship/Grant Application: Fill out this form to apply Columbia College Scholarship and/or Presidential Grant',
      },
    ],
  },
  {
    id: 'loans',
    label: 'Loans and Requirements',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Loans and Requirements',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Federal Direct Loans',
      },
      {
        type: 'paragraph',
        content: 'Federal Direct Loans are low-interest student loans with flexible repayment options:',
      },
      {
        type: 'list',
        items: [
          { content: 'Subsidized Loans: For undergraduate students with demonstrated financial need. The U.S. Department of Education pays interest while you\'re in school and during the grace period.' },
          { content: 'Unsubsidized Loans: Available to undergraduate and graduate students regardless of financial need. You are responsible for all interest.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: '150% Rule for Subsidized Loans',
      },
      {
        type: 'paragraph',
        content: 'As of July 1, 2013, first-time borrowers can only receive Subsidized Loans for up to 150% of their program\'s published length. After this limit, the interest subsidy ends.',
      },
      {
        type: 'list',
        items: [
          { content: 'Applies to students who have never borrowed before, or who repaid all prior loans.' },
          { content: 'Students changing majors, dropping, or retaking classes excessively are most impacted.' },
          { content: 'This is based on credit hours completed, not just attempted.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'More details: Direct Subsidized Loan Time Limitation.',
      },
      {
        type: 'heading',
        level: 4,
        content: 'How to Apply for Direct Loans',
      },
      {
        type: 'list',
        items: [
          { content: 'Submit the FAFSA and include Columbia College School Code: 041273.' },
          { content: 'Complete Entrance Counseling and the Master Promissory Note (MPN).' },
          { content: 'Submit a Direct Loan Request Form to the Financial Aid Department.' },
          { content: 'You will be notified of approval after eligibility is confirmed.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Direct Loan Details',
      },
      {
        type: 'table',
        tableData: {
          headers: ['Loan Type', 'Interest Rate', 'Annual Amount', 'Notes'],
          rows: [
            {
              'Loan Type': 'Subsidized',
              'Interest Rate': '6.39%',
              'Annual Amount': 'Up to $3,500 (less 1.057% origination fee)',
              'Notes': 'Interest paid by Dept. while in school.',
            },
            {
              'Loan Type': 'Unsubsidized (independent)',
              'Interest Rate': '6.39%',
              'Annual Amount': 'Up to $6,000 (less 1.057% fee)',
              'Notes': 'Borrower pays all interest.',
            },
            {
              'Loan Type': 'Unsubsidized (dependent)',
              'Interest Rate': '6.39%',
              'Annual Amount': 'Up to $2,000 (less 1.057% fee)',
              'Notes': 'Borrower pays all interest.',
            },
          ],
        },
      },
      {
        type: 'heading',
        level: 4,
        content: 'Loan without financial need?',
      },
      {
        type: 'paragraph',
        content: 'Yes — you can always apply for a Direct Stafford Loan.',
      },
      {
        type: 'paragraph',
        content: 'Neither of these loans is based on financial need; they are available to help cover your educational expenses regardless of income level.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'PLUS Loans (Parent Loans)',
      },
      {
        type: 'paragraph',
        content: 'The Federal Direct Parent PLUS Loan helps parents of dependent students pay for college.',
      },
      {
        type: 'list',
        items: [
          { content: 'Credit-based, with a fixed 8.94% interest rate (plus 4.228% origination fee).' },
          { content: 'Interest accrues immediately.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'How to Apply for PLUS Loans',
      },
      {
        type: 'list',
        items: [
          { content: 'Submit the FAFSA (include School Code: 041273).' },
          { content: 'Parent completes PLUS Loan Application, Entrance Counseling, and MPN.' },
          { content: 'Submit PLUS Loan Request Form to the Financial Aid Department.' },
          { content: 'A credit check is performed. If approved, eligibility is confirmed, and you will be notified.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Parent Eligibility',
      },
      {
        type: 'list',
        items: [
          { content: '✅ Biological, adoptive, or step-parent of a dependent undergraduate student.' },
          { content: '✅ No adverse credit history (or obtain an eligible endorser).' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Notes',
      },
      {
        type: 'list',
        items: [
          { content: 'Parents borrowing for more than one student must complete a separate MPN for each.' },
          { content: 'Credit issues can be resolved with an endorser (cannot be the student).' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Entrance & Exit Counseling',
      },
      {
        type: 'heading',
        level: 4,
        content: 'Entrance Counseling',
      },
      {
        type: 'list',
        items: [
          { content: '✅ Required for all first-time borrowers.' },
          { content: '✅ Explains loan terms, repayment obligations, and borrower rights.' },
          { content: '✅ Complete online: Entrance Counseling.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Master Promissory Note (MPN)',
      },
      {
        type: 'list',
        items: [
          { content: '✅ Legal agreement to repay loans and interest.' },
          { content: '✅ Explains terms, interest, deferment, and cancellation options.' },
          { content: '✅ Complete online: Master Promissory Note (MPN).' },
          { content: '✅ Usually valid for up to 10 years for additional loans.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Exit Counseling',
      },
      {
        type: 'list',
        items: [
          { content: '✅ Required before you graduate, withdraw, or drop below half-time.' },
          { content: '✅ Prepares you for repayment and explains responsibilities.' },
          { content: '✅ Complete online: Exit Counseling.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Additional Information',
      },
      {
        type: 'heading',
        level: 4,
        content: 'Average Student Loan Debt (2024)',
      },
      {
        type: 'paragraph',
        content: '💲 $6,807 at graduation',
      },
      {
        type: 'heading',
        level: 4,
        content: 'Cohort Default Rate (CDR)',
      },
      {
        type: 'paragraph',
        content: 'The CDR measures the percentage of borrowers who default on federal loans within three years of entering repayment. Rates are updated annually by the U.S. Department of Education.',
      },
      {
        type: 'heading',
        level: 4,
        content: 'NSLDS (National Student Loan Data System)',
      },
      {
        type: 'paragraph',
        content: 'The NSLDS provides a centralized view of your federal loan and grant data.',
      },
      {
        type: 'list',
        items: [
          { content: 'Access: NSLDS Student Access.' },
          { content: 'Note: Loan data is shared with authorized agencies, lenders, and institutions.' },
        ],
      },
    ],
  },
  {
    id: 'verification',
    label: 'Verification',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Verification',
      },
      {
        type: 'paragraph',
        content: 'The U.S. Department of Education requires schools to verify the accuracy of information provided on the FAFSA.',
      },
      {
        type: 'paragraph',
        content: 'Verification ensures that federal student aid is awarded equitably and in compliance with federal law.',
      },
      {
        type: 'paragraph',
        content: 'Students are selected for verification by the Federal Processor and notified via their Student Aid Index (SAI).',
      },
      {
        type: 'paragraph',
        content: 'Columbia College may also select students if conflicting information is identified.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Verification Process',
      },
      {
        type: 'list',
        items: [
          { content: 'Students selected for verification will see a notice on their Student Aid Report (SAR).' },
          { content: 'Notification is typically sent within 3–4 business days after filing the FAFSA.' },
          { content: 'The Financial Aid Office receives the FAFSA results and contacts students by phone and/or email, sending a Verification Letter and Worksheet.' },
          { content: 'The letter will list all required documents, which must be submitted along with the worksheet.' },
          { content: 'Submit all signed documents to the Financial Aid Office at least 30 days before the start of your next payment period.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Elements That May Be Verified',
      },
      {
        type: 'paragraph',
        content: 'The following FAFSA data elements may require verification:',
      },
      {
        type: 'list',
        items: [
          { content: 'Adjusted Gross Income' },
          { content: 'Income Earned from Work' },
          { content: 'U.S. Income Tax Paid' },
          { content: 'Untaxed Portions of IRA Distributions' },
          { content: 'Untaxed Portions of Pensions' },
          { content: 'IRA Deductions and Payments' },
          { content: 'Tax-Exempt Interest Income' },
          { content: 'Education Credits' },
          { content: 'Foreign Income Exempt from Federal Taxation' },
          { content: 'Family Size' },
          { content: 'Identity' },
          { content: 'Statement of Educational Purpose (SEP)' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Verification Groups (2025–26)',
      },
      {
        type: 'paragraph',
        content: 'For the 2025–2026 award year, there are three FAFSA verification groups.',
      },
      {
        type: 'paragraph',
        content: 'The Office of Financial Aid will tell you which group you\'ve been assigned to and what documents you need to submit.',
      },
      {
        type: 'heading',
        level: 4,
        content: 'V1 – Standard',
      },
      {
        type: 'list',
        items: [
          { content: 'IRS Tax Return Transcript for 2023 (for both student and spouse/parents if applicable)' },
          { content: 'Income earned from work (IRS W-2 forms)' },
          { content: 'Family size' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'V4 – Custom',
      },
      {
        type: 'list',
        items: [
          { content: 'Valid, unexpired government-issued photo ID (e.g., U.S. passport, driver\'s license, state ID)' },
          { content: 'Statement of Educational Purpose (SEP)' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'V5 – Aggregate',
      },
      {
        type: 'list',
        items: [
          { content: 'All documents required for V1 and V4' },
        ],
      },
      {
        type: 'note',
        content: 'Note: If you did not file a 2023 tax return, you must provide documentation from the IRS confirming that a 2023 income tax return was not filed.',
      },
      {
        type: 'paragraph',
        content: 'You may also need to submit the following:',
      },
      {
        type: 'list',
        items: [
          { content: 'Columbia College Independent or Dependent Verification Worksheet' },
          { content: 'Any additional documents requested as part of the Verification Process' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Income Information for Tax Filers',
      },
      {
        type: 'paragraph',
        content: 'If FAFSA data was not transferred directly from the IRS:',
      },
      {
        type: 'list',
        items: [
          { content: 'Submit an 2023 Federal IRS Tax Return Transcript (request using IRS Form 4506-T at www.irs.gov) or a signed copy of the filed tax return with schedules.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Income Information for Non-Tax Filers',
      },
      {
        type: 'paragraph',
        content: 'If not required to file taxes:',
      },
      {
        type: 'paragraph',
        content: 'Submit a signed statement certifying:',
      },
      {
        type: 'list',
        items: [
          { content: 'You were not required to file for 2023' },
          { content: 'Your sources and amounts of income' },
          { content: 'Provide W-2s (or equivalents) for each source of 2023 income' },
          { content: 'Verification of non-filing (dated on/after October 1, 2024)' },
        ],
      },
      {
        type: 'paragraph',
        content: 'For residents of U.S. territories or Freely Associated States, substitute documentation is acceptable.',
      },
      {
        type: 'heading',
        level: 4,
        content: 'If W-2 is Not Available',
      },
      {
        type: 'paragraph',
        content: 'If a W-2 is missing:',
      },
      {
        type: 'list',
        items: [
          { content: 'Request a replacement from your employer' },
          { content: 'Or submit a signed statement including income amounts, sources, and explanation for why W-2 is unavailable' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'How to Request an IRS Tax Return Transcript',
      },
      {
        type: 'paragraph',
        content: 'To request your Federal Income Tax Return Transcript (not a Tax Account Transcript) from the IRS, choose one of the following methods. This service is free of charge.',
      },
      {
        type: 'heading',
        level: 4,
        content: 'Option 1: Online (Immediate)',
      },
      {
        type: 'list',
        items: [
          { content: 'Go to www.irs.gov and click Get Your Tax Record.' },
          { content: 'Select Get Transcript Online.' },
          { content: 'Request the Return Transcript (not the Account Transcript).' },
        ],
      },
      {
        type: 'paragraph',
        content: 'To use this service, you must have:',
      },
      {
        type: 'list',
        items: [
          { content: 'A valid email address' },
          { content: 'A text-enabled mobile phone in your name (pay-as-you-go plans not accepted)' },
          { content: 'Specific financial account numbers (e.g., credit card, mortgage, or auto loan)' },
        ],
      },
      {
        type: 'paragraph',
        content: 'The transcript will display online after completing the IRS\'s two-step authentication.',
      },
      {
        type: 'heading',
        level: 4,
        content: 'Option 2: Online (Mailed Transcript)',
      },
      {
        type: 'list',
        items: [
          { content: 'Go to www.irs.gov and click Get Your Tax Record.' },
          { content: 'Select Get Transcript by Mail and request the Return Transcript.' },
          { content: 'The transcript will arrive within 10 business days.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Option 3: Telephone (Mailed Transcript)',
      },
      {
        type: 'list',
        items: [
          { content: 'Call IRS at 1-800-908-9946' },
          { content: 'The transcript will arrive within 10 business days.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Option 4: Paper Request (Form 4506T-EZ or 4506-T)',
      },
      {
        type: 'paragraph',
        content: 'If the above options don\'t work:',
      },
      {
        type: 'list',
        items: [
          { content: 'Complete IRS Form 4506T-EZ or 4506-T.' },
          { content: '(Download 4506T-EZ here.)' },
          { content: 'Mail or fax the completed form to the appropriate IRS address or fax number listed on page 2 of the form.' },
          { content: 'Transcripts are generally mailed within 5–10 business days after the IRS processes your request.' },
          { content: 'If the information on your form does not match IRS records, you will be notified that your transcript cannot be provided.' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'If the IRS cannot provide your tax transcript:',
      },
      {
        type: 'paragraph',
        content: 'You must submit all four of the following documents to Columbia College:',
      },
      {
        type: 'list',
        items: [
          { content: 'A signed copy of your prior year tax return' },
          { content: 'Printed IRS web pages showing the error message(s)' },
          { content: 'A completed and signed copy of Form 4506T-EZ' },
          { content: 'The IRS response to your 4506T-EZ, signed and dated by you' },
        ],
      },
      {
        type: 'paragraph',
        content: 'For tax non-filers, use IRS Form 4506-T and check box #7 ("Verification of Non-filing").',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Corrections & Updates',
      },
      {
        type: 'paragraph',
        content: 'Students may correct FAFSA information:',
      },
      {
        type: 'list',
        items: [
          { content: 'On the SAR (sign and return)' },
          { content: 'Online at fafsa.gov' },
        ],
      },
      {
        type: 'note',
        content: '📌 Dependent students must have a parent signature on corrections affecting parental information.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Deadlines & Consequences',
      },
      {
        type: 'list',
        items: [
          { content: 'New & renewal students must submit verification documents before the start of the new session.' },
          { content: 'Late submissions: at least 30 days before the next payment period.' },
        ],
      },
      {
        type: 'note',
        content: '📌 Federal aid cannot be disbursed until verification is complete.',
      },
      {
        type: 'paragraph',
        content: 'If not completed:',
      },
      {
        type: 'list',
        items: [
          { content: 'You must deposit a check for half-session tuition and fees, held until verification is complete' },
          { content: 'If completed in time, the check is returned' },
          { content: 'If not, the check is deposited toward tuition' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Contact Information',
      },
      {
        type: 'paragraph',
        content: 'Submit verification documents by mail, fax, or email:',
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Financial Aid Office',
          email: 'financialaid@ccdc.edu',
          phone: '(703) 206-0508',
        },
      },
    ],
  },
  {
    id: 'policies',
    label: 'Policies, Rules & Regulations',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Policies, Rules & Regulations',
      },
      {
        type: 'heading',
        level: 3,
        content: 'How is financial aid decided?',
      },
      {
        type: 'paragraph',
        content: 'If you meet the basic eligibility criteria for federal student aid, the Financial Aid Office at your college or career school determines how much aid you\'re eligible to receive.',
      },
      {
        type: 'paragraph',
        content: 'Your eligibility depends on:',
      },
      {
        type: 'list',
        items: [
          { content: 'Your Student Aid Index (SAI) (from the 2025–26 FAFSA)' },
          { content: 'Your year in school' },
          { content: 'Your enrollment status (full-time, part-time, etc.)' },
          { content: 'The cost of attendance (COA) at your school' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Formula: Cost of Attendance (COA) – Student Aid Index (SAI) = Financial Need',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Financial Aid Rights & Responsibilities',
      },
      {
        type: 'paragraph',
        content: 'Academic sessions at Columbia College for the 2025–2026 year are designated as:',
      },
      {
        type: 'list',
        items: [
          { content: '2025 Summer B' },
          { content: '2025 Fall' },
          { content: '2025 Winter' },
          { content: '2026 Spring I' },
          { content: '2026 Spring II' },
          { content: '2026 Summer A' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Financial aid is based on your demonstrated financial need (as calculated from your FAFSA) and your estimated costs. Awards depend on whether you are enrolled part-time or full-time for each 25-week payment period.',
      },
      {
        type: 'note',
        content: 'Students must maintain Satisfactory Academic Progress (SAP) as defined by Columbia College to continue receiving aid.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Federal Aid Refund & Return of Title IV Funds (R2T4) Policy',
      },
      {
        type: 'paragraph',
        content: 'This policy explains how federal Title IV funds are handled when a student withdraws from all courses. Title IV aid is awarded assuming the student attends the entire payment period.',
      },
      {
        type: 'list',
        items: [
          { content: 'If you withdraw before completing 60% of the period, only the earned portion of Title IV aid is retained; the rest is returned.' },
          { content: 'After 60% completion, all aid for the period is considered earned.' },
          { content: 'If you never begin attendance, all Title IV aid is canceled.' },
        ],
      },
    ],
  },
  {
    id: 'forms',
    label: 'Forms',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Forms',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Verification Forms',
      },
      {
        type: 'paragraph',
        content: '2025–2026 Award Year',
      },
      {
        type: 'table',
        tableData: {
          headers: ['Worksheet Type', 'Notes', 'Forms'],
          rows: [
            {
              'Worksheet Type': 'Dependent Verification Worksheet',
              'Notes': 'If selected for verification by federal processor (studentaid.gov), Financial Aid will not accept a copy of Tax Returns.',
              'Forms': 'V1 Worksheet, V4 Worksheet, V5 Worksheet',
            },
            {
              'Worksheet Type': 'Independent Verification Worksheet',
              'Notes': 'If selected for verification by federal processor (studentaid.gov), Financial Aid will not accept a copy of Tax Returns.',
              'Forms': 'V1 Worksheet, V4 Worksheet, V5 Worksheet',
            },
          ],
        },
      },
      {
        type: 'heading',
        level: 3,
        content: 'Other Forms',
      },
      {
        type: 'paragraph',
        content: '2025–2026 Award Year',
      },
      {
        type: 'table',
        tableData: {
          headers: ['Form Name', 'Link'],
          rows: [
            {
              'Form Name': '001 Financial Aid Student Enrollment Acknowledgement',
              'Link': '001 Enrollment Acknowledgement',
            },
            {
              'Form Name': '004 Direct Loan Request Form',
              'Link': '004 Direct Loan Request Form',
            },
            {
              'Form Name': '005 PLUS Loan Request Form',
              'Link': '005 PLUS Loan Request Form',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Resources',
      },
      {
        type: 'list',
        items: [
          { content: 'Federal Student Aid Estimator' },
          { content: 'Federal Student Aid YouTube Channel' },
          { content: 'FAFSA FAQ' },
        ],
      },
    ],
  },
];

export type { ContentBlock, TabContent };
