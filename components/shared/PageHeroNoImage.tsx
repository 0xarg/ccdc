"use client";
import { cn } from "@/lib/utils";
import { useTypewriter } from "@/hooks/use-typewriter";
import Image, { StaticImageData } from "next/image";

interface PageHeroProps {
  breadcrumb: string;
  title: string;
  backgroundImage?: StaticImageData;
  className?: string;
}

export const PageHeroNoImage = ({ breadcrumb, title, backgroundImage, className }: PageHeroProps) => {
  const { displayText, isComplete } = useTypewriter({ text: title, speed: 50 });

  return (
    <section className={cn("relative h-[35vh] min-h-[240px] flex items-end", className)}>
    

      {/* Content */}
      <div className="container-wide relative z-10 pb-12">
        <p className="text-foreground text-sm font-medium uppercase tracking-widest mb-3">
          {breadcrumb}
        </p>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
          {displayText}
          {!isComplete && <span className="animate-pulse">|</span>}
        </h1>
      </div>
    </section>
  );
};

export default PageHeroNoImage;
