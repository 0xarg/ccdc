"use client";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { CalendarEvent, getCategoryColor } from "@/data/calendarEvents";
import { format, isSameDay, isWithinInterval, parseISO } from "date-fns";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

interface AppleMonthGridProps {
  year: number;
  month: number; // 0-indexed (0 = January)
  events: CalendarEvent[];
  onDateClick?: (date: Date, events: CalendarEvent[]) => void;
  size?: "compact" | "large";
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAYS_SHORT = ["S", "M", "T", "W", "T", "F", "S"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export const AppleMonthGrid = ({ 
  year, 
  month, 
  events, 
  onDateClick,
  size = "compact" 
}: AppleMonthGridProps) => {
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);

  const { days } = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    const days: (number | null)[] = [];
    
    // Empty cells before first day
    for (let i = 0; i < startDay; i++) {
      days.push(null);
    }
    
    // Days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return { days };
  }, [year, month]);

  const getEventsForDate = (day: number): CalendarEvent[] => {
    const checkDate = new Date(year, month, day);
    return events.filter((event) => {
      const eventDate = parseISO(event.date);
      const endDate = event.endDate ? parseISO(event.endDate) : eventDate;
      return isWithinInterval(checkDate, { start: eventDate, end: endDate }) || 
             isSameDay(checkDate, eventDate);
    });
  };

  const getEventChainInfo = (day: number): { 
    events: { event: CalendarEvent; isStart: boolean; isEnd: boolean; isMiddle: boolean }[] 
  } => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const dayEvents = getEventsForDate(day);
    
    return {
      events: dayEvents.map(event => {
        const isStart = event.date === dateStr;
        const isEnd = (event.endDate || event.date) === dateStr;
        const isMiddle = !isStart && !isEnd;
        return { event, isStart, isEnd, isMiddle };
      })
    };
  };

  const today = new Date();
  const isToday = (day: number) =>
    today.getFullYear() === year &&
    today.getMonth() === month &&
    today.getDate() === day;

  const isLarge = size === "large";
  const daysHeader = isLarge ? DAYS : DAYS_SHORT;

  return (
    <div className={cn(
      "bg-card border border-border rounded-2xl overflow-hidden transition-all duration-300",
      isLarge ? "p-6" : "p-4"
    )}>
      {/* Month Header */}
      <div className={cn(
        "flex items-center justify-between mb-4",
        isLarge && "mb-6"
      )}>
        <h3 className={cn(
          "font-semibold text-foreground",
          isLarge ? "text-xl" : "text-sm"
        )}>
          {MONTHS[month]}
          <span className="text-muted-foreground font-normal ml-2">{year}</span>
        </h3>
      </div>

      {/* Days Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysHeader.map((day, idx) => (
          <div
            key={`${day}-${idx}`}
            className={cn(
              "text-center font-medium text-muted-foreground",
              isLarge ? "text-sm py-2" : "text-[10px] py-1"
            )}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className={cn(
              isLarge ? "aspect-square min-h-[80px]" : "aspect-square"
            )} />;
          }

          const chainInfo = getEventChainInfo(day);
          const dayEvents = getEventsForDate(day);
          const hasEvents = dayEvents.length > 0;
          const currentDate = new Date(year, month, day);

          return (
            <HoverCard key={day} openDelay={200} closeDelay={100}>
              <HoverCardTrigger asChild>
                <button
                  onClick={() => onDateClick?.(currentDate, dayEvents)}
                  onMouseEnter={() => setHoveredDate(currentDate)}
                  onMouseLeave={() => setHoveredDate(null)}
                  className={cn(
                    "relative flex flex-col items-center justify-start rounded-xl transition-all duration-200",
                    isLarge ? "aspect-square min-h-[80px] p-2" : "aspect-square p-1",
                    "hover:bg-secondary/80",
                    hasEvents && "cursor-pointer"
                  )}
                >
                  {/* Day Number */}
                  <span
                    className={cn(
                      "relative z-10 flex items-center justify-center rounded-full transition-all",
                      isLarge ? "w-8 h-8 text-sm" : "w-6 h-6 text-xs",
                      isToday(day) && "bg-primary text-primary-foreground font-semibold",
                      !isToday(day) && hasEvents && "font-medium text-foreground",
                      !isToday(day) && !hasEvents && "text-foreground/70"
                    )}
                  >
                    {day}
                  </span>

                  {/* Event Indicators */}
                  {hasEvents && (
                    <div className={cn(
                      "flex gap-0.5 mt-1",
                      isLarge && "flex-col w-full gap-1 mt-2"
                    )}>
                      {chainInfo.events.slice(0, isLarge ? 3 : 2).map(({ event, isStart, isEnd }, idx) => (
                        <div
                          key={event.id}
                          className={cn(
                            "transition-all",
                            isLarge ? "w-full" : "w-1.5 h-1.5 rounded-full"
                          )}
                          style={isLarge ? {
                            backgroundColor: `${getCategoryColor(event.category)}15`,
                            borderLeft: `3px solid ${getCategoryColor(event.category)}`,
                            padding: "2px 6px",
                            borderRadius: "4px",
                            marginLeft: isStart ? "0" : "-4px",
                            marginRight: isEnd ? "0" : "-4px",
                          } : {
                            backgroundColor: getCategoryColor(event.category)
                          }}
                        >
                          {isLarge && (
                            <span className="text-[10px] line-clamp-1 text-foreground/80">
                              {event.title}
                            </span>
                          )}
                        </div>
                      ))}
                      {dayEvents.length > (isLarge ? 3 : 2) && (
                        <span className={cn(
                          "text-muted-foreground",
                          isLarge ? "text-[10px]" : "text-[8px]"
                        )}>
                          +{dayEvents.length - (isLarge ? 3 : 2)}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              </HoverCardTrigger>

              {hasEvents && (
                <HoverCardContent 
                  side="right" 
                  align="start"
                  className="w-80 p-0 overflow-hidden"
                >
                  <div className="bg-gradient-to-br from-primary/5 to-secondary/30 p-4">
                    <p className="font-semibold text-foreground">
                      {format(currentDate, "EEEE, MMMM d")}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {dayEvents.length} event{dayEvents.length > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="p-3 space-y-2 max-h-64 overflow-y-auto">
                    {dayEvents.map((event) => (
                      <div
                        key={event.id}
                        className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                      >
                        <div
                          className="w-1 h-full min-h-[40px] rounded-full flex-shrink-0"
                          style={{ backgroundColor: getCategoryColor(event.category) }}
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm text-foreground line-clamp-2">
                            {event.title}
                          </h4>
                          {event.description && (
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {event.description}
                            </p>
                          )}
                          {event.endDate && event.endDate !== event.date && (
                            <p className="text-[10px] text-muted-foreground mt-1.5 flex items-center gap-1">
                              <span className="w-3 h-px bg-muted-foreground/50" />
                              Through {format(parseISO(event.endDate), "MMM d")}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </HoverCardContent>
              )}
            </HoverCard>
          );
        })}
      </div>
    </div>
  );
};

export default AppleMonthGrid;
