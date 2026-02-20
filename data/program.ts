// ===== PROGRAM DATA TYPES =====
import businessAdminHero from "../assets/programs/ba/hero.png";
import businessEnglishHero from "../assets/programs/busines-eng/hero.png";
import culinaryArtsHero from "../assets/programs/CulnaryArts/hero.png";
import dentalLabsHero from "../assets/programs/DentalLabs/her.png";
import earlyChildhoodEducationHero from "../assets/programs/child-edu/hero.png";
import informationTechnologyHero from "../assets/programs/it/hero.png";
import massageTherapyHero from "../assets/programs/therepy/hero.png";
import cosmetologyHero from "../assets/programs/cosematology/hero.png";

export interface RequirementItem {
  label: string;
  domestic: string;
  international: string;
}

export interface TuitionItem {
  label: string;
  cost: string;
  note?: string;
}

export interface EstimatedCostItem {
  label: string;
  cost: string;
}

export interface FinancialAidEligibility {
  title: string;
  items: string[];
}

export interface CitizenshipRequirement {
  eligible: string[];
  notEligible: string[];
  links?: { label: string; url: string }[];
}

export interface IndustryAssociation {
  name: string;
  logo?: string;
}

export interface CareerSupport {
  items: string[];
  links?: { label: string; url: string }[];
}

export interface Program {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  studyType: "Associates Degree" | "Certificate";
  credits: number;
  duration: string;
  startDates: string[];
  onlineLearning: "100% Online" | "Hybrid" | "In-Person";
  careerPaths: string[];
  tuition: string;
  financialAidDeadline: string;
  nextStartDate: string;
  salary: {
    annual: string;
    hourly: string;
  };
  jobOpenings: number;

  // Extended data arrays
  careerOutlook?: {
    description: string;
    dmvSalary?: {
      annual: string;
      hourly: string;
      jobOpenings: number;
    };
  };
  educationGraduation?: {
    description: string;
    note?: string;
  };
  experiencePreparation?: string[];
  careerSupport?: CareerSupport;
  requirements?: RequirementItem[];
  internationalStudentsEligible?: string[];
  nonNativeEnglishSpeaker?: {
    description: string;
    links?: { label: string; url: string }[];
  };
  tuitionCosts?: TuitionItem[];
  otherFees?: TuitionItem[];
  estimatedTotalCosts?: EstimatedCostItem[];
  financialAid?: {
    description: string;
    eligibilityTitle: string;
    eligibilityItems: string[];
    citizenshipEligible: string[];
    citizenshipNotEligible: string[];
    links?: { label: string; url: string }[];
  };
  complianceLinks?: { label: string; url: string }[];
  industryAssociations?: IndustryAssociation[];
  contactInfo?: {
    email: string;
    phone: string;
  };
}

export interface Faculty {
  id: string;
  name: string;
  title: string;
  department: string;
  image: string;
  bio: string;
  standardSessions?: string;
  professionalExperience?: string;
  industryExperience?: string;
  education?: string[];
  specializations?: string[];
  isOpenPosition?: boolean;
}

// ===== PROGRAM DATA =====

