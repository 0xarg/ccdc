"use client";
import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { CalendarEvent, getCategoryColor } from "@/data/calendarEvents";
import { format, parseISO, isToday, isTomorrow, isThisWeek, isThisMonth, isPast } from "date-fns";

interface EventListViewProps {
  events: CalendarEvent[];
  showPast?: boolean;
  startDate?: Date;
  endDate?: Date;
}

interface GroupedEvents {
  label: string;
  events: CalendarEvent[];
}

export const EventListView = ({ events, showPast = false, startDate, endDate }: EventListViewProps) => {
  const groupedEvents = useMemo(() => {
    const now = new Date();
    const sortedEvents = [...events].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    // Filter by date range if provided
    let filtered = sortedEvents;
    
    if (startDate || endDate) {
      filtered = filtered.filter(e => {
        const eventDate = parseISO(e.date);
        const eventEndDate = e.endDate ? parseISO(e.endDate) : eventDate;
        
        // Event is in range if it starts before range end and ends after range start
        const afterStart = !startDate || eventDate >= startDate || eventEndDate >= startDate;
        const beforeEnd = !endDate || eventDate <= endDate;
        
        return afterStart && beforeEnd;
      });
    } else {
      // Default behavior: filter past events unless showPast is true
      filtered = showPast 
        ? filtered 
        : filtered.filter(e => !isPast(parseISO(e.date)) || isToday(parseISO(e.date)));
    }

    const groups: GroupedEvents[] = [];
    const todayEvents: CalendarEvent[] = [];
    const tomorrowEvents: CalendarEvent[] = [];
    const thisWeekEvents: CalendarEvent[] = [];
    const thisMonthEvents: CalendarEvent[] = [];
    const laterEvents: CalendarEvent[] = [];

    filtered.forEach(event => {
      const eventDate = parseISO(event.date);
      if (isToday(eventDate)) {
        todayEvents.push(event);
      } else if (isTomorrow(eventDate)) {
        tomorrowEvents.push(event);
      } else if (isThisWeek(eventDate)) {
        thisWeekEvents.push(event);
      } else if (isThisMonth(eventDate)) {
        thisMonthEvents.push(event);
      } else {
        laterEvents.push(event);
      }
    });

    if (todayEvents.length) groups.push({ label: "Today", events: todayEvents });
    if (tomorrowEvents.length) groups.push({ label: "Tomorrow", events: tomorrowEvents });
    if (thisWeekEvents.length) groups.push({ label: "This Week", events: thisWeekEvents });
    if (thisMonthEvents.length) groups.push({ label: "This Month", events: thisMonthEvents });
    if (laterEvents.length) groups.push({ label: "Upcoming", events: laterEvents });

    return groups;
  }, [events, showPast, startDate, endDate]);

  if (groupedEvents.length === 0) {
    return (
      <div className="bg-card border border-border rounded-2xl p-12 text-center">
        <p className="text-muted-foreground">No upcoming events</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {groupedEvents.map((group) => (
        <div key={group.label}>
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            {group.label}
          </h3>
          <div className="space-y-3">
            {group.events.map((event) => {
              const eventDate = parseISO(event.date);
              const endDate = event.endDate ? parseISO(event.endDate) : null;
              const color = getCategoryColor(event.category);
              
              return (
                <div
                  key={event.id}
                  className={cn(
                    "bg-card border border-border rounded-2xl p-5 transition-all duration-300",
                    "hover:shadow-lg hover:-translate-y-0.5 cursor-pointer group"
                  )}
                >
                  <div className="flex items-start gap-4">
                    {/* Date Badge */}
                    <div className="flex-shrink-0 text-center min-w-[50px]">
                      <p className="text-xs font-medium text-muted-foreground uppercase">
                        {format(eventDate, "MMM")}
                      </p>
                      <p className="text-2xl font-bold text-foreground">
                        {format(eventDate, "d")}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {format(eventDate, "EEE")}
                      </p>
                    </div>

                    {/* Event Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {event.title}
                          </h4>
                          {event.description && (
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                              {event.description}
                            </p>
                          )}
                        </div>
                        
                        {/* Category Badge */}
                        <span
                          className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium"
                          style={{
                            backgroundColor: `${color}15`,
                            color: color,
                          }}
                        >
                          {event.category.replace(/-/g, " ")}
                        </span>
                      </div>

                      {/* Duration for multi-day events */}
                      {endDate && event.endDate !== event.date && (
                        <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                          <div 
                            className="h-px flex-1 max-w-[60px]"
                            style={{ backgroundColor: color }}
                          />
                          <span>
                            Through {format(endDate, "EEEE, MMMM d")}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default EventListView;
