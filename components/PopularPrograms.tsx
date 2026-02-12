import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useScrollAnimation, useScrollZoom } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { programs } from "@/data/program";

// Filter to get only Associates Degree programs
const associatePrograms = programs.filter(p => p.studyType === "Associates Degree");

const ProgramCard = ({ program, index }: { program: typeof programs[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: imageRef, scale } = useScrollZoom(1, 1.1);

  return (
    <Link href={`/programs/${program.slug}`}>
      <article
        ref={ref}
        className={cn(
          "group cursor-pointer transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        )}
        style={{ transitionDelay: `${index * 100}ms` }}
      >
        {/* Image */}
        <div 
          ref={imageRef}
          className="relative aspect-[4/3] rounded-xl overflow-hidden mb-5 shadow-elegant"
        >
          <img
            src={program.image}
            alt={program.name}
            className="w-full h-full object-cover transition-transform duration-700"
            style={{ transform: `scale(${scale})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
          
          {/* Overlay Button */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center shadow-lg">
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Content */}
        <h3 className="font-serif font-semibold text-xl mb-2 text-white group-hover:text-primary transition-colors duration-300">
          {program.name}
        </h3>
        <p className="text-white/70 text-sm leading-relaxed line-clamp-3">
          {program.shortDescription}
        </p>
      </article>
    </Link>
  );
};

export const PopularPrograms = ({className}: {className?: string}) => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section className={cn("section-padding bg-section-dark text-section-dark-foreground", className)}>
      <div className="container-wide">
        {/* Header */}
        <div 
          ref={headerRef}
          className={cn(
            "text-center mb-14 transition-all duration-700",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <p className="text-primary font-medium tracking-wider uppercase text-sm mb-3">
            Explore Our Offerings
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold">
            Popular Programs
          </h2>
        </div>

        {/* Programs Grid - 4 columns */}
        <div className="grid  md:grid-cols-2 lg:grid-cols-4 gap-8">
          {associatePrograms.slice(0, 8).map((program, index) => (
            <ProgramCard key={program.id} program={program} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/programs/finder?degreeType=Associates+Degree"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            View All Programs
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularPrograms;
