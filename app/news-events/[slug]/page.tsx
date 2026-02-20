"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Clock, User, ExternalLink, Share2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
import { Button } from "@/components/ui/button";
import { format, parseISO } from "date-fns";
import {
  newsEvents,
  getCategoryColor,
  getCategoryLabel,
} from "@/data/newsEvents";

const NewsEventDetail = () => {
  const params = useParams<{ slug: string }>();
  const slug = params.slug as string;
  const event = newsEvents.find((e) => e.slug === slug);
  const relatedEvents = newsEvents.filter((e) => e.slug !== slug && e.category === event?.category).slice(0, 3);

  if (!event) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-16 pb-16 mt-36 text-center container-wide">
          <h1 className="font-serif text-4xl font-bold mb-4">Event Not Found</h1>
          <p className="text-muted-foreground mb-8">The news or event you're looking for doesn't exist.</p>
          <Link href="/news-events">
            <Button>Back to News & Events</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const color = getCategoryColor(event.category);
  const eventDate = parseISO(event.date);
  const endDate = event.endDate ? parseISO(event.endDate) : null;
  const isMultiDay = endDate && event.endDate !== event.date;

  // Parse fullContent into paragraphs / sections
  const contentParagraphs = event.fullContent.split("\n\n");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Image */}
      <div className="relative h-[45vh] min-h-[320px] max-h-[520px] overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10" />

        {/* Back Link */}
        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="container-wide -mt-4">
            <Link
              href="/news-events"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to News & Events
            </Link>
          </div>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 container-wide pb-8">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 text-white"
            style={{ backgroundColor: color }}
          >
            {getCategoryLabel(event.category)}
          </span>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            {event.title}
          </h1>
        </div>
      </div>

      {/* Content Area */}
      <section className="py-10">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Excerpt */}
              <p className="text-lg text-foreground font-medium leading-relaxed border-l-4 pl-5" style={{ borderColor: color }}>
                {event.excerpt}
              </p>

              {/* Full Content */}
              <div className="prose prose-lg max-w-none">
                {contentParagraphs.map((para, i) => {
                  // Handle bold headers like **Header:**
                  if (para.startsWith("**") && para.endsWith("**")) {
                    return (
                      <h3 key={i} className="font-serif text-xl font-bold text-foreground mt-6 mb-2">
                        {para.replace(/\*\*/g, "")}
                      </h3>
                    );
                  }
                  // Handle bullet lists
                  if (para.includes("\n- ")) {
                    const [header, ...items] = para.split("\n- ");
                    return (
                      <div key={i} className="space-y-2">
                        {header && (
                          <div
                            className="text-muted-foreground leading-relaxed"
                            dangerouslySetInnerHTML={{
                              __html: header.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
                            }}
                          />
                        )}
                        <ul className="space-y-1.5 ml-2">
                          {items.map((item, j) => (
                            <li key={j} className="flex items-start gap-2 text-muted-foreground">
                              <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                              <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  }
                  // Handle numbered lists
                  if (/^\d\./.test(para)) {
                    const items = para.split("\n").filter(Boolean);
                    return (
                      <ol key={i} className="space-y-1.5 ml-2 list-none">
                        {items.map((item, j) => (
                          <li key={j} className="flex items-start gap-3 text-muted-foreground">
                            <span
                              className="flex-shrink-0 w-5 h-5 rounded-full text-white text-xs flex items-center justify-center font-bold mt-0.5"
                              style={{ backgroundColor: color }}
                            >
                              {j + 1}
                            </span>
                            <span dangerouslySetInnerHTML={{ __html: item.replace(/^\d\.\s/, "").replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }} />
                          </li>
                        ))}
                      </ol>
                    );
                  }
                  // Regular paragraph — parse inline bold
                  return (
                    <p
                      key={i}
                      className="text-muted-foreground leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: para.replace(/\*\*(.*?)\*\*/g, "<strong class='text-foreground font-semibold'>$1</strong>"),
                      }}
                    />
                  );
                })}
              </div>

              {event.link && (
                <a
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-medium transition-all duration-300"
                >
                  Learn More <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Event Details Card */}
              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="h-1.5" style={{ backgroundColor: color }} />
                <div className="p-6 space-y-4">
                  <h3 className="font-serif font-bold text-foreground text-lg">Event Details</h3>

                  <div className="space-y-3 divide-y divide-border">
                    {/* Date */}
                    <div className="flex items-start gap-3 pt-3 first:pt-0">
                      <Calendar className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color }} />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">Date</p>
                        <p className="text-sm font-medium text-foreground">
                          {format(eventDate, "EEEE, MMMM d, yyyy")}
                          {isMultiDay && (
                            <>
                              <br />
                              <span className="text-muted-foreground">
                                – {format(endDate!, "MMMM d, yyyy")}
                              </span>
                            </>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Time */}
                    {event.time && (
                      <div className="flex items-start gap-3 pt-3">
                        <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color }} />
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">Time</p>
                          <p className="text-sm font-medium text-foreground">{event.time}</p>
                        </div>
                      </div>
                    )}

                    {/* Location */}
                    {event.location && (
                      <div className="flex items-start gap-3 pt-3">
                        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color }} />
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">Location</p>
                          <p className="text-sm font-medium text-foreground">{event.location}</p>
                        </div>
                      </div>
                    )}

                    {/* Author */}
                    {event.author && (
                      <div className="flex items-start gap-3 pt-3">
                        <User className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color }} />
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">Published By</p>
                          <p className="text-sm font-medium text-foreground">{event.author}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Share */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-serif font-bold text-foreground mb-4">Share This</h3>
                <button
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border hover:border-primary hover:text-primary text-muted-foreground transition-all text-sm font-medium"
                >
                  <Share2 className="w-4 h-4" />
                  Copy Link
                </button>
              </div>

              {/* Related Events */}
              {relatedEvents.length > 0 && (
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="font-serif font-bold text-foreground mb-4">Related</h3>
                  <div className="space-y-4">
                    {relatedEvents.map((rel) => (
                      <Link
                        key={rel.id}
                        href={`/news-events/${rel.slug}`}
                        className="group flex gap-3 items-start"
                      >
                        <img
                          src={rel.image}
                          alt={rel.title}
                          className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                        />
                        <div>
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                            {rel.title}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {format(parseISO(rel.date), "MMM d, yyyy")}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Back CTA */}
              <Link href="/news-events">
                <Button variant="outline" className="w-full rounded-full gap-2">
                  <ArrowLeft className="w-4 h-4" /> All News & Events
                </Button>
              </Link>
            </div>

          </div>
        </div>
      </section>

      <AIChatbot />
      <Footer />
    </div>
  );
};

export default NewsEventDetail;
