"use client";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { ContentSection } from "@/components/shared/ContentSection";

interface TimelineEvent {
  year: string;
  title?: string;
  description: string;
  isHighlight?: boolean;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: "1999",
    title: "Established in Manassas, Virginia",
    description: "Approved by the State Council of Higher Education for Virginia (SCHEV) to offer certificates in Computer Basic, Culinary Arts, Dental Laboratory Technology, and English as a Second Language (ESL), and Massage Therapy programs.",
    isHighlight: true,
  },
  {
    year: "2004",
    title: "Moved to Fairfax",
    description: "Approved to offer associate degree programs in Business Administration, Computer Science, Cosmetology, Dental Laboratory Technology, Early Childhood Education, and Technical and Business English in 2005 by SCHEV.",
  },
  {
    year: "2006",
    title: "Extension Site Opened",
    description: "Extension Site was opened in Silver Spring, Maryland.",
  },
  {
    year: "2007",
    title: "National Accreditation",
    description: "Received its national accreditation from the Council on Occupational Education (COE) for the Certificate programs and Associate degree programs with the addition of Cosmetology and Teaching English to Speakers of Other Languages (TESOL).",
  },
  {
    year: "2008",
    title: "Centreville Extension",
    description: "Extension Site was opened in Centreville, Virginia in April 2008.",
  },
  {
    year: "2009",
    title: "Federal Financial Aid",
    
    description: "In May 2009, Columbia College was approved to participate in the Federal Student Financial Aid Programs (Title IV), enabling students to receive financial assistance to help finance their education.",
  },
  {
    year: "2010",
    title: "Veterans & International Students",
    // description: "Approved for the training of Veterans by the State Department of Veterans Affairs. J-1 Visa program for visiting international students and scholars was approved by U.S. Department of State.",
    description:"the College was also approved by the State Department of Veterans Affairs to provide training for Veterans, giving members of the armed forces access to a quality education and resources to support their transition into the global workforce."
  },
  {
    year: "2016",
    title: "Current Location",
    description: "Moved to its current location in Vienna, Virginia.",
    isHighlight: true,
  },
  {
    year: "Today",
    title: "Programs Offered",
    description: "Offers 6 Associate Degree Programs, 4 Certificate Programs, English Programs, including VESL, Online VESL, ESL.",
    isHighlight: true,
  },
];

const TimelineItem = ({ event, index }: { event: TimelineEvent; index: number }) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={cn(
        "relative grid grid-cols-[80px_1fr] md:grid-cols-[120px_1fr] gap-4 md:gap-8 transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Year Column */}
      <div className="relative">
        <div className={cn(
          "font-serif font-bold text-xl md:text-2xl",
          event.isHighlight ? "text-primary" : "text-foreground"
        )}>
          {event.year}
        </div>
        
        {/* Timeline dot */}
        <div className={cn(
          "absolute top-2 -right-2 md:-right-4 w-3 h-3 rounded-full border-2 z-10",
          event.isHighlight 
            ? "bg-primary border-primary" 
            : "bg-background border-primary"
        )} />
      </div>

      {/* Content Column */}
      <div className={cn(
        "pb-8 md:pb-12 pl-4 md:pl-8 border-l-2",
        event.isHighlight ? "border-primary" : "border-border"
      )}>
        {event.title && (
          <h3 className={cn(
            "font-semibold text-lg md:text-xl mb-2",
            event.isHighlight ? "text-primary" : "text-foreground"
          )}>
            {event.title}
          </h3>
        )}
        <p className="text-muted-foreground leading-relaxed">
          {event.description}
        </p>
      </div>
    </div>
  );
};

export const HistorySection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <ContentSection
      id="history"
      variant="light"
    >
      {/* Section Header */}
      <div 
        ref={headerRef}
        className={cn(
          "text-center mb-12 transition-all duration-700",
          headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        <p className="text-primary font-medium tracking-wider uppercase text-sm mb-3">
          Since 1999
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
          Our History
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A journey of growth, innovation, and commitment to education in the Washington DC Metropolitan area.
        </p>
      </div>

      {/* Timeline */}
      <div className="max-w-3xl mx-auto">
        {timelineEvents.map((event, index) => (
          <TimelineItem key={event.year} event={event} index={index} />
        ))}
      </div>
    </ContentSection>
  );
};

export default HistorySection;
