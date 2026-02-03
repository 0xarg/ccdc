import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import SubNavigation from "@/components/shared/SubNavigation";
import ContentSection from "@/components/shared/ContentSection";
import AIChatbot from "@/components/AIChatbot";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import fafsaFaqHero from "@/assets/fafsa-faq-hero.jpg";

const subNavItems = [
  { label: "Tuition & Costs", href: "/admissions/tuition-costs" },
  { label: "How to Apply", href: "/admissions/how-to-apply" },
  { label: "Financial Aid", href: "/admissions/financial-aid" },
  { label: "FAFSA & FAQ", href: "/admissions/fafsa-faq" },
];

const FafsaFaq = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHero
        breadcrumb="Admissions & Tuition"
        title="FAFSA & FAQ"
        backgroundImage={fafsaFaqHero}
      />
      <SubNavigation items={subNavItems} />

      <main className="flex-1">
        <ContentSection>
          <Tabs defaultValue="what-is-fafsa" className="w-full">
            <TabsList className="w-full flex-wrap h-auto gap-2 bg-transparent p-0 mb-8">
              <TabsTrigger value="what-is-fafsa" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary">
                What is FAFSA?
              </TabsTrigger>
              <TabsTrigger value="apply-unsure" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary">
                Apply even if unsure if I qualify?
              </TabsTrigger>
              <TabsTrigger value="how-to-apply" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary">
                How do I apply for FAFSA?
              </TabsTrigger>
              <TabsTrigger value="processing-time" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary">
                How long does it take to process?
              </TabsTrigger>
              <TabsTrigger value="check-status" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary">
                How to check application status?
              </TabsTrigger>
              <TabsTrigger value="notification" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary">
                When will I be notified of financial aid amount?
              </TabsTrigger>
              <TabsTrigger value="common-mistakes" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary">
                Common Mistakes
              </TabsTrigger>
              <TabsTrigger value="update-fafsa" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary">
                How to update my FAFSA?
              </TabsTrigger>
            </TabsList>

            {/* What is FAFSA? */}
            <TabsContent value="what-is-fafsa" className="mt-0">
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold">What is FAFSA?</h2>
                <p className="text-muted-foreground">The Free Application for Federal Student Aid (FAFSA®) is the application you use to apply for federal student aid, including:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Federal grants</li>
                  <li>Work-study funds</li>
                  <li>Federal student loans</li>
                </ul>
                <p className="text-muted-foreground">Completing and submitting the FAFSA is free and easier than ever.</p>
                <p className="text-muted-foreground">It gives you access to federal student aid — the largest source of financial aid — to help you pay for college or career/trade school.</p>
                <p className="text-muted-foreground font-semibold">In addition:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Many states and colleges use your FAFSA information to determine your eligibility for their own aid programs.</li>
                  <li>Some private aid providers may also use your FAFSA information to determine whether you qualify for their aid.</li>
                </ul>
              </div>
            </TabsContent>

            {/* Apply even if unsure */}
            <TabsContent value="apply-unsure" className="mt-0">
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold">Apply even if unsure if I qualify?</h2>
                <p className="text-muted-foreground font-semibold">Yes — you should always fill out the FAFSA.</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Many families mistakenly assume they won't qualify for financial aid and miss out on potential assistance by not applying.</li>
                  <li>The FAFSA is free to complete, and there's no downside to submitting it.</li>
                  <li>Even if you don't qualify for need-based aid, you may still be eligible for other types of financial assistance, such as unsubsidized loans or school-based aid.</li>
                </ul>
              </div>
            </TabsContent>

            {/* How to apply */}
            <TabsContent value="how-to-apply" className="mt-0">
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold">How do I apply for FAFSA?</h2>
                <p className="text-muted-foreground">Follow these steps to complete and submit your FAFSA:</p>
                <ol className="list-decimal pl-6 space-y-2 text-muted-foreground">
                  <li>Go to <a href="https://www.fafsa.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">www.fafsa.gov</a> and click <strong>Start A New FAFSA</strong>.</li>
                  <li>Complete and electronically submit the Free Application for Federal Student Aid (FAFSA).</li>
                  <li>When prompted, enter the Federal School Code for Columbia College: <strong>041273</strong>.</li>
                </ol>
              </div>
            </TabsContent>

            {/* Processing time */}
            <TabsContent value="processing-time" className="mt-0">
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold">How long does it take to process?</h2>
                <p className="text-muted-foreground">About <strong>4–6 days</strong> after submitting your FAFSA, you'll receive a Student Aid Report (SAR) at the email address you provided on the application.</p>
                <p className="text-muted-foreground">The SAR is a needs-analysis document generated by the Federal Processor based on the financial information you submitted.</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>If corrections are needed, the SAR will indicate what to fix and provide instructions.</li>
                  <li>If the Financial Aid Office requires additional documentation, you'll need to provide the requested documents to your school as soon as possible.</li>
                </ul>
              </div>
            </TabsContent>

            {/* Check status */}
            <TabsContent value="check-status" className="mt-0">
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold">How to check application status?</h2>
                <p className="text-muted-foreground">You have several options for checking the status of your FAFSA:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>If you used Student Financial Aid Services, Inc., log in to your My FAFSA account on their secure website to check your status anytime.</li>
                  <li>Call the Federal Student Aid Information Center at <a href="tel:+18004333243" className="text-primary underline">1-800-433-3243</a>.</li>
                  <li>Check your status online at the U.S. Department of Education website: <a href="https://studentaid.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">studentaid.gov</a>.</li>
                  <li>Contact your school's financial aid office directly for assistance.</li>
                </ul>
              </div>
            </TabsContent>

            {/* Notification */}
            <TabsContent value="notification" className="mt-0">
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold">When will I be notified of financial aid amount?</h2>
                <p className="text-muted-foreground">Once your financial aid file is complete, you will receive a financial aid award notice.</p>
                <p className="text-muted-foreground">This notice specifies the amount of aid you are eligible to receive for the academic year.</p>
              </div>
            </TabsContent>

            {/* Common Mistakes */}
            <TabsContent value="common-mistakes" className="mt-0">
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold">Common Mistakes</h2>
                <p className="text-muted-foreground">When completing your FAFSA, make sure to:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li><strong>Select the correct academic year.</strong> If you are applying for aid for any school term after July 1, 2025, choose the 2025–2026 FAFSA.</li>
                  <li><strong>Use your legal name</strong> (first and last) as it appears on official documents — do not use nicknames.</li>
                </ul>
              </div>
            </TabsContent>

            {/* Update FAFSA */}
            <TabsContent value="update-fafsa" className="mt-0">
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold">How to update my FAFSA?</h2>
                <p className="text-muted-foreground">To make corrections online, go to <a href="https://studentaid.gov" className="text-primary underline" target="_blank" rel="noopener noreferrer">studentaid.gov</a> and click "Make a correction."</p>
                <p className="text-muted-foreground">An updated Student Aid Report (SAR) will be emailed to you, usually within 3 days.</p>
                <p className="text-muted-foreground">To add a college to your FAFSA or update your mailing address, you can also call the Federal Student Aid Information Center at <a href="tel:+18004333243" className="text-primary underline">1-800-433-3243</a>.</p>
              </div>
            </TabsContent>
          </Tabs>
        </ContentSection>
      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default FafsaFaq;
