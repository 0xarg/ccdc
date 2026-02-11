"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import AIChatbot from "@/components/AIChatbot";
import ContentRenderer from "@/components/ContentRenderer";
import { cn } from "@/lib/utils";
import { financialAidTabs } from "@/data/financialAidContent";
import financialAidHero from "@/assets/financial-aid-hero.jpg";

const subNavItems = [
  { label: "Tuition & Costs", href: "/admissions/tuition-costs" },
  { label: "How to Apply", href: "/admissions/how-to-apply" },
  { label: "Financial Aid", href: "/admissions/financial-aid" },
  { label: "FAFSA & FAQ", href: "/admissions/fafsa-faq" },
];

const FinancialAid = () => {
  const [activeSection, setActiveSection] = useState(financialAidTabs[0].id);

  // Find the active tab content
  const activeTab = financialAidTabs.find(tab => tab.id === activeSection) || financialAidTabs[0];

  // Generate sidebar navigation from tabs
  const sidebarNav = financialAidTabs.map(tab => ({
    id: tab.id,
    label: tab.label,
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHero
        breadcrumb="Admissions"
        title="Financial Aid"
        backgroundImage={financialAidHero}
      />
      <SubNavigation items={subNavItems} />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Navigation */}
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

            {/* Mobile Dropdown Navigation */}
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

            {/* Main Content */}
            <div className="flex-1 max-w-4xl">
              <ContentRenderer sections={activeTab.sections} />
            </div>
          </div>
        </div>
      </main>

      <AIChatbot />
      <Footer />
    </div>
  );
};

export default FinancialAid;
