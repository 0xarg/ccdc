import aig from '@/assets/gep_page/aig.png';
import amazon from '@/assets/gep_page/amazon.png';
import americanRedCross from '@/assets/gep_page/american-red-cross.png';
import arbor from '@/assets/gep_page/arbor.png';
import ascension from '@/assets/gep_page/ascension.png';
import adventist from '@/assets/gep_page/adventist.png';
import baran from '@/assets/gep_page/baran.png';
import caram from '@/assets/gep_page/caram.png';
import ccdc from '@/assets/gep_page/ccdc.png';
import citibank from '@/assets/gep_page/citibank.png';
import collection from '@/assets/gep_page/collection.png';
import computerMuseum from '@/assets/gep_page/computer_muesum.png';
import conrad from '@/assets/gep_page/conrad.png';
import courtyard from '@/assets/gep_page/courtyard.png';
import creative from '@/assets/gep_page/creative.png';
import crystal from '@/assets/gep_page/crystal.png';
import cvent from '@/assets/gep_page/cvent.png';
import dentopia from '@/assets/gep_page/dentopia.png';
import dia from '@/assets/gep_page/dia.png';
import elite from '@/assets/gep_page/elite.png';
import excel from '@/assets/gep_page/excel.png';
import four from '@/assets/gep_page/four.png';
import glovis from '@/assets/gep_page/glovis.png';
import grandBk from '@/assets/gep_page/grand_bk.png';
import grove from '@/assets/gep_page/grove.png';
import han from '@/assets/gep_page/han.png';
import heyKorean from '@/assets/gep_page/hey_korean.png';
import hilton from '@/assets/gep_page/hilton.png';
import hyatt from '@/assets/gep_page/hyatt.png';
import hyattPalace from '@/assets/gep_page/hyatt_palace.png';
import infinia from '@/assets/gep_page/infinia.png';
import inova from '@/assets/gep_page/inova.png';
import jdent from '@/assets/gep_page/jdent.png';
import johns from '@/assets/gep_page/johns.png';
import johnsNursing from '@/assets/gep_page/johns-nursing.png';
import kia from '@/assets/gep_page/kia.png';
import koreanAmericanChamber from '@/assets/gep_page/korean_american_chamber.png';
import labday from '@/assets/gep_page/labday.png';
import lof from '@/assets/gep_page/lof.png';
import maryland from '@/assets/gep_page/maryland.png';
import marylandMedical from '@/assets/gep_page/maryland-medical.png';
import marylandNursing from '@/assets/gep_page/maryland-nursing.png';
import massageEnvy from '@/assets/gep_page/massage_envy.png';
import medicalMuseum from '@/assets/gep_page/medical-museum.png';
import merchant from '@/assets/gep_page/merchant.png';
import mgm from '@/assets/gep_page/mgm.png';
import mobis from '@/assets/gep_page/mobis.png';
import nasa from '@/assets/gep_page/nasa.png';
import nih from '@/assets/gep_page/nih.png';
import nmd from '@/assets/gep_page/nmd.png';
import ntm from '@/assets/gep_page/ntm.png';
import nwMutual from '@/assets/gep_page/nw_mutual.png';
import park from '@/assets/gep_page/park.png';
import pbs from '@/assets/gep_page/pbs.png';
import protech from '@/assets/gep_page/protech.png';
import ritz from '@/assets/gep_page/ritz.png';
import ryu from '@/assets/gep_page/ryu.png';
import seohan from '@/assets/gep_page/seohan.png';
import sewon from '@/assets/gep_page/sewon.png';
import sheraton from '@/assets/gep_page/sheraton.png';
import sjs from '@/assets/gep_page/sjs.png';
import star from '@/assets/gep_page/star.png';
import stcube from '@/assets/gep_page/stcube.png';
import stone from '@/assets/gep_page/stone.png';
import systems from '@/assets/gep_page/systems.png';
import top from '@/assets/gep_page/top.png';
import ud from '@/assets/gep_page/ud.png';
import ums from '@/assets/gep_page/ums.png';
import union from '@/assets/gep_page/union.png';
import voa from '@/assets/gep_page/voa.png';
import webasto from '@/assets/gep_page/webasto.png';
import western from '@/assets/gep_page/western.png';
import westin from '@/assets/gep_page/westin.png';
import whispers from '@/assets/gep_page/whispers.png';
import wktv from '@/assets/gep_page/wktv.png';

export type SectionType = 'list' | 'grid' | 'phases' | 'logos' | 'note' | 'text';

export interface ContentSection {
  type: SectionType;
  heading?: string;
  icon?: 'check' | 'briefcase' | 'clock' | 'star' | 'award' | 'globe';
  items?: string[];
  text?: string;
  phases?: { label: string; title: string; description: string }[];
  logos?: { src: string; alt: string }[];
  variant?: 'default' | 'highlight' | 'accent';
}

export interface GlobalProgram {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  duration?: string;
  badge?: string;
  sections: ContentSection[];
}

