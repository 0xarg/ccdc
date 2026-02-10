import { Button } from "@/components/ui/button";
import type { Program } from "@/data/program";
import Link from "next/link";

interface ProgramHeaderProps {
  program: Program;
}

export const ProgramHeader = ({ program }: ProgramHeaderProps) => {
  return (
    <section className="relative h-[40vh] min-h-[320px] flex items-end pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={program.image}
          alt={program.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="container-wide relative z-10 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          {/* Left: Breadcrumb & Title */}
          <div>
            <p className="text-white/80 text-sm font-medium uppercase tracking-widest mb-3">
              Programs
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              {program.name}
            </h1>
          </div>

          {/* Right: Apply Now Button */}
          <div className="flex-shrink-0">
            <Button 
              size="lg" 
              className="rounded-full whitespace-nowrap bg-primary hover:bg-primary/90 text-primary-foreground px-8"
            >
              Apply Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramHeader;