export const programs: Program[] = [
  {
    id: "dental-labs",
    name: "Associate of Applied Science in Dental Laboratory Technology",
    slug: "dental-labs",
    shortDescription: "As the only program of its kind in the Washington DC Metropolitan area, the Associate in Applied Science in Dental Laboratory Technology Program at Columbia College offers students comprehensive training in designing and constructing crowns, bridges, dentures, and orthodontic appliances.",
    fullDescription: "As the only program of its kind in the Washington DC Metropolitan area, the Associate in Applied Science in Dental Laboratory Technology Program at Columbia College offers students comprehensive training in designing and constructing crowns, bridges, dentures, and orthodontic appliances, using the latest CAD/CAM technology, all while developing a strong understanding of fundamental dental science courses and hands-on training. This program not only prepares students for RDT certification but it also prepares students for a high demand dental technician field that offers higher than average pay, good benefits, and career advancement opportunities. The option to pursue an Associate of Applied Science offers a flexible career path with opportunities for advancement. Graduates may go on to manage their own laboratory or take on a leadership role as department heads in large-scale dental labs.",
    image: dentalLabsHero.src,
    studyType: "Associates Degree",
    credits: 99,
    duration: "2 years",
    startDates: ["February 2026", "August 2026"],
    onlineLearning: "Hybrid",
    careerPaths: ["Healthcare", "Beauty / Personal Care"],
    tuition: "$15,500/year",
    financialAidDeadline: "Feb 7, 2026",
    nextStartDate: "Mar 23, 2026",
    salary: {
      annual: "$66,670",
      hourly: "$32.05"
    },
    jobOpenings: 480,

    // Extended data
    careerOutlook: {
      description: "Dental lab technicians work in a specialized and rewarding field that plays an essential role within the dental care industry. From crowns and bridges to dentures and orthodontic appliances, the work of lab technicians directly impacts the quality of life for countless patients. While many dental lab technicians begin their careers in general roles, there are many paths for professional growth. Technicians can specialize in areas such as ceramic restorations, dental implants, or orthodontic appliances, with a stable career trajectory and consistent growth prospects across the region of DMV.",
      dmvSalary: {
        annual: "$66,670",
        hourly: "$32.05",
        jobOpenings: 480
      }
    },
    educationGraduation: {
      description: "Upon completion of the certificate or program in Dental Laboratory Technology from Columbia College, students must take the Registered Dental Technician (RDT) examination offered by the National Board for Certification in Dental Laboratory Technology to become certified dental technicians. This certification opens doors to career advancement.",
      note: "Our graduates are prepared to take the RDT certification and begin their careers."
    },
    experiencePreparation: [
      "Gain hands-on experience with industry-standard CAD/CAM and CNC equipment",
      "Learn from experienced dental technicians with decades of industry knowledge",
      "Build a portfolio of dental lab projects throughout the program",
      "Prepare for the RDT certification with targeted coursework"
    ],
    careerSupport: {
      items: [
        "Certificate in Dental Lab with option to continue with an AAS in Dental Lab Technology",
        "5-day-a-week, 5-hour sessions with practical, lab-based learning",
        "Unpaid externship to work in real lab environments and gain experience",
        "Opportunities for placement into partner dental labs"
      ],
      links: [
        { label: "CAREER SERVICES", url: "/student-services" },
        { label: "How Classes in the Week Look", url: "/program/dental-labs" }
      ]
    },
    requirements: [
      { label: "Enrollment", domestic: "Open Enrollment", international: "Open Enrollment" },
      { label: "Application", domestic: "Required", international: "Required" },
      { label: "Academic History", domestic: "Highschool diploma or GED (or its equivalent)", international: "Highschool diploma and transcript (original & translated)" },
      { label: "Fin'l Documentation", domestic: "—", international: "Required (F-1 Only)" },
      { label: "English Ability", domestic: "—", international: "Evidence of English proficiency (TOEFL or equivalent)" },
      { label: "Proof of Lawful Pres.", domestic: "—", international: "—" },
      { label: "Eng. Skills Test", domestic: "Testing", international: "Testing" },
      { label: "Math", domestic: "—", international: "—" },
      { label: "Background Check", domestic: "Required", international: "Required" }
    ],
    internationalStudentsEligible: [
      "F-1 Student Visa (I-20 Admitted)",
      "J-1 Exchange and J-2 Dependents (Submit DS-2019 Proof)",
      "Tourist / Visitors (B-1 or B-2 Visa) Admitted",
      "Certain Military (AC, RC, NG, or Veteran)",
      "H-1B / H-2B or H-4 program"
    ],
    nonNativeEnglishSpeaker: {
      description: "A basic English language proficiency is required for enrollment. An English proficiency test will be applied.",
      links: [
        { label: "MORE ON SUPPORT", url: "/student-services" }
      ]
    },
    tuitionCosts: [
      { label: "Tuition", cost: "Varies per Course" },
      { label: "In Semester", cost: "Lecture only" },
      { label: "Per Credit Hour - Lecture", cost: "$390", note: "x30 credits lecture" },
      { label: "Lab (Semester)", cost: "$875", note: "x semesters" },
      { label: "Lab Materials (Semester)", cost: "$875", note: "x semesters" }
    ],
    otherFees: [
      { label: "Registration", cost: "$100" },
      { label: "Technology Fee", cost: "$50" },
      { label: "Books", cost: "Varies" },
      { label: "Admin", cost: "Required" },
      { label: "Transcript Fee", cost: "$10" },
      { label: "Graduation Fee", cost: "$200" }
    ],
    estimatedTotalCosts: [
      { label: "In. semester (incl.", cost: "36 semester credit load/yr" },
      { label: "Per credit (Lecture)", cost: "$390" },
      { label: "Tuition per semester", cost: "$7,020" },
      { label: "Tuition per Year (36 credits)", cost: "~$14,040" },
      { label: "Lab fee (varies)", cost: "~$1,750 yr" },
      { label: "Est. Lab/Lab materials", cost: "~$1,750 yr" },
      { label: "Total Yearly (Fee's excl.)", cost: "~$17,540 yr" },
      { label: "Sliding (Semester)", cost: "~$9,100 yr" },
      { label: "(All-Fees) Covered (Admin)", cost: "$800" },
      { label: "Yearly Total", cost: "$18,000 - $20,000" },
      { label: "Graduate Total (incl.)", cost: "$36,000 - $40,000" },
      { label: "Payment Plans", cost: "3 to 4 installment/semester" },
      { label: "Maximum Duration", cost: "3 Years" }
    ],
    financialAid: {
      description: "Call (703) 206-0508 or email info@ccdc.edu for this program",
      eligibilityTitle: "Eligibility Requirements for FAFSA 2025–26 School Year",
      eligibilityItems: [
        "Demonstrate financial need (for most programs). Demonstrated through FAFSA and EFC",
        "Be a U.S. citizen or eligible non-citizen (see below for citizenship criteria)",
        "Have a valid Social Security Number (certain non-U.S. citizens may be eligible)",
        "Be enrolled or accepted as a student in an eligible degree or certificate program",
        "Be enrolled at least half-time in an academic degree seeking program (minimum: 6 credits/semester)",
        "Not be in default on an existing Federal Student Loan and not owe money on a federal student grant",
        "Maintain satisfactory academic progress (SAP) while receiving federal financial aid. Students must pass 67% of attempted credits and maintain a 2.0 GPA",
        "Be registered with Selective Service if you are a male between 18 and 25"
      ],
      citizenshipEligible: [
        "U.S. Citizens or U.S. nationals",
        "U.S. permanent residents (I-551, I-551C, and certain I-94s)",
        "Holders of an Arrival Departure record (I-94) from U.S. Citizenship and Immigration Services (USCIS) showing one of the following: Refugee, Asylum granted, Cuban-Haitian Entrant (status pending)",
        "Conditional Permanent Residents (I-551C) / Cuban-Haitian Entrant. Eligible only with current I-94 or official USCIS documentation of status",
        "T-visa holder / T-nonimmigrant",
        "Victims of a severe form of trafficking / Battered immigrant: spouse, child, or parent of a U.S. citizen (VAWA)"
      ],
      citizenshipNotEligible: [
        "F-1 or F-2 student visas",
        "J-1 or J-2 exchange visitor visas",
        "G series visas (International organization employees)",
        "H-1B, H-2A, H-2B, H-3 work visas",
        "L series visa / NAFTA professional (TN/TD visas)",
        "Notice of approval for asylum (not eligible for Permanent Residency). *In transit only",
        "Deferred Action for Childhood Arrivals (DACA)*"
      ],
      links: [
        { label: "APPLY for FAFSA", url: "https://studentaid.gov/h/apply-for-aid/fafsa" },
        { label: "FAFSA FAQ", url: "/admissions" }
      ]
    },
    complianceLinks: [
      { label: "Accreditations", url: "/about/accreditation" },
      { label: "Policies", url: "/student-services/policies" }
    ],
    industryAssociations: [
      { name: "National Association of Dental Laboratories (NADL)", logo: "/images/associations/nadl.png" },
      { name: "ADA Commission on Dental Accreditation", logo: "/images/associations/ada.png" }
    ],
    contactInfo: {
      email: "info@ccdc.edu",
      phone: "(703) 206-0508"
    }
  },
  {
    id: "culinary-arts",
    name: "Associate of Applied Science in Culinary Arts",
    slug: "culinary-arts",
    shortDescription: "The Associate of Applied Science in Culinary Arts/Management offers hands-on training in culinary processes and techniques, from baking to food service management, preparing students for leadership roles in the industry.",
    fullDescription: "The Associate of Applied Science in Culinary Arts/Management offers comprehensive training in culinary techniques and management principles. This program prepares students for rewarding careers in kitchens, restaurant management, and the broader hospitality industry. Students are trained beyond the basics, from knife techniques to full station management. The Columbia College program integrates the fundamentals of culinary arts with critical thinking, problem-solving, nutrition studies, and sustainability in the food industry. Graduates' exposure to restaurant management, food science, hospitality, and even entrepreneurship allows them to start their own culinary ventures.",
    image: culinaryArtsHero.src,
    studyType: "Associates Degree",
    credits: 90,
    duration: "2 years",
    startDates: ["January 2026", "June 2026"],
    onlineLearning: "In-Person",
    careerPaths: ["Culinary", "Hospitality"],
    tuition: "$42,200",
    financialAidDeadline: "Jan 15, 2026",
    nextStartDate: "Feb 10, 2026",
    salary: {
      annual: "$42,260",
      hourly: "$20.32"
    },
    jobOpenings: 350,

    // Extended data
    careerOutlook: {
      description: "Culinary Arts is a field in high demand, with employment opportunities ranging from self-employed catering to management positions in restaurants, hotels, food service operations, and more. In the DMV (D.C., Maryland, and Virginia) region, the culinary industry is thriving due to a diverse population and a highly competitive dining scene that includes Michelin-endorsed restaurants. According to the U.S. Bureau of Labor Statistics (BLS), employment for chefs and head cooks is expected to grow in the coming years, driven by consumer demand for innovative and high-quality dining experiences.",
      dmvSalary: {
        annual: "$42,260",
        hourly: "$20.32",
        jobOpenings: 350
      }
    },
    educationGraduation: {
      description: "Upon completion of this program, you will earn the credentials needed to enter the workforce or pursue additional specialized training.",
      note: "ServSafe certification included in program curriculum."
    },
    experiencePreparation: [
      "Hands-on culinary training with industry-standard kitchen equipment",
      "Learn from chefs with industry experience",
      "Prepare for externship placements"
    ],
    careerSupport: {
      items: [
        "An option to start with a Certificate in Culinary Arts Certificate",
        "5-day-a-week, 5-hour sessions with practical, lab-based learning",
        "Unpaid externship to work in real environments and gain experience",
        "Learn from chefs and the hospitality industry"
      ],
      links: [
        { label: "CAREER SERVICES", url: "/student-services" },
        { label: "How Classes in the Week Look", url: "/program/culinary-arts" }
      ]
    },
    requirements: [
      { label: "Enrollment", domestic: "Open Enrollment", international: "Open Enrollment" },
      { label: "Application", domestic: "Required", international: "Required" },
      { label: "Academic History", domestic: "Highschool diploma or GED (or its equivalent)", international: "Highschool diploma and transcript (original & translated)" },
      { label: "Fin'l Documentation", domestic: "—", international: "Required (F-1 Only)" },
      { label: "English Ability", domestic: "—", international: "Evidence of English proficiency or English assessment" },
      { label: "Criminal Bgrnd", domestic: "—", international: "Intl. Background check" },
      { label: "Proof of Lawful Pres.", domestic: "—", international: "—" },
      { label: "Eng. Skills Test", domestic: "Testing", international: "Testing" }
    ],
    internationalStudentsEligible: [
      "F-1 Student Visa (I-20 Admitted)",
      "J-1 Exchange and J-2 Dependents (Submit DS-2019 Proof)",
      "Tourist / Visitors (B-1 or B-2 Visa) Admitted",
      "Certain Military (AC, RC, NG, or Veteran)",
      "H-1B / H-2B or H-4 program"
    ],
    nonNativeEnglishSpeaker: {
      description: "Non-native English speakers are encouraged to enroll. Students must demonstrate basic English proficiency.",
      links: [
        { label: "MORE ON SUPPORT", url: "/student-services" }
      ]
    },
    tuitionCosts: [
      { label: "Tuition", cost: "—" },
      { label: "Total Crediting", cost: "90" },
      { label: "In Semester", cost: "Lecture + Lab/Kitchen", note: "combined" },
      { label: "Per Credit Hour - Lect.", cost: "$390" },
      { label: "Annual (Lecture)", cost: "$14,040", note: "x36 credits lecture" },
      { label: "Lab (Semester)", cost: "$700", note: "x semesters" }
    ],
    otherFees: [
      { label: "Registration", cost: "$100" },
      { label: "Technology Fee", cost: "$50" },
      { label: "Books", cost: "Varies" },
      { label: "Uniforms", cost: "$250", note: "Varies" },
      { label: "Knife Set", cost: "Up To $700" },
      { label: "Admin", cost: "Required" },
      { label: "Transcript Fee", cost: "$10" },
      { label: "Graduation Fee", cost: "$200" }
    ],
    estimatedTotalCosts: [
      { label: "In. semester (incl.)", cost: "18 semester credit load/yr" },
      { label: "Per credit (Lecture)", cost: "$390" },
      { label: "Tuition per semester", cost: "$7,020" },
      { label: "Tuition per Year (36 credits)", cost: "~$14,040" },
      { label: "Lab fee (varies)", cost: "~$1,400 yr" },
      { label: "Kitchen/Lab materials", cost: "~$1,000 yr" },
      { label: "Total Yearly (Fee's excl.)", cost: "~$16,440 yr" },
      { label: "Sliding (Semester)", cost: "~$8,500 yr" },
      { label: "(All-Fees) Book/Uniform", cost: "$800 - $1,200" },
      { label: "Yearly Total", cost: "$18,000 - $20,000" },
      { label: "Graduate Total (incl.)", cost: "$36,000 - $40,000" },
      { label: "Payment Plans", cost: "3 to 4 installment/semester" },
      { label: "Maximum Duration", cost: "3 Years" }
    ],
    financialAid: {
      description: "FAFSA available. Contact us for Details.",
      eligibilityTitle: "Eligibility Requirements for FAFSA 2025–26 School Year",
      eligibilityItems: [
        "Demonstrate financial need (for most programs). Demonstrated through FAFSA and EFC",
        "Be a U.S. citizen or eligible non-citizen (see below for citizenship criteria)",
        "Have a valid Social Security Number (certain non-U.S. citizens may be eligible)",
        "Be enrolled or accepted as a student in an eligible degree or certificate program",
        "Be enrolled at least half-time in an academic degree seeking program (minimum: 6 credits/semester)",
        "Not be in default on an existing Federal Student Loan and not owe money on a federal student grant",
        "Maintain satisfactory academic progress (SAP) while receiving federal financial aid. Students must pass 67% of attempted credits and maintain a 2.0 GPA",
        "Be registered with Selective Service if you are a male between 18 and 25"
      ],
      citizenshipEligible: [
        "U.S. Citizens or U.S. nationals",
        "U.S. permanent residents (I-551, I-551C, and certain I-94s)",
        "Holders of an Arrival Departure record (I-94) from U.S. Citizenship and Immigration Services (USCIS) showing one of the following: Refugee, Asylum granted, Cuban-Haitian Entrant (status pending)",
        "Conditional Permanent Residents (I-551C) / Cuban-Haitian Entrant. Eligible only with current I-94 or official USCIS documentation of status",
        "T-visa holder / T-nonimmigrant",
        "Victims of a severe form of trafficking / Battered immigrant: spouse, child, or parent of a U.S. citizen (VAWA)"
      ],
      citizenshipNotEligible: [
        "F-1 or F-2 student visas",
        "J-1 or J-2 exchange visitor visas",
        "G series visas (International organization employees)",
        "H-1B, H-2A, H-2B, H-3 work visas",
        "L series visa / NAFTA professional (TN/TD visas)",
        "Notice of approval for asylum (not eligible for Permanent Residency). *In transit only",
        "Deferred Action for Childhood Arrivals (DACA)*"
      ],
      links: [
        { label: "APPLY for FAFSA", url: "https://studentaid.gov/h/apply-for-aid/fafsa" },
        { label: "FAFSA FAQ", url: "/admissions" }
      ]
    },
    complianceLinks: [
      { label: "Accreditations", url: "/about/accreditation" },
      { label: "Policies", url: "/about" }
    ],
    contactInfo: {
      email: "info@ccdc.edu",
      phone: "(703) 206-0508"
    }
  },
  {
    id: "dental-labs-certificate",
    name: "Dental Labs Certificate",
    slug: "dental-labs-certificate",
    shortDescription: "The Dental Laboratory Technology Program at Columbia College offers students comprehensive training in designing and constructing crowns, bridges, dentures, and orthodontic appliances.",
    fullDescription: "The Dental Laboratory Technology Program at Columbia College prepares students for a rewarding career in the dental technician field. Course work is broken into two portions, the first of which focuses on basic dental prosthetics, while the second covers advanced techniques. Students are trained on state-of-the-art lab equipment to ensure job readiness upon graduation.",
    image: dentalLabsHero.src,
    studyType: "Certificate",
    credits: 51,
    duration: "1 year",
    startDates: ["February 2026", "August 2026"],
    onlineLearning: "Hybrid",
    careerPaths: ["Healthcare", "Beauty / Personal Care"],
    tuition: "$64,870",
    financialAidDeadline: "Feb 7, 2026",
    nextStartDate: "Mar 23, 2026",
    salary: {
      annual: "$66,670",
      hourly: "$32.05"
    },
    jobOpenings: 480,

    // Extended data
    careerOutlook: {
      description: "Dental lab technicians work in a specialized and rewarding field that plays an essential role within the dental care industry. From crowns and bridges to dentures and orthodontic appliances, the work of lab technicians directly impacts the quality of life for countless patients. While many dental lab technicians begin their careers in general roles, there are many paths for professional growth. Technicians can specialize in areas such as ceramic restorations, dental implants, or orthodontic appliances, with a stable career trajectory and consistent growth prospects across the region of DMV.",
      dmvSalary: {
        annual: "$66,670",
        hourly: "$32.05",
        jobOpenings: 480
      }
    },
    educationGraduation: {
      description: "Upon completion of the certificate program in Dental Laboratory Technology from Columbia College, students must take the Registered Dental Technician (RDT) examination offered by the National Board for Certification in Dental Laboratory Technology to become certified dental technicians.",
      note: "Our graduates are prepared to take the RDT certification and begin their careers."
    },
    experiencePreparation: [
      "Gain hands-on experience with industry-standard CAD/CAM and CNC equipment",
      "Learn from experienced dental technicians with decades of industry knowledge",
      "Build a portfolio of dental lab projects throughout the program",
      "Prepare for the RDT certification with targeted coursework"
    ],
    careerSupport: {
      items: [
        "Certificate in Dental Lab with option to continue with an AAS in Dental Lab Technology",
        "5-day-a-week, 5-hour sessions with practical, lab-based learning",
        "Unpaid externship to work in real lab environments and gain experience",
        "Opportunities for placement into partner dental labs"
      ],
      links: [
        { label: "CAREER SERVICES", url: "/student-services" },
        { label: "How Classes in the Week Look", url: "/program/dental-labs-certificate" }
      ]
    },
    requirements: [
      { label: "Enrollment", domestic: "Open Enrollment", international: "Open Enrollment" },
      { label: "Application", domestic: "Required", international: "Required" },
      { label: "Academic History", domestic: "Highschool diploma or GED (or its equivalent)", international: "Highschool diploma and transcript (original & translated)" },
      { label: "Fin'l Documentation", domestic: "—", international: "Required (F-1 Only)" },
      { label: "English Ability", domestic: "—", international: "Evidence of English proficiency (TOEFL or equivalent)" },
      { label: "Proof of Lawful Pres.", domestic: "—", international: "—" },
      { label: "Eng. Skills Test", domestic: "Testing", international: "Testing" },
      { label: "Math", domestic: "—", international: "—" },
      { label: "Background Check", domestic: "Required", international: "Required" }
    ],
    internationalStudentsEligible: [
      "F-1 Student Visa (I-20 Admitted)",
      "J-1 Exchange and J-2 Dependents (Submit DS-2019 Proof)",
      "Tourist / Visitors (B-1 or B-2 Visa) Admitted",
      "Certain Military (AC, RC, NG, or Veteran)",
      "H-1B / H-2B or H-4 program"
    ],
    nonNativeEnglishSpeaker: {
      description: "A basic English language proficiency is required for enrollment. An English proficiency test will be applied.",
      links: [
        { label: "MORE ON SUPPORT", url: "/student-services" }
      ]
    },
    tuitionCosts: [
      { label: "Tuition", cost: "Varies per Course" },
      { label: "In Semester", cost: "Lecture only" },
      { label: "Per Credit Hour - Lecture", cost: "$390", note: "x30 credits lecture" },
      { label: "Lab (Semester)", cost: "$875", note: "x semesters" },
      { label: "Lab Materials (Semester)", cost: "$875", note: "x semesters" }
    ],
    otherFees: [
      { label: "Registration", cost: "$100" },
      { label: "Technology Fee", cost: "$50" },
      { label: "Books", cost: "Varies" },
      { label: "Admin", cost: "Required" },
      { label: "Transcript Fee", cost: "$10" },
      { label: "Graduation Fee", cost: "$200" }
    ],
    estimatedTotalCosts: [
      { label: "In. semester (incl.)", cost: "18 semester credit load/yr" },
      { label: "Per credit (Lecture)", cost: "$390" },
      { label: "Tuition per semester", cost: "$7,020" },
      { label: "Tuition per Year (36 credits)", cost: "~$14,040" },
      { label: "Lab fee (varies)", cost: "~$1,750 yr" },
      { label: "Est. Lab/Lab materials", cost: "~$1,750 yr" },
      { label: "Total Yearly (Fee's excl.)", cost: "~$17,540 yr" },
      { label: "Sliding (Semester)", cost: "~$9,100 yr" },
      { label: "(All-Fees) Covered (Admin)", cost: "$800" },
      { label: "Yearly Total", cost: "$18,000 - $20,000" },
      { label: "Payment Plans", cost: "3 to 4 installment/semester" },
      { label: "Maximum Duration", cost: "1.5 Years" }
    ],
    financialAid: {
      description: "Call (703) 206-0508 or email info@ccdc.edu for this program",
      eligibilityTitle: "Eligibility Requirements for FAFSA 2025–26 School Year",
      eligibilityItems: [
        "Demonstrate financial need (for most programs). Demonstrated through FAFSA and EFC",
        "Be a U.S. citizen or eligible non-citizen (see below for citizenship criteria)",
        "Have a valid Social Security Number (certain non-U.S. citizens may be eligible)",
        "Be enrolled or accepted as a student in an eligible degree or certificate program",
        "Be enrolled at least half-time in an academic degree seeking program (minimum: 6 credits/semester)",
        "Not be in default on an existing Federal Student Loan and not owe money on a federal student grant",
        "Maintain satisfactory academic progress (SAP) while receiving federal financial aid. Students must pass 67% of attempted credits and maintain a 2.0 GPA",
        "Be registered with Selective Service if you are a male between 18 and 25"
      ],
      citizenshipEligible: [
        "U.S. Citizens or U.S. nationals",
        "U.S. permanent residents (I-551, I-551C, and certain I-94s)",
        "Holders of an Arrival Departure record (I-94) from U.S. Citizenship and Immigration Services (USCIS) showing one of the following: Refugee, Asylum granted, Cuban-Haitian Entrant (status pending)",
        "Conditional Permanent Residents (I-551C) / Cuban-Haitian Entrant. Eligible only with current I-94 or official USCIS documentation of status",
        "T-visa holder / T-nonimmigrant",
        "Victims of a severe form of trafficking / Battered immigrant: spouse, child, or parent of a U.S. citizen (VAWA)"
      ],
      citizenshipNotEligible: [
        "F-1 or F-2 student visas",
        "J-1 or J-2 exchange visitor visas",
        "G series visas (International organization employees)",
        "H-1B, H-2A, H-2B, H-3 work visas",
        "L series visa / NAFTA professional (TN/TD visas)",
        "Notice of approval for asylum (not eligible for Permanent Residency). *In transit only",
        "Deferred Action for Childhood Arrivals (DACA)*"
      ],
      links: [
        { label: "APPLY for FAFSA", url: "https://studentaid.gov/h/apply-for-aid/fafsa" },
        { label: "FAFSA FAQ", url: "/admissions" }
      ]
    },
    complianceLinks: [
      { label: "Accreditations", url: "/about/accreditation" },
      { label: "Policies", url: "/about" }
    ],
    industryAssociations: [
      { name: "National Association of Dental Laboratories (NADL)", logo: "/images/associations/nadl.png" },
      { name: "ADA Commission on Dental Accreditation", logo: "/images/associations/ada.png" }
    ],
    contactInfo: {
      email: "info@ccdc.edu",
      phone: "(703) 206-0508"
    }
  },
  {
    id: "culinary-arts-certificate",
    name: "Culinary Arts Certificate",
    slug: "culinary-arts-certificate",
    shortDescription: "The Culinary Arts Certificate program offers focused, hands-on training in culinary techniques for students seeking to enter the culinary industry quickly.",
    fullDescription: "The Culinary Arts Certificate program offered at Columbia College provides intensive training in the culinary arts field. Students learn cooking techniques and food preparation skills. This shorter, focused program allows students who want to get started on a culinary career path a meaningful foundation. The program at Columbia College integrates the fundamentals of culinary arts with knowledge, problem-solving, nutrition studies, and sustainability in the food industry to offer a well-rounded educational experience.",
    image: culinaryArtsHero.src,
    studyType: "Certificate",
    credits: 42,
    duration: "1 year",
    startDates: ["January 2026", "June 2026"],
    onlineLearning: "In-Person",
    careerPaths: ["Culinary", "Hospitality"],
    tuition: "$42,700",
    financialAidDeadline: "Jan 15, 2026",
    nextStartDate: "Feb 10, 2026",
    salary: {
      annual: "$42,260",
      hourly: "$20.32"
    },
    jobOpenings: 350,

    // Extended data
    careerOutlook: {
      description: "Culinary Arts is a field in high demand, with employment opportunities ranging from self-employed catering to management positions in restaurants, hotels, food service operations, and more. In the DMV (D.C., Maryland, and Virginia) region, the culinary industry is thriving due to a diverse population and a highly competitive dining scene that includes Michelin-endorsed restaurants. According to the U.S. Bureau of Labor Statistics (BLS), employment for chefs and head cooks is expected to grow in the coming years, driven by consumer demand for innovative and high-quality dining experiences.",
      dmvSalary: {
        annual: "$42,260",
        hourly: "$20.32",
        jobOpenings: 350
      }
    },
    educationGraduation: {
      description: "Upon completion of this certificate program, you will gain credentials and practical experience to pursue entry-level positions in the culinary industry or continue your education.",
      note: "Students may continue with the AAS in Culinary Arts after completion."
    },
    experiencePreparation: [
      "Hands-on culinary training with industry-standard kitchen equipment",
      "Learn from chefs with industry experience",
      "Prepare for externship placements"
    ],
    careerSupport: {
      items: [
        "Certificate program with option to continue learning with an AAS in Culinary Arts",
        "5-day-a-week, 5-hour sessions with practical, lab-based learning",
        "Unpaid externship to work in real environments and gain experience",
        "Learn from chefs and the hospitality industry"
      ],
      links: [
        { label: "CAREER SERVICES", url: "/student-services" },
        { label: "How Classes in the Week Look", url: "/program/culinary-arts-certificate" }
      ]
    },
    requirements: [
      { label: "Enrollment", domestic: "Open Enrollment", international: "Open Enrollment" },
      { label: "Application", domestic: "Required", international: "Required" },
      { label: "Academic History", domestic: "Highschool diploma or GED (or its equivalent)", international: "Highschool diploma and transcript (original & translated)" },
      { label: "Fin'l Documentation", domestic: "—", international: "Required (F-1 Only)" },
      { label: "English Ability", domestic: "—", international: "Evidence of English proficiency or English assessment" },
      { label: "Criminal Bgrnd", domestic: "—", international: "Intl. Background check" },
      { label: "Proof of Lawful Pres.", domestic: "—", international: "—" },
      { label: "Eng. Skills Test", domestic: "Testing", international: "Testing" }
    ],
    internationalStudentsEligible: [
      "F-1 Student Visa (I-20 Admitted)",
      "J-1 Exchange and J-2 Dependents (Submit DS-2019 Proof)",
      "Tourist / Visitors (B-1 or B-2 Visa) Admitted",
      "Certain Military (AC, RC, NG, or Veteran)",
      "H-1B / H-2B or H-4 program"
    ],
    nonNativeEnglishSpeaker: {
      description: "Non-native English speakers are encouraged to enroll. Students must demonstrate basic English proficiency.",
      links: [
        { label: "MORE ON SUPPORT", url: "/student-services" }
      ]
    },
    tuitionCosts: [
      { label: "Tuition", cost: "—" },
      { label: "Total Crediting", cost: "42" },
      { label: "In Semester", cost: "Lecture + Lab/Kitchen", note: "combined" },
      { label: "Per Credit Hour - Lect.", cost: "$390" },
      { label: "Annual (Lecture)", cost: "$14,040", note: "x36 credits lecture" },
      { label: "Lab (Semester)", cost: "$700", note: "x semesters" }
    ],
    otherFees: [
      { label: "Registration", cost: "$100" },
      { label: "Technology Fee", cost: "$50" },
      { label: "Books", cost: "Varies" },
      { label: "Uniforms", cost: "$250", note: "Varies" },
      { label: "Knife Set", cost: "Up To $700" },
      { label: "Admin", cost: "Required" },
      { label: "Transcript Fee", cost: "$10" },
      { label: "Graduation Fee", cost: "$200" }
    ],
    estimatedTotalCosts: [
      { label: "In. semester (incl.)", cost: "18 semester credit load/yr" },
      { label: "Per credit (Lecture)", cost: "$390" },
      { label: "Tuition per semester", cost: "$7,020" },
      { label: "Tuition per Year (36 credits)", cost: "~$14,040" },
      { label: "Lab fee (varies)", cost: "~$1,400 yr" },
      { label: "Kitchen/Lab materials", cost: "~$1,000 yr" },
      { label: "Total Yearly (Fee's excl.)", cost: "~$16,440 yr" },
      { label: "Sliding (Semester)", cost: "~$8,500 yr" },
      { label: "(All-Fees) Book/Uniform", cost: "$800 - $1,200" },
      { label: "Yearly Total", cost: "$18,000 - $20,000" },
      { label: "Payment Plans", cost: "3 to 4 installment/semester" },
      { label: "Maximum Duration", cost: "1.5 Years" }
    ],
    financialAid: {
      description: "FAFSA available. Contact us for Details.",
      eligibilityTitle: "Eligibility Requirements for FAFSA 2025–26 School Year",
      eligibilityItems: [
        "Demonstrate financial need (for most programs). Demonstrated through FAFSA and EFC",
        "Be a U.S. citizen or eligible non-citizen (see below for citizenship criteria)",
        "Have a valid Social Security Number (certain non-U.S. citizens may be eligible)",
        "Be enrolled or accepted as a student in an eligible degree or certificate program",
        "Be enrolled at least half-time in an academic degree seeking program (minimum: 6 credits/semester)",
        "Not be in default on an existing Federal Student Loan and not owe money on a federal student grant",
        "Maintain satisfactory academic progress (SAP) while receiving federal financial aid. Students must pass 67% of attempted credits and maintain a 2.0 GPA",
        "Be registered with Selective Service if you are a male between 18 and 25"
      ],
      citizenshipEligible: [
        "U.S. Citizens or U.S. nationals",
        "U.S. permanent residents (I-551, I-551C, and certain I-94s)",
        "Holders of an Arrival Departure record (I-94) from U.S. Citizenship and Immigration Services (USCIS) showing one of the following: Refugee, Asylum granted, Cuban-Haitian Entrant (status pending)",
        "Conditional Permanent Residents (I-551C) / Cuban-Haitian Entrant. Eligible only with current I-94 or official USCIS documentation of status",
        "T-visa holder / T-nonimmigrant",
        "Victims of a severe form of trafficking / Battered immigrant: spouse, child, or parent of a U.S. citizen (VAWA)"
      ],
      citizenshipNotEligible: [
        "F-1 or F-2 student visas",
        "J-1 or J-2 exchange visitor visas",
        "G series visas (International organization employees)",
        "H-1B, H-2A, H-2B, H-3 work visas",
        "L series visa / NAFTA professional (TN/TD visas)",
        "Notice of approval for asylum (not eligible for Permanent Residency). *In transit only",
        "Deferred Action for Childhood Arrivals (DACA)*"
      ],
      links: [
        { label: "APPLY for FAFSA", url: "https://studentaid.gov/h/apply-for-aid/fafsa" },
        { label: "FAFSA FAQ", url: "/admissions" }
      ]
    },
    complianceLinks: [
      { label: "Accreditations", url: "/about/accreditation" },
      { label: "Policies", url: "/about" }
    ],
    contactInfo: {
      email: "info@ccdc.edu",
      phone: "(703) 206-0508"
    }
  },
  {
    id: "massage-therapy",
    name: "Massage Therapy",
    slug: "massage-therapy",
    shortDescription: "The Massage Therapy Certificate Program at Columbia College provides students with the skills and knowledge to become licensed massage therapists, combining theoretical instruction with hands-on practice.",
    fullDescription: "The Massage Therapy Certificate Program at Columbia College provides students with the skills and knowledge to become licensed massage therapists, combining theoretical training with hands-on application. Students will learn anatomy, physiology, kinesiology, ethics, various massage modalities, and more. The program at Columbia College combines classroom instruction with supervised clinical practice, ensuring that graduates are ready to enter the workforce as competent, licensed professionals.",
    image: massageTherapyHero.src,
    studyType: "Certificate",
    credits: 38,
    duration: "9 months",
    startDates: ["January 2026", "June 2026"],
    onlineLearning: "In-Person",
    careerPaths: ["Healthcare", "Beauty / Personal Care"],
    tuition: "$47,980",
    financialAidDeadline: "Feb 7, 2026",
    nextStartDate: "Mar 23, 2026",
    salary: {
      annual: "$55,310",
      hourly: "$26.59"
    },
    jobOpenings: 320,

    // Extended data
    careerOutlook: {
      description: "Licensed massage therapists work in a range of settings, from spas and wellness centers to physical therapy clinics, chiropractic offices, and private practice. The Bureau of Labor Statistics projects that employment of massage therapists will grow much faster than average, reflecting increased demand for massage services as more people become aware of the health benefits of massage therapy.",
      dmvSalary: {
        annual: "$55,310",
        hourly: "$26.59",
        jobOpenings: 320
      }
    },
    educationGraduation: {
      description: "Upon completion of the Massage Therapy certificate program at Columbia College, graduates are prepared to take the Massage and Bodywork Licensing Examination (MBLEx), which is required for licensure in Virginia and most other states.",
      note: "Our graduates are prepared to take the MBLEx certification and begin their careers."
    },
    experiencePreparation: [
      "Learn from licensed massage therapists with years of industry experience",
      "Gain hands-on practice in a supervised clinical environment",
      "Build knowledge of anatomy, physiology, and kinesiology",
      "Prepare for the MBLEx certification with targeted coursework"
    ],
    careerSupport: {
      items: [
        "640 hours of study covering all required subjects for licensure",
        "5-day-a-week, 5-hour sessions with practical, hands-on learning",
        "Supervised clinical experience with real clients",
        "Career placement assistance"
      ],
      links: [
        { label: "CAREER SERVICES", url: "/student-services" }
      ]
    },
    requirements: [
      { label: "Enrollment", domestic: "Open Enrollment", international: "Open Enrollment" },
      { label: "Application", domestic: "Required", international: "Required" },
      { label: "Academic History", domestic: "Highschool diploma or GED (or its equivalent)", international: "Highschool diploma and transcript (original & translated)" },
      { label: "Fin'l Documentation", domestic: "—", international: "Required (F-1 Only)" },
      { label: "English Ability", domestic: "—", international: "Evidence of English proficiency (TOEFL or equivalent)" },
      { label: "Proof of Lawful Pres.", domestic: "—", international: "—" },
      { label: "Background Check", domestic: "Required", international: "Required" }
    ],
    internationalStudentsEligible: [
      "F-1 Student Visa (I-20 Admitted)",
      "J-1 Exchange and J-2 Dependents (Submit DS-2019 Proof)",
      "Tourist / Visitors (B-1 or B-2 Visa) Admitted",
      "Certain Military (AC, RC, NG, or Veteran)",
      "H-1B / H-2B or H-4 program"
    ],
    nonNativeEnglishSpeaker: {
      description: "Non-native English speakers are welcome. Students must demonstrate basic English proficiency.",
      links: [
        { label: "MORE ON SUPPORT", url: "/student-services" }
      ]
    },
    tuitionCosts: [
      { label: "Tuition", cost: "$9,750" },
      { label: "Total Crediting", cost: "38" },
      { label: "In Semester", cost: "Lecture + Practical" },
      { label: "Per Credit Hour - Lect.", cost: "$390" },
      { label: "Lab (Semester)", cost: "$700", note: "x semesters" }
    ],
    otherFees: [
      { label: "Registration", cost: "$100" },
      { label: "Technology Fee", cost: "$50" },
      { label: "Books", cost: "Varies" },
      { label: "Massage Table & Supplies", cost: "Up To $500" },
      { label: "Admin", cost: "Required" },
      { label: "Transcript Fee", cost: "$10" },
      { label: "Graduation Fee", cost: "$200" }
    ],
    estimatedTotalCosts: [
      { label: "Total Program Cost", cost: "~$11,000 - $12,000" },
      { label: "Payment Plans", cost: "3 to 4 installment/semester" },
      { label: "Maximum Duration", cost: "1 Year" }
    ],
    financialAid: {
      description: "FAFSA available. Contact us for Details.",
      eligibilityTitle: "Eligibility Requirements for FAFSA 2025–26 School Year",
      eligibilityItems: [
        "Demonstrate financial need (for most programs). Demonstrated through FAFSA and EFC",
        "Be a U.S. citizen or eligible non-citizen (see below for citizenship criteria)",
        "Have a valid Social Security Number (certain non-U.S. citizens may be eligible)",
        "Be enrolled or accepted as a student in an eligible degree or certificate program",
        "Be enrolled at least half-time in an academic degree seeking program (minimum: 6 credits/semester)",
        "Not be in default on an existing Federal Student Loan and not owe money on a federal student grant",
        "Maintain satisfactory academic progress (SAP) while receiving federal financial aid. Students must pass 67% of attempted credits and maintain a 2.0 GPA",
        "Be registered with Selective Service if you are a male between 18 and 25"
      ],
      citizenshipEligible: [
        "U.S. Citizens or U.S. nationals",
        "U.S. permanent residents (I-551, I-551C, and certain I-94s)",
        "Holders of an Arrival Departure record (I-94) from U.S. Citizenship and Immigration Services (USCIS) showing one of the following: Refugee, Asylum granted, Cuban-Haitian Entrant (status pending)",
        "Conditional Permanent Residents (I-551C) / Cuban-Haitian Entrant. Eligible only with current I-94 or official USCIS documentation of status",
        "T-visa holder / T-nonimmigrant",
        "Victims of a severe form of trafficking / Battered immigrant: spouse, child, or parent of a U.S. citizen (VAWA)"
      ],
      citizenshipNotEligible: [
        "F-1 or F-2 student visas",
        "J-1 or J-2 exchange visitor visas",
        "G series visas (International organization employees)",
        "H-1B, H-2A, H-2B, H-3 work visas",
        "L series visa / NAFTA professional (TN/TD visas)",
        "Notice of approval for asylum (not eligible for Permanent Residency). *In transit only",
        "Deferred Action for Childhood Arrivals (DACA)*"
      ],
      links: [
        { label: "APPLY for FAFSA", url: "https://studentaid.gov/h/apply-for-aid/fafsa" },
        { label: "FAFSA FAQ", url: "/admissions" }
      ]
    },
    complianceLinks: [
      { label: "Accreditations", url: "/about/accreditation" },
      { label: "Policies", url: "/about" }
    ],
    industryAssociations: [
      { name: "National Certification Board for Therapeutic Massage & Bodywork (NCBTMB)", logo: "/images/associations/ncbtmb.png" },
      { name: "American Massage Therapy Association (AMTA)", logo: "/images/associations/amta.png" }
    ],
    contactInfo: {
      email: "info@ccdc.edu",
      phone: "(703) 206-0508"
    }
  },
  {
    id: "cosmetology",
    name: "Cosmetology",
    slug: "cosmetology",
    shortDescription: "The Cosmetology Program at Columbia College prepares students for exciting careers in the dynamic beauty industry. This hands-on training equips students with the knowledge and skills to excel in hair design, nail artistry, and facial care.",
    fullDescription: "The Cosmetology Program at Columbia College prepares students for exciting careers in the dynamic beauty industry through hands-on training and classroom instruction. The program covers hair design, nail artistry, esthetics, and facial care. Students practice cutting-edge techniques in hairstyling, coloring, makeup artistry, and skincare. Our program exceeds state licensing requirements and prepares graduates for successful careers in salons, spas, and the broader beauty industry. The comprehensive curriculum covers client service, business management, and communication skills essential for career success.",
    image: cosmetologyHero.src,
    studyType: "Certificate",
    credits: 45,
    duration: "12 months",
    startDates: ["March 2026", "September 2026"],
    onlineLearning: "In-Person",
    careerPaths: ["Beauty / Personal Care", "Fashion"],
    tuition: "$16,450",
    financialAidDeadline: "Feb 28, 2026",
    nextStartDate: "Mar 15, 2026",
    salary: {
      annual: "$24,300",
      hourly: "$11.68"
    },
    jobOpenings: 620,

    // Extended data
    careerOutlook: {
      description: "The beauty industry continues to grow with strong demand for licensed cosmetologists. Career opportunities include salon stylist, makeup artist, esthetician, nail technician, and salon owner. Graduates may work in salons, spas, hotels, resorts, television and film, fashion industry, and more.",
      dmvSalary: {
        annual: "$24,300",
        hourly: "$11.68",
        jobOpenings: 620
      }
    },
    educationGraduation: {
      description: "Upon completion of the program, students will be eligible to take the state cosmetology licensing examination administered by the Virginia Board for Barbers and Cosmetology.",
      note: "Program exceeds Virginia state licensing hour requirements."
    },
    experiencePreparation: [
      "Hands-on practice with real clients in student salon",
      "Learn latest techniques in hair cutting, coloring, and styling",
      "Master skincare and makeup application",
      "Build client service and business skills"
    ],
    careerSupport: {
      items: [
        "1,500 hours of practical training",
        "5-day-a-week, 5-hour sessions with hands-on learning",
        "Student salon experience with real clients",
        "Career placement assistance"
      ],
      links: [
        { label: "CAREER SERVICES", url: "/student-services" }
      ]
    },
    requirements: [
      { label: "Enrollment", domestic: "Open Enrollment", international: "Open Enrollment" },
      { label: "Application", domestic: "Required", international: "Required" },
      { label: "Academic History", domestic: "Highschool diploma or GED (or its equivalent)", international: "Highschool diploma and transcript (original & translated)" },
      { label: "Fin'l Documentation", domestic: "—", international: "Required (F-1 Only)" },
      { label: "English Ability", domestic: "—", international: "Evidence of English proficiency (TOEFL or equivalent)" },
      { label: "Proof of Lawful Pres.", domestic: "—", international: "—" },
      { label: "Background Check", domestic: "Required", international: "Required" }
    ],
    internationalStudentsEligible: [
      "F-1 Student Visa (I-20 Admitted)",
      "J-1 Exchange and J-2 Dependents (Submit DS-2019 Proof)",
      "Tourist / Visitors (B-1 or B-2 Visa) Admitted",
      "Certain Military (AC, RC, NG, or Veteran)",
      "H-1B / H-2B or H-4 program"
    ],
    nonNativeEnglishSpeaker: {
      description: "Non-native English speakers are welcome. Students must demonstrate basic English proficiency.",
      links: [
        { label: "MORE ON SUPPORT", url: "/student-services" }
      ]
    },
    tuitionCosts: [
      { label: "Tuition", cost: "$16,450" },
      { label: "Total Crediting", cost: "45" },
      { label: "In Semester", cost: "Lecture + Lab" },
      { label: "Per Credit Hour - Lect.", cost: "$390" },
      { label: "Lab (Semester)", cost: "$700", note: "x semesters" }
    ],
    otherFees: [
      { label: "Registration", cost: "$100" },
      { label: "Technology Fee", cost: "$50" },
      { label: "Books", cost: "Varies" },
      { label: "Supply Kit", cost: "$850" },
      { label: "Admin", cost: "Required" },
      { label: "Transcript Fee", cost: "$10" },
      { label: "Graduation Fee", cost: "$200" },
      { label: "State Board Exam Fee", cost: "$130" }
    ],
    estimatedTotalCosts: [
      { label: "Total Program Cost", cost: "~$18,000 - $20,000" },
      { label: "Payment Plans", cost: "3 to 4 installment/semester" },
      { label: "Maximum Duration", cost: "1.5 Years" }
    ],
    financialAid: {
      description: "FAFSA available. Contact us for Details.",
      eligibilityTitle: "Eligibility Requirements for FAFSA 2025–26 School Year",
      eligibilityItems: [
        "Demonstrate financial need (for most programs). Demonstrated through FAFSA and EFC",
        "Be a U.S. citizen or eligible non-citizen (see below for citizenship criteria)",
        "Have a valid Social Security Number (certain non-U.S. citizens may be eligible)",
        "Be enrolled or accepted as a student in an eligible degree or certificate program",
        "Be enrolled at least half-time in an academic degree seeking program (minimum: 6 credits/semester)",
        "Not be in default on an existing Federal Student Loan and not owe money on a federal student grant",
        "Maintain satisfactory academic progress (SAP) while receiving federal financial aid. Students must pass 67% of attempted credits and maintain a 2.0 GPA",
        "Be registered with Selective Service if you are a male between 18 and 25"
      ],
      citizenshipEligible: [
        "U.S. Citizens or U.S. nationals",
        "U.S. permanent residents (I-551, I-551C, and certain I-94s)",
        "Holders of an Arrival Departure record (I-94) from U.S. Citizenship and Immigration Services (USCIS) showing one of the following: Refugee, Asylum granted, Cuban-Haitian Entrant (status pending)",
        "Conditional Permanent Residents (I-551C) / Cuban-Haitian Entrant. Eligible only with current I-94 or official USCIS documentation of status",
        "T-visa holder / T-nonimmigrant",
        "Victims of a severe form of trafficking / Battered immigrant: spouse, child, or parent of a U.S. citizen (VAWA)"
      ],
      citizenshipNotEligible: [
        "F-1 or F-2 student visas",
        "J-1 or J-2 exchange visitor visas",
        "G series visas (International organization employees)",
        "H-1B, H-2A, H-2B, H-3 work visas",
        "L series visa / NAFTA professional (TN/TD visas)",
        "Notice of approval for asylum (not eligible for Permanent Residency). *In transit only",
        "Deferred Action for Childhood Arrivals (DACA)*"
      ],
      links: [
        { label: "APPLY for FAFSA", url: "https://studentaid.gov/h/apply-for-aid/fafsa" },
        { label: "FAFSA FAQ", url: "/admissions" }
      ]
    },
    complianceLinks: [
      { label: "Accreditations", url: "/about/accreditation" },
      { label: "Policies", url: "/about" }
    ],
    industryAssociations: [
      { name: "Professional Beauty Association (PBA)", logo: "/images/associations/pba.png" },
      { name: "Virginia Board for Barbers and Cosmetology", logo: "/images/associations/va-board.png" }
    ],
    contactInfo: {
      email: "info@ccdc.edu",
      phone: "(703) 206-0508"
    }
  },
  {
    id: "business-administration",
    name: "Associate of Applied Science in Business Administration",
    slug: "business-administration",
    shortDescription: "The Associate of Applied Science in Business Administration at Columbia College DC prepares students with the business acumen and practical experience to thrive in today's competitive business environment.",
    fullDescription: "The Associate of Applied Science in Business Administration at Columbia College DC prepares students with comprehensive business knowledge. Students learn the essentials of modern business operations, including organizational behavior, financial accounting principles, business law, business communications, and more. The curriculum provides a solid foundation in management, marketing, finance, and entrepreneurship. Students develop critical thinking, leadership, and communication skills essential for success in today's competitive business environment. The program offers flexibility with 100% online learning options. Graduates are prepared to pursue entry-level business positions or continue their education at a four-year institution.",
    image: businessAdminHero.src,
    studyType: "Associates Degree",
    credits: 60,
    duration: "2 years",
    startDates: ["January 2026", "April 2026", "August 2026"],
    onlineLearning: "100% Online",
    careerPaths: ["Business Administration", "Sales / Marketing", "Human Resources"],
    tuition: "$49,400",
    financialAidDeadline: "Jan 10, 2026",
    nextStartDate: "Jan 28, 2026",
    salary: {
      annual: "$59,400",
      hourly: "$28.56"
    },
    jobOpenings: 890,

    // Extended data
    careerOutlook: {
      description: "Business administration graduates find opportunities across all industries. The DMV area offers excellent job prospects in both private sector and government positions. Graduates may pursue careers in management, marketing, human resources, finance, and entrepreneurship.",
      dmvSalary: {
        annual: "$59,400",
        hourly: "$28.56",
        jobOpenings: 890
      }
    },
    educationGraduation: {
      description: "Upon completion, graduates are prepared for entry-level management positions or transfer to a four-year institution to pursue a bachelor's degree in business.",
      note: "Credits may transfer to partner institutions."
    },
    experiencePreparation: [
      "Develop practical business skills through case studies",
      "Learn accounting, marketing, and management fundamentals",
      "Build leadership and communication skills",
      "Gain proficiency in business software applications"
    ],
    careerSupport: {
      items: [
        "100% online program with flexible scheduling",
        "Career placement assistance",
        "Professional networking opportunities",
        "Transfer pathways to four-year institutions"
      ],
      links: [
        { label: "CAREER SERVICES", url: "/student-services" }
      ]
    },
    requirements: [
      { label: "Enrollment", domestic: "Open Enrollment", international: "Open Enrollment" },
      { label: "Application", domestic: "Required", international: "Required" },
      { label: "Academic History", domestic: "Highschool diploma or GED (or its equivalent)", international: "Highschool diploma and transcript (original & translated)" },
      { label: "Fin'l Documentation", domestic: "—", international: "Required (F-1 Only)" },
      { label: "English Ability", domestic: "—", international: "Evidence of English proficiency (TOEFL or equivalent)" },
      { label: "Proof of Lawful Pres.", domestic: "—", international: "— (Not eligible for F-1)" }
    ],
    internationalStudentsEligible: [
      "F-1 students may NOT enroll in 100% online programs",
      "J-1 Exchange and J-2 Dependents (online permitted)",
      "Tourist / Visitors (B-1 or B-2 Visa) Admitted",
      "Certain Military (AC, RC, NG, or Veteran)",
      "H-1B / H-2B or H-4 program"
    ],
    nonNativeEnglishSpeaker: {
      description: "Non-native English speakers are welcome. Students must demonstrate intermediate English proficiency for this program.",
      links: [
        { label: "MORE ON SUPPORT", url: "/student-services" }
      ]
    },
    tuitionCosts: [
      { label: "Tuition", cost: "$49,400" },
      { label: "Total Crediting", cost: "60" },
      { label: "Per Credit Hour", cost: "$350" },
      { label: "Online Course Fee", cost: "$50/course" }
    ],
    otherFees: [
      { label: "Registration", cost: "$100" },
      { label: "Technology Fee", cost: "$50" },
      { label: "Books", cost: "Varies" },
      { label: "Admin", cost: "Required" },
      { label: "Transcript Fee", cost: "$10" },
      { label: "Graduation Fee", cost: "$200" }
    ],
    estimatedTotalCosts: [
      { label: "Per credit (Lecture)", cost: "$350" },
      { label: "Tuition per semester", cost: "~$5,250" },
      { label: "Tuition per Year (30 credits)", cost: "~$10,500" },
      { label: "Total Program Cost", cost: "~$21,000 - $23,000" },
      { label: "Payment Plans", cost: "3 to 4 installment/semester" },
      { label: "Maximum Duration", cost: "3 Years" }
    ],
    financialAid: {
      description: "FAFSA available. Contact us for Details.",
      eligibilityTitle: "Eligibility Requirements for FAFSA 2025–26 School Year",
      eligibilityItems: [
        "Demonstrate financial need (for most programs). Demonstrated through FAFSA and EFC",
        "Be a U.S. citizen or eligible non-citizen (see below for citizenship criteria)",
        "Have a valid Social Security Number (certain non-U.S. citizens may be eligible)",
        "Be enrolled or accepted as a student in an eligible degree or certificate program",
        "Be enrolled at least half-time in an academic degree seeking program (minimum: 6 credits/semester)",
        "Not be in default on an existing Federal Student Loan and not owe money on a federal student grant",
        "Maintain satisfactory academic progress (SAP) while receiving federal financial aid. Students must pass 67% of attempted credits and maintain a 2.0 GPA",
        "Be registered with Selective Service if you are a male between 18 and 25"
      ],
      citizenshipEligible: [
        "U.S. Citizens or U.S. nationals",
        "U.S. permanent residents (I-551, I-551C, and certain I-94s)",
        "Holders of an Arrival Departure record (I-94) from U.S. Citizenship and Immigration Services (USCIS) showing one of the following: Refugee, Asylum granted, Cuban-Haitian Entrant (status pending)",
        "Conditional Permanent Residents (I-551C) / Cuban-Haitian Entrant. Eligible only with current I-94 or official USCIS documentation of status",
        "T-visa holder / T-nonimmigrant",
        "Victims of a severe form of trafficking / Battered immigrant: spouse, child, or parent of a U.S. citizen (VAWA)"
      ],
      citizenshipNotEligible: [
        "F-1 or F-2 student visas",
        "J-1 or J-2 exchange visitor visas",
        "G series visas (International organization employees)",
        "H-1B, H-2A, H-2B, H-3 work visas",
        "L series visa / NAFTA professional (TN/TD visas)",
        "Notice of approval for asylum (not eligible for Permanent Residency). *In transit only",
        "Deferred Action for Childhood Arrivals (DACA)*"
      ],
      links: [
        { label: "APPLY for FAFSA", url: "https://studentaid.gov/h/apply-for-aid/fafsa" },
        { label: "FAFSA FAQ", url: "/admissions" }
      ]
    },
    complianceLinks: [
      { label: "Accreditations", url: "/about/accreditation" },
      { label: "Policies", url: "/about" }
    ],
    contactInfo: {
      email: "info@ccdc.edu",
      phone: "(703) 206-0508"
    }
  },
  {
    id: "information-technology",
    name: "Associate of Applied Science in Information Technology",
    slug: "information-technology",
    shortDescription: "The Associate of Applied Science in Information Technology at Columbia College DC provides students with cutting-edge technology skills in networking, cybersecurity, and systems administration.",
    fullDescription: "The Associate of Applied Science in Information Technology at Columbia College DC provides students with comprehensive training in the ever-evolving field of technology. This 100% online program provides comprehensive training in networking, cybersecurity, cloud computing, and systems administration. Students gain hands-on experience with industry-standard tools and technologies, preparing them for in-demand careers in the rapidly growing tech sector. The program includes preparation for industry certifications including CompTIA A+, Network+, and Security+.",
    image: informationTechnologyHero.src,
    studyType: "Associates Degree",
    credits: 60,
    duration: "2 years",
    startDates: ["February 2026", "June 2026", "October 2026"],
    onlineLearning: "100% Online",
    careerPaths: ["IT / Technical Support", "Business Administration"],
    tuition: "$47,540",
    financialAidDeadline: "Jan 20, 2026",
    nextStartDate: "Feb 15, 2026",
    salary: {
      annual: "$47,770",
      hourly: "$22.97"
    },
    jobOpenings: 1200,

    // Extended data
    careerOutlook: {
      description: "Information Technology is one of the fastest-growing career fields. The DMV area has exceptional demand for IT professionals due to the concentration of government agencies and tech companies. Graduates may pursue careers as help desk technicians, network administrators, cybersecurity analysts, systems administrators, and more.",
      dmvSalary: {
        annual: "$47,770",
        hourly: "$22.97",
        jobOpenings: 1200
      }
    },
    educationGraduation: {
      description: "Graduates are prepared to pursue industry certifications including CompTIA A+, Network+, and Security+. These certifications are highly valued by employers.",
      note: "Certification exam preparation included in curriculum."
    },
    experiencePreparation: [
      "Hands-on labs with networking equipment",
      "Learn cybersecurity fundamentals and best practices",
      "Gain experience with cloud platforms (AWS, Azure)",
      "Develop troubleshooting and problem-solving skills"
    ],
    careerSupport: {
      items: [
        "100% online program with flexible scheduling",
        "Industry certification preparation (CompTIA, Microsoft)",
        "Career placement assistance",
        "Professional networking opportunities"
      ],
      links: [
        { label: "CAREER SERVICES", url: "/student-services" }
      ]
    },
    requirements: [
      { label: "Enrollment", domestic: "Open Enrollment", international: "Open Enrollment" },
      { label: "Application", domestic: "Required", international: "Required" },
      { label: "Academic History", domestic: "Highschool diploma or GED (or its equivalent)", international: "Highschool diploma and transcript (original & translated)" },
      { label: "Fin'l Documentation", domestic: "—", international: "Required (F-1 Only)" },
      { label: "English Ability", domestic: "—", international: "Evidence of English proficiency (TOEFL or equivalent)" },
      { label: "Proof of Lawful Pres.", domestic: "—", international: "— (Not eligible for F-1)" }
    ],
    internationalStudentsEligible: [
      "F-1 students may NOT enroll in 100% online programs",
      "J-1 Exchange and J-2 Dependents (online permitted)",
      "Tourist / Visitors (B-1 or B-2 Visa) Admitted",
      "Certain Military (AC, RC, NG, or Veteran)",
      "H-1B / H-2B or H-4 program"
    ],
    nonNativeEnglishSpeaker: {
      description: "Non-native English speakers are welcome. Students must demonstrate intermediate English proficiency for this program.",
      links: [
        { label: "MORE ON SUPPORT", url: "/student-services" }
      ]
    },
    tuitionCosts: [
      { label: "Tuition", cost: "$47,540" },
      { label: "Total Crediting", cost: "60" },
      { label: "Per Credit Hour", cost: "$375" },
      { label: "Lab Access Fee", cost: "$100/semester" }
    ],
    otherFees: [
      { label: "Registration", cost: "$100" },
      { label: "Technology Fee", cost: "$50" },
      { label: "Books", cost: "Varies" },
      { label: "Admin", cost: "Required" },
      { label: "Transcript Fee", cost: "$10" },
      { label: "Graduation Fee", cost: "$200" }
    ],
    estimatedTotalCosts: [
      { label: "Per credit (Lecture)", cost: "$375" },
      { label: "Tuition per semester", cost: "~$5,625" },
      { label: "Tuition per Year (30 credits)", cost: "~$11,250" },
      { label: "Total Program Cost", cost: "~$22,500 - $25,000" },
      { label: "Payment Plans", cost: "3 to 4 installment/semester" },
      { label: "Maximum Duration", cost: "3 Years" }
    ],
    financialAid: {
      description: "FAFSA available. Contact us for Details.",
      eligibilityTitle: "Eligibility Requirements for FAFSA 2025–26 School Year",
      eligibilityItems: [
        "Demonstrate financial need (for most programs). Demonstrated through FAFSA and EFC",
        "Be a U.S. citizen or eligible non-citizen (see below for citizenship criteria)",
        "Have a valid Social Security Number (certain non-U.S. citizens may be eligible)",
        "Be enrolled or accepted as a student in an eligible degree or certificate program",
        "Be enrolled at least half-time in an academic degree seeking program (minimum: 6 credits/semester)",
        "Not be in default on an existing Federal Student Loan and not owe money on a federal student grant",
        "Maintain satisfactory academic progress (SAP) while receiving federal financial aid. Students must pass 67% of attempted credits and maintain a 2.0 GPA",
        "Be registered with Selective Service if you are a male between 18 and 25"
      ],
      citizenshipEligible: [
        "U.S. Citizens or U.S. nationals",
        "U.S. permanent residents (I-551, I-551C, and certain I-94s)",
        "Holders of an Arrival Departure record (I-94) from U.S. Citizenship and Immigration Services (USCIS) showing one of the following: Refugee, Asylum granted, Cuban-Haitian Entrant (status pending)",
        "Conditional Permanent Residents (I-551C) / Cuban-Haitian Entrant. Eligible only with current I-94 or official USCIS documentation of status",
        "T-visa holder / T-nonimmigrant",
        "Victims of a severe form of trafficking / Battered immigrant: spouse, child, or parent of a U.S. citizen (VAWA)"
      ],
      citizenshipNotEligible: [
        "F-1 or F-2 student visas",
        "J-1 or J-2 exchange visitor visas",
        "G series visas (International organization employees)",
        "H-1B, H-2A, H-2B, H-3 work visas",
        "L series visa / NAFTA professional (TN/TD visas)",
        "Notice of approval for asylum (not eligible for Permanent Residency). *In transit only",
        "Deferred Action for Childhood Arrivals (DACA)*"
      ],
      links: [
        { label: "APPLY for FAFSA", url: "https://studentaid.gov/h/apply-for-aid/fafsa" },
        { label: "FAFSA FAQ", url: "/admissions" }
      ]
    },
    complianceLinks: [
      { label: "Accreditations", url: "/about/accreditation" },
      { label: "Policies", url: "/about" }
    ],
    industryAssociations: [
      { name: "CompTIA", logo: "/images/associations/comptia.png" },
      { name: "Microsoft", logo: "/images/associations/microsoft.png" }
    ],
    contactInfo: {
      email: "info@ccdc.edu",
      phone: "(703) 206-0508"
    }
  },
  {
    id: "early-childhood-education",
    name: "Associate of Occupational Science in Early Childhood Education program",
    slug: "early-childhood-education",
    shortDescription: "The Associate of Applied Science in Early Childhood Education at Columbia College DC prepares students to work with young children, learning child development theory and hands-on teaching practices.",
    fullDescription: "The Associate of Applied Science in Early Childhood Education at Columbia College DC prepares students for meaningful careers working with young children from birth through age eight. Students learn child development theory, curriculum design, classroom management, and family engagement strategies. The 100% online program meets state licensing requirements and prepares graduates for careers in childcare centers, preschools, and Head Start programs. Upon completing the A.A.S. in Early Childhood Education, students can further their studies in pursuit of a BACHELOR'S DEGREE IN EARLY CHILDHOOD EDUCATION or related field such as Child and Family Studies, Child Development, Education, or more.",
    image: earlyChildhoodEducationHero.src,
    studyType: "Associates Degree",
    credits: 60,
    duration: "2 years",
    startDates: ["January 2026", "August 2026"],
    onlineLearning: "100% Online",
    careerPaths: ["Education", "Customer Service"],
    tuition: "$47,540",
    financialAidDeadline: "Dec 15, 2025",
    nextStartDate: "Jan 10, 2026",
    salary: {
      annual: "$37,630",
      hourly: "$18.09"
    },
    jobOpenings: 540,

    // Extended data
    careerOutlook: {
      description: "Early childhood educators are in high demand as quality childcare remains a priority. Graduates find positions in childcare centers, preschools, Head Start programs, and elementary schools. The Bureau of Labor Statistics projects growth in this field as more families require childcare services.",
      dmvSalary: {
        annual: "$37,630",
        hourly: "$18.09",
        jobOpenings: 540
      }
    },
    educationGraduation: {
      description: "Graduates are prepared to meet state licensing requirements for childcare providers and may pursue CDA (Child Development Associate) credential or continue to a bachelor's degree.",
      note: "Credits may transfer to partner four-year institutions."
    },
    experiencePreparation: [
      "Learn child development theory and best practices",
      "Develop age-appropriate curriculum planning skills",
      "Practice classroom management techniques",
      "Build family engagement and communication skills"
    ],
    careerSupport: {
      items: [
        "100% online program with flexible scheduling",
        "Field experience with childcare centers",
        "Career placement assistance",
        "Transfer pathways to four-year institutions"
      ],
      links: [
        { label: "CAREER SERVICES", url: "/student-services" }
      ]
    },
    requirements: [
      { label: "Enrollment", domestic: "Open Enrollment", international: "Open Enrollment" },
      { label: "Application", domestic: "Required", international: "Required" },
      { label: "Academic History", domestic: "Highschool diploma or GED (or its equivalent)", international: "Highschool diploma and transcript (original & translated)" },
      { label: "Fin'l Documentation", domestic: "—", international: "Required (F-1 Only)" },
      { label: "English Ability", domestic: "—", international: "Evidence of English proficiency (TOEFL or equivalent)" },
      { label: "Proof of Lawful Pres.", domestic: "—", international: "— (Not eligible for F-1)" },
      { label: "Background Check", domestic: "Required", international: "Required" }
    ],
    internationalStudentsEligible: [
      "F-1 students may NOT enroll in 100% online programs",
      "J-1 Exchange and J-2 Dependents (online permitted)",
      "Tourist / Visitors (B-1 or B-2 Visa) Admitted",
      "Certain Military (AC, RC, NG, or Veteran)",
      "H-1B / H-2B or H-4 program"
    ],
    nonNativeEnglishSpeaker: {
      description: "Non-native English speakers are welcome. Students must demonstrate intermediate English proficiency for this program.",
      links: [
        { label: "MORE ON SUPPORT", url: "/student-services" }
      ]
    },
    tuitionCosts: [
      { label: "Tuition", cost: "$47,540" },
      { label: "Total Crediting", cost: "60" },
      { label: "Per Credit Hour", cost: "$340" },
      { label: "Online Course Fee", cost: "$40/course" }
    ],
    otherFees: [
      { label: "Registration", cost: "$100" },
      { label: "Technology Fee", cost: "$50" },
      { label: "Books", cost: "Varies" },
      { label: "Admin", cost: "Required" },
      { label: "Transcript Fee", cost: "$10" },
      { label: "Graduation Fee", cost: "$200" }
    ],
    estimatedTotalCosts: [
      { label: "Per credit (Lecture)", cost: "$340" },
      { label: "Tuition per semester", cost: "~$5,100" },
      { label: "Tuition per Year (30 credits)", cost: "~$10,200" },
      { label: "Total Program Cost", cost: "~$20,400 - $22,000" },
      { label: "Payment Plans", cost: "3 to 4 installment/semester" },
      { label: "Maximum Duration", cost: "3 Years" }
    ],
    financialAid: {
      description: "FAFSA available. Contact us for Details.",
      eligibilityTitle: "Eligibility Requirements for FAFSA 2025–26 School Year",
      eligibilityItems: [
        "Demonstrate financial need (for most programs). Demonstrated through FAFSA and EFC",
        "Be a U.S. citizen or eligible non-citizen (see below for citizenship criteria)",
        "Have a valid Social Security Number (certain non-U.S. citizens may be eligible)",
        "Be enrolled or accepted as a student in an eligible degree or certificate program",
        "Be enrolled at least half-time in an academic degree seeking program (minimum: 6 credits/semester)",
        "Not be in default on an existing Federal Student Loan and not owe money on a federal student grant",
        "Maintain satisfactory academic progress (SAP) while receiving federal financial aid. Students must pass 67% of attempted credits and maintain a 2.0 GPA",
        "Be registered with Selective Service if you are a male between 18 and 25"
      ],
      citizenshipEligible: [
        "U.S. Citizens or U.S. nationals",
        "U.S. permanent residents (I-551, I-551C, and certain I-94s)",
        "Holders of an Arrival Departure record (I-94) from U.S. Citizenship and Immigration Services (USCIS) showing one of the following: Refugee, Asylum granted, Cuban-Haitian Entrant (status pending)",
        "Conditional Permanent Residents (I-551C) / Cuban-Haitian Entrant. Eligible only with current I-94 or official USCIS documentation of status",
        "T-visa holder / T-nonimmigrant",
        "Victims of a severe form of trafficking / Battered immigrant: spouse, child, or parent of a U.S. citizen (VAWA)"
      ],
      citizenshipNotEligible: [
        "F-1 or F-2 student visas",
        "J-1 or J-2 exchange visitor visas",
        "G series visas (International organization employees)",
        "H-1B, H-2A, H-2B, H-3 work visas",
        "L series visa / NAFTA professional (TN/TD visas)",
        "Notice of approval for asylum (not eligible for Permanent Residency). *In transit only",
        "Deferred Action for Childhood Arrivals (DACA)*"
      ],
      links: [
        { label: "APPLY for FAFSA", url: "https://studentaid.gov/h/apply-for-aid/fafsa" },
        { label: "FAFSA FAQ", url: "/admissions" }
      ]
    },
    complianceLinks: [
      { label: "Accreditations", url: "/about/accreditation" },
      { label: "Policies", url: "/about" }
    ],
    contactInfo: {
      email: "info@ccdc.edu",
      phone: "(703) 206-0508"
    }
  },
  {
    id: "technical-business-english",
    name: "Associate of Occupational Science in Technical and Business English",
    slug: "technical-business-english",
    shortDescription: "The Technical and Business English Certificate at Columbia College DC provides intensive English language instruction for students seeking to develop advanced English skills for the workplace.",
    fullDescription: "The Technical and Business English Certificate at Columbia College DC provides intensive English language instruction for students seeking to develop advanced English skills for the workplace. This program is designed for non-native English speakers who want to improve their English communication skills for professional settings. Students develop proficiency in speaking, listening, reading, and writing for business and technical contexts. The curriculum emphasizes professional vocabulary, business correspondence, presentations, and workplace communication.",
    image: businessEnglishHero.src,
    studyType: "Associates Degree",
    credits: 36,
    duration: "1 year",
    startDates: ["January 2026", "June 2026"],
    onlineLearning: "100% Online",
    careerPaths: ["Business Administration", "Customer Service"],
    tuition: "$12,500",
    financialAidDeadline: "Jan 10, 2026",
    nextStartDate: "Jan 28, 2026",
    salary: {
      annual: "$59,400",
      hourly: "$28.56"
    },
    jobOpenings: 500,

    // Extended data
    careerOutlook: {
      description: "English proficiency is essential for career advancement in the global economy. Graduates are prepared for positions in business, customer service, healthcare, technology, and other fields requiring strong English communication skills.",
      dmvSalary: {
        annual: "$59,400",
        hourly: "$28.56",
        jobOpenings: 500
      }
    },
    educationGraduation: {
      description: "Upon completion, graduates will have demonstrated advanced English proficiency for business and technical contexts. Students may continue their education in degree programs.",
      note: "Program prepares students for further academic study or employment."
    },
    experiencePreparation: [
      "Develop professional English communication skills",
      "Learn business writing and correspondence",
      "Practice presentation and public speaking skills",
      "Build workplace vocabulary and cultural competence"
    ],
    careerSupport: {
      items: [
        "100% online program with flexible scheduling",
        "Small class sizes for personalized instruction",
        "Career placement assistance",
        "Pathway to degree programs"
      ],
      links: [
        { label: "CAREER SERVICES", url: "/student-services" }
      ]
    },
    requirements: [
      { label: "Enrollment", domestic: "Open Enrollment", international: "Open Enrollment" },
      { label: "Application", domestic: "Required", international: "Required" },
      { label: "Academic History", domestic: "Highschool diploma or GED (or its equivalent)", international: "Highschool diploma and transcript (original & translated)" },
      { label: "Fin'l Documentation", domestic: "—", international: "Required (F-1 Only)" },
      { label: "English Ability", domestic: "—", international: "Intermediate English proficiency required" },
      { label: "Proof of Lawful Pres.", domestic: "—", international: "— (Not eligible for F-1)" }
    ],
    internationalStudentsEligible: [
      "F-1 students may NOT enroll in 100% online programs",
      "J-1 Exchange and J-2 Dependents (online permitted)",
      "Tourist / Visitors (B-1 or B-2 Visa) Admitted",
      "Certain Military (AC, RC, NG, or Veteran)",
      "H-1B / H-2B or H-4 program"
    ],
    nonNativeEnglishSpeaker: {
      description: "This program is designed for non-native English speakers. Students must have intermediate English proficiency to enroll.",
      links: [
        { label: "MORE ON SUPPORT", url: "/student-services" }
      ]
    },
    tuitionCosts: [
      { label: "Tuition", cost: "$12,500" },
      { label: "Total Crediting", cost: "36" },
      { label: "Per Credit Hour", cost: "$350" },
      { label: "Online Course Fee", cost: "$50/course" }
    ],
    otherFees: [
      { label: "Registration", cost: "$100" },
      { label: "Technology Fee", cost: "$50" },
      { label: "Books", cost: "Varies" },
      { label: "Admin", cost: "Required" },
      { label: "Transcript Fee", cost: "$10" },
      { label: "Graduation Fee", cost: "$200" }
    ],
    estimatedTotalCosts: [
      { label: "Per credit (Lecture)", cost: "$350" },
      { label: "Tuition per Year", cost: "~$12,500" },
      { label: "Total Program Cost", cost: "~$13,500 - $15,000" },
      { label: "Payment Plans", cost: "3 to 4 installment/semester" },
      { label: "Maximum Duration", cost: "1.5 Years" }
    ],
    financialAid: {
      description: "FAFSA available. Contact us for Details.",
      eligibilityTitle: "Eligibility Requirements for FAFSA 2025–26 School Year",
      eligibilityItems: [
        "Demonstrate financial need (for most programs). Demonstrated through FAFSA and EFC",
        "Be a U.S. citizen or eligible non-citizen (see below for citizenship criteria)",
        "Have a valid Social Security Number (certain non-U.S. citizens may be eligible)",
        "Be enrolled or accepted as a student in an eligible degree or certificate program",
        "Be enrolled at least half-time in an academic degree seeking program (minimum: 6 credits/semester)",
        "Not be in default on an existing Federal Student Loan and not owe money on a federal student grant",
        "Maintain satisfactory academic progress (SAP) while receiving federal financial aid. Students must pass 67% of attempted credits and maintain a 2.0 GPA",
        "Be registered with Selective Service if you are a male between 18 and 25"
      ],
      citizenshipEligible: [
        "U.S. Citizens or U.S. nationals",
        "U.S. permanent residents (I-551, I-551C, and certain I-94s)",
        "Holders of an Arrival Departure record (I-94) from U.S. Citizenship and Immigration Services (USCIS) showing one of the following: Refugee, Asylum granted, Cuban-Haitian Entrant (status pending)",
        "Conditional Permanent Residents (I-551C) / Cuban-Haitian Entrant. Eligible only with current I-94 or official USCIS documentation of status",
        "T-visa holder / T-nonimmigrant",
        "Victims of a severe form of trafficking / Battered immigrant: spouse, child, or parent of a U.S. citizen (VAWA)"
      ],
      citizenshipNotEligible: [
        "F-1 or F-2 student visas",
        "J-1 or J-2 exchange visitor visas",
        "G series visas (International organization employees)",
        "H-1B, H-2A, H-2B, H-3 work visas",
        "L series visa / NAFTA professional (TN/TD visas)",
        "Notice of approval for asylum (not eligible for Permanent Residency). *In transit only",
        "Deferred Action for Childhood Arrivals (DACA)*"
      ],
      links: [
        { label: "APPLY for FAFSA", url: "https://studentaid.gov/h/apply-for-aid/fafsa" },
        { label: "FAFSA FAQ", url: "/admissions" }
      ]
    },
    complianceLinks: [
      { label: "Accreditations", url: "/about/accreditation" },
      { label: "Policies", url: "/about" }
    ],
    industryAssociations: [
      { name: "CompTIA", logo: "/images/associations/comptia.png" },
      { name: "Microsoft", logo: "/images/associations/microsoft.png" }
    ],
    contactInfo: {
      email: "info@ccdc.edu",
      phone: "(703) 206-0508"
    }
  }
];

