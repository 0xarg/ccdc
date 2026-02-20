import { Button } from "@/components/ui/button";
import type { Program } from "@/lib/cms/content";
import Link from "next/link";

interface ProgramHeaderProps {
  program: Program;
}

export const ProgramHeader = ({ program }: ProgramHeaderProps) => {
  return (
    <section className="relative h-[36vh] min-h-[260px] flex items-end">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={program.image}
          alt={program.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/55 to-black/25" />
      </div>
      {/* Content */}
      <div className="container-wide relative z-10 pb-10 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          {/* Left: Title */}
          <div className="flex w-full justify-between">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              {program.name}
            </h1>
          </div>

          {/* Right: Apply Now Button */}
          <div className="flex-shrink-0">
            <Button 
              asChild
              size="lg" 
              className="rounded-full whitespace-nowrap bg-primary hover:bg-primary/90 text-primary-foreground px-8"
            >
              <Link href={`/admissions/how-to-apply`}>Apply Now</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramHeader;
