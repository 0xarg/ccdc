
import { Mail, Phone, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { Program } from "@/lib/cms/content";

interface ProgramSidebarCleanProps {
  program: Program;
}

export const ProgramSidebarClean = ({ program }: ProgramSidebarCleanProps) => {
  const contact = program.contactInfo || { email: "info@ccdc.edu", phone: "(703) 206-0508" };
  const programTypeLabel = program.studyType === "Associates Degree" ? "Associate Degree" : program.studyType;

  return (
    <div className="lg:col-span-1">
      <div className="sticky top-24 space-y-5">
        {/* Quick Stats Card */}
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-1 border-b border-border">
              <span className="text-muted-foreground">Program Type</span>
              <span className="font-medium text-foreground">{programTypeLabel}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border">
              <span className="text-muted-foreground">Online Learning</span>
              <span className="font-medium text-foreground">{program.onlineLearning}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border">
              <span className="text-muted-foreground">Starts</span>
              <span className="font-medium text-foreground">{program.nextStartDate}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border">
              <span className="text-muted-foreground">Credits</span>
              <span className="font-medium text-foreground">{program.credits}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-medium text-foreground">{program.duration}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border">
              <span className="text-muted-foreground">Cost</span>
              <span className="font-medium text-foreground">{program.tuition}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted-foreground">Scholarships</span>
              <span className="font-medium text-foreground">{program.financialAidDeadline}</span>
            </div>
          </div>
        </div>

        {/* Salary Card - Neutral Colors */}
        <div className="bg-card border border-border rounded-lg p-5">
          <p className="text-xs text-muted-foreground mb-1">Demand & Salaries</p>
          <div className="flex items-baseline gap-2 mb-2">
            <p className="text-2xl font-bold text-foreground">{program.salary.annual}</p>
            <span className="text-sm text-muted-foreground">per year</span>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-foreground">{program.salary.hourly}</p>
            <span className="text-sm text-muted-foreground">per hour</span>
          </div>
        </div>

        {/* Need Assistance Card */}
        <div className="bg-card border border-border rounded-lg p-5">
          <h3 className="font-semibold mb-3 text-sm text-foreground">Need Assistance?</h3>
          <div className="space-y-2 mb-4">
            {/* <Button asChild className="w-full" variant="default" size="sm">
              <Link href="/contact?topic=Ask%20AI%20Colby">Ask AI Colby</Link>
            </Button> */}
            <Button asChild className="w-full" variant="outline" size="sm">
              <Link href="/contact?topic=Request%20Program%20Info">Request Info</Link>
            </Button>
          </div>
          <div className="pt-4 border-t border-border space-y-2 text-sm">
            <p className="font-medium text-xs uppercase tracking-wide text-muted-foreground">Program Office</p>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <Mail className="w-4 h-4" />
              {contact.email}
            </a>
            <a href={`tel:${contact.phone.replace(/[^0-9]/g, '')}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <Phone className="w-4 h-4" />
              {contact.phone}
            </a>
          </div>
        </div>

        {/* Compliance Links */}
        <div className="bg-card border border-border rounded-lg p-5">
          <h3 className="font-semibold mb-3 text-sm text-foreground">Compliances & Guidelines</h3>
          <div className="space-y-2 flex flex-col gap-2">
            {(program.complianceLinks || [
              { label: "Accreditations", url: "/about/accreditation" },
              { label: "Policies", url: "/student-services/policies" }
            ]).map((link, idx) => (
              <Link key={idx} href={link.url}>
                <Button variant="outline" className="w-full justify-start text-muted-foreground hover:text-foreground" size="sm">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        {/* Industry Associations */}
        {program.industryAssociations && program.industryAssociations.length > 0 && (
          <div className="bg-card border border-border rounded-lg p-5">
            <h3 className="font-semibold mb-3 text-sm text-foreground">Industry Associations</h3>
            <div className="space-y-3">
              {program.industryAssociations.map((assoc, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2 bg-muted rounded-md">
                  <div className="w-10 h-10 bg-background rounded flex items-center justify-center text-xs font-bold text-muted-foreground border border-border">
                    {assoc.name.split(' ').map(w => w[0]).join('').slice(0, 3)}
                  </div>
                  <span className="text-sm text-muted-foreground">{assoc.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgramSidebarClean;