// ===== FACULTY DATA =====

export const faculty: Faculty[] = [
  {
    id: "culinary-arts-instructor",
    name: "Open Instructor",
    title: "Instructor",
    department: "Culinary Arts",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&h=300&fit=crop&crop=face",
    bio: "Instructors at Columbia College's Culinary Arts program are not only culinary school graduates, but have also spent a significant portion of their professional careers in the culinary industry. They bring real-world experience to the classroom.",
    professionalExperience: "Our instructors have worked in restaurants, hotels, catering companies, cruise ships, and other food service establishments. They have experience in menu planning, food preparation, kitchen management, and customer service.",
    education: ["Culinary arts degree or equivalent", "ServSafe certification", "At least 5 years of industry experience"],
    specializations: ["Menu Development", "Kitchen Management", "Food Safety", "Baking & Pastry"],
    isOpenPosition: true
  },
  {
    id: "dental-lab-instructor",
    name: "Open Instructor",
    title: "Instructor",
    department: "Dental Laboratory Technology",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
    bio: "Instructors at Columbia College's Dental Laboratory Technology program have extensive experience in the dental lab industry. They are skilled in the latest CAD/CAM technology and traditional dental lab techniques.",
    standardSessions: "The instructor teaches the standard 6 sessions of the dental laboratory technology program, covering crown and bridge, dentures, orthodontics, and CAD/CAM technology.",
    professionalExperience: "Our instructors have worked in commercial dental laboratories, private practices, and dental schools. They have experience in all aspects of dental prosthetics fabrication.",
    specializations: ["Crown & Bridge", "Complete Dentures", "Partial Dentures", "CAD/CAM Technology", "Orthodontics"],
    isOpenPosition: true
  },
  {
    id: "massage-therapy-instructor",
    name: "Open Instructor",
    title: "Instructor",
    department: "Massage Therapy",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop&crop=face",
    bio: "Instructors at Columbia College's Massage Therapy program bring a strong combination of clinical knowledge, hands-on experience, and a passion for teaching. They are licensed massage therapists with years of practice in various modalities.",
    professionalExperience: "Our instructors have backgrounds in spa settings, chiropractic offices, sports medicine clinics, and private practice. They are experienced in Swedish massage, deep tissue, sports massage, and other modalities.",
    specializations: ["Swedish Massage", "Deep Tissue", "Sports Massage", "Reflexology", "Anatomy & Physiology"],
    isOpenPosition: true
  },
  {
    id: "cosmetology-instructor",
    name: "Open Instructor",
    title: "Instructor",
    department: "Cosmetology",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    bio: "Instructors at Columbia College's Cosmetology program are passionate about beauty and are dedicated to helping students succeed in the industry. They are licensed cosmetologists with years of salon experience.",
    professionalExperience: "Our instructors have worked in high-end salons, spas, and as platform artists for major beauty brands. They stay current with the latest trends in hair styling, coloring, and beauty treatments.",
    specializations: ["Hair Cutting & Styling", "Hair Coloring", "Esthetics", "Nail Technology", "Makeup Artistry"],
    isOpenPosition: true
  },
  {
    id: "business-admin-instructor",
    name: "Open Instructor",
    title: "Instructor",
    department: "Business Administration",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
    bio: "The Business Administration faculty at Columbia College DC bring a combination of academic credentials and real-world business experience to prepare students for success in today's competitive marketplace.",
    industryExperience: "Our instructors have held management positions in various industries including finance, marketing, human resources, and entrepreneurship. They bring practical insights to complement theoretical knowledge.",
    education: ["Master's degree in Business Administration or related field", "Professional certifications (CPA, PHR, etc.)", "Minimum 5 years of industry experience"],
    specializations: ["Management", "Marketing", "Accounting", "Entrepreneurship", "Human Resources"],
    isOpenPosition: true
  },
  {
    id: "it-instructor",
    name: "Open Instructor",
    title: "Instructor",
    department: "Information Technology",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    bio: "The Information Technology instructors at Columbia College DC are IT professionals with hands-on experience in networking, cybersecurity, and systems administration. They hold industry certifications and stay current with emerging technologies.",
    professionalExperience: "Our IT instructors have worked as network administrators, cybersecurity analysts, systems engineers, and IT managers in corporate and government settings.",
    education: ["Bachelor's or Master's degree in IT or Computer Science", "Industry certifications (CompTIA, Cisco, AWS, etc.)"],
    specializations: ["Network Administration", "Cybersecurity", "Cloud Computing", "Systems Administration", "Help Desk Support"],
    isOpenPosition: true
  },
  {
    id: "ece-instructor",
    name: "Open Instructor",
    title: "Instructor",
    department: "Early Childhood Education",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=300&h=300&fit=crop&crop=face",
    bio: "Early Childhood Education faculty at Columbia College combine academic expertise with extensive classroom experience. They are passionate about preparing the next generation of early childhood educators.",
    professionalExperience: "Our instructors have worked as lead teachers, directors, and curriculum specialists in childcare centers, preschools, and Head Start programs. They bring practical experience to teacher preparation.",
    education: ["Master's degree in Early Childhood Education or related field", "State teaching certification", "CDA credential"],
    specializations: ["Child Development", "Curriculum Design", "Classroom Management", "Family Engagement", "Special Needs Education"],
    isOpenPosition: true
  },
  {
    id: "english-instructor",
    name: "Open Instructor",
    title: "Instructor",
    department: "Technical & Business English",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face",
    bio: "Columbia College DC's Technical and Business English instructors are highly qualified professionals with degrees in TESOL or Applied Linguistics and years of experience teaching adult learners in professional and academic settings.",
    professionalExperience: "Our instructors have taught English in corporate training programs, community colleges, and intensive English programs. They specialize in preparing students for workplace communication.",
    specializations: ["Business Writing", "Presentation Skills", "Professional Communication", "Technical Writing", "Workplace English"],
    isOpenPosition: true
  },
  {
    id: "esl-instructor",
    name: "Open Instructor",
    title: "Instructor",
    department: "English as Second Language (ESL)",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    bio: "Instructors in Columbia College's English as a Second Language (ESL) program are experienced teachers with backgrounds in TESOL, Applied Linguistics, or related fields. They are dedicated to helping international students succeed.",
    standardSessions: "ESL instructors teach across multiple levels from beginner to advanced, covering reading, writing, listening, and speaking skills.",
    professionalExperience: "Our ESL instructors have taught in intensive English programs, universities, and international schools. They understand the challenges of learning English as an additional language.",
    specializations: ["Grammar", "Pronunciation", "Academic Writing", "Conversation", "TOEFL Preparation"],
    isOpenPosition: true
  },
  {
    id: "vesl-instructor",
    name: "Open Instructor",
    title: "Instructor",
    department: "Vocational English as Second Language (VESL)",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    bio: "Instructors in Columbia College's Vocational English as Second Language (VESL) program combine English language instruction with career-focused content. They prepare students for specific vocational fields while building English proficiency.",
    professionalExperience: "VESL instructors have experience teaching workplace English and vocational skills. They understand the language needs of adult learners preparing for careers in hospitality, healthcare, business, and other fields.",
    specializations: ["Workplace English", "Industry-Specific Vocabulary", "Job Interview Skills", "Professional Communication", "Career Readiness"],
    isOpenPosition: true
  }
];

// ===== CAREER PATH OPTIONS =====

export const careerPathOptions = [
  "Healthcare",
  "Beauty / Personal Care",
  "Culinary",
  "Hospitality",
  "Business Administration",
  "Sales / Marketing",
  "Human Resources",
  "IT / Technical Support",
  "Education",
  "Customer Service",
  "Fashion"
];

export const studyTypeOptions = ["Associates Degree", "Certificate"];

export const onlineLearningOptions = ["100% Online", "Hybrid", "In-Person"];

// For backward compatibility with ProgramFilters
export const industries = careerPathOptions;

export const studyMonths = [
  "January 2026",
  "February 2026",
  "March 2026",
  "April 2026",
  "June 2026",
  "August 2026",
  "September 2026",
  "October 2026"
];
