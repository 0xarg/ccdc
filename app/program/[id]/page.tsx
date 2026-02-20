"use client"
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
// import { programs } from "@/data/programs";
import { programs } from "@/lib/cms/content";

// Detail section components
import ProgramHeader from "@/components/programs/detail/ProgramHeader";
import ProgramSidebarClean from "@/components/programs/detail/ProgramSidebarClean";
import ProgramAccordions from "@/components/programs/detail/ProgramAccordions";
import InstructorsSection from "@/components/programs/detail/InstructorsSection";
import { useParams   } from "next/navigation";
import Link from "next/link";
import AIChatbot from "@/components/AIChatbot";
import Navbar from "@/components/Navbar";
import { cn } from "@/lib/utils";

const ProgramDetails = () => {
  const { id } = useParams<{ id: string }>();
  const program = programs.find((p) => p.id === id);
  const isCertificate = program?.slug.endsWith("-certificate");
  const baseSlug = program ? program.slug.replace(/-certificate$/, "") : "";
  const degreeProgram = program
    ? programs.find((p) => p.slug === baseSlug && !p.slug.endsWith("-certificate"))
    : undefined;
  const certificateProgram = program
    ? programs.find((p) => p.slug === `${baseSlug}-certificate`)
    : undefined;
  const dentalLabsVideoUrl =
    "https://ccedu-my.sharepoint.com/personal/erink_ccdc_edu/_layouts/15/stream.aspx?id=%2Fpersonal%2Ferink%5Fccdc%5Fedu%2FDocuments%2FSocial%20Media%2FDLT2026%5FPaula%5FOriginal%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E7c03a58d%2D7199%2D4249%2D8df9%2D5fe2f83687e9&ga=1";

  if (!program) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-16 text-center">
          <h1 className="font-serif text-4xl font-bold mb-4">Program Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The program you're looking for doesn't exist.
          </p>
          <Link href="/programs/finder">
            <Button>Browse All Programs</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header Section - No Hero Image */}
      <ProgramHeader program={program} />

      {/* Content Grid */}
      <section className="py-10 mt-7">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Main Content - Accordions */}
            <div className="lg:col-span-2 space-y-6">
              {/* Program Description */}
              <div className="space-y-4">
                <div className="inline-flex bg-secondary rounded-full p-1">
                  {degreeProgram ? (
                    <Link
                      href={`/program/${degreeProgram.id}`}
                      className={cn(
                        "px-5 py-2 text-sm font-medium rounded-full transition-all",
                        !isCertificate
                          ? "bg-primary text-white shadow-sm"
                          : "text-foreground hover:text-primary"
                      )}
                    >
                      Associate
                    </Link>
                  ) : (
                    <span className="px-5 py-2 text-sm font-medium rounded-full text-muted-foreground">
                      Associate
                    </span>
                  )}

                  {certificateProgram ? (
                    <Link
                      href={`/program/${certificateProgram.id}`}
                      className={cn(
                        "px-5 py-2 text-sm font-medium rounded-full transition-all",
                        isCertificate
                          ? "bg-primary text-white shadow-sm"
                          : "text-foreground hover:text-primary"
                      )}
                    >
                      Certificate
                    </Link>
                  ) : (
                    <span className="px-5 py-2 text-sm font-medium rounded-full text-muted-foreground">
                      Certificate
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {program.fullDescription}
                </p>
              </div>

              {/* Program Video */}
              {program.id === "dental-labs" ? (
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden border border-border">
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
                    <p className="text-muted-foreground">
                      This video cannot be embedded due to Microsoft login restrictions.
                    </p>
                    <a
                      href={dentalLabsVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-primary px-6 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
                    >
                      Open Dental Labs Video
                    </a>
                  </div>
                </div>
              ) : (
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.name}
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-foreground/90 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                      <div className="w-0 h-0 border-l-[16px] border-l-background border-y-[10px] border-y-transparent ml-1" />
                    </div>
                  </div>
                </div>
              )}

              {/* Accordion Sections */}
              <ProgramAccordions program={program} />

              {/* Apply Button - Mobile */}
              <div className="lg:hidden pt-4">
                <Button asChild size="lg" className="w-full rounded-full">
                  <Link href={`/contact?topic=${encodeURIComponent(`Apply - ${program.name}`)}`}>
                    Apply For This Program
                  </Link>
                </Button>
              </div>

              {/* Instructors */}
              <InstructorsSection program={program} />
            </div>

            {/* Sidebar */}
            <ProgramSidebarClean program={program} />
          </div>
        </div>
      </section>
    <AIChatbot/>
      <Footer />
    </div>
  );
};

export default ProgramDetails;
