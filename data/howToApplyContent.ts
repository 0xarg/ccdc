// CMS-Compatible Content for How to Apply Page
// Every piece of content on this page can be modified here
import juilePark from "@/assets/julie-park.jpg";
import brianPark from "@/assets/brisilda-lekorgo.jpg";
import faisalAmarkhil from "@/assets/faisal-amarkhil.jpg";
import NargisAzizi from "@/assets/nargis-azizi.jpg";
import Andrea from "@/assets/andrea-de-pablo.jpg";
import joy from "@/assets/joy-uthenphan.jpg";
import gitaAkhgar from "@/assets/gitaAkhgar.png";
export interface ContentBlock {
  type: 'heading' | 'paragraph' | 'list' | 'table' | 'contact' | 'steps' | 'note';
  level?: 1 | 2 | 3 | 4;
  content?: string | string[];
  style?: {
    className?: string;
    color?: string;
    fontSize?: string;
  };
  items?: Array<{
    label?: string;
    content: string;
    subItems?: string[];
  }>;
  tableData?: {
    headers: string[];
    rows: Array<Record<string, string>>;
  };
  contactInfo?: {
    name: string;
    title?: string;
    address?: string;
    phone?: string;
    email?: string;
    homepage?: string;
  };
}

export interface TabContent {
  id: string;
  label: string;
  sections: ContentBlock[];
}

