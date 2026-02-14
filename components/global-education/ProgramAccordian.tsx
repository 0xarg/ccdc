import { CheckCircle, Clock, Briefcase, Star, Award, Globe, ChevronDown } from "lucide-react";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { GlobalProgram, ContentSection } from "@/data/globalEducationPrograms";

const iconMap = {
  check: CheckCircle,
  briefcase: Briefcase,
  clock: Clock,
  star: Star,
  award: Award,
  globe: Globe,
} as const;

const SectionRenderer = ({ section, index }: { section: ContentSection; index: number }) => {
  switch (section.type) {
    case "list": {
      const Icon = section.icon ? iconMap[section.icon] : CheckCircle;
      const bgClass =
        section.variant === "highlight"
          ? "bg-primary/5 border border-primary/10"
          : section.variant === "accent"
          ? "bg-accent/5 border border-accent/15"
          : "bg-muted/40 border border-border/50";

      return (
        <div
          className={`rounded-xl p-5 ${bgClass} transition-all duration-300`}
          style={{ animationDelay: `${index * 60}ms` }}
        >
          {section.heading && (
            <h4 className="font-semibold text-foreground mb-3.5 text-[11px] uppercase tracking-[0.15em] flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="w-3.5 h-3.5 text-primary" />
              </div>
              {section.heading}
            </h4>
          )}
          <ul className="space-y-2">
            {section.items?.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground group/item">
                <span className="w-1 h-1 rounded-full bg-primary/50 mt-[9px] flex-shrink-0 group-hover/item:bg-primary group-hover/item:scale-150 transition-all duration-200" />
                <span className="leading-relaxed group-hover/item:text-foreground transition-colors duration-200">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    case "phases":
      return (
        <div style={{ animationDelay: `${index * 60}ms` }}>
          {section.heading && (
            <h4 className="font-semibold text-foreground mb-4 text-[11px] uppercase tracking-[0.15em]">
              {section.heading}
            </h4>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {section.phases?.map((phase, i) => (
              <div
                key={i}
                className="relative group/phase bg-card border border-border/60 rounded-xl p-5 hover:border-primary/30 hover:shadow-md transition-all duration-300"
              >
                <Badge variant="outline" className="mb-3 text-[10px] font-bold tracking-wider border-primary/30 text-primary">
                  {phase.label}
                </Badge>
                <h5 className="font-bold text-foreground mb-1.5 group-hover/phase:text-primary transition-colors duration-200">{phase.title}</h5>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {phase.description}
                </p>
                {i < (section.phases?.length ?? 0) - 1 && (
                  <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-muted border border-border items-center justify-center z-10">
                    <span className="text-muted-foreground text-xs">→</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      );

    case "logos":
      return (
        <div style={{ animationDelay: `${index * 60}ms` }}>
          {section.heading && (
            <h4 className="font-semibold text-foreground mb-3 text-[11px] uppercase tracking-[0.15em]">
              {section.heading}
            </h4>
          )}
          <div className="flex flex-wrap items-center gap-6">
            {section.logos?.map((logo, i) => (
              <div key={i} className="group/logo p-3 rounded-lg hover:bg-muted/50 transition-all duration-300">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500 opacity-50 group-hover/logo:opacity-100 group-hover/logo:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      );

    case "note":
      return (
        <div
          className="relative pl-4 py-1"
          style={{ animationDelay: `${index * 60}ms` }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 to-primary/10 rounded-full" />
          <p className="text-sm text-primary/80 font-medium italic">{section.text}</p>
        </div>
      );

    case "text":
      return (
        <p className="text-muted-foreground leading-relaxed" style={{ animationDelay: `${index * 60}ms` }}>
          {section.text}
        </p>
      );

    default:
      return null;
  }
};

interface ProgramAccordionItemProps {
  program: GlobalProgram;
}

const ProgramAccordionItem = ({ program }: ProgramAccordionItemProps) => {
  const listSections = program.sections.filter((s) => s.type === "list");
  const otherSections = program.sections.filter((s) => s.type !== "list");

  return (
    <AccordionItem
      value={program.id}
      className="group/accordion border-0 rounded-2xl mb-4 overflow-hidden bg-card shadow-xs hover:shadow-md data-[state=open]:shadow-lg transition-all duration-500 ring-1 ring-border/40 data-[state=open]:ring-primary/20"
    >
      <AccordionTrigger className="px-6 py-5 cursor-pointer hover:no-underline hover:bg-muted/20 transition-all duration-300 gap-4 [&>svg]:hidden">
        <div className="flex flex-col items-start gap-1.5 text-left">
          <span className="text-lg font-bold text-foreground leading-tight group-hover/accordion:text-primary transition-colors duration-300">
            {program.title}
          </span>
          {program.subtitle && (
            <span className="text-xs text-muted-foreground font-normal tracking-wide">
              {program.subtitle}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 ml-auto mr-1 flex-shrink-0">
          {program.badge && (
            <Badge className="text-[10px] whitespace-nowrap bg-primary/10 text-primary border-0 font-semibold tracking-wide">
              {program.badge}
            </Badge>
          )}
          <div className="w-8 h-8 rounded-full bg-muted/60 flex items-center justify-center transition-all duration-300 group-data-[state=open]/accordion:bg-primary/10 group-data-[state=open]/accordion:rotate-180">
            <ChevronDown className="w-4 h-4 text-muted-foreground group-data-[state=open]/accordion:text-primary transition-colors duration-300" />
          </div>
        </div>
      </AccordionTrigger>

      <AccordionContent className="px-6 pb-6">
        <div className="space-y-5 pt-1">
          {/* Thin separator */}
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed text-[15px]">
            {program.description}
          </p>

          {/* Duration pill */}
          {program.duration && (
            <div className="inline-flex items-center gap-2 bg-muted/40 rounded-full px-4 py-1.5 border border-border/50">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <span className="text-sm font-medium text-foreground">
                {program.duration}
              </span>
            </div>
          )}

          {/* List sections in responsive grid */}
          {listSections.length > 0 && (
            <div
              className={`grid gap-4 ${
                listSections.length === 1
                  ? "grid-cols-1"
                  : "grid-cols-1 md:grid-cols-2"
              }`}
            >
              {listSections.map((section, i) => (
                <SectionRenderer key={i} section={section} index={i} />
              ))}
            </div>
          )}

          {/* Other sections stacked */}
          {otherSections.map((section, i) => (
            <SectionRenderer key={i} section={section} index={listSections.length + i} />
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default ProgramAccordionItem;
