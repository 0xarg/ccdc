import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { CalendarEvent, getCategoryColor } from "@/data/calendarEvents";
import { format, addDays, startOfWeek, parseISO, isSameDay, isWithinInterval } from "date-fns";

interface WeekViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onDateClick?: (date: Date, events: CalendarEvent[]) => void;
}

export const WeekView = ({ currentDate, events, onDateClick }: WeekViewProps) => {
  const weekDays = useMemo(() => {
    const start = startOfWeek(currentDate, { weekStartsOn: 0 });
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }, [currentDate]);

  const getEventsForDate = (date: Date): CalendarEvent[] => {
    return events.filter((event) => {
      const eventDate = parseISO(event.date);
      const endDate = event.endDate ? parseISO(event.endDate) : eventDate;
      return isWithinInterval(date, { start: eventDate, end: endDate }) || 
             isSameDay(date, eventDate);
    });
  };

  const today = new Date();

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      {/* Week Header */}
      <div className="grid grid-cols-7 border-b border-border">
        {weekDays.map((day) => {
          const isToday = isSameDay(day, today);
          const dayEvents = getEventsForDate(day);
          
          return (
            <button
              key={day.toISOString()}
              onClick={() => onDateClick?.(day, dayEvents)}
              className={cn(
                "flex flex-col items-center py-4 px-2 transition-colors hover:bg-secondary/50",
                isToday && "bg-primary/5"
              )}
            >
              <span className="text-xs font-medium text-muted-foreground uppercase">
                {format(day, "EEE")}
              </span>
              <span
                className={cn(
                  "mt-1 w-10 h-10 flex items-center justify-center rounded-full text-lg font-semibold transition-colors",
                  isToday && "bg-primary text-primary-foreground"
                )}
              >
                {format(day, "d")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Events for each day */}
      <div className="grid grid-cols-7 min-h-[400px]">
        {weekDays.map((day) => {
          const dayEvents = getEventsForDate(day);
          const isToday = isSameDay(day, today);

          return (
            <div
              key={day.toISOString()}
              className={cn(
                "border-r border-border last:border-r-0 p-2",
                isToday && "bg-primary/5"
              )}
            >
              {dayEvents.length === 0 ? (
                <p className="text-xs text-muted-foreground/50 text-center mt-4">
                  No events
                </p>
              ) : (
                <div className="space-y-2">
                  {dayEvents.map((event) => (
                    <div
                      key={event.id}
                      className="p-2 rounded-lg transition-all hover:scale-[1.02] cursor-pointer"
                      style={{
                        backgroundColor: `${getCategoryColor(event.category)}15`,
                        borderLeft: `3px solid ${getCategoryColor(event.category)}`,
                      }}
                    >
                      <p className="text-xs font-medium text-foreground line-clamp-2">
                        {event.title}
                      </p>
                      {event.endDate && event.endDate !== event.date && (
                        <p className="text-[10px] text-muted-foreground mt-1">
                          Through {format(parseISO(event.endDate), "MMM d")}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeekView;
