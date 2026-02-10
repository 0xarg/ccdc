import { cn } from "@/lib/utils";
import { CalendarEvent, getCategoryColor } from "@/data/calendarEvents";
import { format, parseISO } from "date-fns";
import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react";

interface EventCardProps {
  event: CalendarEvent;
  variant?: "compact" | "full";
  className?: string;
}

export const EventCard = ({ event, variant = "full", className }: EventCardProps) => {
  const color = getCategoryColor(event.category);
  const eventDate = parseISO(event.date);
  const endDate = event.endDate ? parseISO(event.endDate) : null;
  const isMultiDay = endDate && event.endDate !== event.date;

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "flex items-center gap-3 p-3 rounded-xl transition-all hover:bg-secondary/50",
          className
        )}
      >
        <div
          className="w-1 h-10 rounded-full flex-shrink-0"
          style={{ backgroundColor: color }}
        />
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm text-foreground truncate">
            {event.title}
          </p>
          <p className="text-xs text-muted-foreground">
            {format(eventDate, "MMM d")}
            {isMultiDay && ` - ${format(endDate, "MMM d")}`}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "bg-card border border-border rounded-2xl overflow-hidden transition-all duration-300",
        "hover:shadow-xl hover:-translate-y-1 group",
        className
      )}
    >
      {/* Color Banner */}
      <div
        className="h-2"
        style={{ backgroundColor: color }}
      />

      <div className="p-5">
        {/* Category Badge */}
        <span
          className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-3"
          style={{
            backgroundColor: `${color}15`,
            color: color,
          }}
        >
          {event.category.replace(/-/g, " ")}
        </span>

        {/* Title */}
        <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
          {event.title}
        </h3>

        {/* Description */}
        {event.description && (
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
            {event.description}
          </p>
        )}

        {/* Details */}
        <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>
              {format(eventDate, "EEEE, MMMM d, yyyy")}
            </span>
          </div>

          {isMultiDay && (
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>
                Through {format(endDate, "MMMM d")}
              </span>
            </div>
          )}
        </div>

        {/* Link */}
        {event.link && (
          <a
            href={event.link}
            className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-primary hover:underline"
          >
            Learn more
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
};

export default EventCard;
