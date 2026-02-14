"use client";
import { ArrowRight } from "lucide-react";
import { useScrollAnimation, useScrollZoom } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { newsEventsSectionContent } from "@/data/homeContent";
import { getHomeNewsEvents, type HomeNewsEventItem } from "@/data/calendarEvents";

const formatDateParts = (isoDate: string) => {
  const date = new Date(`${isoDate}T00:00:00`);
  return {
    month: date.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    day: date.toLocaleDateString("en-US", { day: "numeric" }),
  };
};

const NewsCard = ({ item, index }: { item: HomeNewsEventItem; index: number }) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: imageRef, scale } = useScrollZoom(1, 1.08);
  const dateParts = formatDateParts(item.date);

  return (
    <article
      ref={ref}
      className={cn(
        "group bg-card rounded-xl overflow-hidden shadow-elegant hover:shadow-elegant-lg transition-all duration-500 flex flex-col",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Image */}
      <div ref={imageRef} className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: `scale(${scale})` }}
        />
        {/* Date Badge */}
        <div className="absolute top-4 left-4 bg-primary text-white text-center px-4 py-2 rounded-lg shadow-lg">
          <div className="text-xs font-semibold tracking-wide">{dateParts.month}</div>
          <div className="text-2xl font-bold">{dateParts.day}</div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex-1">
          <h3 className="font-serif font-semibold text-lg mb-3 text-card-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2">
            {item.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* Link */}
        <div className="flex justify-end mt-4">
          <Link
            href={item.href}
            className="w-10 h-10 rounded-full bg-secondary text-foreground flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 group-hover:scale-110"
            aria-label={`View details for ${item.title}`}
          >
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export const NewsEvents = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.3 });
  const newsItems = getHomeNewsEvents(3);

  return (
    <section className="section-padding bg-section-light">
      <div className="container-wide">
        {/* Header */}
        <div 
          ref={headerRef}
          className={cn(
            "flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4 transition-all duration-700",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div>
            <p className="text-primary font-medium tracking-wider uppercase text-sm mb-2">
              {newsEventsSectionContent.sectionLabel}
            </p>
            <h2 className="text-3xl md:text-4xl font-oswald font-bold text-foreground">
              {newsEventsSectionContent.sectionTitle}
            </h2>
          </div>
          <Link
            href={newsEventsSectionContent.viewAllHref}
            className="group inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white font-medium rounded-full transition-all duration-300"
          >
            {newsEventsSectionContent.viewAllLabel}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <NewsCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsEvents;
