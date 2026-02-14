import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { filterCategories, EventCategory } from "@/data/calendarEvents";

interface CalendarFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategories: EventCategory[];
  setSelectedCategories: (categories: EventCategory[]) => void;
  onReset: () => void;
}

export const CalendarFilters = ({
  searchQuery,
  setSearchQuery,
  selectedCategories,
  setSelectedCategories,
  onReset,
}: CalendarFiltersProps) => {
  const handleCategoryChange = (category: EventCategory, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, category]);
    } else {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    }
  };

  const handleGroupChange = (subcategories: { id: EventCategory }[], checked: boolean) => {
    const categoryIds = subcategories.map((s) => s.id);
    if (checked) {
      const newCategories = [...new Set([...selectedCategories, ...categoryIds])];
      setSelectedCategories(newCategories);
    } else {
      setSelectedCategories(selectedCategories.filter((c) => !categoryIds.includes(c)));
    }
  };

  const isGroupChecked = (subcategories: { id: EventCategory }[]) => {
    return subcategories.every((s) => selectedCategories.includes(s.id));
  };

  const isGroupIndeterminate = (subcategories: { id: EventCategory }[]) => {
    const checkedCount = subcategories.filter((s) => selectedCategories.includes(s.id)).length;
    return checkedCount > 0 && checkedCount < subcategories.length;
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search calendar..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-secondary/50 border-0 rounded-xl"
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Search by</h3>
        <button
          onClick={onReset}
          className="text-sm text-primary cursor-pointer hover:underline font-medium transition-colors"
        >
          Reset Filters
        </button>
      </div>

      {/* Filter Categories */}
      <div className="space-y-5">
        {filterCategories.map((group) => (
          <div key={group.id} className="space-y-3">
            {/* Group Header */}
            <label className="flex items-center gap-3 cursor-pointer group">
              <div
                className="w-1 h-5 rounded-full"
                style={{ backgroundColor: group.color }}
              />
              <Checkbox
                checked={isGroupChecked(group.subcategories)}
                // @ts-ignore - indeterminate is valid but not in types
                data-state={isGroupIndeterminate(group.subcategories) ? "indeterminate" : undefined}
                onCheckedChange={(checked) =>
                  handleGroupChange(group.subcategories, checked as boolean)
                }
                className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                {group.label}
              </span>
            </label>

            {/* Subcategories */}
            <div className="ml-8 space-y-2.5">
              {group.subcategories.map((sub) => (
                <label
                  key={sub.id}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <Checkbox
                    checked={selectedCategories.includes(sub.id)}
                    onCheckedChange={(checked) =>
                      handleCategoryChange(sub.id, checked as boolean)
                    }
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {sub.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarFilters;
