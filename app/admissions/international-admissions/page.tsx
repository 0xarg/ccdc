"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import AIChatbot from "@/components/AIChatbot";
import ContentRenderer from "@/components/ContentRenderer";
import { cn } from "@/lib/utils";
import { internationalAdmissionsTabs } from "@/lib/cms/content";
import howToApplyBg from "@/assets/how-to-apply-hero.jpg";
import admissionsSubNavItems from "../subNavItems";

const InternationalAdmissionsContent = () => {
  const searchParams = useSearchParams();
  const [activeSection, setActiveSection] = useState(internationalAdmissionsTabs[0].id);

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab) {
      const matchingTab = internationalAdmissionsTabs.find((t) => t.label === tab);
      if (matchingTab) {
        setActiveSection(matchingTab.id);
      }
    }
  }, [searchParams]);

  const activeTab =
    internationalAdmissionsTabs.find((tab) => tab.id === activeSection) ||
    internationalAdmissionsTabs[0];

  const sidebarNav = internationalAdmissionsTabs.map((tab) => ({
    id: tab.id,
    label: tab.label,
  }));

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="hidden lg:block lg:w-64 flex-shrink-0">
          <nav className="sticky top-24 space-y-1">
            {sidebarNav.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "w-full text-left px-4 py-2 rounded-lg transition-colors",
                  activeSection === item.id
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted text-muted-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="lg:hidden">
          <select
            value={activeSection}
            onChange={(e) => setActiveSection(e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background"
          >
            {sidebarNav.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 max-w-4xl">
          <ContentRenderer sections={activeTab.sections} />
        </div>
      </div>
    </div>
  );
};

const InternationalAdmissions = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHero
        breadcrumb="Admissions"
        title="International Admissions"
        backgroundImage={howToApplyBg}
      />
      <SubNavigation items={admissionsSubNavItems} />

      <main className="flex-1">
        <Suspense fallback={<div className="container mx-auto px-4 py-12">Loading...</div>}>
          <InternationalAdmissionsContent />
        </Suspense>
      </main>

      <AIChatbot />
      <Footer />
    </div>
  );
};

export default InternationalAdmissions;
