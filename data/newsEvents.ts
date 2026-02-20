// CMS-ready data structure for News & Events
// Each item can be updated via CMS integration

export type NewsEventCategory = 
  | "news"
  | "event"
  | "announcement"
  | "deadline"
  | "graduation"
  | "career";

export interface NewsEvent {
  id: string;
  slug: string;
  title: string;
  date: string; // ISO format: YYYY-MM-DD
  endDate?: string;
  category: NewsEventCategory;
  image: string;
  excerpt: string;
  fullContent: string;
  location?: string;
  time?: string;
  author?: string;
  link?: string;
  featured?: boolean;
}

export interface HomeNewsEventItem {
  id: string;
  date: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

export const newsEvents: NewsEvent[] = [
  {
    id: "1",
    slug: "spring-career-fair-2026",
    title: "Spring Career Fair 2026",
    date: "2026-03-27",
    endDate: "2026-03-29",
    category: "career",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=500&fit=crop",
    excerpt: "Connect with top employers from across the DMV region at our annual Spring Career Fair. Over 50 companies will be recruiting for internships and full-time positions.",
    fullContent: `Columbia College DC's Spring Career Fair 2026 is one of the most anticipated events of the year for students and alumni alike. This three-day event brings together over 50 leading employers from the Washington DC Metropolitan area and beyond.

Whether you are a current student looking for internships, or an alumnus seeking new career opportunities, this is your chance to make meaningful connections with hiring managers and recruiters.

**What to Expect:**
- Networking opportunities with representatives from government agencies, private sector companies, and non-profits
- Resume review stations staffed by our Career Services team
- Interview preparation workshops on Day 1
- On-site interviews for select positions

**Participating Companies Include:**
- Lockheed Martin
- Booz Allen Hamilton
- Deloitte
- Georgetown University Hospital
- DC Government Agencies
- And many more!

**How to Prepare:**
Bring multiple copies of your resume, dress professionally, and research the companies you are most interested in beforehand. Our Career Services team will be available throughout the fair to provide guidance.

Registration is free for all current students and alumni. Walk-ins are welcome, but pre-registration is encouraged to receive your personalized employer match list in advance.`,
    location: "Main Campus - Student Center",
    time: "10:00 AM – 4:00 PM",
    author: "Career Services Office",
    featured: true,
  },
  {
    id: "2",
    slug: "graduation-ceremony-summer-2026",
    title: "Graduation Ceremony – Summer 2026",
    date: "2026-06-19",
    endDate: "2026-06-20",
    category: "graduation",
    // this image is giving 404
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=500&fit=crop",
    excerpt: "Join us in celebrating the academic achievements of Columbia College DC's graduating class of Summer 2026. Family and friends are welcome.",
    fullContent: `We are proud to announce the Summer 2026 Graduation Ceremony for Columbia College DC. This milestone event celebrates the dedication and hard work of our graduating students.

**Ceremony Details:**
The ceremony will be held over two days to accommodate all graduating departments. Day 1 will feature Associates Degree graduates, while Day 2 will celebrate Certificate program completions.

**For Graduates:**
- Cap and gown pickup begins one week before the ceremony
- Arrive at least 90 minutes before your scheduled ceremony
- You may bring up to 4 guests per graduate
- Professional photography will be available

**For Guests:**
Seating is on a first-come, first-served basis for general admission. Reserved seating for guests with special needs is available upon request.

**Reception:**
A reception with light refreshments will follow each ceremony in the courtyard. This is a wonderful opportunity for families to celebrate with graduates and meet faculty.

We look forward to honoring our graduates and wish them all the best in their future endeavors.`,
    location: "Columbia Hall Auditorium",
    time: "10:00 AM",
    author: "Office of the Registrar",
    featured: true,
  },
  {
    id: "3",
    slug: "fafsa-deadline-fall-2026",
    title: "FAFSA® Deadline for 2026 Fall Session",
    date: "2026-09-11",
    category: "deadline",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop",
    excerpt: "Don't miss the Federal Student Aid (FAFSA®) deadline for the 2026 Fall B Session. Submit your application early to ensure timely processing.",
    fullContent: `The deadline to apply for Federal Student Aid (FAFSA®) for the 2026 Fall B Session is September 11, 2026. It is critical that all eligible students submit their FAFSA application before this date to ensure they receive the financial aid they qualify for.

**What is FAFSA?**
The Free Application for Federal Student Aid (FAFSA) is the application used to determine eligibility for federal financial aid, including grants, loans, and work-study programs.

**Steps to Complete FAFSA:**
1. Gather your documents (SSN, tax returns, bank statements)
2. Create your FSA ID at studentaid.gov
3. Complete the FAFSA form online
4. List Columbia College DC as a recipient (School Code: G25021)
5. Review your Student Aid Report (SAR)

**Important Notes:**
- Filing early increases your chances of receiving maximum aid
- You must reapply for FAFSA every academic year
- Some aid is awarded on a first-come, first-served basis

**Need Help?**
Our Financial Aid Office is available Monday through Friday, 9:00 AM – 5:00 PM. You can also schedule a one-on-one appointment with a financial aid counselor.

Contact us at financialaid@ccdc.edu or call (703) 206-0508 ext. 201.`,
    location: "Online / Financial Aid Office",
    time: "11:59 PM (Deadline)",
    author: "Financial Aid Office",
  },
  {
    id: "4",
    slug: "new-dental-lab-equipment-unveiled",
    title: "New State-of-the-Art Dental Lab Equipment Unveiled",
    date: "2026-02-10",
    category: "news",
    image: "https://images.unsplash.com/photo-1609743522653-52354461eb27?w=800&h=500&fit=crop",
    excerpt: "Columbia College DC unveils brand-new CAD/CAM dental equipment, enhancing the learning experience for our Dental Laboratory Technology students.",
    fullContent: `Columbia College DC is proud to announce the installation of cutting-edge CAD/CAM dental technology equipment in our Dental Laboratory. This significant investment in our facilities underscores our commitment to providing students with the most current, industry-relevant training available.

**What's New:**
The new equipment includes:
- Ivoclar PrograMill One milling machine
- 3Shape TRIOS 4 intraoral scanner
- Asiga MAX UV 3D printer
- Modern articulation systems

**Impact on Students:**
Students enrolled in our Dental Laboratory Technology program will now have hands-on experience with the same equipment used in top dental laboratories across the country. This exposure is invaluable when entering the job market.

**Industry Partnership:**
This upgrade was made possible in part through a generous donation from a leading dental technology company, reflecting their confidence in our program and commitment to workforce development in the DMV region.

**Faculty Response:**
"This new equipment will transform the way our students learn," said Dr. Maria Chen, Program Director of Dental Laboratory Technology. "They will graduate fully prepared to work with the technology they will encounter in their careers."

The new equipment is now available for use in the Spring 2026 semester.`,
    location: "Campus – Building B, Room 214",
    author: "Communications Office",
    featured: true,
  },
  {
    id: "5",
    slug: "fall-career-fair-2026",
    title: "Fall Career Fair 2026",
    date: "2026-09-14",
    endDate: "2026-09-17",
    category: "career",
    image: "https://images.unsplash.com/photo-1560439514-4e9645039924?w=800&h=500&fit=crop",
    excerpt: "Our biggest career fair of the year returns this fall. Meet recruiters from government, healthcare, technology, and business sectors.",
    fullContent: `The Fall Career Fair is back and bigger than ever! This four-day event is Columbia College DC's largest recruiting event of the academic year, connecting students with employers across all industries.

**Event Highlights:**
- 70+ companies and organizations in attendance
- Industry-specific networking sessions
- Panel discussions with industry leaders
- Portfolio review for design and culinary students
- LinkedIn profile optimization workshop

**Featured Industries:**
- Federal Government & Defense
- Healthcare & Allied Health
- Business & Finance
- Information Technology
- Culinary & Hospitality
- Criminal Justice & Public Safety

**Preparation Workshops:**
We will host a series of preparation workshops in the two weeks leading up to the fair. Attend these sessions to maximize your career fair experience.

**Virtual Option:**
For the first time, we are offering a hybrid format with virtual participation options for students who cannot attend in person. Details on virtual access will be sent via email.`,
    location: "Student Center & Main Gymnasium",
    time: "9:00 AM – 5:00 PM",
    author: "Career Services Office",
  },
  {
    id: "6",
    slug: "spring-break-announcement-2026",
    title: "Spring Break 2026 – Campus Hours & Information",
    date: "2026-03-09",
    endDate: "2026-03-14",
    category: "announcement",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=500&fit=crop",
    excerpt: "Spring Break 2026 runs from March 9–14. Learn about modified campus hours and available services during the break period.",
    fullContent: `Spring Break 2026 is fast approaching! Classes will be suspended from March 9 through March 14, 2026. Classes resume on Monday, March 16.

**Modified Campus Hours During Break:**
- Library: 9:00 AM – 5:00 PM (Mon–Fri only)
- Financial Aid Office: Closed (email inquiries accepted)
- Student Services: 10:00 AM – 3:00 PM (Mon–Wed only)
- Campus Security: 24/7 (no change)
- Cafeteria: Closed

**Online Services:**
All online student portal services remain available 24/7 during the break. If you have urgent academic needs, please contact your program advisor via email.

**Important Reminders Before You Leave:**
- Submit any outstanding assignments due before or during the break
- Check your student email regularly for important communications
- If you are experiencing a financial emergency, contact the emergency assistance fund office before break begins

**Returning from Break:**
Classes resume in full on Monday, March 16. Please review your course schedule and ensure you are prepared for all upcoming exams and project deadlines.

We hope all students, faculty, and staff enjoy a restful and refreshing spring break!`,
    location: "All Campuses",
    author: "Office of Academic Affairs",
  },
  {
    id: "7",
    slug: "culinary-arts-showcase-2026",
    title: "Culinary Arts Student Showcase",
    date: "2026-04-18",
    category: "event",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=500&fit=crop",
    excerpt: "Experience culinary excellence at our annual student showcase where Culinary Arts students demonstrate their skills and creativity through a live tasting event.",
    fullContent: `Columbia College DC's Annual Culinary Arts Student Showcase is a celebration of the creativity, skill, and passion of our Culinary Arts program students. This beloved event is open to the entire campus community and the public.

**What's on the Menu:**
Students from all levels of the program will prepare and present dishes representing a wide range of cuisines. This year's theme is "Global Flavors, Local Roots" — expect dishes inspired by international culinary traditions with locally sourced ingredients.

**Event Format:**
- 12:00 PM: Welcome reception and amuse-bouche stations
- 12:30 PM: Main showcase begins — students present their signature dishes
- 2:00 PM: Guest judging and awards ceremony
- 3:00 PM: Open tasting for all attendees

**Guest Judges:**
This year's panel of judges includes local restaurant owners, food critics, and alumni chefs who have gone on to successful careers in the culinary industry.

**Tickets:**
General admission is free for students and staff with a valid college ID. Public tickets are $15 per person and can be purchased at the Student Services desk or online. Proceeds support the Culinary Arts program scholarship fund.

**Dietary Accommodations:**
Vegetarian, vegan, and gluten-free options will be available. Please indicate any dietary restrictions when registering.`,
    location: "Culinary Arts Kitchen & Dining Hall",
    time: "12:00 PM – 4:00 PM",
    author: "Department of Culinary Arts",
  },
  {
    id: "8",
    slug: "online-learning-expansion-2026",
    title: "Columbia College DC Expands Online Learning Offerings",
    date: "2026-01-15",
    category: "news",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=500&fit=crop",
    excerpt: "We are excited to announce the expansion of our online learning platform with five new fully online programs launching in Spring 2026.",
    fullContent: `Columbia College DC is expanding its online learning offerings to meet the growing demand for flexible, accessible higher education. Beginning Spring 2026, students will have access to five new fully online programs in addition to our existing hybrid options.

**New Online Programs:**
1. Business Administration – Online Associates Degree
2. Healthcare Information Technology Certificate
3. Paralegal Studies Certificate (Online)
4. Digital Marketing Certificate
5. Data Analytics Certificate

**Why Online at Columbia College DC?**
Our online programs offer the same rigorous curriculum and dedicated faculty as our in-person courses, with the added flexibility to study on your schedule. All programs are accredited and eligible for federal financial aid.

**Technology & Support:**
Students in online programs have full access to:
- Our state-of-the-art learning management system
- Virtual tutoring services 7 days a week
- Online library resources
- Career services and advising via video conference

**Enrollment:**
Applications for the new online programs are now open. Spring 2026 enrollment closes February 20, 2026. Contact our admissions office to learn more about online program requirements and enrollment steps.

We are committed to making quality education accessible to all students, regardless of their schedule or location.`,
    author: "Office of the President",
    featured: false,
  },
];

export const newsEventCategories: { id: NewsEventCategory | "all"; label: string; color: string }[] = [
  { id: "all", label: "All", color: "hsl(215, 28%, 17%)" },
  { id: "news", label: "News", color: "hsl(211, 100%, 40%)" },
  { id: "event", label: "Events", color: "hsl(142, 76%, 36%)" },
  { id: "announcement", label: "Announcements", color: "hsl(38, 92%, 50%)" },
  { id: "deadline", label: "Deadlines", color: "hsl(0, 84%, 60%)" },
  { id: "graduation", label: "Graduation", color: "hsl(280, 65%, 55%)" },
  { id: "career", label: "Career", color: "hsl(24, 95%, 53%)" },
];

export const getCategoryColor = (category: NewsEventCategory): string => {
  const found = newsEventCategories.find(c => c.id === category);
  return found?.color ?? "hsl(215, 28%, 17%)";
};

export const getCategoryLabel = (category: NewsEventCategory): string => {
  const found = newsEventCategories.find(c => c.id === category);
  return found?.label ?? category;
};

const parseIsoDate = (isoDate: string) => new Date(`${isoDate}T00:00:00`);

const startOfToday = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

export const getHomeNewsEvents = (limit = 3): HomeNewsEventItem[] => {
  const sortedNewsEvents = [...newsEvents].sort(
    (a, b) => parseIsoDate(a.date).getTime() - parseIsoDate(b.date).getTime()
  );
  const today = startOfToday();
  const upcoming = sortedNewsEvents.filter((event) => parseIsoDate(event.date) >= today);
  const source = (upcoming.length > 0 ? upcoming : sortedNewsEvents).slice(0, limit);

  return source.map((event) => ({
    id: event.id,
    date: event.date,
    title: event.title,
    description: event.excerpt || event.title,
    image: event.image || "",
    href: event.link || `/news-events/${event.slug}`,
  }));
};
