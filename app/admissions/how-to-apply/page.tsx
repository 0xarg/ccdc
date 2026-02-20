"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import AIChatbot from "@/components/AIChatbot";
import ContentRenderer from "@/components/ContentRenderer";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { howToApplyDomesticTabs, internationalAdmissionsTabs, admissionsRepresentatives } from "@/lib/cms/content";
import howToApplyBg from "@/assets/how-to-apply-hero.jpg";
import admissionsSubNavItems from "../subNavItems";

const HowToApplyContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState(howToApplyDomesticTabs[0].id);

  // Read URL parameter on mount
  useEffect(() => {
    const tab = searchParams.get("tab");
    
    // Find matching tab by label
    if (tab) {
      const matchingTab = howToApplyDomesticTabs.find(t => t.label === tab);
      if (matchingTab) {
        setActiveSection(matchingTab.id);
        return;
      }

      const internationalTab = internationalAdmissionsTabs.find((t) => t.label === tab);
      if (internationalTab) {
        router.push(`/admissions/international-admissions?tab=${encodeURIComponent(tab)}`);
      }
    }
  }, [searchParams, router]);

  // Find the active tab content
  const activeTab = howToApplyDomesticTabs.find(tab => tab.id === activeSection) || howToApplyDomesticTabs[0];

  // Generate sidebar navigation from tabs
  const sidebarNav = howToApplyDomesticTabs.map(tab => ({
    id: tab.id,
    label: tab.label,
  }));

  const renderContent = () => {
    // Special handling for admissions representatives section
    if (activeSection === "admissions-reps") {
      return (
        <div className="space-y-8">
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4">Admissions Representatives</h2>
            <p className="text-muted-foreground mb-6">
              Our admissions representatives are here to help you through the enrollment process. Contact them for personalized assistance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {admissionsRepresentatives.map((rep, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    {rep.image ? (
                      <img
                        src={rep.image.src}
                        alt={rep.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-sm font-semibold text-muted-foreground">
                        {rep.name
                          .split(" ")
                          .map((part: string) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{rep.name}</h3>
                        {rep.flag && <span className="text-xl">{rep.flag}</span>}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{rep.title}</p>
                      <p className="text-sm text-muted-foreground mb-3">{rep.description}</p>
                      <div className="space-y-1">
                        <a
                          href={`mailto:${rep.email}`}
                          className="flex items-center gap-2 text-sm text-primary hover:underline"
                        >
                          <Mail className="w-4 h-4" />
                          {rep.email}
                        </a>
                        <a
                          href={`tel:${rep.phone}`}
                          className="flex items-center gap-2 text-sm text-primary hover:underline"
                        >
                          <Phone className="w-4 h-4" />
                          {rep.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      );
    }

    if (activeSection === "international-admissions-link") {
      return (
        <div className="space-y-6">
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4">International Admissions</h2>
            <p className="text-muted-foreground mb-6">
              For international student visa and exchange visitor admissions, use the dedicated International Admissions page.
            </p>
          </div>
          <a
            href="/admissions/international-admissions"
            className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
          >
            Go to International Admissions
          </a>
        </div>
      );
    }

    // Render content using ContentRenderer component
    return <ContentRenderer sections={activeTab.sections} />;
  };

  return (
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
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

const HowToApply = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHero
        breadcrumb="Admissions"
        title="How to Apply"
        backgroundImage={howToApplyBg}
      />
      <SubNavigation items={admissionsSubNavItems} />

      <main className="flex-1">
        <Suspense fallback={<div className="container mx-auto px-4 py-12">Loading...</div>}>
          <HowToApplyContent />
        </Suspense>
      </main>

      <AIChatbot />
      <Footer />
    </div>
  );
};

export default HowToApply;
