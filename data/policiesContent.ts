// CMS-Compatible Content for Student Services Policies Page
// This file contains all policy content structured for easy management

import type { ContentBlock, TabContent } from "@/data/howToApplyContent";

export const policiesTabs: TabContent[] = [
  {
    id: 'academic-policies',
    label: 'Academic Policies',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Academic Policies',
      },
      {
        type: 'paragraph',
        content: 'Overview of academic policies and standards at Columbia College.',
      },
    ],
  },
  {
    id: 'sap',
    label: 'Satisfactory Academic Progress (SAP)',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Satisfactory Academic Progress (SAP)',
      },
      {
        type: 'paragraph',
        content: 'All Columbia College students must comply with Satisfactory Academic Progress (SAP) standards to maintain enrollment and/or remain eligible for federal financial aid. SAP is evaluated every 10 weeks and monitored by the Academic and Financial Aid Offices.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'SAP Overview',
      },
      {
        type: 'paragraph',
        content: 'SAP measures progress in two categories:',
      },
      {
        type: 'list',
        items: [
          { content: '**Qualitative Standard:** Cumulative Grade Point Average (CGPA) — minimum 2.0' },
          { content: '**Quantitative Standard:** Completion within 150% of the program length' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Students not meeting SAP standards may receive a warning, probation, or dismissal notice.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'SAP Statuses',
      },
      {
        type: 'paragraph',
        content: '**✅ Good Standing**',
      },
      {
        type: 'list',
        items: [
          { content: 'CGPA meets or exceeds 2.0' },
        ],
      },
      {
        type: 'paragraph',
        content: '**⚠️ Warning**',
      },
      {
        type: 'list',
        items: [
          { content: 'CGPA falls below 2.0 for the first session' },
          { content: 'Student remains eligible for financial aid' },
        ],
      },
      {
        type: 'paragraph',
        content: '**🟠 Probation**',
      },
      {
        type: 'list',
        items: [
          { content: 'CGPA below 2.0 for two consecutive sessions' },
          { content: 'Strongly recommended to meet with the program director' },
        ],
      },
      {
        type: 'paragraph',
        content: '**❌ Dismissal**',
      },
      {
        type: 'list',
        items: [
          { content: 'CGPA below 2.0 for three consecutive sessions' },
          { content: 'Student is no longer eligible to enroll or receive financial aid' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Financial Aid Eligibility',
      },
      {
        type: 'list',
        items: [
          { content: 'Reviewed at the end of each 10-week session' },
          { content: 'Students on warning or probation remain eligible for financial aid' },
          { content: 'Students who fail both qualitative and quantitative standards after two years lose eligibility' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Appeal Process',
      },
      {
        type: 'paragraph',
        content: 'Students may submit a written appeal to the Academic Office. Mitigating circumstances include:',
      },
      {
        type: 'list',
        items: [
          { content: 'Death of a family member' },
          { content: 'Student illness/injury' },
          { content: 'Other documented circumstances' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Documentation may include:',
      },
      {
        type: 'list',
        items: [
          { content: 'Death certificate' },
          { content: 'Medical certificate' },
          { content: 'Supporting statements from faculty/staff' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Appeals may result in:',
      },
      {
        type: 'list',
        items: [
          { content: 'Full reinstatement of financial aid and good standing' },
          { content: 'Denial, requiring readmission without financial aid' },
          { content: 'Placement on probation with restored aid' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'SAP Standards',
      },
      {
        type: 'heading',
        level: 4,
        content: 'Qualitative Standard',
      },
      {
        type: 'list',
        items: [
          { content: 'Minimum CGPA: 2.0' },
          { content: 'Grades counted: A, B, C, D, F (including repeats)' },
          { content: 'Grades not counted: W, I, AU, T' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'Quantitative Standard',
      },
      {
        type: 'paragraph',
        content: 'Students must complete programs within 150% of the normal length',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Maximum Timeframe',
      },
      {
        type: 'table',
        tableData: {
          headers: ['Program', 'Completion', 'Maximum Time'],
          rows: [
            { 'Program': 'Business Administration', 'Completion': '70 weeks', 'Maximum Time': '105 weeks' },
            { 'Program': 'Information Technology', 'Completion': '70 weeks', 'Maximum Time': '105 weeks' },
            { 'Program': 'Culinary Arts', 'Completion': '70 weeks', 'Maximum Time': '105 weeks' },
            { 'Program': 'Dental Lab Technology', 'Completion': '70 weeks', 'Maximum Time': '105 weeks' },
            { 'Program': 'Massage Therapy (Associate)', 'Completion': '70 weeks', 'Maximum Time': '105 weeks' },
            { 'Program': 'Early Childhood Education', 'Completion': '70 weeks', 'Maximum Time': '105 weeks' },
            { 'Program': 'Technical & Business English', 'Completion': '70 weeks', 'Maximum Time': '105 weeks' },
          ],
        },
      },
      {
        type: 'table',
        tableData: {
          headers: ['Certificate Program', 'Completion', 'Maximum Time'],
          rows: [
            { 'Certificate Program': 'VESL', 'Completion': '60 weeks', 'Maximum Time': '90 weeks' },
            { 'Certificate Program': 'Cosmetology', 'Completion': '60 weeks', 'Maximum Time': '90 weeks' },
            { 'Certificate Program': 'Culinary Arts', 'Completion': '60 weeks', 'Maximum Time': '90 weeks' },
            { 'Certificate Program': 'Dental Laboratory Technology', 'Completion': '60 weeks', 'Maximum Time': '90 weeks' },
            { 'Certificate Program': 'Massage Therapy (Certificate)', 'Completion': '30 weeks', 'Maximum Time': '45 weeks' },
          ],
        },
      },
      {
        type: 'heading',
        level: 3,
        content: 'Extended Enrollment',
      },
      {
        type: 'list',
        items: [
          { content: 'Available for students needing additional time beyond the program length' },
          { content: 'No financial aid; tuition charged at regular rates' },
          { content: 'Only the most recent grade counts toward CGPA' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Transfer Credits',
      },
      {
        type: 'heading',
        level: 4,
        content: 'Within the College',
      },
      {
        type: 'list',
        items: [
          { content: 'Credits and CGPA from prior programs apply to new programs' },
        ],
      },
      {
        type: 'heading',
        level: 4,
        content: 'From Other Institutions',
      },
      {
        type: 'list',
        items: [
          { content: 'Up to 50% of credits (major and general) may transfer' },
          { content: 'Must have earned a grade of C or better' },
          { content: 'International credits require evaluation by NACES or AICE' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Transferred credits reduce program length and maximum timeframe accordingly. Grade "T" does not affect CGPA but counts toward earned hours.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Graduation Requirements',
      },
      {
        type: 'paragraph',
        content: 'To graduate, students must:',
      },
      {
        type: 'list',
        items: [
          { content: 'Complete all required courses within maximum timeframe' },
          { content: 'Achieve a CGPA of at least 2.0' },
          { content: 'Be in good financial standing' },
          { content: 'Complete federal financial aid exit counseling (if applicable)' },
          { content: 'Pass graduation/licensure exam (if applicable for programs such as Cosmetology and Massage Therapy)' },
        ],
      },
    ],
  },
  {
    id: 'attendance',
    label: 'Attendance Policy',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Attendance Policy',
      },
      {
        type: 'paragraph',
        content: 'Students are required to attend all classes regularly, maintaining a minimum of 80% attendance for each session of enrollment. Attendance is recorded by the instructor and kept on file at the school.',
      },
      {
        type: 'heading',
        level: 3,
        content: '🗓️ Attendance Guidelines',
      },
      {
        type: 'list',
        items: [
          { content: 'Students must maintain at least 80% attendance per course session.' },
          { content: 'In case of inclement weather, students will be notified by phone and/or in writing about required attendance or scheduled make-up classes.' },
          { content: 'Attendance records are reviewed and reported to students in writing at the end of each course.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: '⚠️ Attendance Probation and Dismissal',
      },
      {
        type: 'list',
        items: [
          { content: 'If a student\'s attendance falls below 80%, they will be placed on attendance probation.' },
          { content: 'The student must restore attendance to 80% or higher by the end of the next course.' },
          { content: 'Failure to meet the attendance requirement after probation may result in dismissal.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: '⏱️ Tardiness and Early Departure',
      },
      {
        type: 'list',
        items: [
          { content: 'Students who are late or leave early by 15 minutes or more will be marked as tardy or early departure.' },
          { content: 'Three (3) tardies or early departures equal one absence.' },
          { content: 'Partial attendance is documented to ensure accurate records.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Maintaining consistent attendance is essential for academic success and compliance with institutional standards.',
      },
    ],
  },
  {
    id: 'transfer-credit',
    label: 'Transfer of Credit',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Transfer of Credit',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Within the College',
      },
      {
        type: 'list',
        items: [
          { content: 'If a student changes programs or seeks an additional degree/certificate after completing one program, the attempted credits and CGPA will carry over from the beginning of enrollment at the College into the new program.' },
          { content: 'Credits from identical courses completed in the previous program may be fully credited toward the new program\'s requirements.' },
          { content: 'Students who receive full credit transfer may have an adjusted amount of financial aid for the new program.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'From Other Institutions',
      },
      {
        type: 'list',
        items: [
          { content: 'Transfer credits may be awarded for courses completed at institutions that are nationally or regionally accredited (or equivalent).' },
          { content: 'Up to 50% of each category (major and general education) may be transferred, provided the courses were completed with a grade of C or better, and align with Columbia College\'s course descriptions and outlines.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'To apply:',
      },
      {
        type: 'list',
        items: [
          { content: 'Domestic students must submit sealed official transcripts.' },
          { content: 'International students must submit a course evaluation from an agency recognized by National Association of Credential Evaluation Services, or Association of International Credential Evaluators.' },
          { content: 'Additional documents such as course descriptions may be required.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Cosmetology & Massage Therapy Programs',
      },
      {
        type: 'list',
        items: [
          { content: 'Students in Cosmetology or Massage Therapy with an official transcript and a valid license from another state may transfer up to 50% of required clock hours.' },
          { content: 'Once credits are transferred, the program length and maximum time frame may be reduced, which also affects the student\'s federal financial aid eligibility.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Grade Awarded',
      },
      {
        type: 'paragraph',
        content: 'Transferred courses receive a grade of "T":',
      },
      {
        type: 'list',
        items: [
          { content: 'Not counted toward qualitative standards (CGPA).' },
          { content: 'Counted toward earned credits/hours.' },
        ],
      },
    ],
  },
  {
    id: 'academic-dishonesty',
    label: 'Academic Dishonesty/Misconduct',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Academic Dishonesty/Misconduct',
      },
      {
        type: 'paragraph',
        content: 'A student who engages in, or assists with, misconduct shall be subject to disciplinary measures—including reprimand, suspension, or dismissal—when justified, to remedy violations of this policy.',
      },
      {
        type: 'list',
        items: [
          { content: 'Students shall not cheat during exams or quizzes.' },
          { content: 'Students shall not plagiarize. Plagiarism is defined as presenting the work or ideas of another as one\'s own in a paper, exam, or other assignment.' },
          { content: 'Students shall not sell or purchase previous examinations or other assignments.' },
        ],
      },
    ],
  },
  {
    id: 'non-academic-dishonesty',
    label: 'Non-Academic Dishonesty/Misconduct',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Non-Academic Dishonesty/Misconduct',
      },
      {
        type: 'list',
        items: [
          { content: 'Physical and/or psychological abuse, threats, or harassment' },
          { content: 'Initiating any false report, warning, or threat of fire, explosion, or other emergency' },
          { content: 'Unauthorized use, possession, or storage of any weapon, dangerous chemical, or explosive element' },
          { content: 'Disrupting, obstructing, or interfering with college-sponsored events' },
          { content: 'Theft of college equipment, products, or materials' },
          { content: 'Unauthorized possession, use, sale, or distribution of alcoholic beverages or any illegal or controlled substances' },
          { content: 'Gambling or holding lotteries/raffles on campus without proper approval' },
          { content: 'Disorderly, lewd, or obscene conduct' },
          { content: 'Making illegal copies of college software. College software is protected by copyright. Students must not copy institutional software without the copyright holder\'s permission, install personal software on college computers, or damage/destroy college software or hardware.' },
        ],
      },
    ],
  },
  {
    id: 'academic-governance',
    label: 'Principles of Academic Governance',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Principles of Academic Governance',
      },
      {
        type: 'list',
        items: [
          { content: 'A cooperative process that demands a joint effort between the Vice President/Academic Dean and the faculty of Columbia College, with appropriate participation by students, alumni, and staff.' },
          { content: 'An open process characterized by a courteous, free-flowing exchange of information and opinions between all interested parties.' },
          { content: 'A respectful process that gives increased weight to the opinions of participants who are accountable for the matters under consideration.' },
          { content: 'A comprehensive process that assumes any issue may be relevant to the academic enterprise.' },
          { content: 'A bilateral process that produces policies that apply college-wide and others that apply only to specific colleges or academic units.' },
          { content: 'A responsible process that remains subordinate to governmental authority, the final institutional authority of the Board, and the delegated authority of the President.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'The level of faculty participation in the academic governance process varies. It includes, but is not limited to:',
      },
      {
        type: 'list',
        items: [
          { content: 'Participation in the selection of course materials' },
          { content: 'Participation in the selection of instructional equipment and other educational resources' },
          { content: 'Systematic evaluation and revision of the institutional curriculum' },
          { content: 'Assessment of student learning outcomes' },
          { content: 'Assistance with planning for institutional effectiveness' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Levels of Participation',
      },
      {
        type: 'paragraph',
        content: '**Consultation**',
      },
      {
        type: 'paragraph',
        content: 'A body of faculty members discusses with and informs the administrator responsible for the decision. This is not a deliberative body; there is no vote. Members express views to inform the administrator\'s decision.',
      },
      {
        type: 'paragraph',
        content: '**Advice or Recommendation**',
      },
      {
        type: 'paragraph',
        content: 'A deliberative body of faculty members votes on and recommends policies or actions to an administrator authorized to make decisions. The administrator is not bound by the recommendation and assumes responsibility for the decision.',
      },
      {
        type: 'paragraph',
        content: '**Shared Responsibility**',
      },
      {
        type: 'paragraph',
        content: 'A deliberative body votes and makes recommendations to an administrator. If the two cannot agree and a decision is needed, both recommendations are submitted in writing to the next higher administrative level for resolution.',
      },
      {
        type: 'paragraph',
        content: '**Delegated Authority**',
      },
      {
        type: 'paragraph',
        content: 'A deliberative body is authorized to make decisions on specified matters, subject to administrative review, but these decisions are altered only in rare circumstances.',
      },
    ],
  },
  {
    id: 'student-rights',
    label: 'Student Rights & Responsibilities',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Student Rights & Responsibilities',
      },
    ],
  },
  {
    id: 'student-records',
    label: 'Release of Student Records',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Release of Student Records',
      },
      {
        type: 'paragraph',
        content: 'The Family Educational Rights and Privacy Act (FERPA) provides students with specific rights regarding their educational records:',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Right to inspect and review records',
      },
      {
        type: 'paragraph',
        content: 'Students may request to review their education records by submitting a written request to the College Business Office.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Right to request amendment of records',
      },
      {
        type: 'paragraph',
        content: 'If a student believes their records are inaccurate or misleading, they may submit a written request describing the specific record(s) to be amended, the desired change, and the justification for the change.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Right to consent to disclosure of personal information',
      },
      {
        type: 'paragraph',
        content: 'Students have the right to consent to the disclosure of personally identifiable information in their education records, except in cases where FERPA permits disclosure without consent.',
      },
      {
        type: 'paragraph',
        content: 'Disclosure without consent is allowed to:',
      },
      {
        type: 'list',
        items: [
          { content: 'School officials with legitimate educational interests (including employees, contractors, agents, committee members, or students assisting with official tasks).' },
          { content: 'School officials who need access to fulfill professional responsibilities.' },
          { content: 'For release of directory information, unless the student submits a written request to withhold it.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Students who wish to prevent the release of their directory information must submit a written request to the College.',
      },
    ],
  },
  {
    id: 'student-complaint',
    label: 'Student Complaint and Grievance',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Student Complaint and Grievance',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Purpose',
      },
      {
        type: 'paragraph',
        content: 'Columbia College is committed to providing a fair, respectful, and transparent learning environment. This policy outlines the formal process for students to raise concerns and ensures timely, professional, and equitable resolution in compliance with state and accreditation standards.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Filing a Formal Complaint',
      },
      {
        type: 'paragraph',
        content: 'To initiate a complaint, students must complete a formal complaint form that includes:',
      },
      {
        type: 'list',
        items: [
          { content: 'Type of complaint (see categories below)' },
          { content: 'A clear description of the issue or concern' },
          { content: 'Any supporting documentation (if applicable)' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Types of complaints:',
      },
      {
        type: 'list',
        items: [
          { content: '**Academic:** Registration, advising, course content, grading, instruction, or faculty conduct' },
          { content: '**Financial Aid:** Processing, awards, or disbursements' },
          { content: '**Student Services:** Student support services' },
          { content: '**Environmental:** Physical campus environment, health, or safety concerns' },
          { content: '**General:** Any other issues not covered above' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Point of Contact (POC)',
      },
      {
        type: 'paragraph',
        content: 'The form must be submitted to the designated Point of Contact (POC):',
      },
      {
        type: 'table',
        tableData: {
          headers: ['Point of Contact (POC)', 'Location', 'Contact Info', 'Type of Complaint'],
          rows: [
            {
              'Point of Contact (POC)': 'Program Coordinator/Director',
              'Location': 'Room 201',
              'Contact Info': 'Academic Programs: debbiel@ccdc.edu\nESL: katerinel@ccdc.edu\nOnline VESL: jenniferk@ccdc.edu\nVESL: vesl@ccdc.edu',
              'Type of Complaint': 'Academic-related'
            },
            {
              'Point of Contact (POC)': 'Director of Financial Aid',
              'Location': 'Financial Aid Office',
              'Contact Info': 'financialaid@ccdc.edu',
              'Type of Complaint': 'Finance-related'
            },
            {
              'Point of Contact (POC)': 'Business Officer',
              'Location': 'Business Office',
              'Contact Info': 'financialaid@ccdc.edu\narank@ccdc.edu',
              'Type of Complaint': 'Finance-related'
            },
            {
              'Point of Contact (POC)': 'Director of Student Services',
              'Location': 'Room 201',
              'Contact Info': 'studentservices@ccdc.edu',
              'Type of Complaint': 'Student Services, Environmental, General (health, safety, facilities, etc.)'
            },
          ],
        },
      },
      {
        type: 'paragraph',
        content: 'The POC will acknowledge receipt of the complaint within 3 business days and provide an estimated timeline for resolution.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Investigation & Resolution Process',
      },
      {
        type: 'list',
        items: [
          { content: '**Investigation:** The POC will review the complaint, gather information, and consult with appropriate staff.' },
          { content: '**Resolution:** The POC will notify the student of findings and any corrective actions taken.' },
          { content: '**Follow-up:** The POC may check in with the student to confirm the resolution was satisfactory.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Appeal Process',
      },
      {
        type: 'paragraph',
        content: 'If the student is not satisfied with the resolution, they may file an appeal. The POC will re-investigate and provide a final institutional response.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'External Appeals',
      },
      {
        type: 'paragraph',
        content: 'If the student remains dissatisfied after the internal process, they may escalate the complaint to external agencies:',
      },
      {
        type: 'paragraph',
        content: '**Council on Occupational Education (COE)**',
      },
      {
        type: 'paragraph',
        content: '7840 Roswell Road, Building 300, Suite 325\nAtlanta, GA 30350\nTel: (770) 396-3898 | Fax: (770) 396-3790\n[www.council.org](http://www.council.org)',
      },
      {
        type: 'paragraph',
        content: '**State Council of Higher Education for Virginia (SCHEV)**',
      },
      {
        type: 'paragraph',
        content: 'James Monroe Building, 10th Floor\n101 N. 14th Street, Richmond, VA 23219\nTel: (804) 225-2600 | Fax: (804) 225-2604\n[www.schev.edu](http://www.schev.edu)',
      },
      {
        type: 'paragraph',
        content: '**Commission on English Language Program Accreditation (CEA)**',
      },
      {
        type: 'paragraph',
        content: '1001 North Fairfax Street, Suite 630\nAlexandria, VA 22314\nTel: (703) 665-3400\n[www.cea-accredit.org](http://www.cea-accredit.org)',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Filing a Complaint with CEA',
      },
      {
        type: 'paragraph',
        content: 'Students, faculty, staff, or members of the public who believe that Columbia College may not be in compliance with the CEA Standards may file a complaint directly with CEA.',
      },
      {
        type: 'paragraph',
        content: 'How to File a Complaint:',
      },
      {
        type: 'list',
        items: [
          { content: 'Complaints must be written and reference the specific CEA Standard(s) involved.' },
          { content: 'Complaints for non-compliance must describe the nature of the concern.' },
          { content: 'Complaints for failure to report a substantive change must explain how the program has substantively changed since its last review.' },
          { content: 'Complaints must include the complainant\'s name and contact information.' },
          { content: 'Complaints may be submitted electronically to info@cea-accredit.org or by mail (address mentioned above).' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Student Rights',
      },
      {
        type: 'paragraph',
        content: 'Students who file a complaint will not be subject to retaliation or unfair treatment by the College.',
      },
      {
        type: 'paragraph',
        content: 'For questions or assistance, please contact the appropriate POC listed above.',
      },
    ],
  },
  {
    id: 'sexual-harassment',
    label: 'Prohibition of Sexual Harassment of Students',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Prohibition of Sexual Harassment of Students',
      },
      {
        type: 'list',
        items: [
          { content: 'Sexual harassment is defined as unwelcome acts of a sexual nature, including sexual advances, requests for sexual favors, and/or other verbal, physical, or written conduct of an intimidating, hostile, or offensive nature, or actions taken in retaliation for reporting such behavior.' },
          { content: 'Sexual harassment can be verbal, written, or physical and ranges from subtle innuendos to derogatory gender-specific comments, physical exposure, assault, or coerced sexual relationships.' },
          { content: 'Sexual harassment is a serious offense. Faculty or staff engaging in, or encouraging, such behavior shall be subject to disciplinary action up to and including dismissal. Students accused of sexual harassment will have the right to due process.' },
        ],
      },
    ],
  },
  {
    id: 'drug-alcohol',
    label: 'Drug and Alcohol-Free Policy',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Drug and Alcohol-Free Policy',
      },
      {
        type: 'paragraph',
        content: 'This policy complies with the U.S. Department of Education and the Drug-Free Schools and Communities Act Amendment of 1989, PL 101-226, 20 USC §1145g, and the Higher Education Act of 1965, Section 1213.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Policy',
      },
      {
        type: 'paragraph',
        content: 'It is the policy of Columbia College that the unlawful manufacture, distribution, possession, use, or abuse of alcohol and illicit drugs on the Columbia College campus, any off-campus site, and at any school functions at off-campus locations is strictly prohibited.',
      },
      {
        type: 'paragraph',
        content: 'All employees and students are subject to applicable federal, state, and local laws. Violations of this policy will result in disciplinary action in accordance with Columbia College regulations.',
      },
      {
        type: 'paragraph',
        content: 'Under Virginia state law, if under the age of 21 it is unlawful to:',
      },
      {
        type: 'list',
        items: [
          { content: 'Possess or consume alcoholic beverages' },
          { content: 'Misrepresent one\'s age for the purpose of purchasing alcoholic beverages' },
          { content: 'Use a fake ID to attempt to purchase alcoholic beverages' },
          { content: 'Drink or be intoxicated on campus or in the classroom' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Policy Review',
      },
      {
        type: 'paragraph',
        content: 'This policy statement, and any revisions, shall be distributed annually to students and employees. Distribution is the responsibility of the College President.',
      },
    ],
  },
  {
    id: 'disability',
    label: 'Disability Policies and Procedures',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Disability Policies and Procedures',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Rehabilitation Act of 1973 and Americans with Disabilities Act',
      },
      {
        type: 'paragraph',
        content: 'Section 504 of the Rehabilitation Act of 1973 provides protection against discrimination for individuals with disabilities. Students in school settings are covered by the civil rights protections of Section 504, which prohibits disability-based discrimination in all programs and activities at schools receiving federal funding (including federal student aid).',
      },
      {
        type: 'paragraph',
        content: 'Title III of the Americans with Disabilities Act also prohibits discrimination based on disability and applies to all public accommodations. Public accommodation includes:',
      },
      {
        type: 'paragraph',
        content: '"A nursery, elementary, secondary, undergraduate, or postgraduate private school, or other place of education."\n(42 U.S. Code § 12181(7)(J))',
      },
      {
        type: 'paragraph',
        content: 'Columbia College is considered a public accommodation under this definition.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Definition of Disability',
      },
      {
        type: 'paragraph',
        content: 'A disability is defined as any physical or mental impairment that substantially limits one or more major life activities, such as:',
      },
      {
        type: 'list',
        items: [
          { content: 'Caring for oneself' },
          { content: 'Performing manual tasks' },
          { content: 'Learning' },
          { content: 'Walking' },
          { content: 'Seeing' },
          { content: 'Hearing' },
          { content: 'Breathing' },
          { content: 'Working' },
        ],
      },
      {
        type: 'paragraph',
        content: '"Substantially limited" generally means the individual is unable to perform a major life activity that the average person can perform.',
      },
      {
        type: 'paragraph',
        content: 'Disclosure of a disability is the student\'s choice. Disclosure may not be necessary or appropriate for everyone. However, students seeking auxiliary aid(s) are required to follow the procedure below.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Procedures',
      },
      {
        type: 'list',
        items: [
          { content: 'A student with a disability who needs auxiliary aid(s) must notify the college of the nature of the disabling condition and make the request.' },
          { content: 'It is the student\'s responsibility—not the college\'s—to identify the need for auxiliary aid(s) and provide adequate notice to the appropriate college representative.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Request Process',
      },
      {
        type: 'list',
        items: [
          { content: 'Contact the Admissions staff of the school to initiate the process.' },
          { content: 'The 504 Coordinator, and if needed, a program coordinator or other school staff, will meet with the student to discuss: The disability, The impact and functional limitations in the academic setting' },
          { content: 'After the meeting, the student may complete a request form for auxiliary aid(s).' },
          { content: 'The student may also be asked to provide medical or diagnostic documentation supporting the request. Acceptable documentation includes: A report from a qualified professional explaining: The disability, The impact or functional limitations in an academic setting, Suggested auxiliary aid(s) and services' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Evaluation',
      },
      {
        type: 'list',
        items: [
          { content: 'All requests for auxiliary aid(s), accommodations (e.g., extra time, separate room for exams), and services are evaluated on a case-by-case basis.' },
          { content: 'This includes reviewing documentation and determining the necessity of the requested aid(s) and services.' },
          { content: 'Practical training in vocational programs may take place in various settings; auxiliary aid(s) granted on admission may not apply to all settings.' },
          { content: 'Students with disabilities must still meet the minimum standards of the program and the school.' },
          { content: 'Columbia College may request additional diagnostic information or assessment if deemed necessary.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Decision and Appeals',
      },
      {
        type: 'list',
        items: [
          { content: 'After reviewing the submitted documents and completing any follow-up (e.g., requesting clarification from the student\'s physician), Columbia College will make an admission decision.' },
          { content: 'If the student disagrees with the decision, they may file a formal complaint with Student Service Department: 📧Email: studentservices@ccdc.edu' },
        ],
      },
    ],
  },
  {
    id: 'health-safety',
    label: 'Health and Safety Exemptions',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Health and Safety Exemptions',
      },
      {
        type: 'list',
        items: [
          { content: 'Columbia College complies with all requirements of the Family Educational Rights and Privacy Act (FERPA) to protect student information.' },
          { content: 'The College\'s full FERPA Policy is available in the official school catalog.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'When Disclosure May Occur Without Consent',
      },
      {
        type: 'paragraph',
        content: 'While student information is generally kept confidential, FERPA provides limited exceptions that allow Columbia College to disclose personally identifiable information without student consent.',
      },
      {
        type: 'paragraph',
        content: 'Disclosure may occur only when:',
      },
      {
        type: 'list',
        items: [
          { content: 'There is imminent danger to the student, other students, or members of the school community.' },
          { content: 'Disclosure is necessary to protect the health and safety of individuals.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Such actions are rare and taken only under serious circumstances.',
      },
    ],
  },
  {
    id: 'institutional-policies',
    label: 'Institutional & Administrative Policies',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Institutional & Administrative Policies',
      },
    ],
  },
  {
    id: 'distance-education',
    label: 'Distance Education',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Distance Education',
      },
      {
        type: 'heading',
        level: 3,
        content: '\ud83c\udfaf Purpose & Scope',
      },
      {
        type: 'paragraph',
        content: 'This policy establishes Columbia College\'s standards for distance education (DE) and hybrid courses in compliance with the Higher Education Opportunity Act (HEOA), Public Law 110-315, and applicable federal, state, and accrediting agency regulations.',
      },
      {
        type: 'paragraph',
        content: 'It ensures:',
      },
      {
        type: 'list',
        items: [
          { content: 'Verification of student identity in distance education.' },
          { content: 'Protection of student privacy.' },
          { content: 'Regular and substantive interaction between students and instructors.' },
          { content: 'Equivalency of distance education programs with in-person programs in content, faculty, and resources.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: '\u2705 Compliance & Identity Verification',
      },
      {
        type: 'paragraph',
        content: 'Columbia College requires verification that the student who enrolls in a course is the same student who:',
      },
      {
        type: 'list',
        items: [
          { content: 'Submits assignments and examinations.' },
          { content: 'Completes coursework.' },
          { content: 'Receives academic credit.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Acceptable verification methods include:',
      },
      {
        type: 'list',
        items: [
          { content: '\ud83d\udd11 Secure login and password.' },
          { content: '\ud83d\udcdd Proctored examinations.' },
          { content: '\ud83d\udca1 Emerging technologies or practices effective for identity verification.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'All methods must protect student privacy and comply with applicable laws.',
      },
      {
        type: 'heading',
        level: 3,
        content: '\ud83d\udd12 Secure Login & Password Policy',
      },
      {
        type: 'list',
        items: [
          { content: 'Students receive a Canvas account via invitation or program-issued credentials.' },
          { content: '**Requirement:** Usernames and passwords must not be shared or disclosed.' },
          { content: 'Users are responsible for all activity under their accounts.' },
          { content: 'Sharing credentials or unauthorized use of an account is a violation of College policy.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: '\ud83e\udd1d Responsibilities',
      },
      {
        type: 'paragraph',
        content: '**Students:**',
      },
      {
        type: 'paragraph',
        content: 'Maintain confidentiality of login credentials; complete coursework under their own identity.',
      },
      {
        type: 'paragraph',
        content: '**Faculty and Staff:**',
      },
      {
        type: 'list',
        items: [
          { content: 'Ensure compliance with verification standards.' },
          { content: 'Monitor student progress (login frequency, activity time, and coursework completion).' },
          { content: 'Encourage academic integrity through assignments and evaluations.' },
        ],
      },
      {
        type: 'paragraph',
        content: '**Program Directors:**',
      },
      {
        type: 'paragraph',
        content: 'Oversee adherence to this policy and ensure regular review of distance education practices.',
      },
      {
        type: 'heading',
        level: 3,
        content: '\u23f1\ufe0f Faculty Response & Interaction Standards',
      },
      {
        type: 'list',
        items: [
          { content: 'Faculty must provide timely responses to student requests within 24 hours during the published course schedule.' },
          { content: 'Courses must include regular and substantive interaction through: Zoom classes (synchronous), Canvas discussion boards (peer and faculty engagement), Email communication (direct student-faculty interaction)' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: '\ud83d\udcda Educational Objectives & Instructional Materials',
      },
      {
        type: 'list',
        items: [
          { content: 'Educational objectives are defined in the College Catalog, Student Handbook, and course syllabi.' },
          { content: 'Instructional materials and methods: Must align with course objectives, Are reviewed and updated regularly, Must incorporate current technology to meet student learning needs' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: '\ud83d\udcbb Technology & Training',
      },
      {
        type: 'list',
        items: [
          { content: 'Minimum technology requirements for faculty and students are published in the Catalog and handbooks.' },
          { content: 'The College regularly evaluates technology infrastructure to ensure program demands are met.' },
          { content: 'Training provided: Canvas training for new faculty, Student orientation including online navigation and Canvas access' },
          { content: 'Technical support is available to students and faculty during and after classes.' },
        ],
      },
      {
        type: 'paragraph',
        content: '**Student Requirements:**',
      },
      {
        type: 'paragraph',
        content: '**Skills:**',
      },
      {
        type: 'list',
        items: [
          { content: 'Basic keyboarding competence' },
          { content: 'Elementary knowledge of their computer operating system' },
          { content: 'Basic knowledge of software and tools (word processor, e-mail, internet browser, and search engine)' },
        ],
      },
      {
        type: 'paragraph',
        content: '**Hardware:**',
      },
      {
        type: 'list',
        items: [
          { content: '**Required:** computer with access to a common internet network (stable DSL speed 10M down/2M up)' },
          { content: '**Preferred:** headphones and/or headsets' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: '\ud83d\udccc Policy Summary',
      },
      {
        type: 'paragraph',
        content: 'Columbia College affirms that distance education programs are equivalent to in-person instruction in rigor, objectives, and faculty engagement. This policy supports compliance with federal and accrediting standards, protects student identity and privacy, and ensures the quality and integrity of the College\'s academic programs.',
      },
    ],
  },
  {
    id: 'recruitment-incentive',
    label: 'Recruitment - Policy on the Prohibition of Incentive Compensation',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Recruitment - Policy on the Prohibition of Incentive Compensation',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Overview and Scope',
      },
      {
        type: 'paragraph',
        content: 'Columbia College complies with Section 487(a)(20) of the Higher Education Act (HEA) and paragraph 3.j.(2) of the DoD Voluntary Education Partnership Memorandum of Understanding (MOU).',
      },
      {
        type: 'paragraph',
        content: 'In compliance with these regulations, the College does not provide commission, bonuses, or other incentive payments, whether direct or indirect, based on:',
      },
      {
        type: 'list',
        items: [
          { content: 'Securing student enrollments' },
          { content: 'Securing federal financial aid (including Tuition Assistance funds)' },
        ],
      },
      {
        type: 'paragraph',
        content: 'This applies to all individuals or entities engaged in student recruiting, admissions activities, or decisions regarding financial aid awards.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Procedures',
      },
      {
        type: 'paragraph',
        content: 'To ensure compliance:',
      },
      {
        type: 'paragraph',
        content: '**1. Determine Compensation**',
      },
      {
        type: 'list',
        items: [
          { content: 'Identify whether an individual or entity is being paid incentive compensation (e.g., commission, bonus, merit salary adjustment, promotion decision, or other incentive).' },
          { content: 'If no, stop here.' },
          { content: 'If yes, continue to the next.' },
        ],
      },
      {
        type: 'paragraph',
        content: '**2. Evaluate the Basis of Payment**',
      },
      {
        type: 'paragraph',
        content: 'Is the payment based (directly or indirectly) on:',
      },
      {
        type: 'list',
        items: [
          { content: 'Success in securing enrollments (any activity leading to student admission/matriculation), or' },
          { content: 'Involvement in awarding financial aid?' },
        ],
      },
      {
        type: 'list',
        items: [
          { content: 'If no, the payment is permissible.' },
          { content: 'If yes, the payment is prohibited under the Program Integrity Rules. Cease the payment immediately and report the issue.' },
        ],
      },
      {
        type: 'paragraph',
        content: '**3. Review Compensation Practices**',
      },
      {
        type: 'list',
        items: [
          { content: 'Regularly review compensation policies for staff/entities involved in enrollment, admissions, or financial aid.' },
          { content: 'Ensure no prohibited incentive structures are in place.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'For further details, refer to the U.S. Department of Education guidance.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Exemptions',
      },
      {
        type: 'paragraph',
        content: 'Certain activities are not considered incentive compensation, including:',
      },
      {
        type: 'paragraph',
        content: '**1. Marketing & Pre-Enrollment Activities**',
      },
      {
        type: 'list',
        items: [
          { content: 'Broad information dissemination' },
          { content: 'Advertising to groups of potential students' },
          { content: 'Collecting contact information' },
          { content: 'Screening pre-enrollment information (to confirm program requirements)' },
          { content: 'Verifying application completeness (with final admission decisions made by the institution)' },
        ],
      },
      {
        type: 'paragraph',
        content: '**2. Student Support Services (after financial aid is disbursed)**',
      },
      {
        type: 'list',
        items: [
          { content: 'General student counseling' },
          { content: 'Career counseling' },
          { content: 'Financial aid counseling (including loan management)' },
          { content: 'Online course support (professional services, software, hardware)' },
          { content: 'Academic support services (including tutoring), whether before or after attendance begins' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Sanctions',
      },
      {
        type: 'paragraph',
        content: 'Violations of this policy—including failure to avoid prohibited activities or to obtain necessary approvals—will be addressed according to College policies and procedures.',
      },
      {
        type: 'paragraph',
        content: 'Possible disciplinary actions include, but are not limited to:',
      },
      {
        type: 'list',
        items: [
          { content: 'Corrective action' },
          { content: 'Termination of employment' },
        ],
      },
    ],
  },
  {
    id: 'recruitment-tactics',
    label: 'Recruitment - High-Pressure Recruitment Tactics and Unsolicited Contacts',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Recruitment - High-Pressure Recruitment Tactics and Unsolicited Contacts',
      },
      {
        type: 'paragraph',
        content: 'Columbia College adheres to paragraph 3.j.(3) of the Department of Defense (DoD) Voluntary Education Partnership Memorandum of Understanding (MOU).',
      },
      {
        type: 'paragraph',
        content: 'In compliance with this requirement, the College strictly prohibits:',
      },
      {
        type: 'list',
        items: [
          { content: 'High-pressure recruitment tactics, including making three or more unsolicited contacts by phone, email, or in person.' },
          { content: 'Same-day recruitment and registration activities intended to secure Service member enrollments.' },
        ],
      },
      {
        type: 'paragraph',
        content: 'These measures ensure ethical recruitment practices and protect Service members from undue pressure.',
      },
    ],
  },
  {
    id: 'information-security',
    label: 'Establishing and Maintaining Information Security Program',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Establishing and Maintaining Information Security Program',
      },
      {
        type: 'heading',
        level: 3,
        content: 'IT Administrator Responsibilities',
      },
      {
        type: 'paragraph',
        content: 'The IT Administrator is responsible for maintaining and securing Columbia College\'s servers, networks, and technical infrastructure, including the systems used to deliver educational services to students.',
      },
      {
        type: 'paragraph',
        content: 'Key responsibilities include:',
      },
      {
        type: 'list',
        items: [
          { content: 'Ensuring reliable accessibility and backup of server data' },
          { content: 'Providing full IT managed services and support' },
          { content: 'Maintaining security, stability, and productivity of college technology' },
        ],
      },
      {
        type: 'paragraph',
        content: 'Managed services include:',
      },
      {
        type: 'list',
        items: [
          { content: 'Domain control (server management)' },
          { content: 'Network security & disaster recovery' },
          { content: 'User permissions management' },
          { content: 'Data backup' },
          { content: 'IT inventory management' },
          { content: 'Remote desktop support' },
          { content: 'Email security policies (Microsoft)' },
          { content: 'Software license management' },
          { content: 'Printer support' },
          { content: 'IT infrastructure management' },
          { content: 'Firewall & security policy administration' },
          { content: 'Server permissions (for employees)' },
          { content: 'Network cabling' },
          { content: 'Data center/server room maintenance' },
          { content: 'Employee IT support via admin@ccdc.edu' },
          { content: 'Equipment service & maintenance' },
          { content: 'Internet and Wi-Fi service management' },
          { content: 'Data security protocols' },
          { content: 'Computer lab service & maintenance' },
          { content: 'Telephone system support (with Operations Director)' },
          { content: 'Camera system support (with Operations Director)' },
          { content: 'Strategic IT planning' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Operations Director Responsibilities',
      },
      {
        type: 'paragraph',
        content: 'The Operations Director manages:',
      },
      {
        type: 'list',
        items: [
          { content: 'Telephone system service, maintenance, and repairs' },
          { content: 'Camera system service, maintenance, and repairs' },
          { content: 'Requests for permissions (passwords, cameras, department folders, etc.) based on position and administrative approval' },
          { content: 'Emergency physical resource needs (equipment, supplies, urgent repairs) following the College\'s purchasing policy' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Network Passwords',
      },
      {
        type: 'paragraph',
        content: 'Administrative network passwords are distributed only through hand delivery from the IT Administrator to ensure security.',
      },
      {
        type: 'heading',
        level: 3,
        content: 'Emergency Needs',
      },
      {
        type: 'list',
        items: [
          { content: 'All emergency equipment or maintenance needs must be reported immediately and directly to the Operations Director.' },
          { content: 'Emergency requests must also follow standard purchasing policies.' },
        ],
      },
      {
        type: 'heading',
        level: 3,
        content: 'Evaluation and Feedback',
      },
      {
        type: 'list',
        items: [
          { content: 'All IT support requests submitted via admin@ccdc.edu are tracked and reviewed to ensure continuous improvement of media and IT services.' },
          { content: 'An annual evaluation of IT services and infrastructure is conducted at the Annual Faculty and Staff Meeting.' },
          { content: 'Feedback from evaluations—and other sources—is used to maintain, improve, and update the College\'s IT and infrastructure plan.' },
        ],
      },
    ],
  },
  {
    id: 'technical-infrastructure',
    label: 'Technical Infrastructure',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Technical Infrastructure',
      },
      {
        type: 'paragraph',
        content: 'The primary platform used for distance education at Columbia College is CANVAS (Learning Management System).',
      },
      {
        type: 'paragraph',
        content: 'When issues arise during the usage of this learning management system, students report to their program staff, and the program staff reports to the director but if/when the issue cannot be resolved, this is then reported to the Strategic Planning office. The Strategic Planning office then contacts the learning management system to report and request to resolve the issue.',
      },
      {
        type: 'paragraph',
        content: 'In addition to the learning management system, there is an online library that the College provides access to students. This is a resource provided for students, and some sources are specifically/directly related to his/her field of study. Reporting an issue (that is strictly technical and not about the contents) is to be proceeded with the same procedure of the learning management system issues.',
      },
      {
        type: 'paragraph',
        content: 'In terms of the school portal system, starting in March 2024, Columbia College began using Blackbaud as its academic management system. Blackbaud is a student information system and web-based portal used to manage student records, including personal information, course registration, grades, attendance, and overall academic status. The Platform Manager assigns individual roles to staff members, and access permissions vary depending on each employee\'s role and level of responsibility. By limiting access to a few staff members, Columbia College tries to ensure the privacy, safety, and security of institutional data.',
      },
      {
        type: 'paragraph',
        content: 'Columbia College currently has an external vendor that works on/is responsible for the server and any issues related to its website are to be reported to the Operations Office. Once informed, the office contacts the vendor to report and request resolution of the issue.',
      },
      {
        type: 'paragraph',
        content: 'Columbia College complies with all local, state, and federal laws and regulations. In terms of state regulations, it complies with all Virginia rules and regulations. Periodical building code and health and safety inspection visits by the local government should be current such as elevator/sprinkler and fire. The Strategic Planning office manages those contracts and arranges visits and follow up currently.',
      },
    ],
  },
];

export type { ContentBlock, TabContent };