const normalizeForMatch = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const tokenize = (value: string) => normalizeForMatch(value).split(' ').filter(Boolean);

const logoCatalog: { key: string; src: string }[] = [
  { key: 'aig financial', src: aig.src },
  { key: 'amazon headquarters', src: amazon.src },
  { key: 'american red cross national headquarters', src: americanRedCross.src },
  { key: 'arbor terrace of herndon senior living', src: arbor.src },
  { key: 'ascension saint agnes hospital', src: ascension.src },
  { key: 'adventist healthcare medical center', src: adventist.src },
  { key: 'baran dental lab', src: baran.src },
  { key: 'garam corp', src: caram.src },
  { key: 'columbia college', src: ccdc.src },
  { key: 'citibank', src: citibank.src },
  { key: 'viv collection inc ca', src: collection.src },
  { key: 'system source computer museum', src: computerMuseum.src },
  { key: 'conrad washington dc', src: conrad.src },
  { key: 'courtyard marriot va', src: courtyard.src },
  { key: 'creative salon and spa', src: creative.src },
  { key: 'crystal dental design', src: crystal.src },
  { key: 'cvent headquarter', src: cvent.src },
  { key: 'dentopia dental lab', src: dentopia.src },
  { key: 'defense intelligence agency museum', src: dia.src },
  { key: 'elite dental lab', src: elite.src },
  { key: 'excel dental lab', src: excel.src },
  { key: 'four seasons hotel washington dc', src: four.src },
  { key: 'glovis cc cec operation', src: glovis.src },
  { key: 'grand bk corp', src: grandBk.src },
  { key: 'grove services inc', src: grove.src },
  { key: 'han and associates pllc', src: han.src },
  { key: 'hey korean new york', src: heyKorean.src },
  { key: 'hilton worldwide corporate headquarters', src: hilton.src },
  { key: 'hyatt house va', src: hyatt.src },
  { key: 'hyatt place', src: hyattPalace.src },
  { key: 'infinia dental lab', src: infinia.src },
  { key: 'inova fairfax hospital', src: inova.src },
  { key: 'j dent', src: jdent.src },
  { key: 'johns hopkins hospital', src: johns.src },
  { key: 'johns hopkins university school of nursing', src: johnsNursing.src },
  { key: 'kia motors manufacturing', src: kia.src },
  { key: 'korean chamber of commerce in usa', src: koreanAmericanChamber.src },
  { key: 'lmt lab day east dlt seminar', src: labday.src },
  { key: 'laon fashion corp ny', src: lof.src },
  { key: 'university of maryland school of dentistry', src: maryland.src },
  { key: 'university of maryland medical center', src: marylandMedical.src },
  { key: 'university of maryland school of nursing', src: marylandNursing.src },
  { key: 'massage envy', src: massageEnvy.src },
  { key: 'national museum of health and medicine', src: medicalMuseum.src },
  { key: 'merchant services inc', src: merchant.src },
  { key: 'national harbor mgm hotels and casino', src: mgm.src },
  { key: 'hyundai mobis', src: mobis.src },
  { key: 'nasa goddard space flight center', src: nasa.src },
  { key: 'national institutes of health nih', src: nih.src },
  { key: 'dr samuel d harris national museum of dentistry', src: nmd.src },
  { key: 'national cryptologic museum', src: ntm.src },
  { key: 'northwestern mutual', src: nwMutual.src },
  { key: 'park hyatt washington dc', src: park.src },
  { key: 'pbs', src: pbs.src },
  { key: 'protech dental studio', src: protech.src },
  { key: 'the ritz carlton', src: ritz.src },
  { key: 'ryu and ryu plc', src: ryu.src },
  { key: 'seohan auto', src: seohan.src },
  { key: 'sewon al', src: sewon.src },
  { key: 'sheraton md', src: sheraton.src },
  { key: '7 sjs hospitality llc', src: sjs.src },
  { key: 'star esthetic dental studio', src: star.src },
  { key: 'stcube pharmaceuticals inc', src: stcube.src },
  { key: 'stonesprings hospital center', src: stone.src },
  { key: 'jcs systems', src: systems.src },
  { key: 'top travel', src: top.src },
  { key: 'united dental group', src: ud.src },
  { key: 'united merchant services inc', src: ums.src },
  { key: 'union market', src: union.src },
  { key: 'voice of america', src: voa.src },
  { key: 'webasto dong hee', src: webasto.src },
  { key: 'western market', src: western.src },
  { key: 'westin fl', src: westin.src },
  { key: 'whispers fashion ny', src: whispers.src },
  { key: 'korean cable tv of washington wktv', src: wktv.src },
];

