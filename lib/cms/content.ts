import { mouPartners } from "@/data/mou-images";
import { fafsaFaqTabs } from "@/data/fafsaFaqContent";
import { financialAidTabs } from "@/data/financialAidContent";
import {
  howToApplyTabs,
  howToApplyDomesticTabs,
  internationalAdmissionsTabs,
  admissionsRepresentatives,
  type ContentBlock,
} from "@/data/howToApplyContent";
import {
  calendarEvents,
  filterCategories,
  getCategoryColor,
  getQuickInfoImportantDates,
  type CalendarEvent,
  type EventCategory,
  type QuickInfoDateItem,
} from "@/data/calendarEvents";
import { getHomeNewsEvents, type HomeNewsEventItem } from "@/data/newsEvents";
import {
  globalPrograms,
  type GlobalProgram,
  type ContentSection as GlobalProgramContentSection,
} from "@/data/globalEducationPrograms";
import { policiesTabs } from "@/data/policiesContent";
import {
  programs,
  industries,
  studyMonths,
  faculty,
  type Program,
  type Faculty,
} from "@/data/program";
import {
  quickInfoLinks,
  newsEventsSectionContent,
  popularProgramsContent,
  type QuickInfoIconKey,
  type QuickInfoLinkItem,
  type PopularProgramsConfig,
} from "@/data/homeContent";

export const cmsSource = process.env.NEXT_PUBLIC_CMS_SOURCE || "mock";

// Simple source wrappers so backend integration only changes this file.
export const cmsContent = {
  mouPartners,
  fafsaFaqTabs,
  financialAidTabs,
  howToApplyTabs,
  howToApplyDomesticTabs,
  internationalAdmissionsTabs,
  admissionsRepresentatives,
  calendarEvents,
  filterCategories,
  globalPrograms,
  policiesTabs,
  programs,
  industries,
  studyMonths,
  faculty,
  quickInfoLinks,
  newsEventsSectionContent,
  popularProgramsContent,
};

export {
  mouPartners,
  fafsaFaqTabs,
  financialAidTabs,
  howToApplyTabs,
  howToApplyDomesticTabs,
  internationalAdmissionsTabs,
  admissionsRepresentatives,
  calendarEvents,
  filterCategories,
  getCategoryColor,
  getQuickInfoImportantDates,
  getHomeNewsEvents,
  globalPrograms,
  policiesTabs,
  programs,
  industries,
  studyMonths,
  faculty,
  quickInfoLinks,
  newsEventsSectionContent,
  popularProgramsContent,
};

export type {
  ContentBlock,
  CalendarEvent,
  EventCategory,
  QuickInfoDateItem,
  HomeNewsEventItem,
  GlobalProgram,
  GlobalProgramContentSection as ContentSection,
  Program,
  Faculty,
  QuickInfoIconKey,
  QuickInfoLinkItem,
  PopularProgramsConfig,
};

export const getProgramById = (id: string) =>
  programs.find((program) => program.id === id) ?? null;
