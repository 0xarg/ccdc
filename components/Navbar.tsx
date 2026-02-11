"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Menu, X, ChevronDown, Phone, PersonStanding, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import logo from "../assets/logo.svg";

interface SubItem {
  title: string;
  href: string;
}

interface NavItem {
  title: string;
  href?: string;
  items?: SubItem[];
}

const navItems: NavItem[] = [
  {
    title: "About",
    href: "/about",
    items: [
      { title: "Mission & Vision", href: "/about#mission-vision" },
      { title: "Welcome Letter", href: "/about#welcome-letter" },
      { title: "History", href: "/about#history" },
      { title: "Accreditation & Affiliations", href: "/about/accreditation" },
      { title: "Memorandum of Understanding", href: "/about/mou" },
    ],
  },
  {
    title: "Programs",
    href: "/programs",
    items: [
      { title: "Program Finder", href: "/programs/finder" },
      { title: "Global Education Programs", href: "/programs/global-education" },
      { title: "Online Learning", href: "/programs/online-learning" },
      { title: "Faculty", href: "/programs/faculty" },
    ],
  },
  {
    title: "Admissions & Tuition",
    href: "/admissions",
    items: [
      { title: "Tuition & Costs", href: "/admissions/tuition-costs" },
      { title: "How to Apply", href: "/admissions/how-to-apply" },
      { title: "Financial Aid", href: "/admissions/financial-aid" },
      { title: "FAFSA FAQ", href: "/admissions/fafsa-faq" },
    ],
  },
  {
    title: "Student Services",
    href: "/student-services",
    items: [
      { title: "Policies", href: "/student-services/policies" },
      { title: "Library", href: "/student-services/library" },
      { title: "CANVAS", href: "/student-services/canvas" },
    ],
  },
];

interface Language {
  code: string;
  name: string;
  flag: string;
}

