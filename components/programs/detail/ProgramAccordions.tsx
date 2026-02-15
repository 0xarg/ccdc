import { ChevronRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Program } from "@/lib/cms/content";
import Link from "next/link";

interface ProgramAccordionsProps {
  program: Program;
}

export const ProgramAccordions = ({ program }: ProgramAccordionsProps) => {
  const career = program.careerOutlook;
  const education = program.educationGraduation;
  const experience = program.experiencePreparation;
  const support = program.careerSupport;
  const requirements = program.requirements;
  const internationalEligible = program.internationalStudentsEligible;
  const nonNative = program.nonNativeEnglishSpeaker;
  const tuitionCosts = program.tuitionCosts;
  const otherFees = program.otherFees;
  const estimatedTotal = program.estimatedTotalCosts;
  const financialAid = program.financialAid;

  return (
    <Accordion type="multiple" defaultValue={["career"]} className="space-y-4">
      {/* Career Outlook Accordion */}
      <AccordionItem value="career" className="border border-border rounded-lg overflow-hidden bg-card">
        <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/50">
          <span className="font-serif text-xl font-bold text-foreground">Career Outlook</span>
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-6">
          <div className="space-y-6">
            {/* Career Outlines */}
            <div>
              <h3 className="font-semibold text-foreground mb-3">Career Outlines</h3>
              <p className="text-muted-foreground leading-relaxed">
                {career?.description || `A thriving field with strong demand for ${program.name} professionals across the ${program.careerPaths.join(", ")} industries.`}
              </p>
            </div>

            {/* Educational Outcomes */}
            {education && (
              <div>
                <h3 className="font-semibold text-foreground mb-3">Educational Outcomes/Settings</h3>
                <p className="text-muted-foreground">{education.description}</p>
                {education.note && (
                  <p className="text-sm text-primary mt-2 font-medium">{education.note}</p>
                )}
              </div>
            )}

            {/* Opportunities */}
            {experience && experience.length > 0 && (
              <div>
                <h3 className="font-semibold text-foreground mb-3">Opportunities in Virginia</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {experience.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-foreground mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Career Support */}
            {support && (
              <div>
                <h3 className="font-semibold text-foreground mb-3">Career Support</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {support.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-foreground mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {support.links && support.links.length > 0 && (
                  <div className="flex flex-wrap gap-4 mt-4">
                    {support.links.map((link, idx) => (
                      <Link 
                        key={idx} 
                        href={link.url}
                        className="inline-flex items-center text-sm text-primary hover:underline font-medium"
                      >
                        <ChevronRight className="w-4 h-4 mr-1" />
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Industry Associations */}
            {program.industryAssociations && program.industryAssociations.length > 0 && (
              <div className="flex flex-wrap gap-6 pt-4 border-t border-border">
                {program.industryAssociations.map((assoc, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-muted rounded-lg px-4 py-3">
                    <div className="w-10 h-10 bg-background rounded flex items-center justify-center text-xs font-bold text-muted-foreground">
                      {assoc.name.split(' ').map(w => w[0]).join('').slice(0, 3)}
                    </div>
                    <span className="text-sm text-muted-foreground max-w-[140px]">{assoc.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Requirements Accordion */}
      <AccordionItem value="requirements" className="border border-border rounded-lg overflow-hidden bg-card">
        <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/50">
          <span className="font-serif text-xl font-bold text-foreground">Requirements</span>
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-6">
          <div className="space-y-6">
            {/* Requirements Table */}
            {requirements && requirements.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 pr-4 font-semibold text-foreground">Requirement</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Citizen/Resident (pre-reqs)</th>
                      <th className="text-left py-3 pl-4 font-semibold text-foreground">International</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requirements.map((req, idx) => (
                      <tr key={idx} className="border-b border-border">
                        <td className="py-3 pr-4 text-muted-foreground">{req.label}</td>
                        <td className="py-3 px-4 text-muted-foreground">{req.domestic}</td>
                        <td className="py-3 pl-4 text-muted-foreground">{req.international}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* International Students Eligible */}
            {internationalEligible && internationalEligible.length > 0 && (
              <div>
                <h3 className="font-semibold text-foreground mb-3">International Students Eligible for This Program</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {internationalEligible.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-foreground mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Non-Native English Speaker */}
            {nonNative && (
              <div>
                <h3 className="font-semibold text-foreground mb-3">Non-Native English Speaker</h3>
                <p className="text-muted-foreground">{nonNative.description}</p>
                {nonNative.links && nonNative.links.length > 0 && (
                  <div className="flex flex-wrap gap-4 mt-3">
                    {nonNative.links.map((link, idx) => (
                      <Link 
                        key={idx} 
                        href={link.url}
                        className="inline-flex items-center text-sm text-primary hover:underline font-medium"
                      >
                        <ChevronRight className="w-4 h-4 mr-1" />
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Tuition & Costs Accordion */}
      <AccordionItem value="tuition" className="border border-border rounded-lg overflow-hidden bg-card">
        <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/50">
          <span className="font-serif text-xl font-bold text-foreground">Tuition & Costs</span>
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-6">
          <div className="space-y-6">
            {/* Tuition Table */}
            {tuitionCosts && tuitionCosts.length > 0 && (
              <div>
                <h3 className="font-semibold text-foreground mb-3">Tuition</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 font-semibold text-foreground">Fee</th>
                        <th className="text-left py-2 font-semibold text-foreground">Online (per term)</th>
                        <th className="text-left py-2 font-semibold text-foreground">On-site (weekly)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tuitionCosts.map((item, idx) => (
                        <tr key={idx} className="border-b border-border">
                          <td className="py-2 text-muted-foreground">{item.label}</td>
                          <td className="py-2 text-muted-foreground">{item.cost}</td>
                          <td className="py-2 text-muted-foreground">{item.note || "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Other Fees */}
            {otherFees && otherFees.length > 0 && (
              <div>
                <h3 className="font-semibold text-foreground mb-3">Other Fees</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 text-sm">
                  {otherFees.map((item, idx) => (
                    <div key={idx} className="flex justify-between py-1 border-b border-border">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium text-foreground">{item.cost}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Cost Table */}
            {estimatedTotal && estimatedTotal.length > 0 && (
              <div>
                <h3 className="font-semibold text-foreground mb-3">Optional Cost</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 font-semibold text-foreground">Item</th>
                        <th className="text-left py-2 font-semibold text-foreground">Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      {estimatedTotal.map((item, idx) => (
                        <tr key={idx} className="border-b border-border">
                          <td className="py-2 text-muted-foreground">{item.label}</td>
                          <td className="py-2 text-muted-foreground">{item.cost}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Fallback if no detailed costs */}
            {!tuitionCosts && !otherFees && (
              <div className="bg-muted rounded-lg p-4">
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Annual Tuition:</span> {program.tuition}
                </p>
              </div>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Financial Aid Accordion */}
      <AccordionItem value="financial-aid" className="border border-border rounded-lg overflow-hidden bg-card">
        <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/50">
          <span className="font-serif text-xl font-bold text-foreground">Financial Aid</span>
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-6">
          <div className="space-y-6">
            {financialAid ? (
              <>
                {/* Contact Info */}
                <p className="text-muted-foreground">{financialAid.description}</p>

                {/* Eligibility Requirements */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3">{financialAid.eligibilityTitle}</h3>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    {financialAid.eligibilityItems.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-foreground mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Citizenship & Eligibility */}
                {financialAid.citizenshipEligible && financialAid.citizenshipEligible.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Citizenship & Eligibility Restrictions</h3>
                    
                    <div className="mb-4">
                      <p className="text-sm font-medium text-foreground mb-2">May Qualify</p>
                      <ul className="space-y-1 text-muted-foreground text-sm">
                        {financialAid.citizenshipEligible.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-foreground mt-0.5">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {financialAid.citizenshipNotEligible && financialAid.citizenshipNotEligible.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-foreground mb-2">Not Eligible</p>
                        <ul className="space-y-1 text-muted-foreground text-sm">
                          {financialAid.citizenshipNotEligible.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-destructive mt-0.5">✗</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Links */}
                {financialAid.links && financialAid.links.length > 0 && (
                  <div className="flex flex-wrap gap-4 pt-4 border-t border-border">
                    {financialAid.links.map((link, idx) => (
                      <a 
                        key={idx} 
                        href={link.url}
                        target={link.url.startsWith('http') ? '_blank' : undefined}
                        rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center text-sm text-primary hover:underline font-medium"
                      >
                        <ChevronRight className="w-4 h-4 mr-1" />
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="bg-muted rounded-lg p-4">
                <p className="text-muted-foreground">
                  Columbia College participates in federal financial aid programs. Contact us for more information.
                </p>
                <p className="text-primary font-medium mt-2">
                  Financial Aid Deadline: {program.financialAidDeadline}
                </p>
              </div>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ProgramAccordions;
