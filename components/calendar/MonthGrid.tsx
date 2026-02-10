"use client";
import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { CalendarEvent, getCategoryColor } from "@/data/calendarEvents";

interface MonthGridProps {
  year: number;
  month: number; // 0-indexed (0 = January)
  events: CalendarEvent[];
  onDateClick?: (date: Date, events: CalendarEvent[]) => void;
}

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
];

export const MonthGrid = ({ year, month, events, onDateClick }: MonthGridProps) => {
  const { days, startDay, daysInMonth } = useMemo(() => {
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
    
    return { days, startDay, daysInMonth };
  }, [year, month]);

  const getEventsForDate = (day: number): CalendarEvent[] => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((event) => {
      const eventDate = new Date(event.date);
      const endDate = event.endDate ? new Date(event.endDate) : eventDate;
      const checkDate = new Date(dateStr);
      return checkDate >= eventDate && checkDate <= endDate;
    });
  };

  const hasEventRange = (day: number): { isStart: boolean; isEnd: boolean; isMiddle: boolean; color: string } | null => {
    const dateEvents = getEventsForDate(day);
    if (dateEvents.length === 0) return null;

    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const event = dateEvents[0];
    const isStart = event.date === dateStr;
    const isEnd = (event.endDate || event.date) === dateStr;
    const isMiddle = !isStart && !isEnd;

    return {
      isStart,
      isEnd,
      isMiddle,
      color: getCategoryColor(event.category),
    };
  };

  return (
    <div className="bg-card border border-border rounded-xl p-4 hover:shadow-lg transition-shadow duration-300">
      {/* Month Header */}
      <h3 className="text-center font-bold text-sm text-foreground mb-3 tracking-wide">
        {MONTHS[month]}
      </h3>

      {/* Days Header */}
      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {DAYS.map((day) => (
          <div
            key={day}
            className="text-center text-[10px] font-medium text-muted-foreground py-1"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const eventRange = hasEventRange(day);
          const dayEvents = getEventsForDate(day);
          const today = new Date();
          const isToday =
            today.getFullYear() === year &&
            today.getMonth() === month &&
            today.getDate() === day;

          return (
            <button
              key={day}
              onClick={() => onDateClick?.(new Date(year, month, day), dayEvents)}
              className={cn(
                "aspect-square flex items-center justify-center text-xs relative transition-all duration-200",
                "hover:bg-secondary rounded",
                isToday && "font-bold",
                dayEvents.length > 0 && "cursor-pointer"
              )}
            >
              {/* Event Range Background */}
              {eventRange && (
                <div
                  className={cn(
                    "absolute inset-y-1 inset-x-0",
                    eventRange.isStart && "rounded-l-md left-1",
                    eventRange.isEnd && "rounded-r-md right-1",
                    eventRange.isMiddle && "rounded-none"
                  )}
                  style={{
                    backgroundColor: `${eventRange.color}20`,
                    borderTop: `2px solid ${eventRange.color}`,
                    borderBottom: `2px solid ${eventRange.color}`,
                    borderLeft: eventRange.isStart ? `2px solid ${eventRange.color}` : "none",
                    borderRight: eventRange.isEnd ? `2px solid ${eventRange.color}` : "none",
                  }}
                />
              )}

              {/* Day Number */}
              <span
                className={cn(
                  "relative z-10",
                  isToday && "bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center",
                  eventRange && !isToday && "font-medium"
                )}
              >
                {day}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MonthGrid;