const getLogoByName = (name: string): string | undefined => {
  const nameNormalized = normalizeForMatch(name);
  const nameTokens = new Set(tokenize(name));
  let bestMatch: { score: number; src: string } | undefined;

  for (const entry of logoCatalog) {
    const keyNormalized = normalizeForMatch(entry.key);
    const keyTokens = tokenize(entry.key);

    if (
      nameNormalized === keyNormalized ||
      nameNormalized.includes(keyNormalized) ||
      keyNormalized.includes(nameNormalized)
    ) {
      return entry.src;
    }

    let overlapCount = 0;
    for (const token of keyTokens) {
      if (nameTokens.has(token)) overlapCount += 1;
    }

    if (!bestMatch || overlapCount > bestMatch.score) {
      bestMatch = { score: overlapCount, src: entry.src };
    }
  }

  return bestMatch && bestMatch.score > 0 ? bestMatch.src : undefined;
};

const makeLogos = (names: string[]): { src: string; alt: string }[] =>
  names
    .map((name) => {
      const src = getLogoByName(name);
      return src ? { src, alt: name } : null;
    })
    .filter((item): item is { src: string; alt: string } => Boolean(item));

const studentInternTrainingIndustries = {
  automotiveEngineering: [
    'Garam Corp.',
    'Glovis CC&CEC Operation',
    'Hyundai Mobis affiliates',
    'JCS Systems',
    'Kia Motors Manufacturing',
    'SeoHan Auto',
    'Webasto Dong Hee',
  ],
  bioTechnology: ['STCube Pharmaceuticals, Inc.'],
  businessMarketingAccounting: [
    'AIG Financial',
    'CitiBank',
    'Columbia College',
    'Grand BK Corp.',
    'Grove Services Inc.',
    'Hey Korean New York',
    'Huh CPA',
    'Korean Chamber of Commerce in USA',
    'Northwestern Mutual Logo',
  ],
  cosmetologyWellness: ['Creative Salon & Spa', 'Massage Envy'],
  dentalLabAndHygiene: [
    'Baran Dental Lab',
    'Crystal Dental Design',
    'Dentopia Dental Lab',
    'Elite Dental Lab',
    'Excel Dental Lab',
    'Infinia Dental Lab',
    'J-Dent',
    'Protech Dental Studio',
    'Star Esthetic Dental Studio',
    'United Dental Group',
  ],
  fashionDesign: ['Laon Fashion Corp NY', 'VIV Collection INC. CA', 'Whispers Fashion NY'],
  hospitalityBrands: ['The Ritz-Carlton, Pentagon City'],
  hotelManagementTourism: [
    '7 SJS Hospitality LLC',
    'Courtyard Marriot VA',
    'Hyatt House VA',
    'Hyatt Place',
    'Sheraton MD',
    'The Ritz-Carlton',
    'Top Travel',
    'Tysons Corner Suites',
    'Westin FL',
  ],
  itAndComputerScience: [
    'Continental Solution',
    'Hey Korean New York',
    'Hyundai Mobis',
    'JCS Systems',
    'Joon LLC A Space Between Lines',
    'Merchant Services Inc.',
    'United Merchant Services Inc.',
    'Sewon AL',
  ],
  law: ['Han and Associates, PLLC', 'Ryu & Ryu, PLC.'],
  media: ['Korean Cable TV of Washington (WKTV)', 'PBS', 'Voice of America'],
};

const professionalTrainingIndustries = {
  dentalLabs: [
    'Dr. Samuel D. Harris National Museum of Dentistry',
    'INFINIA Dental Lab',
    'LMT Lab Day East: DLT Seminar',
    'PROTECH Dental Lab',
    'University of Maryland School of Dentistry',
  ],
  hospitalityBrands: [
    'Conrad Washington DC',
    'CVENT Headquarter',
    'Four Seasons Hotel Washington DC',
    'Hilton Worldwide Corporate Headquarters',
    'National Harbor MGM Hotels & Casino',
    'Park Hyatt, Washington DC',
    'The Ritz-Carlton, Pentagon City',
    'Union Market',
    'Western Market',
  ],
  informationTechnology: [
    'Amazon Headquarters',
    'Defense Intelligence Agency Museum',
    'NASA Goddard Space Flight Center',
    'National Cryptologic Museum',
    'System Source Computer Museum',
  ],
  healthAndNursing: [
    'Adventist HealthCare Medical Center',
    'American Red Cross – National Headquarters',
    'Arbor Terrace of Herndon Senior Living',
    'Ascension Saint Agnes Hospital',
    'Inova Fairfax Hospital',
    'Johns Hopkins Hospital',
    'Johns Hopkins University School of Nursing',
    'National Institutes of Health (NIH)',
    'National Museum of Health and Medicine',
    'StoneSprings Hospital Center',
    'University of Maryland Medical Center',
    'University of Maryland School of Nursing',
  ],
};

const associateDegreePrograms = [
  'Business Administration',
  'Information Technology',
  'arly Childhood Education',
  'Technical and Business English',
  'Dental Laboratory Technology',
  'Culinary Arts',
];

