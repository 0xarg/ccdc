import { Button } from "@/components/ui/button";
import type { Program } from "@/lib/cms/content";
import Link from "next/link";

interface ProgramHeaderProps {
  program: Program;
}

export const ProgramHeader = ({ program }: ProgramHeaderProps) => {
  return (
    <section className="relative h-[40vh] min-h-[320px] flex items-end pt-20">
      {/* Background Image */}
   <div className=" absolute top-32  mx-auto left-0 w-full h-[30vh] z-0">
        <img
          src={program.image}
          alt={program.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/45 to-black/65" />
      </div>
      {/* Content */}
      <div className="container-wide relative z-10 pb-12  w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          {/* Left: Breadcrumb & Title */}
          <div className="flex w-full justify-between">
            
            <h1 className=" text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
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
