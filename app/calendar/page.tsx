"use client";
import { useState, useMemo, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { addMonths, subMonths, addWeeks, subWeeks, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, format } from "date-fns";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot";
import { CalendarFilters } from "@/components/calendar/CalendarFilters";
import { CalendarHeader } from "@/components/calendar/CalendarHeader";
import { AppleMonthGrid } from "@/components/calendar/AppleMonthGrid";
import WeekView from "@/components/calendar/WeekView";
import { SeasonView } from "@/components/calendar/SeasonView";
import { EventListView } from "@/components/calendar/EventListView";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  calendarEvents,
  CalendarEvent,
  EventCategory,
  getCategoryColor,
} from "@/lib/cms/content";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Filter, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import NavbarOverlay from "@/components/shared/NavbarOverlay";
import Navbar2 from "@/components/Navbar2";

type ViewMode = "year" | "season" | "month" | "week";
type DisplayMode = "grid" | "list";
type Season = "winter" | "spring" | "summer" | "fall";

const getCurrentSeason = (): Season => {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  if (month >= 8 && month <= 10) return "fall";
  return "winter";
};

const CalendarContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [currentDate, setCurrentDate] = useState(new Date(Date.now())); 
  const [viewMode, setViewMode] = useState<ViewMode>("season");
  const [displayMode, setDisplayMode] = useState<DisplayMode>("grid");
  const [season, setSeason] = useState<Season>(getCurrentSeason());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<EventCategory[]>([]);
  const [selectedDate, setSelectedDate] = useState<{ date: Date; events: CalendarEvent[] } | null>(null);

  // Read URL parameters on mount
  useEffect(() => {
    const category = searchParams.get("category");
    const view = searchParams.get("view");
    const date = searchParams.get("date");

    // Apply category filter if provided
    if (category) {
      if (category === "News and Events" || category === "News & Events") {
        router.replace("/news-events");
        return;
      }

      const categoryMap: Record<string, EventCategory> = {
        "Important Dates": "registration-start",
        "Programs": "programs",
      };
      const mappedCategory = categoryMap[category];
      if (mappedCategory) {
        setSelectedCategories([mappedCategory]);
      }
    }

    // Apply view mode if provided
    if (view && (view === "year" || view === "season" || view === "month" || view === "week")) {
      setViewMode(view as ViewMode);
    }

    // Focus a specific date if provided
    if (date) {
      const parsedDate = new Date(`${date}T00:00:00`);
      if (!Number.isNaN(parsedDate.getTime())) {
        setCurrentDate(parsedDate);
      }
    }
  }, [router, searchParams]);


  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Filter events based on search and categories
  const filteredEvents = useMemo(() => {
    return calendarEvents.filter((event) => {
      // Filter by year
      const eventYear = new Date(event.date).getFullYear();
      if (eventYear !== year) return false;

      // Filter by search query
      if (searchQuery && !event.title.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Filter by categories
      if (selectedCategories.length > 0 && !selectedCategories.includes(event.category)) {
        return false;
      }

      return true;
    });
  }, [year, searchQuery, selectedCategories]);

  // Calculate date range for list view based on view mode
  const dateRange = useMemo(() => {
    switch (viewMode) {
      case "year":
        return {
          startDate: startOfYear(currentDate),
          endDate: endOfYear(currentDate),
        };
      case "season":
        const seasonMonths = {
          winter: [11, 0, 1], // Dec, Jan, Feb
          spring: [2, 3, 4],  // Mar, Apr, May
          summer: [5, 6, 7],  // Jun, Jul, Aug
          fall: [8, 9, 10],   // Sep, Oct, Nov
        };
        const months = seasonMonths[season];
        
        // Winter spans from Dec (year-1) to Feb (year)
        if (season === "winter") {
          return {
            startDate: new Date(year - 1, 11, 1), // Dec 1 of previous year
            endDate: new Date(year, 2, 0, 23, 59, 59), // Last day of Feb of current year
          };
        }
        
        // Other seasons are within the same year
        return {
          startDate: new Date(year, months[0], 1),
          endDate: new Date(year, months[2] + 1, 0, 23, 59, 59),
        };
      case "month":
        return {
          startDate: startOfMonth(currentDate),
          endDate: endOfMonth(currentDate),
        };
      case "week":
        return {
          startDate: startOfWeek(currentDate),
          endDate: endOfWeek(currentDate),
        };
      default:
        return { startDate: undefined, endDate: undefined };
    }
  }, [viewMode, currentDate, season, year]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategories([]);
  };

  const handleDateClick = (date: Date, events: CalendarEvent[]) => {
    if (events.length > 0) {
      setSelectedDate({ date, events });
    }
  };

  const handlePrevious = () => {
    switch (viewMode) {
      case "year":
        setCurrentDate(new Date(year - 1, month, 1));
        break;
      case "season":
        const seasons: Season[] = ["winter", "spring", "summer", "fall"];
        const currentIndex = seasons.indexOf(season);
        if (currentIndex === 0) {
          setSeason("fall");
          setCurrentDate(new Date(year - 1, month, 1));
        } else {
          setSeason(seasons[currentIndex - 1]);
        }
        break;
      case "month":
        setCurrentDate(subMonths(currentDate, 1));
        break;
      case "week":
        setCurrentDate(subWeeks(currentDate, 1));
        break;
    }
  };

  const handleNext = () => {
    switch (viewMode) {
      case "year":
        setCurrentDate(new Date(year + 1, month, 1));
        break;
      case "season":
        const seasons: Season[] = ["winter", "spring", "summer", "fall"];
        const currentIndex = seasons.indexOf(season);
        if (currentIndex === 3) {
          setSeason("winter");
          setCurrentDate(new Date(year + 1, month, 1));
        } else {
          setSeason(seasons[currentIndex + 1]);
        }
        break;
      case "month":
        setCurrentDate(addMonths(currentDate, 1));
        break;
      case "week":
        setCurrentDate(addWeeks(currentDate, 1));
        break;
    }
  };

  const handleToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSeason(getCurrentSeason());
  };

  const getHeaderTitle = (): string => {
    switch (viewMode) {
      case "year":
        return year.toString();
      case "season":
        return `${season.charAt(0).toUpperCase() + season.slice(1)} ${year}`;
      case "month":
        return format(currentDate, "MMMM yyyy");
      case "week":
        const weekStart = startOfWeek(currentDate);
        return format(weekStart, "MMM d") + " - " + format(addWeeks(weekStart, 1), "MMM d, yyyy");
      default:
        return year.toString();
    }
  };

  const renderCalendarContent = () => {
    if (displayMode === "list") {
      return <EventListView events={filteredEvents} startDate={dateRange.startDate} endDate={dateRange.endDate} />;
    }

    switch (viewMode) {
      case "year":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 12 }, (_, i) => (
              <AppleMonthGrid
                key={i}
                year={year}
                month={i}
                events={filteredEvents}
                onDateClick={handleDateClick}
                size="compact"
              />
            ))}
          </div>
        );

      case "season":
        return (
          <div className="space-y-6">
            <SeasonView
              year={year}
              season={season}
              events={filteredEvents}
              onDateClick={handleDateClick}
            />
          </div>
        );

      case "month":
        return (
          <AppleMonthGrid
            year={year}
            month={month}
            events={filteredEvents}
            onDateClick={handleDateClick}
            size="large"
          />
        );

      case "week":
        return (
          <WeekView
            currentDate={currentDate}
            events={filteredEvents}
            onDateClick={handleDateClick}
          />
        );

      default:
        return null;
    }
  };

  return (
    <>
      <main className="pt-32 mt-20 pb-20">
        <div className="container-wide">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <div className="sticky top-28">
                <CalendarFilters
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  selectedCategories={selectedCategories}
                  setSelectedCategories={setSelectedCategories}
                  onReset={handleReset}
                />

                {/* Event Legend */}
                <div className="mt-6 bg-card border border-border rounded-2xl p-5">
                  <h3 className="font-semibold text-foreground mb-4 text-sm">Legend</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Important Dates", category: "registration-start" as EventCategory },
                      { label: "Programs", category: "programs" as EventCategory },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getCategoryColor(item.category) }}
                        />
                        <span className="text-sm text-muted-foreground">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 ">
              {/* Header */}
              <CalendarHeader
                title={getHeaderTitle()}
                viewMode={viewMode}
                setViewMode={setViewMode}
                displayMode={displayMode}
                setDisplayMode={setDisplayMode}
                onPrevious={handlePrevious}
                onNext={handleNext}
                onToday={handleToday}
              />

              {/* Calendar Content */}
              <div className="mt-8">
                {renderCalendarContent()}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Filter Button */}
      <div className="lg:hidden fixed bottom-6  right-70 z-40">
        <Sheet>
          <SheetTrigger asChild>
            <Button size="lg" className="rounded-full shadow-lg">
              <Filter className="w-5 h-5 mr-2" />
              Filters
              {selectedCategories.length > 0 && (
                <span className="ml-2 w-5 h-5 rounded-full bg-white text-primary text-xs flex items-center justify-center">
                  {selectedCategories.length}
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filter Calendar</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <CalendarFilters
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
                onReset={handleReset}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Event Details Dialog */}
      <Dialog open={!!selectedDate} onOpenChange={() => setSelectedDate(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">
              {selectedDate?.date.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            {selectedDate?.events.map((event) => (
              <div
                key={event.id}
                className="p-4 rounded-xl transition-colors hover:bg-secondary/50"
                style={{
                  backgroundColor: `${getCategoryColor(event.category)}10`,
                  borderLeft: `4px solid ${getCategoryColor(event.category)}`,
                }}
              >
                <h4 className="font-medium text-foreground">{event.title}</h4>
                {event.description && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {event.description}
                  </p>
                )}
                {event.endDate && event.endDate !== event.date && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Through{" "}
                    {new Date(event.endDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                )}
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

const Calendar = () => {
  return (
    <div className="min-h-screen  bg-background">
      <Navbar2 />
      <Suspense fallback={<div className="pt-32 pb-20 container-wide">Loading calendar...</div>}>
         <CalendarContent />
      </Suspense>
      <AIChatbot />
      <Footer />
    </div>
  );
};

export default Calendar;
