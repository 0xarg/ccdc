export type QuickInfoIconKey = "calendar" | "clock" | "dollar";

export interface QuickInfoLinkItem {
  id: string;
  icon: QuickInfoIconKey;
  label: string;
  href: string;
  target?: "_self" | "_blank";
}

export interface PopularProgramsConfig {
  sectionLabel: string;
  sectionTitle: string;
  maxItems: number;
  studyType: "Associates Degree" | "Certificate";
  viewAllLabel: string;
  viewAllHref: string;
}

export const quickInfoLinks: QuickInfoLinkItem[] = [
  { id: "calendar", icon: "calendar", label: "CALENDAR", href: "/calendar", target: "_self" },
  {
    id: "cost-calculator",
    icon: "dollar",
    label: "COST CALCULATOR",
    href: "https://www.ccdc.edu/netpricecal/npcalc.htm",
    target: "_blank",
  },
];

export const newsEventsSectionContent = {
  sectionLabel: "Stay Updated",
  sectionTitle: "News & Events",
  viewAllLabel: "View All",
  viewAllHref: "/calendar?category=News+and+Events&view=week",
};

export const popularProgramsContent: PopularProgramsConfig = {
  sectionLabel: "Explore Our Offerings",
  sectionTitle: "Popular Programs",
  maxItems: 8,
  studyType: "Associates Degree",
  viewAllLabel: "View All Programs",
  viewAllHref: "/programs/finder?degreeType=Associates+Degree",
};
