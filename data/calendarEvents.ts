// CMS-ready data structure for calendar events
// Each event can be updated via CMS integration

export type EventCategory = 
  | "registration-start" 
  | "registration-deadline" 
  | "financial-aid-deadline" 
  | "tuition-deadline" 
  | "graduation"
  | "college-breaks"
  | "federal-holidays"
  | "programs";

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO format: YYYY-MM-DD
  endDate?: string; // For multi-day events
  category: EventCategory;
  description?: string;
  link?: string;
  image?: string;
}

export interface FilterCategory {
  id: string;
  label: string;
  color: string;
  subcategories: {
    id: EventCategory;
    label: string;
  }[];
}

// Filter categories for the sidebar
export const filterCategories: FilterCategory[] = [
  {
    id: "important-dates",
    label: "Important Dates",
    color: "hsl(0, 84%, 60%)", // Red
    subcategories: [
      { id: "registration-start", label: "Registration Start" },
      { id: "registration-deadline", label: "Registration Deadline" },
      { id: "financial-aid-deadline", label: "Financial Aid Deadline" },
      { id: "tuition-deadline", label: "Tuition Deadline" },
      { id: "graduation", label: "Graduation" },
    ],
  },
  {
    id: "holidays-breaks",
    label: "Holiday & Breaks",
    color: "hsl(0, 84%, 60%)", // Red
    subcategories: [
      { id: "college-breaks", label: "College Breaks" },
      { id: "federal-holidays", label: "Federal Holidays" },
    ],
  },
  {
    id: "programs",
    label: "Programs",
    color: "hsl(220, 9%, 46%)", // Gray
    subcategories: [
      { id: "programs", label: "Programs" },
    ],
  },
];

// Sample events - This data would come from CMS
export const calendarEvents: CalendarEvent[] = [
  // February 2026
  { id: "1", title: "Spring Registration Opens", date: "2026-02-03", category: "registration-start" },
  { id: "2", title: "Financial Aid Deadline", date: "2026-02-13", endDate: "2026-02-14", category: "financial-aid-deadline" },
  { id: "3", title: "Presidents Day - College Closed", date: "2026-02-16", category: "federal-holidays" },
  { id: "4", title: "Registration Deadline", date: "2026-02-23", category: "registration-deadline" },
  
  // March 2026
  { id: "5", title: "Spring Break", date: "2026-03-09", endDate: "2026-03-14", category: "college-breaks" },
  { id: "6", title: "Tuition Payment Due", date: "2026-03-21", category: "tuition-deadline" },
  
  // April 2026
  { id: "8", title: "Summer Registration Opens", date: "2026-04-15", endDate: "2026-04-18", category: "registration-start" },
  { id: "9", title: "Financial Aid Deadline", date: "2026-04-19", endDate: "2026-04-25", category: "financial-aid-deadline" },
  { id: "10", title: "Spring Break", date: "2026-04-26", endDate: "2026-04-30", category: "college-breaks" },
  
  // May 2026
  { id: "11", title: "Registration Period", date: "2026-05-03", endDate: "2026-05-09", category: "registration-start" },
  { id: "12", title: "Classes Begin", date: "2026-05-18", endDate: "2026-05-23", category: "programs" },
  { id: "13", title: "Memorial Day - College Closed", date: "2026-05-25", category: "federal-holidays" },
  
  // June 2026
  { id: "14", title: "Summer Session I", date: "2026-06-01", endDate: "2026-06-06", category: "programs" },
  { id: "15", title: "Graduation Ceremony", date: "2026-06-19", endDate: "2026-06-20", category: "graduation" },
  { id: "16", title: "Tuition Due", date: "2026-06-25", endDate: "2026-06-27", category: "tuition-deadline" },
  
  // July 2026
  { id: "17", title: "Independence Day - College Closed", date: "2026-07-03", endDate: "2026-07-04", category: "federal-holidays" },
  { id: "18", title: "Summer Session II Begins", date: "2026-07-06", endDate: "2026-07-11", category: "programs" },
  { id: "19", title: "Registration Opens", date: "2026-07-18", endDate: "2026-07-24", category: "registration-start" },
  
  // August 2026
  { id: "20", title: "Fall Registration", date: "2026-08-03", endDate: "2026-08-08", category: "registration-start" },
  { id: "21", title: "Fall Classes Begin", date: "2026-08-24", category: "programs" },
  
  // September 2026
  { id: "22", title: "Labor Day - College Closed", date: "2026-09-07", category: "federal-holidays" },
  
  // October 2026
  { id: "24", title: "Fall Break", date: "2026-10-12", endDate: "2026-10-13", category: "college-breaks" },
  { id: "25", title: "Registration Period", date: "2026-10-19", endDate: "2026-10-24", category: "registration-start" },
  
  // November 2026
  { id: "26", title: "Veterans Day - College Closed", date: "2026-11-11", category: "federal-holidays" },
  { id: "27", title: "Thanksgiving Break", date: "2026-11-18", endDate: "2026-11-21", category: "college-breaks" },
  { id: "28", title: "Financial Aid Deadline", date: "2026-11-25", endDate: "2026-11-28", category: "financial-aid-deadline" },
  
  // December 2026
  { id: "29", title: "Final Exams", date: "2026-12-07", endDate: "2026-12-12", category: "programs" },
  { id: "30", title: "Winter Break Begins", date: "2026-12-19", category: "college-breaks" },
  { id: "31", title: "Winter Break", date: "2026-12-27", endDate: "2026-12-31", category: "college-breaks" },
];