export const howToApplyTabs: TabContent[] = [
  {
    id: 'domestic',
    label: 'Domestic (U.S. Citizens & Permanent Residents)',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Domestic (U.S. Citizens & Permanent Residents)',
      },
      {
        type: 'steps',
        content: 'Step 1: Application',
        items: [
          { content: `Submit required documents Application for Admission and Student Enrollment Agreement` },
          { content: 'Submit a high school diploma or proof of graduation from a high school or the equivalent certified by the State Department of Education' },
          { content: 'Copy of passport or permanent resident card (if you are a veteran, please submit a copy of your military ID)' },
          { content: 'Pay application fee' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 2: Placement Test',
        items: [
          { content: 'If you need to take a placement test, you should take the CaMLA (Cambridge Michigan Language Assessments) test. You will receive information from our Admissions staff regarding how to complete the CaMLA test.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 3: Pay Tuition & Fees',
        items: [
          { content: 'Make payments in person or online by wire. Find out more about our tuition.' },
          { content: 'If you study at the main campus, purchase a parking tag if needed.' },
          { content: 'Purchase or rent your books from the bookstore.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Financial Assistance',
      },
      {
        type: 'list',
        items: [
          { content: 'Apply for Financial Aid' },
          { content: 'If you are looking for Veteran Education Benefits, scroll down to Veterans section' },
          { content: 'If you are an Au pair, please scroll down to J-1 Exchange Visitor (Au Pair) for more information.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 4: Attend Orientation',
        items: [
          { content: 'You will be notified the time of location of the new student orientation. Please make sure to modify your schedule to be able to attend the orientation.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 5: Register for Classes',
        items: [
          { content: 'Meet CCDC academic advisors and register for classes' },
          { content: 'Attend class!' },
        ],
      },
    ],
  },
  {
    id: 'veterans',
    label: 'Veterans',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Veterans',
      },
      {
        type: 'paragraph',
        content: 'We are honored to serve you at Columbia College.',
      },
      {
        type: 'paragraph',
        content: 'This institution is approved to offer GI Bill®* educational benefits by the Virginia State Approving Agency.',
      },
      {
        type: 'paragraph',
        content: 'There are multiple GI Bill® benefits available depending on your service dates, veteran status, and other factors. Below is a guide to help you through the application process.',
      },
      {
        type: 'heading',
        level: 3,
        content: '📚 Steps for Your Education',
      },
      {
        type: 'paragraph',
        content: 'The Post 9/11 GI Bill®* is an education benefit provided to individuals who served on active duty on or after September 11, 2001. In many cases, the dependents of an active-duty official can also receive benefits. These benefits are determined by certain criteria: the length of your qualifying active duty, the location of the college campus, how you\'ve taken your courses and your "rate of pursuit" in college. Qualifying students can receive up to 100% tuition reimbursement.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Required Documents for GI Bill®',
      },
      {
        type: 'list',
        items: [
          { content: 'F-G (Financial Guarantee) Letter' },
          { content: 'Copy of Military ID' },
          { content: 'High School Diploma or waiver form' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Applications for Benefits',
      },
      {
        type: 'paragraph',
        content: 'VA students can apply online: Apply for Benefits',
      },
      {
        type: 'paragraph',
        content: 'If you cannot apply online, call 1-888-442-4551 to request a mailed application.',
      },
      {
        type: 'paragraph',
        content: 'All VA students must file an application when they first start school:',
      },
      {
        type: 'paragraph',
        content: 'New students (never received benefits):',
      },
      {
        type: 'list',
        items: [
          { content: 'Veterans: VA Form 22-1990' },
          { content: 'Dependents: VA Form 22-5490' },
          { content: 'Transfer of Entitlement (ToE) students: VA Form 22-1990e' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Previously received benefits:',
      },
      {
        type: 'list',
        items: [
          { content: 'Veterans & ToE: VA Form 22-1995' },
          { content: 'Dependents: VA Form 22-5495' },
          { content: 'Applying for CH 33 in lieu of or relinquishing another benefit: VA Form 22-1990' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Active-duty service members who are eligible for Chapter 33 benefits and have exhausted Tuition Assistance (TA) may request certification to use VA benefits by notifying Columbia College\'s School Certifying Official before enrolling.',
      },
      {
        type: 'note',
        content: 'Please note: It may take up to 12 weeks for the VA to process an application. Applicants typically receive a certificate of eligibility by mail, which must be submitted to the Admissions Office/Financial Aid to receive benefits.',
      },
      {
        type: 'heading',
        level: 3,
        content: '🏦 Change of Address & Direct Deposit',
      },
      {
        type: 'paragraph',
        content: 'Keep your address and direct deposit information current.',
      },
      {
        type: 'paragraph',
        content: 'Chapters 30, 1606 & 1607 students can use the WAVE system (after logging in to the Main Menu).',
      },
      {
        type: 'paragraph',
        content: 'To start or change direct deposit (Chapters 30, 33, 35, 1606, 1607), have the following ready:',
      },
      {
        type: 'list',
        items: [
          { content: 'Account number' },
          { content: '9-digit bank routing number' },
          { content: 'Account type (checking/savings)' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Even with direct deposit, keep your mailing address updated, as official correspondence is sent to your address.',
      },
      {
        type: 'paragraph',
        content: 'Students not on WAVE can call 1-877-838-2778 to manage direct deposit.',
      },
      {
        type: 'heading',
        level: 3,
        content: '🌐 eBenefits',
      },
      {
        type: 'paragraph',
        content: 'Students are encouraged to register for eBenefits to:',
      },
      {
        type: 'list',
        items: [
          { content: 'View up-to-date educational entitlement' },
          { content: 'Update direct deposit and personal info' },
          { content: 'Download VA letters and documents' },
          { content: 'Check payment status (education & disability)' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Students may register for either a Basic or Premium eBenefits account. To register, they must be enrolled in the Defense Enrollment Eligibility Reporting System (DEERS).',
      },
      {
        type: 'paragraph',
        content: 'Students using Chapter 30, 1606, or 1607 benefits must complete a monthly enrollment verification using either:',
      },
      {
        type: 'list',
        items: [
          { content: 'WAVE (Web Automated Verification of Enrollment), or' },
          { content: 'IVR (Interactive Voice Response).' },
        ],
      },
      {
        type: 'note',
        content: 'Note: Chapter 33 and Chapter 35 students are generally not required to verify monthly. The exception is Chapter 35 NCD students, who receive a monthly paper verification (VA Form 22-8979).',
      },
      {
        type: 'heading',
        level: 3,
        content: 'WAVE (preferred method)',
      },
      {
        type: 'paragraph',
        content: 'WAVE allows students to verify enrollment online and offers additional features not available via IVR.',
      },
      {
        type: 'paragraph',
        content: 'Students can access WAVE at: https://www.va.gov/education/verify-school-enrollment/',
      },
      {
        type: 'paragraph',
        content: 'To use WAVE, students must be:',
      },
      {
        type: 'list',
        items: [
          { content: 'Enrolled in an approved educational program, and' },
          { content: 'Currently awarded benefits.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Through WAVE, students can:',
      },
      {
        type: 'list',
        items: [
          { content: 'Verify there has been no change to enrollment' },
          { content: 'Report an enrollment change' },
          { content: 'Update mailing address' },
          { content: 'Set up or change direct deposit information' },
          { content: 'View enrollment dates and monthly benefit amount' },
          { content: 'Check remaining entitlement' },
          { content: 'Sign up for a monthly email reminder' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'IVR (phone-in option)',
      },
      {
        type: 'paragraph',
        content: 'Students may verify enrollment by phone at 1-877-823-2378, as long as no changes were made to their enrollment in the previous month.',
      },
      {
        type: 'paragraph',
        content: 'If changes did occur, students must contact their VA Certifying Official. Payments may be delayed until the change is processed.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Comparison of Education Programs',
      },
      {
        type: 'paragraph',
        content: 'A full comparison is available on the GI Bill® Website.',
      },
      {
        type: 'table',
        tableData: {
          headers: ['Program', 'Eligibility', 'Benefits for In-Service Students', 'Entitlement'],
          rows: [
            {
              Program: 'CH 33',
              Eligibility: 'Service members with 90+ aggregate days of active duty after 9/10/01.',
              'Benefits for In-Service Students': 'Eligible after completing 90 days of aggregate service.',
              Entitlement: '36 months. May extend to end of term if expires during term. (If there\'s a kicker, the kicker doesn\'t extend.)',
            },
            {
              Program: 'CH 30',
              Eligibility: '2 years active duty, 3 years active duty, or 2 years active duty plus 4 years reserves.',
              'Benefits for In-Service Students': 'Payable after 2 years continuous active duty.',
              Entitlement: '36 months. May extend to end of term if expires during term. (If there\'s a kicker, the kicker doesn\'t extend.)',
            },
            {
              Program: 'CH 35',
              Eligibility: 'Veteran\'s death or permanent and total disability result of service.',
              'Benefits for In-Service Students': 'No.',
              Entitlement: '45 months. No extensions. (Except for child in special restorative training)',
            },
            {
              Program: 'CH 1606',
              Eligibility: 'Completion of initial active duty for training. Must be active reservist with 6-year obligation.',
              'Benefits for In-Service Students': 'Yes.',
              Entitlement: '36 months. No extensions.',
            },
            {
              Program: 'CH 1607',
              Eligibility: '90 days or more active duty support of contingency operation or fulltime National Guard duty responding to national emergency',
              'Benefits for In-Service Students': 'Yes.',
              Entitlement: '36 months. No extensions.',
            },
          ],
        },
      },
      {
        type: 'paragraph',
        content: 'Note:',
      },
      {
        type: 'list',
        items: [
          { content: 'Eligibility criteria are complex. The following statements are general snippets about eligibility criteria. Students should file an application so the Regional Processing Office can determine if they are eligible and the conditions of their eligibility.' },
          { content: 'Refer to the specific benefit for detailed information.' },
          { content: '48 months maximum under two or more programs.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'GI Bill® is a registered trademark of the U.S. Department of Veterans Affairs (VA). For more information, please visit: https://www.benefits.va.gov/gibill/',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Helpful Links & Resources',
      },
      {
        type: 'list',
        items: [
          { content: 'VA Application System' },
          { content: 'VA Facility & Location Finder' },
        ],
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Virginia Department of Veterans Services',
          address: 'James Monroe Building, 101 North 14th Street, 17th Floor, Richmond, VA 23219',
          phone: '+1 (804) 786-0286',
          email: 'info@DVS.virginia.gov',
        },
      },
      {
        type: 'heading',
        level: 3,
        content: 'College Contact:',
      },
      {
        type: 'contact',
        contactInfo: {
          name: '👩‍💼Sung Kim, School Certifying Official (SCO)',
          address: '8620 Westwood Center Drive, Vienna, VA 22182',
          phone: '+1 (703) 206-0508',
          email: 'sungk@ccdc.edu',
        },
      },
    ],
  },
  {
    id: 'f1-visa',
    label: 'F-1 Student Visa',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'F-1 Student Visa',
      },
      {
        type: 'paragraph',
        content: 'If you live outside the United States and wish to obtain a student visa (F-1), you must request an I-20 form. Follow the steps below to apply to Columbia College and request your I-20.',
      },
      {
        type: 'paragraph',
        content: 'If you are unfamiliar with the student visa and I-20 form, click them to learn more.',
      },
      {
        type: 'note',
        content: 'Note: This process applies to students applying for a new I-20 from outside the U.S.',
      },
      {
        type: 'steps',
        content: 'Step 1: Application',
        items: [
          { content: 'Download, complete, print, and sign:' },
          { content: 'International Application for Admission' },
          { content: 'Student Enrollment Agreement' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 2: Request I-20',
        items: [
          { content: 'Download, complete, print, and sign:' },
          { content: 'I-20 Request Form' },
          { content: 'International Student Enrollment Acknowledgement' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 3: Bank Statement',
        items: [
          { content: 'All new F-1 international students must show proof of guaranteed funds for their first year of study.' },
          { content: 'Provide a bank statement dated within six months of the program start date.' },
          { content: 'Ending balance must be over $30,000 for enrollment in an associate degree program.' },
          { content: 'If you have a sponsor:' },
          { content: 'Download and complete the Affidavit of Support, signed by your sponsor.' },
          { content: 'If applying with dependents (F-2 visas), show an additional $5,000 per dependent in your bank balance.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 4: Proof of High School Completion',
        items: [
          { content: 'Provide proof of completing a U.S. high school education or its equivalent.' },
          { content: 'Acceptable forms include:' },
          { content: 'Copy of your high school or secondary school diploma, OR' },
          { content: 'Copy of your college or university transcript' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 5: Passport',
        items: [
          { content: 'Provide a valid copy of your passport' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 6: Application Fees',
        items: [
          { content: 'International applicants must submit:' },
          { content: 'Application fee: $100 (non-refundable)' },
          { content: 'Tuition deposit: $150 (non-refundable)' },
          { content: 'Mailing fee: minimum $80 (non-refundable, varies by location)' },
          { content: 'Payment Options:' },
          { content: 'Credit Card: Submit the Credit Card Authorization Form (includes a $60 foreign transaction fee)' },
          { content: 'Wire Transfer' },
        ],
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Submit all forms and documents to:',
          title: 'International Student Admissions Office',
          address: '8620 Westwood Center Drive, Vienna, VA 22182',
          phone: '(703) 206-0508',
          email: 'admissions@ccdc.edu',
          homepage: 'Office Hours: Monday – Friday, 8:30 AM – 5:00 PM',
        },
      },
      {
        type: 'steps',
        content: 'Step 7: Acceptance Letter / I-20',
        items: [
          { content: 'Once your documents are reviewed and all requirements are met:' },
          { content: 'You will receive your I-20 and Acceptance Letter' },
          { content: 'The I-20 will be mailed to you or you will be contacted to arrange pick-up.' },
          { content: 'Ensure your contact information (home address, email, and phone) is complete on your application.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 8: Pay the SEVIS Fee',
        items: [
          { content: 'Pay the SEVIS fee at fmjfee.com' },
          { content: 'Don\'t forget the applicant\'s name, signature and date on the bottom of original I-20.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 9: Apply for Your F-1 Visa',
        items: [
          { content: 'Complete the Nonimmigrant Visa Application (Form DS-160) here' },
          { content: 'Upload a photo that meets official requirements' },
          { content: 'Print the DS-160 confirmation and bring it to your interview' },
          { content: 'Schedule your visa interview' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 10: Prepare for Your Visa Interview',
        items: [
          { content: 'Check your U.S. Embassy\'s website for specific document requirements' },
          { content: 'Bring all required documents to your appointment' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 11: Pay Tuition',
        items: [
          { content: 'Pay 20 weeks of tuition within two weeks of visa approval' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 12: Prepare for Travel and Class Registration',
        items: [
          { content: 'You may arrive in the U.S. up to 30 days before your program start date' },
          { content: 'Immediately report your arrival to the school' },
          { content: 'Visit the campus for:' },
          { content: 'Campus tour' },
          { content: 'Orientation' },
          { content: 'Class registration' },
        ],
      },
    ],
  },
  {
    id: 'f1-transfer',
    label: 'F-1 Student Visa (Transfer-In with I-20)',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'F-1 Student Visa (Transfer-In with I-20)',
      },
      {
        type: 'paragraph',
        content: 'This process is for students who already have an I-20 and wish to transfer into Columbia College. Follow the steps below.',
      },
      {
        type: 'steps',
        content: 'Step 1: Apply to CCDC',
        items: [
          { content: 'Download, complete, print, and sign:' },
          { content: 'International Application for Admission' },
          { content: 'I-20 Request Form' },
          { content: 'Student Enrollment Acknowledgement' },
          { content: 'Student Enrollment Agreement' },
          { content: 'Submit all required documents to the International Student Admissions Office, including:' },
          { content: 'Valid copy of your passport and F-1 visa' },
          { content: 'Proof of completion of a U.S. high school education or equivalent, or a college transcript' },
          { content: 'Copy of your current I-20' },
          { content: 'Bank statement dated within six months of the program start date' },
          { content: 'Ending balance must be over $30,000 for enrollment in an associate degree program' },
          { content: 'If you have a sponsor: download and submit a signed Affidavit of Support' },
          { content: 'If applying with dependents (F-2), show an additional $5,000 per dependent in your bank balance' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 2: Application Fees',
        items: [
          { content: 'Submit all application fees:' },
          { content: 'Application fee: $100 (non-refundable)' },
          { content: 'Mailing fee: minimum $80 (non-refundable, varies by delivery location)' },
          { content: 'Payment Options:' },
          { content: 'Credit Card: Submit the Credit Card Authorization Form (includes a $60 foreign transaction fee)' },
          { content: 'Wire Transfer' },
        ],
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Submit all forms and documents to:',
          title: 'International Student Admissions Office',
          address: '8620 Westwood Center Drive, Vienna, VA 22182',
          phone: '(703) 206-0508',
          email: 'admissions@ccdc.edu',
          homepage: 'Office Hours: Monday – Friday, 8:30 AM – 5:00 PM',
        },
      },
      {
        type: 'steps',
        content: 'Step 3. Receive Acceptance Letter from CCDC',
        items: [
          { content: 'The International Student Admissions Office will issue you following forms within five business days:' },
          { content: 'Acceptance Letter' },
          { content: 'International Student Transfer Eligibility Form' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 4. Request Transfer out of Current School',
        items: [
          { content: 'You must sign Section A of the Transfer Eligibility form and give it to your current school, with a copy of your acceptance letter from CCDC.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 5. Receive release of your SEVIS record to CCDC',
        items: [
          { content: 'Your current school\'s international student advisor should complete section B of the transfer eligibility form and return it to CCDC\'s International Students Office.' },
          { content: 'The international Student advisor at your current school should release your SEVIS record (I-20) to Columbia College.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 6. Receive a call or email from CCDC',
        items: [
          { content: 'When you receive a call or email from us, you may complete your class registration.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 7. New I-20 from CCDC',
        items: [
          { content: 'You must register for classes and start studying in Columbia College while you wait for your I-20 to be issued.' },
        ],
      },
    ],
  },
  {
    id: 'f1-change-status',
    label: 'F-1 Student Visa (Change of Status)',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'F-1 Student Visa (Change of Status)',
      },
      {
        type: 'paragraph',
        content: 'This process is for students who need to change their current non-immigrant visa status to a student visa. Follow the steps below to apply to Columbia College and request an I-20.',
      },
      {
        type: 'paragraph',
        content: 'You should schedule an appointment with the International Student Admissions Office to discuss whether a change of status is possible in your case.',
      },
      {
        type: 'steps',
        content: 'Step 1: Application',
        items: [
          { content: 'Download, complete, print, and sign:' },
          { content: 'International Application for Admission' },
          { content: 'Student Enrollment Agreement' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 2: Request I-20',
        items: [
          { content: 'Download, complete, print, and sign:' },
          { content: 'I-20 Request Form' },
          { content: 'International Student Enrollment Acknowledgement' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 3: Request Change of Status',
        items: [
          { content: 'Download, complete, print, and sign:' },
          { content: 'Change of Status Request Form' },
          { content: 'Change of Status Agreement' },
          { content: 'Request for Deferred Admission' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 4: Bank Statement',
        items: [
          { content: 'All new F-1 international students are required to show proof that funds are guaranteed for their first year of study.' },
          { content: 'Provide a bank statement dated within six months of the program start date' },
          { content: 'Ending balance must be over $30,000 for enrollment in an associate degree program' },
          { content: 'If you have a sponsor: download and submit a signed Affidavit of Support' },
          { content: 'If applying with dependents (F-2), show an additional $5,000 per dependent in your bank balance' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 5: Proof of Completion of High School Education',
        items: [
          { content: 'Provide proof of completing a U.S. high school education or its equivalent. Acceptable forms include:' },
          { content: 'Copy of your high school or secondary school diploma, OR' },
          { content: 'Copy of your college or university transcript' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 6: Passport and Immigration Documents',
        items: [
          { content: 'Valid copy of your passport' },
          { content: 'Copy of your current visa' },
          { content: 'Submit I-94 form (You can get it here) and any other immigration documentation related to your current status' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 7: Application Fee',
        items: [
          { content: 'To apply, international applicants must submit:' },
          { content: 'Application fee: $100 (non-refundable)' },
          { content: 'Tuition deposit: one session\'s tuition (non-refundable)' },
          { content: 'Payment Options:' },
          { content: 'Credit Card: Submit the Credit Card Authorization Form (includes a $60 foreign transaction fee)' },
          { content: 'Wire Transfer' },
        ],
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Submit all forms and documents to:',
          title: 'International Student Admissions Office',
          address: '8620 Westwood Center Drive, Vienna, VA 22182',
          phone: '(703) 206-0508',
          email: 'admissions@ccdc.edu',
          homepage: 'Office Hours: Monday – Friday, 8:30 AM – 5:00 PM',
        },
      },
      {
        type: 'steps',
        content: 'Step 8: Pay the SEVIS Fee',
        items: [
          { content: 'Pay the SEVIS fee at fmjfee.com' },
          { content: 'Don\'t forget the applicant\'s name, signature and date on the bottom of original I-20.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 9: Apply for Change of Status at USCIS',
        items: [
          { content: 'Receipt of SEVIS fee to show payment' },
          { content: 'Form I-539, Application to Extend/Change Nonimmigrant Status' },
          { content: 'If you are changing status from B-1, B-2, or F-2 status, you cannot begin your studies for a course of study for a certificate or a diploma prior to approval of their change of status.' },
          { content: 'There is no other factor that requires you to depart the U.S. prior to making a reentry based on a different classification. (ex. A USCIS officer may determine that you should obtain a new visa prior to being readmitted into the U.S.)' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'USCIS Resources',
      },
      {
        type: 'list',
        items: [
          { content: 'USCIS Processing Times' },
          { content: 'USCIS Forms' },
        ],
      },
    ],
  },
  {
    id: 'f1-111-program',
    label: 'F-1 Student Visa (1+1+1 Program)',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'F-1 Student Visa (1+1+1 Program)',
      },
      {
        type: 'paragraph',
        content: 'This process is for students applying from outside the U.S. for the F-1 1+1+1 Program. Follow the steps below to apply to Columbia College and request an I-20.',
      },
      {
        type: 'paragraph',
        content: 'You should contact with our Global Education Center Coordinator to discuss your eligibility for this program',
      },
      {
        type: 'steps',
        content: 'Step 1: Eligibility Confirmation',
        items: [
          { content: 'You should contact with our Global Education Center Coordinator to discuss your eligibility for this program' },
        ],
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'GEC Coordinator',
          title: '👨‍💼 SooBong (Paul) Kim',
          email: 'paulk@ccdc.edu',
        },
      },
      {
        type: 'steps',
        content: 'Step 2: Application',
        items: [
          { content: 'Download, complete, print, and sign:' },
          { content: 'International Application for Admission' },
          { content: 'Student Enrollment Agreement' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 3: Request I-20',
        items: [
          { content: 'Download, complete, print, and sign:' },
          { content: 'I-20 Request Form' },
          { content: 'International Student Enrollment Acknowledgement' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 4: Bank Statement',
        items: [
          { content: 'All new F-1 international students must show proof of guaranteed funds for their first year of study.' },
          { content: 'Provide a bank statement dated within six months of the program start date.' },
          { content: 'Ending balance must be over $20,000 for enrollment in an associate degree program.' },
          { content: 'If you have a sponsor:' },
          { content: 'Download and complete the Affidavit of Support, signed by your sponsor.' },
          { content: 'If applying with dependents (F-2 visas), show an additional $5,000 per dependent in your bank balance.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 5: Proof of High School Completion',
        items: [
          { content: 'Provide proof of completing a high school education or its equivalent.' },
          { content: 'Acceptable forms include:' },
          { content: 'Copy of your high school transcript/diploma' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 6: Passport',
        items: [
          { content: 'Provide a valid copy of your passport' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 7: Application Fees',
        items: [
          { content: 'International applicants must submit:' },
          { content: 'Application fee: $100 (non-refundable)' },
          { content: 'Tuition deposit: $150 (non-refundable)' },
          { content: 'Mailing fee: minimum $80 (non-refundable, varies by location)' },
          { content: 'Payment Options:' },
          { content: 'Credit Card: Submit the Credit Card Authorization Form (includes a $60 foreign transaction fee)' },
          { content: 'Wire Transfer' },
        ],
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Submit all forms and documents to:',
          title: 'International Student Admissions Office',
          address: '8620 Westwood Center Drive, Vienna, VA 22182',
          phone: '(703) 206-0508',
          email: 'admissions@ccdc.edu',
          homepage: 'Office Hours: Monday – Friday, 8:30 AM – 5:00 PM',
        },
      },
      {
        type: 'steps',
        content: 'Step 8: Acceptance Letter / I-20',
        items: [
          { content: 'Once your documents are reviewed and all requirements are met:' },
          { content: 'You will receive your I-20 and Acceptance Letter' },
          { content: 'The I-20 will be mailed to you or you will be contacted to arrange pick-up.' },
          { content: 'Ensure your contact information (home address, email, and phone) is complete on your application.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 9: Pay the SEVIS Fee',
        items: [
          { content: 'Pay the SEVIS fee at fmjfee.com' },
          { content: 'Don\'t forget the applicant\'s name, signature and date on the bottom of original I-20.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 10: Apply for Your F-1 Visa',
        items: [
          { content: 'Complete the Nonimmigrant Visa Application (Form DS-160) here' },
          { content: 'Upload a photo that meets official requirements' },
          { content: 'Print the DS-160 confirmation and bring it to your interview' },
          { content: 'Schedule your visa interview' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 11: Prepare for Your Visa Interview',
        items: [
          { content: 'Check your U.S. Embassy\'s website for specific document requirements' },
          { content: 'Bring all required documents to your appointment' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 12: Pay Tuition',
        items: [
          { content: 'Pay your tuition within two weeks of visa approval' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 13: Begin Online Studies',
        items: [
          { content: 'You will begin Year 1 courses online from their home country using Canvas' },
          { content: 'Access lessons, submit assignments, and interact with instructors virtually' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 14: Transition to On-Campus Study',
        items: [
          { content: 'After completing the online classes, you will travel to the U.S. to begin on-campus study at Columbia College' },
          { content: 'Report to Columbia College upon arrival, attend orientation, and register for classes' },
        ],
      },
    ],
  },
  {
    id: 'j1-student',
    label: 'J-1 Exchange Visitor (College/University Student)',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'J-1 Exchange Visitor (College/University Student)',
      },
      {
        type: 'steps',
        content: 'Step 1: Eligibility Confirmation',
        items: [
          { content: 'Please contact Columbia College to confirm your eligibility for this program:' },
        ],
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Global Education Center (GEC)',
          address: '8081 Wolftrap Rd, Vienna, VA 22182',
          phone: '+1 (703) 429-0590',
          homepage: 'www.ccdcj1.com',
          email: 'j1@ccdc.edu',
        },
      },
      {
        type: 'contact',
        contactInfo: {
          name: '👩‍💼 Kelly Ahn, Professor',
          email: 'kellya@ccdc.edu',
        },
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Seoul Office',
          address: '#1020, Manhattan Building, Gukjegeumyung-ro 6-gil 33, Yeongdeungpo-gu, Seoul, South Korea',
          phone: '+82 (2) 579-2296',
        },
      },
      {
        type: 'contact',
        contactInfo: {
          name: '👩‍💼 Lydia Lee, International Program Director',
          email: 'lydial@ccdc.edu',
        },
      },
      {
        type: 'steps',
        content: 'Step 2: Submit Required Documents',
        items: [
          { content: 'Application form' },
          { content: 'Copy of valid passport' },
          { content: 'Copy of high school or university transcript/diploma' },
          { content: 'Financial statement (minimum $20,000/year)' },
          { content: 'English language proficiency verified by Columbia College (through interview)"' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 3: Zoom Interview',
        items: [
          { content: 'After submission of the required $300 program fee, you will attend a Zoom interview scheduled by our International Students Office.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 4: DS-2019 Issuance',
        items: [
          { content: 'Once approved after interviews, Columbia College will issue Form DS-2019.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 5: Pay SEVIS Fee',
        items: [
          { content: 'Pay at fmjfee.com.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 6: Apply for J-1 Visa',
        items: [
          { content: 'Complete DS-160, upload photo, attend U.S. Embassy visa interview.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 7: Arrival & Orientation',
        items: [
          { content: 'Report to Columbia College, attend orientation, and begin your coursework.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'For more information, visit our Global Education Programs Page',
      },
    ],
  },
  {
    id: 'j1-professor',
    label: 'J-1 Exchange Visitor (Professor / Research Scholar)',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'J-1 Exchange Visitor (Professor / Research Scholar)',
      },
      {
        type: 'steps',
        content: 'Step 1: Eligibility Confirmation',
        items: [
          { content: 'Please contact to confirm your eligibility for this program:' },
        ],
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Global Education Center (GEC)',
          address: '8081 Wolftrap Rd, Vienna, VA 22182',
          phone: '+1 (703) 429-0590',
          homepage: 'www.ccdcj1.com',
          email: 'j1@ccdc.edu',
        },
      },
      {
        type: 'contact',
        contactInfo: {
          name: '👩‍💼 Kelly Ahn, Professor',
          email: 'kellya@ccdc.edu',
        },
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Seoul Office',
          address: '#1020, Manhattan Building, Gukjegeumyung-ro 6-gil 33, Yeongdeungpo-gu, Seoul, South Korea',
          phone: '+82 (2) 579-2296',
        },
      },
      {
        type: 'contact',
        contactInfo: {
          name: '👩‍💼 Lydia Lee, International Program Director',
          email: 'lydial@ccdc.edu',
        },
      },
      {
        type: 'steps',
        content: 'Step 2: Submit Required Documents',
        items: [
          { content: 'Application form' },
          { content: 'Copy of valid passport' },
          { content: 'Copy of college/university transcript/diploma' },
          { content: 'Financial statement (minimum $20,000/year)' },
          { content: 'English language proficiency verified by Columbia College (through interview)' },
          { content: 'Curriculum vitae and cover letter' },
          { content: 'Research proposal (Columbia College would assist)' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 3: Zoom Interview',
        items: [
          { content: 'After submission of the required $300 program fee, you will attend a Zoom interview scheduled by our International Students Office.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 4: DS-2019 Issuance',
        items: [
          { content: 'Once approved after interviews, Columbia College will issue Form DS-2019.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 5: Host Placement',
        items: [
          { content: 'Columbia College assists in revising research proposal and secures placement with a U.S. host institution (university, library, museum, or research institute).' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 6: Pay SEVIS Fee',
        items: [
          { content: 'Pay at fmjfee.com.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 7: Apply for J-1 Visa',
        items: [
          { content: 'Complete DS-160, upload photo, attend U.S. Embassy visa interview.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 8: Arrival & Orientation',
        items: [
          { content: 'Report to Columbia College, attend orientation, and begin your coursework.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'For more information, visit our Global Education Programs Page',
      },
    ],
  },
  {
    id: 'j1-intern',
    label: 'J-1 Exchange Visitor (Student Intern)',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'J-1 Exchange Visitor (Student Intern)',
      },
      {
        type: 'steps',
        content: 'Step 1: Eligibility Confirmation',
        items: [
          { content: 'Please contact to confirm your eligibility for this program:' },
        ],
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Global Education Center (GEC)',
          address: '8081 Wolftrap Rd, Vienna, VA 22182',
          phone: '+1 (703) 429-0590',
          homepage: 'www.ccdcj1.com',
          email: 'j1@ccdc.edu',
        },
      },
      {
        type: 'contact',
        contactInfo: {
          name: '👩‍💼 Kelly Ahn, Professor',
          email: 'kellya@ccdc.edu',
        },
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'Seoul Office',
          address: '#1020, Manhattan Building, Gukjegeumyung-ro 6-gil 33, Yeongdeungpo-gu, Seoul, South Korea',
          phone: '+82 (2) 579-2296',
        },
      },
      {
        type: 'contact',
        contactInfo: {
          name: '👩‍💼 Lydia Lee, International Program Director',
          email: 'lydial@ccdc.edu',
        },
      },
      {
        type: 'steps',
        content: 'Step 2: Submit Required Documents',
        items: [
          { content: 'Application form' },
          { content: 'Copy of valid passport' },
          { content: 'Proof of enrollment at a university outside the U.S. or status as a recent graduate' },
          { content: 'Financial statement (minimum $20,000/year)' },
          { content: 'English language proficiency verified by Columbia College (through interview)' },
          { content: 'Resume or Curriculum Vitae (Columbia College would assist)' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 3: Zoom Interview',
        items: [
          { content: 'After submission of the required $300 program fee, you will attend a Zoom interview scheduled by our International Students Office.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 4: DS-2019 Issuance',
        items: [
          { content: 'Once approved after interviews, Columbia College will issue Form DS-2019.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 5: Host Placement',
        items: [
          { content: 'Columbia College assists in revising résumé/CV and secures placement with a U.S. host company.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 6: Pay SEVIS Fee',
        items: [
          { content: 'Pay at fmjfee.com.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 7: Apply for J-1 Visa',
        items: [
          { content: 'Complete DS-160, upload photo, attend U.S. Embassy visa interview.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 8: Arrival & Orientation',
        items: [
          { content: 'Report to Columbia College, attend orientation, and begin your coursework.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'For more information, visit our Global Education Programs Page',
      },
    ],
  },
  {
    id: 'j1-aupair',
    label: 'J-1 Exchange Visitor (Au Pair)',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'J-1 Exchange Visitor (Au Pair)',
      },
      {
        type: 'paragraph',
        content: 'This program is designed for current J-1 Au Pairs already in the U.S. who need to fulfill their required educational component. Au pairs may enroll in Vocational English (VESL) courses or selected Associate Degree courses at Columbia College.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Application Process',
      },
      {
        type: 'steps',
        content: 'Step 1: Submit Required Documents',
        items: [
          { content: 'Domestic Application Form' },
          { content: 'Copy of valid passport & J-1 Visa' },
          { content: 'Copy of high school diploma or equivalent' },
          { content: 'Copy of DS-2019' },
          { content: 'Enrollment Agreement' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 2: Submit Required Documents',
        items: [
          { content: 'Make payments in person or online by wire. Pricing are based on different options in the following table:' },
        ],
      },
      {
        type: 'table',
        tableData: {
          headers: ['Class', 'Hours', 'Period', 'Total Hours', 'Price', 'Remark'],
          rows: [
            {
              Class: 'VESL',
              Hours: '7.5 hours per week',
              Period: '10 weeks',
              'Total Hours': '75 hours',
              Price: '$550',
              Remark: 'First 5 weeks: 2 classes (10 hours/week) = 50 hours; Second 5 weeks: 1 class (5 hours/week) = 25 hours',
            },
            {
              Class: 'Associate Program',
              Hours: '1 Associate class per week, 1 VESL class a week',
              Period: '10 weeks',
              'Total Hours': '75 hours',
              Price: '$860',
              Remark: 'If students start from B session, they take VESL first and then associate degree for the next A session (15 weeks).',
            },
          ],
        },
      },
      {
        type: 'list',
        items: [
          { content: 'If you study at the main campus, purchase a parking tag if needed.' },
          { content: 'Purchase or rent your books from the bookstore.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 3: Orientation',
        items: [
          { content: 'You will be notified the time of location of the new student orientation. Please make sure to modify your schedule to be able to attend the orientation.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 4: Register for Classes',
        items: [
          { content: 'Meet CCDC academic advisors and register for classes' },
          { content: 'Attend class!' },
        ],
      },
    ],
  },
  {
    id: 'on-campus-employment',
    label: 'On-Campus Employment (F-1 Student Visa)',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'On-Campus Employment (F-1 Student Visa)',
      },
      {
        type: 'paragraph',
        content: 'Looking to gain work experience while studying? International students can apply for on-campus jobs! They are a great way to build your resume, connect with the campus community, and earn extra income.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'What You Need to Know',
      },
      {
        type: 'list',
        items: [
          { content: 'Where you can work: On-campus jobs include positions within the school (like library or office support) and services on campus such as the bookstore or cafeteria.' },
          { content: 'How many hours:' },
          { content: 'During the semester → up to 20 hours per week.' },
          { content: 'During breaks and vacation → up to 40 hours per week.' },
          { content: 'Eligibility: You must be an enrolled student to work on campus.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'How to Apply',
      },
      {
        type: 'steps',
        content: 'Step 1: Share Your Resume',
        items: [
          { content: 'Send your resume to our International Student Advisor to get started.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 2: Interview',
        items: [
          { content: 'If selected, Human Resources will contact you with interview details.' },
        ],
      },
      {
        type: 'steps',
        content: 'Step 3: Job Offer',
        items: [
          { content: 'Students who are successful in the interviews will receive an official job offer, including job duties and next steps.' },
        ],
      },
      {
        type: 'contact',
        contactInfo: {
          name: 'International Student Advisor',
          title: '👨‍💼 BongWook Yoon',
          address: '8620 Westwood Center Drive, Vienna, VA 22182',
          phone: '+1 (703) 206-0508',
          email: 'beauy@ccdc.edu',
        },
      },
    ],
  },
  {
    id: 'maintaining-visa',
    label: 'Maintaining Visa Status',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Maintaining Visa Status',
      },
      {
        type: 'paragraph',
        content: 'As an international student, you must follow U.S. immigration regulations to maintain your legal visa status:',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Enroll Full-Time',
      },
      {
        type: 'list',
        items: [
          { content: 'Register in a full course of study at all times' },
          { content: 'F-1 visa holders must take at least 12 credits per session or 18 hours per week' },
          { content: 'Failure to do so will result in termination of F-1 status' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Attend Classes',
      },
      {
        type: 'list',
        items: [
          { content: 'Excessive absences are reported to SEVIS under USCIS rules' },
          { content: 'If you cannot attend due to illness or another valid reason, submit a doctor\'s note or medical appointment notice promptly' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Keep Your Passport Valid',
      },
      {
        type: 'list',
        items: [
          { content: 'Your passport must remain valid for the duration of your program' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Maintain a Valid I-20',
      },
      {
        type: 'list',
        items: [
          { content: 'If your program extends beyond your current I-20 expiration date, you must apply for an extension before it expires' },
          { content: 'Visit the International Students Office for the extension process' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Work Authorization',
      },
      {
        type: 'list',
        items: [
          { content: 'You may not work off-campus without prior authorization from both USCIS and the International Students Office' },
          { content: 'Unauthorized employment is a violation of your visa status' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Report Address Changes',
      },
      {
        type: 'list',
        items: [
          { content: 'Update your address with both USCIS and the International Students Office within 10 days of moving' },
          { content: 'Failure to report may result in penalties, including fines or jail time' },
        ],
      },
    ],
  },
  {
    id: 'admissions-reps',
    label: 'Admissions Representatives',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Admissions Representatives',
      },
      {
        type: 'paragraph',
        content: 'Our admissions representatives are here to help you through the enrollment process. Contact them for personalized assistance.',
      },
    ],
  },
];

const internationalAdmissionsTabIds = [
  'f1-visa',
  'f1-transfer',
  'f1-change-status',
  'f1-111-program',
  'j1-student',
  'j1-professor',
  'j1-intern',
  'j1-aupair',
  'on-campus-employment',
  'maintaining-visa',
];

export const internationalAdmissionsTabs: TabContent[] = howToApplyTabs.filter((tab) =>
  internationalAdmissionsTabIds.includes(tab.id)
);

export const howToApplyDomesticTabs: TabContent[] = [
  ...howToApplyTabs.filter((tab) => !internationalAdmissionsTabIds.includes(tab.id)),
  {
    id: 'international-admissions-link',
    label: 'International Admissions',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'International Admissions',
      },
      {
        type: 'paragraph',
        content: 'For F-1 and J-1 visa admissions information, visit the International Admissions page.',
      },
    ],
  },
];

export const admissionsRepresentatives = [
  {
    name: 'Julie Park',
    title: 'Admissions Director',
    description: 'Contact for questions about the enrollment process.',
    email: 'juliep@ccdc.edu',
    phone: '(703) 206-0508',
    image: juilePark,
    flag: null,
  },
  {
    name: 'Brisilda Lekorgo',
    title: 'Admissions Representative',
    description: 'From Albania. Contact for questions about the enrollment process.',
    email: 'brosildal@ccdc.edu',
    phone: '(240) 687-8045',
    image: brianPark,
    flag: '🇦🇱',
  },
  {
    name: 'Faisal Amarkhil',
    title: 'Admissions Representative',
    description: 'From Afghanistan. Contact for enrollment assistance.',
    email: 'faisala@ccdc.edu',
    phone: '(571) 552-2655',
    image: faisalAmarkhil,
    flag: '🇦🇫',
  },
  {
    name: 'Nargis Azizi',
    title: 'Admissions Representative',
    description: 'From Afghanistan. Contact for enrollment assistance.',
    email: 'nargisa@ccdc.edu',
    phone: '(703) 843-5026',
    image: NargisAzizi,
    flag: '🇦🇫',
  },
  {
    name: 'Andrea De Pablo',
    title: 'Admissions Representative',
    description: 'From Spain. Contact for enrollment assistance.',
    email: 'andreap@ccdc.edu',
    phone: '(703) 202-0203',
    image: Andrea,
    flag: '🇪🇸',
  },
  {
    name: 'Joy Uthenphan',
    title: 'Admissions Representative & DLT Program Assistant',
    description: 'From Thailand. Specializes in the Dental Laboratory Technology program.',
    email: 'joyu@ccdc.edu',
    phone: '(703) 943-6163',
    image: joy,
    flag: '🇹🇭',
  },
  {
    name: 'Safi Ali',
    title: 'Admissions Representative',
    description: 'From Afghanistan. Contact for enrollment assistance.',
    email: 'mohammada@ccdc.edu',
    phone: '540-359-5759',
    image: null,
    flag: '🇦🇫',
  },
  {
    name: 'Gita Akhgar',
    title: 'Admissions Representative',
    description: 'From Afghanistan. Contact for enrollment assistance.',
    email: 'gitaa@ccdc.edu',
    phone: '301-332-3699',
    image: gitaAkhgar,
    flag: '🇦🇫',
  },
  {
    name: 'Laila Ebadi',
    title: 'Senior Admissions',
    description: 'From Afghanistan. Contact for enrollment assistance.',
    email: 'lailae@ccdc.edu',
    phone: '703-606-8625',
    image: null,
    flag: '🇦🇫',
  },
  {
    name: 'Lina Gao',
    title: 'Admissions Representative',
    description: 'From China. Contact for enrollment assistance.',
    email: 'linag@ccdc.edu',
    phone: '703-217-2612',
    image: null,
    flag: '🇨🇳',
  },
  {
    name: 'Wendy Cao',
    title: 'Admissions Representative',
    description: 'From China. Contact for enrollment assistance.',
    email: 'wendyc@ccdc.edu',
    phone: '(301)800-8880',
    image: null,
    flag: '🇨🇳',
  },
  {
    name: 'Ashley Park',
    title: 'Assistant Director of Admissions',
    description: 'From Korea. Contact for enrollment assistance.',
    email: 'ashleyp@ccdc.edu',
    phone: '571-249-3345',
    image: null,
    flag: '🇰🇷',
  },
  {
    name: 'Sophie Lee',
    title: 'Senior Admissions',
    description: 'From Korea. Contact for enrollment assistance.',
    email: 'sophiel@ccdc.edu',
    phone: '703-206-0508',
    image: null,
    flag: '🇰🇷',
  },
  {
    name: 'Tagwa Osman',
    title: 'Admissions Representative',
    description: 'From Sudan. Contact for enrollment assistance.',
    email: 'tagwao@ccdc.edu',
    phone: '703-459-8022',
    image: null,
    flag: '🇸🇩',
  },
  {
    name: 'Naw Wah',
    title: 'Admissions Representative',
    description: 'From Myanmar. Contact for enrollment assistance.',
    email: 'nawwahh@ccdc.edu',
    phone: '(301) 395-4511',
    image: null,
    flag: '🇲🇲',
  },
  {
    name: 'Hkawn Raw Sumlut',
    title: 'Admissions Representative',
    description: 'From Myanmar. Contact for enrollment assistance.',
    email: 'hkawns@ccdc.edu',
    phone: '(270) 316-6951',
    image: null,
    flag: '🇲🇲',
  },
];
