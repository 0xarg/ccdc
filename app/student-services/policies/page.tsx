"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import AIChatbot from "@/components/AIChatbot";
import ContentRenderer from "@/components/ContentRenderer";
import { cn } from "@/lib/utils";
import { policiesTabs } from "@/data/policiesContent";
import policiesHero from "@/assets/policies-hero.jpg";

const subNavItems = [
  { label: "Policies", href: "/student-services/policies" },
  { label: "Library", href: "https://proxy.lirn.net/ColumbiaCollege" },
  { label: "CANVAS", href: "https://ccdc.instructure.com/login/canvas" },
];

const Policies = () => {
  const [activeSection, setActiveSection] = useState(policiesTabs[0].id);

  // Check for hash in URL and set active tab
  useEffect(() => {
    const hash = window.location.hash.slice(1); // Remove the '#'
    if (hash) {
      const matchingTab = policiesTabs.find(tab => tab.id === hash);
      if (matchingTab) {
        setActiveSection(hash);
      }
    }
  }, []);

  // Find the active tab content
  const activeTab = policiesTabs.find(tab => tab.id === activeSection) || policiesTabs[0];

  // Generate sidebar navigation from tabs
  const sidebarNav = policiesTabs.map(tab => ({
    id: tab.id,
    label: tab.label,
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHero
        breadcrumb="Student Services"
        title="Policies"
        backgroundImage={policiesHero}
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
                      "w-full text-left px-4 py-2 rounded-lg transition-colors text-sm",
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

export default Policies;