// Helper to get category color
export const getCategoryColor = (category: EventCategory): string => {
  const colorMap: Record<EventCategory, string> = {
    "registration-start": "hsl(0, 84%, 60%)",
    "registration-deadline": "hsl(0, 84%, 60%)",
    "financial-aid-deadline": "hsl(0, 84%, 60%)",
    "tuition-deadline": "hsl(0, 84%, 60%)",
    "graduation": "hsl(0, 84%, 60%)",
    "college-breaks": "hsl(0, 84%, 60%)",
    "federal-holidays": "hsl(0, 84%, 60%)",
    "programs": "hsl(220, 9%, 46%)",
  };
  return colorMap[category];
};

export interface QuickInfoDateItem {
  id: string;
  date: string;
  label: string;
  icon: "calendar" | "clock";
}

const parseIsoDate = (isoDate: string) => new Date(`${isoDate}T00:00:00`);

const startOfToday = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

const sortByDateAsc = (a: CalendarEvent, b: CalendarEvent) =>
  parseIsoDate(a.date).getTime() - parseIsoDate(b.date).getTime();

const isClassStartEvent = (event: CalendarEvent) => {
  const title = event.title.toLowerCase();
  return (
    event.category === "programs" &&
    ((title.includes("class") && (title.includes("begin") || title.includes("start"))) ||
      title.includes("session i") ||
      title.includes("session ii") ||
      title.includes("session iii"))
  );
};

export const getQuickInfoImportantDates = (limit = 2): QuickInfoDateItem[] => {
  const today = startOfToday();
  const important: QuickInfoDateItem[] = [];

  const financialAidEvents = calendarEvents
    .filter((event) => event.category === "financial-aid-deadline")
    .sort(sortByDateAsc);
  const upcomingFinancialAid = financialAidEvents.find((event) => parseIsoDate(event.date) >= today);
  const financialAidEvent = upcomingFinancialAid ?? financialAidEvents[0];
  if (financialAidEvent) {
    important.push({
      id: financialAidEvent.id,
      date: financialAidEvent.date,
      label: financialAidEvent.title,
      icon: "clock",
    });
  }

  const classStartEvents = calendarEvents
    .filter(isClassStartEvent)
    .sort(sortByDateAsc);
  const upcomingClassStart = classStartEvents.find((event) => parseIsoDate(event.date) >= today);
  const classStartEvent = upcomingClassStart ?? classStartEvents[0];
  const hasAnyPastClassStart = classStartEvents.some((event) => parseIsoDate(event.date) < today);
  if (classStartEvent) {
    important.push({
      id: classStartEvent.id,
      date: classStartEvent.date,
      label: hasAnyPastClassStart ? "Next Class Start" : "Classes Start",
      icon: "calendar",
    });
  }

  return important.slice(0, limit);
};
