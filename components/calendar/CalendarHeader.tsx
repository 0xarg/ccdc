import { ChevronLeft, ChevronRight, List, Grid3X3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ViewMode = "year" | "season" | "month" | "week";
export type DisplayMode = "grid" | "list";

interface CalendarHeaderProps {
  title: string;
  subtitle?: string;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  displayMode: DisplayMode;
  setDisplayMode: (mode: DisplayMode) => void;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
}

export const CalendarHeader = ({
  title,
  subtitle,
  viewMode,
  setViewMode,
  displayMode,
  setDisplayMode,
  onPrevious,
  onNext,
  onToday,
}: CalendarHeaderProps) => {
  const viewModes: ViewMode[] = ["year", "season", "month", "week"];

  return (
    <div className="space-y-6">
      {/* Title Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Calendar
          </h1>
          <p className="text-muted-foreground mt-1">
            Academic year events and important dates
          </p>
        </div>

        {/* Display Mode Toggle */}
        <div className="flex items-center gap-2 bg-secondary/50 rounded-xl p-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDisplayMode("grid")}
            className={cn(
              "rounded-lg",
              displayMode === "grid" && "bg-background shadow-sm"
            )}
          >
            <Grid3X3 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDisplayMode("list")}
            className={cn(
              "rounded-lg",
              displayMode === "list" && "bg-background shadow-sm"
            )}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Navigation Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Period Navigation */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={onPrevious}
            className="rounded-full h-10 w-10 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          
          <div className="min-w-[200px]">
            <h2 className="text-xl font-bold text-foreground">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            )}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={onNext}
            className="rounded-full h-10 w-10 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onToday}
            className="ml-2 text-primary hover:text-primary cursor-pointer"
          >
            Today
          </Button>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 bg-secondary rounded-full p-1">
          {viewModes.map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-full transition-all capitalize cursor-pointer",
                viewMode === mode
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CalendarHeader;