export const globalPrograms: GlobalProgram[] = [
  {
    id: 'j1-professor',
    title: 'J-1 Exchange Visitor (Professor)',
    description:
      'The J-1 Professor program allows international scholars to come to the United States to teach, lecture, observe, or consult at accredited academic institutions or similar organizations.',
    duration: 'Up to five years',
    badge: 'Professor/Research Scholar',
    sections: [
      {
        type: 'list',
        heading: 'Program Highlights',
        icon: 'star',
        items: [
          'DS-2019 sponsorship and visa support',
          'Cultural and professional orientation upon arrival',
          'Teaching and academic engagement opportunities at U.S. universities and institutions',
          'Opportunities to collaborate, lecture, or consult with U.S. faculty and academic departments',
          'Ongoing academic and cultural exchange opportunities',
          'Eligibility for dependents/spouse under J-2 visa',
        ],
      },
      {
        type: 'text',
        text: 'Professors engage in academic exchange by teaching, lecturing, observing, or consulting at U.S. universities, colleges, libraries, museums, or research centers.',
      },
      {
        type: 'text',
        text: 'The program provides sustained opportunities for academic engagement, with placements lasting up to five years under the Professor/Research Scholar category.',
      },
      {
        type: 'text',
        text: 'Applicants apply through Columbia College, which supports the preparation of teaching goals, course outlines, and academic plans, and assists with securing appropriate U.S. host institutions.',
      },
      {
        type: 'text',
        text: 'Once placed, professors may teach courses, offer guest lectures, collaborate on academic projects, consult within their fields of expertise, and participate in departmental activities.',
      },
      {
        type: 'text',
        text: 'Columbia College provides orientation and ongoing support to ensure smooth adjustment to U.S. academic life and integration into local cultural environments.',
      },
      {
        type: 'text',
        text: 'This category promotes international academic collaboration, enriches U.S. classrooms, and strengthens institutional partnerships through cross-cultural teaching and scholarly engagement.',
      },
      { type: 'note', text: 'HOW TO APPLY' },
      {
        type: 'list',
        heading: '✅ Eligibility Requirements',
        icon: 'check',
        variant: 'highlight',
        items: ['Professors or experienced instructors from accredited universities, colleges, or academic institutions outside the U.S.'],
      },
      {
        type: 'list',
        heading: '📋 Application Materials',
        icon: 'briefcase',
        variant: 'accent',
        items: [
          'Application form',
          'Copy of valid passport',
          'Copy of college/university transcript/diploma',
          'Financial statement (minimum $20,000/year)',
          'English language proficiency verified by Columbia College (through interview)',
          'Curriculum vitae and cover letter',
          'Teaching plan or proposed lecture topics (Columbia College would assist)',
        ],
      },
      { type: 'note', text: 'HOW TO APPLY' },
    ],
  },
  {
    id: 'j1-research-scholar',
    title: 'J-1 Exchange Visitor (Research Scholar)',
    description:
      'The J-1 Research Scholar program allows international researchers to come to the United States to conduct research, observe, or consult on academic or scientific projects at accredited institutions or similar organizations.',
    duration: 'Up to five years',
    badge: 'Research Track',
    sections: [
      {
        type: 'list',
        heading: 'Program Highlights',
        icon: 'star',
        items: [
          'DS-2019 sponsorship and visa support',
          'Cultural and professional orientation upon arrival',
          'Research opportunities with U.S. universities, museums, and institutions',
          'Ongoing academic and cultural exchange opportunities',
          'Eligibility for dependents/spouse under J-2 visa',
        ],
      },
      {
        type: 'text',
        text: 'Scholars collaborate with U.S. peers through research, or consultation and are hosted by universities, libraries, museums, or research centers.',
      },
      {
        type: 'text',
        text: 'The program offers extended opportunities for academic engagement, with placements lasting up to five years.',
      },
      {
        type: 'text',
        text: 'Applicants apply through Columbia College, which assists with refining research proposals and securing appropriate U.S. host institutions.',
      },
      {
        type: 'text',
        text: 'Once placed, scholars may conduct research, publish with U.S. colleagues, lecture, and consult in their areas of expertise.',
      },
      {
        type: 'text',
        text: 'Columbia College provides orientation and ongoing support to ensure smooth adjustment to U.S. academic and cultural life.',
      },
      {
        type: 'text',
        text: 'This category fosters international academic collaboration, strengthens institutional partnerships, and contributes to scholarly advancement across borders.',
      },
      { type: 'note', text: 'HOW TO APPLY' },
      {
        type: 'list',
        heading: '✅ Eligibility Requirements',
        icon: 'check',
        variant: 'highlight',
        items: ['Professors, researchers, or postdoctoral fellows from universities or research institutions outside the U.S.'],
      },
      {
        type: 'list',
        heading: '📋 Application Materials',
        icon: 'briefcase',
        variant: 'accent',
        items: [
          'Application form',
          'Copy of valid passport',
          'Copy of college/university transcript/diploma',
          'Financial statement (minimum $20,000/year)',
          'English language proficiency verified by Columbia College (through interview)',
          'Curriculum vitae and cover letter',
          'Research proposal (Columbia College would assist)',
        ],
      },
      { type: 'note', text: 'HOW TO APPLY' },
    ],
  },
  {
    id: 'j1-student-intern',
    title: 'J-1 Exchange Visitor (Student Intern)',
    description:
      'The J-1 Intern program allows international students and recent graduates to participate in structured internships in the United States.',
    duration: 'Up to 12 months',
    badge: 'Internship',
    sections: [
      {
        type: 'list',
        heading: 'Program Highlights',
        icon: 'star',
        items: [
          'DS-2019 sponsorship and visa support',
          'Cultural and professional orientation upon arrival',
          'Internship/host company placement and supervision',
          'Practical training aligned with participants’ academic field',
          'Ongoing academic and cultural exchange opportunities',
        ],
      },
      {
        type: 'text',
        text: 'Internships are aligned with participants’ academic fields and provide practical training to support future careers.',
      },
      {
        type: 'text',
        text: 'The program provides structured, supervised training in academic fields for up to 12 months.',
      },
      {
        type: 'text',
        text: 'Applicants apply through Columbia College, which assists with preparing resumes/CVs and works with U.S. host companies to secure suitable placements.',
      },
      {
        type: 'text',
        text: 'Each internship is designed to complement academic backgrounds while providing practical experience in professional environments.',
      },
      {
        type: 'text',
        text: 'Columbia College supplements training with orientations and cultural activities to help interns adapt to U.S. workplace culture and society.',
      },
      {
        type: 'text',
        text: 'The program equips participants with career-ready skills, international work experience, and enhanced cultural awareness, giving them a competitive edge in their future careers.',
      },
      { type: 'note', text: 'HOW TO APPLY' },
      { type: 'text', text: 'Academic Studies at Other Accredited U.S. Institutions' },
      { type: 'list', heading: 'Automotive Engineering', icon: 'briefcase', items: studentInternTrainingIndustries.automotiveEngineering },
      { type: 'logos', heading: 'Automotive Engineering Logos', logos: makeLogos(studentInternTrainingIndustries.automotiveEngineering) },
      { type: 'list', heading: 'Bio-Technology', icon: 'briefcase', items: studentInternTrainingIndustries.bioTechnology },
      { type: 'logos', heading: 'Bio-Technology Logos', logos: makeLogos(studentInternTrainingIndustries.bioTechnology) },
      { type: 'list', heading: 'Business, Marketing, Accounting', icon: 'briefcase', items: studentInternTrainingIndustries.businessMarketingAccounting },
      { type: 'logos', heading: 'Business, Marketing, Accounting Logos', logos: makeLogos(studentInternTrainingIndustries.businessMarketingAccounting) },
      { type: 'list', heading: 'Cosmetology & Wellness', icon: 'briefcase', items: studentInternTrainingIndustries.cosmetologyWellness },
      { type: 'logos', heading: 'Cosmetology & Wellness Logos', logos: makeLogos(studentInternTrainingIndustries.cosmetologyWellness) },
      { type: 'list', heading: 'Dental Lab Technology & Dental Hygiene', icon: 'briefcase', items: studentInternTrainingIndustries.dentalLabAndHygiene },
      { type: 'logos', heading: 'Dental Lab Technology & Dental Hygiene Logos', logos: makeLogos(studentInternTrainingIndustries.dentalLabAndHygiene) },
      { type: 'list', heading: 'Fashion Design', icon: 'briefcase', items: studentInternTrainingIndustries.fashionDesign },
      { type: 'logos', heading: 'Fashion Design Logos', logos: makeLogos(studentInternTrainingIndustries.fashionDesign) },
      { type: 'list', heading: 'Hospitality Brands & Organizations', icon: 'briefcase', items: studentInternTrainingIndustries.hospitalityBrands },
      { type: 'logos', heading: 'Hospitality Brands & Organizations Logos', logos: makeLogos(studentInternTrainingIndustries.hospitalityBrands) },
      { type: 'list', heading: 'Hotel Management, Tourism', icon: 'briefcase', items: studentInternTrainingIndustries.hotelManagementTourism },
      { type: 'logos', heading: 'Hotel Management, Tourism Logos', logos: makeLogos(studentInternTrainingIndustries.hotelManagementTourism) },
      { type: 'list', heading: 'IT & Computer Science', icon: 'briefcase', items: studentInternTrainingIndustries.itAndComputerScience },
      { type: 'logos', heading: 'IT & Computer Science Logos', logos: makeLogos(studentInternTrainingIndustries.itAndComputerScience) },
      { type: 'list', heading: 'Law', icon: 'briefcase', items: studentInternTrainingIndustries.law },
      { type: 'logos', heading: 'Law Logos', logos: makeLogos(studentInternTrainingIndustries.law) },
      { type: 'list', heading: 'Media', icon: 'briefcase', items: studentInternTrainingIndustries.media },
      { type: 'logos', heading: 'Media Logos', logos: makeLogos(studentInternTrainingIndustries.media) },
      {
        type: 'list',
        heading: '✅ Eligibility Requirements',
        icon: 'check',
        variant: 'highlight',
        items: ['Current undergraduate or graduate students enrolled outside the U.S., or recent graduates (within 12 months).'],
      },
      {
        type: 'list',
        heading: '📋 Application Materials',
        icon: 'briefcase',
        variant: 'accent',
        items: [
          'Application form',
          'Copy of valid passport',
          'Proof of enrollment at a university outside the U.S. or status as a recent graduate',
          'Financial statement (minimum $20,000/year)',
          'English language proficiency verified by Columbia College (through interview)',
          'Resume or Curriculum Vitae (Columbia College would assist)',
        ],
      },
      { type: 'note', text: 'HOW TO APPLY' },
    ],
  },
  {
    id: 'j1-student-associate',
    title: 'J-1 Exchange Visitor (Student Associate)',
    description:
      'The J-1 Student Associate program allows international students to engage in full-time academic study in the United States while continuing their degree at their home institution.',
    duration: 'Up to 24 months',
    badge: 'Academic Study',
    sections: [
      {
        type: 'list',
        heading: 'Program Highlights',
        icon: 'star',
        items: [
          'DS-2019 sponsorship and visa support',
          'Cultural and professional orientation upon arrival',
          'Opportunities to engage in cultural activities and professional development that broaden perspectives and enhance career readiness',
          'Opportunities to earn U.S. academic credits while studying abroad',
          'Ongoing academic and cultural exchange experiences',
        ],
      },
      {
        type: 'text',
        text: 'The program offers flexibility to take courses across diverse academic disciplines and institutions, tailored to each student’s study plan and host arrangements.',
      },
      {
        type: 'text',
        text: 'Participants may earn U.S. academic credits, transfer them to their home universities, and complement coursework with career-related training.',
      },
      {
        type: 'text',
        text: 'The program is designed for both academic advancement and exposure to U.S. educational and cultural environments, with a stay of up to 24 months.',
      },
      { type: 'note', text: '📚 Courses Offered' },
      { type: 'list', heading: '🎓 Associate Degree Programs', icon: 'award', items: associateDegreePrograms },
      { type: 'note', text: 'HOW TO APPLY' },
      { type: 'text', text: 'Academic Studies at Other Accredited U.S. Institutions' },
      { type: 'list', heading: 'Automotive Engineering', icon: 'briefcase', items: studentInternTrainingIndustries.automotiveEngineering },
      { type: 'logos', heading: 'Automotive Engineering Logos', logos: makeLogos(studentInternTrainingIndustries.automotiveEngineering) },
      { type: 'list', heading: 'Bio-Technology', icon: 'briefcase', items: studentInternTrainingIndustries.bioTechnology },
      { type: 'logos', heading: 'Bio-Technology Logos', logos: makeLogos(studentInternTrainingIndustries.bioTechnology) },
      { type: 'list', heading: 'Business, Marketing, Accounting', icon: 'briefcase', items: studentInternTrainingIndustries.businessMarketingAccounting },
      { type: 'logos', heading: 'Business, Marketing, Accounting Logos', logos: makeLogos(studentInternTrainingIndustries.businessMarketingAccounting) },
      { type: 'list', heading: 'Cosmetology & Wellness', icon: 'briefcase', items: studentInternTrainingIndustries.cosmetologyWellness },
      { type: 'logos', heading: 'Cosmetology & Wellness Logos', logos: makeLogos(studentInternTrainingIndustries.cosmetologyWellness) },
      { type: 'list', heading: 'Dental Lab Technology & Dental Hygiene', icon: 'briefcase', items: studentInternTrainingIndustries.dentalLabAndHygiene },
      { type: 'logos', heading: 'Dental Lab Technology & Dental Hygiene Logos', logos: makeLogos(studentInternTrainingIndustries.dentalLabAndHygiene) },
      { type: 'list', heading: 'Fashion Design', icon: 'briefcase', items: studentInternTrainingIndustries.fashionDesign },
      { type: 'logos', heading: 'Fashion Design Logos', logos: makeLogos(studentInternTrainingIndustries.fashionDesign) },
      { type: 'list', heading: 'Hospitality Brands & Organizations', icon: 'briefcase', items: studentInternTrainingIndustries.hospitalityBrands },
      { type: 'logos', heading: 'Hospitality Brands & Organizations Logos', logos: makeLogos(studentInternTrainingIndustries.hospitalityBrands) },
      { type: 'list', heading: 'Hotel Management, Tourism', icon: 'briefcase', items: studentInternTrainingIndustries.hotelManagementTourism },
      { type: 'logos', heading: 'Hotel Management, Tourism Logos', logos: makeLogos(studentInternTrainingIndustries.hotelManagementTourism) },
      { type: 'list', heading: 'IT & Computer Science', icon: 'briefcase', items: studentInternTrainingIndustries.itAndComputerScience },
      { type: 'logos', heading: 'IT & Computer Science Logos', logos: makeLogos(studentInternTrainingIndustries.itAndComputerScience) },
      { type: 'list', heading: 'Law', icon: 'briefcase', items: studentInternTrainingIndustries.law },
      { type: 'logos', heading: 'Law Logos', logos: makeLogos(studentInternTrainingIndustries.law) },
      { type: 'list', heading: 'Media', icon: 'briefcase', items: studentInternTrainingIndustries.media },
      { type: 'logos', heading: 'Media Logos', logos: makeLogos(studentInternTrainingIndustries.media) },
      {
        type: 'list',
        heading: '✅ Eligibility Requirements',
        icon: 'check',
        variant: 'highlight',
        items: [
          'Undergraduate or graduate students enrolled full-time in a recognized institution outside the U.S.',
          'Must be enrolled full-time at a recognized institution in home country',
        ],
      },
      {
        type: 'list',
        heading: '📋 Application Materials',
        icon: 'briefcase',
        variant: 'accent',
        items: [
          'Application form',
          'Copy of valid passport',
          'Copy of high school or university transcript/diploma',
          'Financial statement (minimum $20,000/year)',
          'English language proficiency verified by Columbia College (through interview)',
        ],
      },
      { type: 'note', text: 'HOW TO APPLY' },
    ],
  },
  {
    id: 'professional-training-program',
    title: 'Professional Training Program',
    description:
      'The Professional Training Program allows international participants to engage in short-term academic, professional, and cultural training experiences in the United States.',
    duration: 'Two-week schedule',
    badge: 'Short-Term',
    sections: [
      {
        type: 'list',
        heading: 'Program Highlights',
        icon: 'star',
        items: [
          'No J-1 visa required: participants may enter the U.S. through ESTA under the Visa Waiver Program',
          'Cultural and professional orientation upon arrival',
          'Major-specific seminars, institutional visits, and networking opportunities',
          'Academic, professional, and cultural experiences throughout Washington, D.C., Virginia, and Maryland',
          'Exposure to U.S. culture, history, and professional environments through guided field trips and expert-led sessions',
        ],
      },
      {
        type: 'text',
        text: 'Participants engage in short-term academic and cultural training designed to provide meaningful exposure to U.S. institutions, professional environments, and major-specific learning experiences.',
      },
      {
        type: 'text',
        text: 'The program offers a two-week schedule of seminars, expert lectures, facility tours, and guided visits to leading universities, organizations, and cultural landmarks across Washington, D.C., Virginia, and Maryland.',
      },
      {
        type: 'text',
        text: 'During the program, participants attend lectures, engage in Q&A sessions, observe real-world operations in their fields, and participate in cultural and historical excursions throughout the Washington metropolitan area.',
      },
      {
        type: 'text',
        text: 'Columbia College provides orientation, administrative support, and continuous guidance to ensure participants benefit academically, professionally, and culturally during their stay in the U.S.',
      },
      {
        type: 'text',
        text: 'The program broadens global perspectives, strengthens professional competencies, and enhances cross-cultural understanding through concentrated academic exposure and immersive experiences in the nation’s capital.',
      },
      { type: 'list', heading: 'Dental Labs and Organizations', icon: 'briefcase', items: professionalTrainingIndustries.dentalLabs },
      { type: 'logos', heading: 'Dental Labs and Organizations Logos', logos: makeLogos(professionalTrainingIndustries.dentalLabs) },
      { type: 'list', heading: 'Hospitality Brands & Organizations', icon: 'briefcase', items: professionalTrainingIndustries.hospitalityBrands },
      { type: 'logos', heading: 'Hospitality Brands & Organizations Logos', logos: makeLogos(professionalTrainingIndustries.hospitalityBrands) },
      { type: 'list', heading: 'Information Technology Companies and Organizations', icon: 'briefcase', items: professionalTrainingIndustries.informationTechnology },
      { type: 'logos', heading: 'Information Technology Companies and Organizations Logos', logos: makeLogos(professionalTrainingIndustries.informationTechnology) },
      { type: 'list', heading: 'Organizations Related to Health and Nursing', icon: 'briefcase', items: professionalTrainingIndustries.healthAndNursing },
      { type: 'logos', heading: 'Organizations Related to Health and Nursing Logos', logos: makeLogos(professionalTrainingIndustries.healthAndNursing) },
      {
        type: 'list',
        heading: '✅ Eligibility Requirements',
        icon: 'check',
        variant: 'highlight',
        items: [
          'Student groups arranged through partner universities, educational agencies, or group organizers (minimum group size: 10 participants).',
          'Minor participants (under age 18) must be accompanied by a parent, guardian, or designated chaperone throughout the program.',
          'Note: Participation and application are coordinated through partner universities, educational agencies, or the group’s organizing representative.',
        ],
      },
    ],
  },
  {
    id: 'f1-1-1-1-program',
    title: '1+1+1 Program: Online + On-Campus + OPT',
    description:
      'The F-1 1+1+1 Program at Columbia College offers international students a structured pathway beginning with online learning in their home country, followed by degree coursework on campus, and concluding with career experiences in the United States.',
    duration: '1 year + 1 year + 1 year',
    badge: 'F-1 Pathway',
    sections: [
      {
        type: 'list',
        heading: 'Program Highlights',
        icon: 'star',
        items: [
          'F-1 visa sponsorship (I-20 issuance)',
          'Free ESL classes (up to 6 months if needed)',
          'Scholarships up to 30% of first-year tuition',
          'Flexible admissions (every 5 weeks)',
          'Optional Practical Training (OPT) opportunity',
          'Transfer possibility to universities',
        ],
      },
      {
        type: 'text',
        text: 'Students complete one year of online classes at home, one year of in-person study toward a degree, and one year of Optional Practical Training (OPT) employment, with the option to transfer to a four-year university.',
      },
      {
        type: 'text',
        text: 'The program helps participants strengthen language skills, earn a U.S. credential, and gain practical work experience in their chosen field.',
      },
      {
        type: 'text',
        text: 'In the first year, students complete online courses from their home country, lowering costs while preparing for study abroad.',
      },
      {
        type: 'text',
        text: 'The second year consists of in-person study at Columbia College in the chosen program.',
      },
      {
        type: 'text',
        text: 'After earning their degree, students are eligible for one year of OPT, gaining valuable work experience directly related to their studies.',
      },
      {
        type: 'text',
        text: 'Columbia College also supports students who wish to transfer to a four-year university, providing opportunities to continue education and pursue additional OPT after graduation.',
      },
      {
        type: 'text',
        text: 'This three-part structure ensures that participants graduate with strong English proficiency, a U.S. credential, and practical international experience.',
      },
      { type: 'note', text: '📚 Courses Offered' },
      { type: 'list', heading: '🎓 Associate Degree Programs', icon: 'award', items: associateDegreePrograms },
      { type: 'note', text: 'HOW TO APPLY' },
      {
        type: 'list',
        heading: '✅ Eligibility Requirements',
        icon: 'check',
        variant: 'highlight',
        items: ['High school graduates or expected graduates from outside the U.S.'],
      },
      {
        type: 'list',
        heading: '📋 Application Materials',
        icon: 'briefcase',
        variant: 'accent',
        items: [
          'International Application Form',
          'Copy of valid passport',
          'Copy of high school transcript/diploma',
          'Financial statement (minimum $20,000/year)',
          'Enrollment Agreement',
          'I-20 request form',
          'Enrollment Acknowledgement',
        ],
      },
      { type: 'note', text: 'HOW TO APPLY' },
    ],
  },
  {
    id: 'au-pair-educational-requirement',
    title: 'Educational Requirement programs for Au Pair',
    description:
      'The Educational Requirement programs for Au Pair at Columbia College allows au pairs to take accredited VESL and academic courses to meet education requirements while gaining valuable language and cultural skills in the United States.',
    badge: 'J-1 Au Pair',
    sections: [
      {
        type: 'list',
        heading: 'Program Highlights',
        icon: 'star',
        items: [
          'Accredited coursework that satisfies the U.S. Department of State au pair education requirement',
          'Flexible class schedules to fit personal and childcare responsibilities',
          'Affordable tuition rates aligned with the au pair education stipend',
          'Convenient location near Washington, D.C.',
          'Opportunities to study alongside domestic and international students',
        ],
      },
      {
        type: 'text',
        text: 'Au pairs are required to earn at least six semester hours (or equivalent) during their program, and Columbia College offers convenient, affordable options in the Washington, D.C. area.',
      },
      {
        type: 'text',
        text: 'The program is tailored to support au pairs in fulfilling their mandatory academic credits while balancing childcare responsibilities.',
      },
      {
        type: 'text',
        text: 'Tuition is structured to align with the education stipend typically provided by host families, ensuring affordability and accessibility.',
      },
      {
        type: 'text',
        text: 'By enrolling at Columbia College, au pairs not only meet program requirements but also expand their academic skills, explore new subjects, and learn within a diverse international student community.',
      },
      { type: 'note', text: '📚 Courses Offered' },
      { type: 'list', heading: '🏅 Certificate Program', icon: 'award', items: ['Vocational English program'] },
      { type: 'list', heading: '🎓 Associate Degree Programs', icon: 'award', items: associateDegreePrograms },
      { type: 'note', text: 'HOW TO APPLY' },
      {
        type: 'list',
        heading: '✅ Eligibility Requirements',
        icon: 'check',
        variant: 'highlight',
        items: ['Current J-1 Au Pairs residing in the U.S. who need to complete the required educational requirement.'],
      },
      {
        type: 'list',
        heading: '📋 Application Materials',
        icon: 'briefcase',
        variant: 'accent',
        items: [
          'Domestic Application Form',
          'Copy of valid passport & J-1 Visa',
          'Copy of high school diploma or equivalent',
          'Copy of DS-2019',
          'Enrollment Agreement',
        ],
      },
      { type: 'note', text: 'HOW TO APPLY' },
    ],
  },
];
