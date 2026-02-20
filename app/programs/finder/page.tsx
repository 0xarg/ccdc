"use client";
import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutGrid, List, Search } from "lucide-react";
import Footer from "@/components/Footer";
import SubNavigation from "@/components/shared/SubNavigation";
import ProgramCard from "@/components/programs/ProgramCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { industries, programs } from "@/lib/cms/content";
import AIChatbot from "@/components/AIChatbot";
import Navbar2 from "@/components/Navbar2";

const programsSubNav = [
  { label: "Programs", href: "/programs/finder" },
  { label: "Global Education Programs", href: "/programs/global-education" },
  { label: "Online Learning", href: "/programs/online-learning" },
  { label: "Faculty", href: "/programs/faculty" },
];

const ProgramFinderContent = () => {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchMode, setSearchMode] = useState<"program" | "career">("program");
  const [selectedProgramType, setSelectedProgramType] = useState<
    "all" | "associate-degree" | "certificate" | "esl-vesl"
  >("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");

  // Read URL parameters on mount
  useEffect(() => {
    const degreeType = searchParams.get("degreeType");
    const mode = searchParams.get("searchMode");
    const singleCareerPath = searchParams.get("careerPath");
    const singleIndustry = searchParams.get("industry");
    const multiCareerPaths = searchParams.getAll("careerPath");
    
    // Apply degree type filter if provided
    if (degreeType) {
      if (degreeType === "Associates Degree") {
        setSelectedProgramType("associate-degree");
      } else if (degreeType === "Certificate") {
        setSelectedProgramType("certificate");
      }
    }

    // Apply search mode if provided
    if (mode === "program" || mode === "career") {
      setSearchMode(mode);
    }

    // Apply career path filters if provided
    const rawCareerFilters = multiCareerPaths.length
      ? multiCareerPaths
      : [singleCareerPath, singleIndustry].filter(Boolean) as string[];

    const parsedCareerFilters = rawCareerFilters
      .flatMap((value) => value.split(","))
      .map((value) => value.trim())
      .filter((value) => industries.includes(value));

    if (parsedCareerFilters.length > 0) {
      setSearchMode("career");
      setSearchQuery(parsedCareerFilters.join(", "));
    }
  }, [searchParams]);


  const filteredPrograms = useMemo(() => {
    return programs.filter((program) => {
      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = program.name.toLowerCase().includes(query);
        const matchesDescription = program.shortDescription.toLowerCase().includes(query);
        const matchesCareer = program.careerPaths.some((path) =>
          path.toLowerCase().includes(query)
        );
        if (!matchesName && !matchesDescription && !matchesCareer) {
          return false;
        }
      }

      // Program Type tabs
      if (selectedProgramType === "associate-degree" && program.studyType !== "Associates Degree") {
        return false;
      }

      if (selectedProgramType === "certificate" && program.studyType !== "Certificate") {
        return false;
      }

      if (selectedProgramType === "esl-vesl") {
        const haystack = `${program.name} ${program.slug}`.toLowerCase();
        const isEslVesl = haystack.includes("esl") || haystack.includes("vesl") || haystack.includes("english");
        if (!isEslVesl) {
          return false;
        }
      }

      return true;
    });
  }, [
    searchQuery,
    selectedProgramType,
  ]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedProgramType("all");
  };

  return (
    <section className="py-20 ">
      <div className="container-wide">
        <div className="flex-1">
          {/* Results Header */}
          <div className="mb-6 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="relative w-full lg:max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder={searchMode === "program" ? "Search programs..." : "Search career path..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex bg-secondary rounded-full p-1 w-full sm:w-auto">
                <button
                  onClick={() => setSearchMode("program")}
                  className={cn(
                    "flex-1 sm:flex-none py-2 px-6 text-sm font-medium rounded-full transition-all",
                    searchMode === "program"
                      ? "bg-primary text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  Program
                </button>
                <button
                  onClick={() => setSearchMode("career")}
                  className={cn(
                    "flex-1 sm:flex-none py-2 px-6 text-sm font-medium rounded-full transition-all",
                    searchMode === "career"
                      ? "bg-primary text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  Career Path
                </button>
              </div>
            </div>

            <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">{filteredPrograms.length}</span>{" "}
                {filteredPrograms.length === 1 ? "program" : "programs"} found
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 bg-secondary rounded-lg p-1">
                  <button
                    onClick={() => setViewMode("list")}
                    className={cn(
                      "p-2 rounded transition-all",
                      viewMode === "list"
                        ? "bg-background shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    aria-label="List view"
                  >
                    <List className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("grid")}
                    className={cn(
                      "p-2 rounded transition-all",
                      viewMode === "grid"
                        ? "bg-background shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    aria-label="Grid view"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                </div>
                <Button onClick={handleClearFilters} variant="outline" size="sm">
                  Clear
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-foreground mr-2">Program Type</span>
              {[
                { key: "all", label: "All" },
                { key: "associate-degree", label: "Associate Degree" },
                { key: "certificate", label: "Certificate" },
                { key: "esl-vesl", label: "ESL/VESL" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setSelectedProgramType(tab.key as "all" | "associate-degree" | "certificate" | "esl-vesl")}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-md border transition-all",
                    selectedProgramType === tab.key
                      ? "bg-primary text-white border-primary"
                      : "bg-background text-primary border-primary/40 hover:border-primary"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

            {/* Program Cards */}
            {filteredPrograms.length > 0 ? (
              <div
                className={cn(
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                    : "space-y-4"
                )}
              >
                {filteredPrograms.map((program) => (
                  <ProgramCard
                    key={program.id}
                    program={program}
                    variant={viewMode}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-card border border-border rounded-xl">
                <p className="text-xl font-serif font-bold mb-2">No programs found</p>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search query
                </p>
                <Button onClick={handleClearFilters} variant="outline">
                  Clear All Filters
                </Button>
              </div>
            )}
        </div>
      </div>
    </section>
  );
};

const ProgramFinder = () => {
  return (
    <div className="min-h-screen">
      <Navbar2 />

<div className="h-32">

</div>
      <SubNavigation items={programsSubNav} />

      <Suspense fallback={<div className="container-wide py-20">Loading programs...</div>}>
         <ProgramFinderContent />
      </Suspense>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default ProgramFinder;
