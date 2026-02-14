"use client";
import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { CalendarEvent, getCategoryColor } from "@/data/calendarEvents";
import { format, parseISO } from "date-fns";
import AppleMonthGrid from "./AppleMonthGrid";

interface SeasonViewProps {
  year: number;
  season: "winter" | "spring" | "summer" | "fall";
  events: CalendarEvent[];
  onDateClick?: (date: Date, events: CalendarEvent[]) => void;
}

const SEASONS = {
  winter: { months: [11, 0, 1], label: "Winter", icon: "❄️" },
  spring: { months: [2, 3, 4], label: "Spring", icon: "🌸" },
  summer: { months: [5, 6, 7], label: "Summer", icon: "☀️" },
  fall: { months: [8, 9, 10], label: "Fall", icon: "🍂" },
};

export const SeasonView = ({ year, season, events, onDateClick }: SeasonViewProps) => {
  const seasonData = SEASONS[season];

  // Get events for this season grouped by type
  const seasonEvents = useMemo(() => {
    const seasonMonths = seasonData.months.map(m => m === 11 ? year - 1 : year);
    
    return events.filter(event => {
      const eventDate = parseISO(event.date);
      const eventMonth = eventDate.getMonth();
      return seasonData.months.includes(eventMonth);
    });
  }, [events, seasonData.months, year]);

  // Group events by category
  const eventsByCategory = useMemo(() => {
    const grouped: Record<string, CalendarEvent[]> = {};
    seasonEvents.forEach(event => {
      if (!grouped[event.category]) {
        grouped[event.category] = [];
      }
      grouped[event.category].push(event);
    });
    return grouped;
  }, [seasonEvents]);

  return (
    <div className="space-y-8">
      {/* Season Header */}
      {/* <div className="flex items-center gap-4 pb-6 border-b border-border">
        <span className="text-4xl">{seasonData.icon}</span>
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            {seasonData.label} {year}
          </h2>
          <p className="text-muted-foreground">
            {seasonEvents.length} events this season
          </p>
        </div>
      </div> */}

      {/* Calendar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {seasonData.months.map((month) => {
          const displayYear = month === 11 && season === "winter" ? year - 1 : year;
          return (
            <AppleMonthGrid
              key={`${displayYear}-${month}`}
              year={displayYear}
              month={month}
              events={events}
              onDateClick={onDateClick}
              size="compact"
            />
          );
        })}
      </div>

      {/* Season Events Summary */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="font-semibold text-foreground mb-4">
          Events this {seasonData.label.toLowerCase()}
        </h3>
        
        {Object.entries(eventsByCategory).length === 0 ? (
          <p className="text-muted-foreground text-sm">No events scheduled</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(eventsByCategory).map(([category, categoryEvents]) => (
              <div key={category} className="space-y-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: getCategoryColor(category as any) }}
                  />
                  <span className="text-sm font-medium text-foreground capitalize">
                    {category.replace(/-/g, " ")}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({categoryEvents.length})
                  </span>
                </div>
                <ul className="space-y-1 pl-5">
                  {categoryEvents.slice(0, 3).map(event => (
                    <li key={event.id} className="text-xs text-muted-foreground">
                      • {event.title}
                    </li>
                  ))}
                  {categoryEvents.length > 3 && (
                    <li className="text-xs text-primary">
                      +{categoryEvents.length - 3} more
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SeasonView;
