"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { createPortal } from "react-dom";

interface Language {
  code: string;
  name: string;
  flag: string;
}

const languages: Language[] = [
  { code: "EN", name: "English", flag: "🇺🇸" },
  { code: "ES", name: "Spanish", flag: "🇪🇸" },
  { code: "KO", name: "Korean", flag: "🇰🇷" },
  { code: "ZH", name: "Chinese", flag: "🇨🇳" },
  { code: "VI", name: "Vietnamese", flag: "🇻🇳" },
  { code: "AR", name: "Arabic", flag: "🇸🇦" },
  { code: "FR", name: "French", flag: "🇫🇷" },
  { code: "DE", name: "German", flag: "🇩🇪" },
  { code: "PT", name: "Portuguese", flag: "🇧🇷" },
  { code: "IT", name: "Italian", flag: "🇮🇹" },
  { code: "JA", name: "Japanese", flag: "🇯🇵" },
  { code: "HI", name: "Hindi", flag: "🇮🇳" },
  { code: "RU", name: "Russian", flag: "🇷🇺" },
  { code: "TR", name: "Turkish", flag: "🇹🇷" },
  { code: "TH", name: "Thai", flag: "🇹🇭" },
  { code: "PL", name: "Polish", flag: "🇵🇱" },
  { code: "NL", name: "Dutch", flag: "🇳🇱" },
  { code: "SV", name: "Swedish", flag: "🇸🇪" },
  { code: "UK", name: "Ukrainian", flag: "🇺🇦" },
  { code: "AM", name: "Amharic", flag: "🇪🇹" },
];

interface LanguageSelectorProps {
  className?: string;
}

const LanguageSelector = ({ className }: LanguageSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<Language>(languages[0]);
  const [search, setSearch] = useState("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [pos, setPos] = useState({ top: 0, right: 0 });

  const updatePos = useCallback(() => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPos({
        top: rect.bottom + 8,
        right: window.innerWidth - rect.right,
      });
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) {
      updatePos();
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  }, [isOpen, updatePos]);

  const filtered = languages.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center cursor-pointer gap-1.5 text-white/90 hover:text-white text-sm font-normal transition-colors",
          className
        )}
      >
        <span className="text-lg leading-none">{selected.flag}</span>
        <ChevronDown
          className={cn(
            "w-3 h-3 transition-transform duration-200 cursor-pointer",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={dropdownRef}
            className="fixed w-64 bg-white rounded-xl shadow-2xl border border-border/50 z-[9999] overflow-hidden animate-fade-in"
            style={{ top: pos.top, right: pos.right }}
          >
            {/* Search */}
            <div className="p-3 border-b border-border/50">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  ref={searchRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search language..."
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {/* Language list */}
            <div className="max-h-72 overflow-y-auto">
              {filtered.length === 0 ? (
                <p className="text-sm text-muted-foreground px-4 py-3">
                  No results
                </p>
              ) : (
                filtered.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setSelected(lang);
                      setIsOpen(false);
                      setSearch("");
                    }}
                    className={cn(
                      "w-full flex items-center cursor-pointer gap-4 px-4 py-3 transition-colors",
                      selected.code === lang.code
                        ? "bg-primary/5"
                        : "hover:bg-muted/50"
                    )}
                  >
                    <span className="text-2xl leading-none">{lang.flag}</span>
                    <div className="text-left">
                      <span
                        className={cn(
                          "block text-sm font-bold leading-tight",
                          selected.code === lang.code
                            ? "text-primary"
                            : "text-foreground"
                        )}
                      >
                        {lang.code}
                      </span>
                      <span className="block text-xs text-muted-foreground leading-tight mt-0.5">
                        {lang.name}
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default LanguageSelector;