const languages: Language[] = [
  { code: 'EN', name: 'English', flag: '🇺🇸' },
  { code: 'ES', name: 'Spanish', flag: '🇪🇸' },
  { code: 'KO', name: 'Korean', flag: '🇰🇷' },
  { code: 'ZH', name: 'Chinese', flag: '🇨🇳' },
  { code: 'VI', name: 'Vietnamese', flag: '🇻🇳' },
  { code: 'AR', name: 'Arabic', flag: '🇸🇦' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileItem, setOpenMobileItem] = useState<string | null>(null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[0]);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, right: 0 });
  const languageDropdownRef = useRef<HTMLDivElement>(null);
  const languageButtonRef = useRef<HTMLButtonElement>(null);

  const pathname = usePathname();
  const router = useRouter();

  // Handle hash scrolling after navigation
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          const navbarHeight = 80;
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: elementPosition - navbarHeight, behavior: 'smooth' });
        }, 100);
      }
    }
  }, [pathname]);

  const handleNavClick = (href: string) => {
    const hasHash = href.includes('#');
    if (hasHash) {
      const [path, hash] = href.split('#');
      const targetPath = path || pathname;
      
      // If we're already on the target page, just scroll
      if (pathname === targetPath || (targetPath === '/about' && pathname === '/about')) {
        const element = document.getElementById(hash);
        if (element) {
          const navbarHeight = 80;
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: elementPosition - navbarHeight, behavior: 'smooth' });
        }
      } else {
        // Navigate to the page with hash
        router.push(href);
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenMobileItem(null);
  }, [pathname]);

  // Close language dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (languageDropdownRef.current && !languageDropdownRef.current.contains(event.target as Node)) {
        setIsLanguageDropdownOpen(false);
      }
    };

    if (isLanguageDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isLanguageDropdownOpen]);

  const isActiveRoute = (href?: string) => {
    if (!href) return false;
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
            {/* Top utility bar - hides on scroll */}
      <div
        className={cn(
          "transition-all duration-500 overflow-hidden",
          isScrolled ? "h-0 opacity-0" : "h-10 opacity-100"
        )}
      >
        <div className="h-full ">
          <div className="container-wide h-full flex items-center justify-end gap-4">
            <a 
              href="/calendar" 
              className="flex items-center gap-2 text-white/90 hover:text-white text-sm transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              Calendar
            </a>
            <span className="text-white/40">|</span>
            <a 
              href="https://ccdc.instructure.com/login/canvas" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/90 hover:text-white text-sm font-medium transition-colors"
            >
              CANVAS
            </a>
            <span className="text-white/40">|</span>
             <Link 
              href="/contact"
              className="flex items-center gap-2 text-white/90 hover:text-white text-sm font-normal transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              Contact
            </Link>
            <span className="text-white/40">|</span>
             <Link 
              href="#"
              className="flex items-center gap-2 text-white/90 hover:text-white text-sm font-normal transition-colors"
            >
              <UserCircle className="w-3.5 h-3.5" />
              Login
            </Link>
            <span className="text-white/40">|</span>
            {/* Language Dropdown */}
            <div className="relative" ref={languageDropdownRef}>
              <button
              
                ref={languageButtonRef}
                onClick={() => {
                  if (languageButtonRef.current) {
                    const rect = languageButtonRef.current.getBoundingClientRect();
                    setDropdownPosition({
                      top: rect.bottom + 8,
                      right: window.innerWidth - rect.right
                    });
                  }
                  setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
                }}
                className="flex items-center gap-2 text-white/90 hover:text-white text-sm font-normal transition-all duration-200 hover:scale-105"
              >
                <span className="text-lg">{selectedLanguage.flag}</span>
                <ChevronDown className={cn(
                  "w-3 h-3 transition-transform duration-200",
                  isLanguageDropdownOpen && "rotate-180"
                )} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Language Dropdown Portal - Rendered outside overflow container */}
      {isLanguageDropdownOpen && (
        <div 
          className="fixed w-48 bg-white rounded-xl shadow-2xl border border-border/50 overflow-hidden z-[9999] animate-fade-in"
          style={{ top: `${dropdownPosition.top}px`, right: `${dropdownPosition.right}px` }}
        >
          <div className="py-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setSelectedLanguage(lang);
                  setIsLanguageDropdownOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200 relative group",
                  selectedLanguage.code === lang.code
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-foreground hover:bg-primary/5 hover:text-primary"
                )}
              >
                <span className="text-xl">{lang.flag}</span>
                <div className="flex-1 text-left">
                  <div className="font-medium">{lang.code}</div>
                  <div className="text-xs text-muted-foreground group-hover:text-primary/70">{lang.name}</div>
                </div>
                {selectedLanguage.code === lang.code && (
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 0 010 1.414l-8 8a1 0 01-1.414 0l-4-4a1 0 011.414-1.414L8 12.586l7.293-7.293a1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main navbar */}
      <div
        className={cn(
          "transition-all duration-500",
          isScrolled
            ? "bg-white shadow-lg py-2"
            : "py-4"
        )}
      >
        <div className="container-wide">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className={cn(
                "w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300",
                isScrolled ? "size-14" : ""
              )}>
                <Image src={logo} alt="Columbia College DC"  className="w-full h-full object-contain" />
              </div>
              <div className="hidden sm:block">
                <span className={cn(
                  "font-serif text-xl font-bold tracking-tight transition-colors duration-300",
                  isScrolled ? "text-foreground" : "text-white"
                )}>
                  Columbia College DC
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.title}
                  className="relative"
                  onMouseEnter={() => setHoveredItem(item.title)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {/* Nav Item - Link or Button */}
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={cn(
                        "h-12 px-4 text-sm font-medium transition-all duration-300 flex items-center gap-1 relative group",
                        isScrolled 
                            ? "text-foreground" 
                          : "text-white/90",
                        (hoveredItem === item.title || isActiveRoute(item.href)) && "!text-primary"
                      )}
                    >
                      <span className="relative">
                        {item.title}
                        <span className={cn(
                          "absolute -bottom-1 left-0 w-full h-0.5 bg-primary transform origin-left transition-transform duration-300",
                          (hoveredItem === item.title || isActiveRoute(item.href)) ? "scale-x-100" : "scale-x-0"
                        )} />
                      </span>
                      {item.items && item.items.length > 0 && (
                        <ChevronDown 
                          className={cn(
                            "w-3 h-3 transition-transform duration-300",
                            hoveredItem === item.title && "rotate-180"
                          )} 
                        />
                      )}
                    </Link>
                  ) : (
                    <button
                      className={cn(
                        "h-12 px-4 text-sm font-medium transition-all duration-300 flex items-center gap-1 relative group",
                        isScrolled 
                          ? "text-foreground" 
                          : "text-white/90",
                        hoveredItem === item.title && "!text-primary"
                      )}
                    >
                      <span className="relative">
                        {item.title}
                        <span className={cn(
                          "absolute -bottom-1 left-0 w-full h-0.5 bg-primary transform origin-left transition-transform duration-300",
                          hoveredItem === item.title ? "scale-x-100" : "scale-x-0"
                        )} />
                      </span>
                      {item.items && item.items.length > 0 && (
                        <ChevronDown 
                          className={cn(
                            "w-3 h-3 transition-transform duration-300",
                            hoveredItem === item.title && "rotate-180"
                          )} 
                        />
                      )}
                    </button>
                  )}
                  
                  {/* Dropdown - positioned under the specific link */}
                  {item.items && item.items.length > 0 && (
                    <div className={cn(
                      "absolute top-full left-0 pt-2 transition-all duration-300",
                      hoveredItem === item.title 
                        ? "opacity-100 visible translate-y-0" 
                        : "opacity-0 invisible -translate-y-2"
                    )}>
                      <div className="w-64 bg-white/95 backdrop-blur-xl border-t-4 border-primary shadow-2xl rounded-lg overflow-hidden">
                        <ul className="py-2">
                          {item.items.map((subItem) => {
                            const isHashLink = subItem.href.includes('#');
                            return (
                              <li key={subItem.title}>
                                {isHashLink ? (
                                  <button
                                    onClick={() => {
                                      handleNavClick(subItem.href);
                                      setHoveredItem(null);
                                    }}
                                    className={cn(
                                      "block w-full text-left py-3 px-5 text-sm text-foreground transition-all duration-200 font-medium relative group/link",
                                      "hover:text-primary hover:bg-primary/5"
                                    )}
                                  >
                                    <span className="relative">
                                      {subItem.title}
                                      <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover/link:w-full" />
                                    </span>
                                  </button>
                                ) : (
                                  <Link
                                    href={subItem.href}
                                    className={cn(
                                      "block py-3 px-5 text-sm text-foreground transition-all duration-200 font-medium relative group/link",
                                      "hover:text-primary hover:bg-primary/5",
                                      isActiveRoute(subItem.href) && "text-primary bg-primary/5"
                                    )}
                                  >
                                    <span className="relative">
                                      {subItem.title}
                                      <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover/link:w-full" />
                                    </span>
                                  </Link>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {/* Research link */}
              <Link
                href="/alumni"
                className={cn(
                  "h-12 px-4 text-sm font-medium transition-all duration-300 flex items-center relative group",
                  isScrolled 
                    ? "text-foreground hover:text-primary" 
                    : "text-white/90 hover:text-primary"
                )}
              >
                <span className="relative">
                  Alumni
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary transform origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100" />
                </span>
              </Link>

              {/* CTA Button */}
              <Button
                className={cn(
                  "ml-4 font-semibold transition-all duration-300 hover:scale-105 cursor-pointer rounded-full",
                  isScrolled 
                    ? "bg-primary text-white hover:bg-primary-dark" 
                    : "bg-white text-primary hover:bg-white/90"
                )}
              >
                Apply Now
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "lg:hidden p-2 transition-colors",
                isScrolled ? "text-foreground" : "text-white"
              )}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-border shadow-lg animate-fade-in">
          <div className="container-wide py-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.title}>
                <div className="flex items-center">
                  {item.href ? (
                    <Link
                    href={item.href}
                      className={cn(
                        "flex-1 py-3 font-medium transition-colors duration-200",
                        isActiveRoute(item.href) ? "text-primary" : "text-foreground hover:text-primary"
                      )}
                    >
                      {item.title}
                    </Link>
                  ) : (
                    <span className="flex-1 py-3 font-medium text-foreground">
                      {item.title}
                    </span>
                  )}
                  {item.items && item.items.length > 0 && (
                    <button
                      onClick={() => setOpenMobileItem(openMobileItem === item.title ? null : item.title)}
                      className="p-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ChevronDown 
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          openMobileItem === item.title && "rotate-180"
                        )} 
                      />
                    </button>
                  )}
                </div>
                {item.items && openMobileItem === item.title && (
                  <div className="pl-4 pb-2 space-y-1 animate-fade-in">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.title}
                        href={subItem.href}
                        className={cn(
                          "block py-2 transition-colors duration-200",
                          isActiveRoute(subItem.href) ? "text-primary" : "text-muted-foreground hover:text-primary"
                        )}
                      >
                        {subItem.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Button className="w-full bg-primary hover:bg-primary-dark text-white rounded-full">
                Apply Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
