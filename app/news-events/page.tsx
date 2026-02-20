"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Grid3X3, List, ArrowRight, Calendar, MapPin, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
import NavbarOverlay from "@/components/shared/NavbarOverlay";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";
import {
  newsEvents,
  newsEventCategories,
  getCategoryColor,
  getCategoryLabel,
  type NewsEventCategory,
} from "@/data/newsEvents";

type ViewMode = "grid" | "list";

const NewsEventCard = ({ item, variant = "grid" }: { item: typeof newsEvents[0]; variant?: ViewMode }) => {
  const color = getCategoryColor(item.category);
  const eventDate = parseISO(item.date);
  const endDate = item.endDate ? parseISO(item.endDate) : null;

  if (variant === "list") {
    return (
      <Link
        href={`/news-events/${item.slug}`}
        className="group block bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
      >
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="relative w-full md:w-64 h-52 md:h-auto flex-shrink-0 overflow-hidden">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Date Badge */}
            <div className="absolute top-3 left-3 bg-primary text-white text-center px-3 py-1.5 rounded-lg shadow-lg">
              <div className="text-[10px] font-semibold tracking-wide uppercase">
                {format(eventDate, "MMM")}
              </div>
              <div className="text-xl font-bold leading-none">{format(eventDate, "d")}</div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 flex flex-col justify-between">
            <div>
              {/* Category */}
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
                style={{ backgroundColor: `${color}18`, color }}
              >
                {getCategoryLabel(item.category)}
              </span>

              <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm line-clamp-2">{item.excerpt}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-muted-foreground border-t border-border pt-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  {format(eventDate, "MMMM d, yyyy")}
                  {endDate && item.endDate !== item.date && ` – ${format(endDate, "MMMM d")}`}
                </span>
              </div>
              {item.location && (
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{item.location}</span>
                </div>
              )}
              {item.time && (
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{item.time}</span>
                </div>
              )}
              <div className="ml-auto flex items-center gap-1 font-medium text-primary group-hover:gap-2 transition-all">
                Read more <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Grid variant
  return (
    <Link
      href={`/news-events/${item.slug}`}
      className="group block bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        {/* Date Badge */}
        <div className="absolute top-3 left-3 bg-primary text-white text-center px-3 py-1.5 rounded-lg shadow-lg">
          <div className="text-[10px] font-semibold tracking-wide uppercase">
            {format(eventDate, "MMM")}
          </div>
          <div className="text-xl font-bold leading-none">{format(eventDate, "d")}</div>
        </div>
        {/* Category */}
        <div className="absolute bottom-3 left-3">
          <span
            className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm"
            style={{ backgroundColor: `${color}cc`, color: "white" }}
          >
            {getCategoryLabel(item.category)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
          {item.title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-3 flex-1">{item.excerpt}</p>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            <span>{format(eventDate, "MMM d, yyyy")}</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
};

const NewsEvents = () => {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<NewsEventCategory | "all">("all");

  const filteredEvents = useMemo(() => {
    return newsEvents.filter((item) => {
      const matchesSearch =
        searchQuery === "" ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <NavbarOverlay />

      {/* Page Header */}
      <div className="bg-background border-b border-border py-10">
        <div className="container-wide">
          <p className="text-primary font-medium tracking-wider uppercase text-sm mb-2">
            Stay Updated
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            News & Events
          </h1>

          {/* Search Bar */}
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search news and events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 text-base rounded-full border-border bg-card shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Filters + Results */}
      <div className="container-wide py-8">
        {/* Category Chips + View Toggle */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {newsEventCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as NewsEventCategory | "all")}
                className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border",
                  selectedCategory === cat.id
                    ? "border-transparent text-white shadow-sm"
                    : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground"
                )}
                style={
                  selectedCategory === cat.id
                    ? { backgroundColor: cat.color, borderColor: cat.color }
                    : {}
                }
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* View Toggle + Count */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <span className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{filteredEvents.length}</span>{" "}
              {filteredEvents.length === 1 ? "result" : "results"}
            </span>
            <div className="flex items-center border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "p-2 transition-colors",
                  viewMode === "list"
                    ? "bg-primary text-white"
                    : "bg-card text-muted-foreground hover:text-foreground"
                )}
                aria-label="List view"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-2 transition-colors",
                  viewMode === "grid"
                    ? "bg-primary text-white"
                    : "bg-card text-muted-foreground hover:text-foreground"
                )}
                aria-label="Grid view"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-2xl font-serif font-bold text-foreground mb-2">No results found</p>
            <p className="text-muted-foreground">Try adjusting your search or filter.</p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
              className="mt-6 px-6 py-2 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-medium transition-all"
            >
              Clear Filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((item) => (
              <NewsEventCard key={item.id} item={item} variant="grid" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEvents.map((item) => (
              <NewsEventCard key={item.id} item={item} variant="list" />
            ))}
          </div>
        )}
      </div>

      <AIChatbot />
      <Footer />
    </div>
  );
};

export default NewsEvents;
