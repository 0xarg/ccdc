import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
import { ContentSection } from "@/components/shared/ContentSection";
import Navbar2 from "@/components/Navbar2";
const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar2 />

      <ContentSection variant="light" className="mt-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8">Privacy Policy</h1>
          <div className="prose prose-lg prose-headings:font-display prose-headings:text-foreground prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground">
            <h2>1. Introduction</h2>
            <p>
              Columbia College (“College”, “we”, “our”, or “us”) is committed to protecting the privacy of all prospective and current students, parents, partners, and website visitors. This Privacy Policy explains how we collect, use, and protect your personal information when you interact with our websites, online forms, and advertising campaigns.
            </p>

            <h2>2. Information We Collect</h2>
            <p>We may collect the following types of personal information:</p>
            <ul>
              <li>Contact information: name, email address, phone number, mailing address</li>
              <li>Academic information: desired program of study, preferred start date, current level of education, language proficiency</li>
              <li>Demographic information: country/region of residence, nationality (where applicable)</li>
              <li>Communication details: your questions, requests, or messages submitted through our forms</li>
              <li>Technical information: IP address, browser type, device information, and pages visited on our website (through cookies and similar technologies)</li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <p>We use your personal information for the following purposes:</p>
            <ul>
              <li>To respond to your inquiries about our programs, admissions, and services</li>
              <li>To provide information about application procedures, tuition, scholarships, and visa support</li>
              <li>To contact you by email, phone, or messaging applications regarding your interest in Columbia College</li>
              <li>To improve our website, marketing, and student services</li>
              <li>To comply with legal, regulatory, and accreditation requirements</li>
            </ul>

            <h2>4. Legal Basis for Processing (if applicable)</h2>
            <p>Where required by law, we process your personal information based on:</p>
            <ul>
              <li>Your consent (for example, when you submit an online inquiry form)</li>
              <li>The necessity to take steps at your request prior to entering into a contract (for example, an enrollment agreement)</li>
              <li>Our legitimate interests in promoting and operating Columbia College, while respecting your rights and freedoms</li>
            </ul>

            <h2>5. Sharing Your Information</h2>
            <p>We do not sell your personal information. We may share your information only with:</p>
            <ul>
              <li>Internal departments such as admissions, academic programs, student services, and finance</li>
              <li>Trusted service providers who help us operate our website, manage communications, or process applications, under appropriate data protection agreements</li>
              <li>Government agencies, accreditation bodies, or other institutions when required by law or necessary for admission, immigration, or financial aid purposes</li>
            </ul>

            <h2>6. International Transfers</h2>
            <p>
              Because Columbia College is located in the United States, your information may be transferred to and processed in the United States, where data protection laws may differ from those in your home country. We take reasonable steps to protect your information in accordance with this Privacy Policy.
            </p>

            <h2>7. Data Retention</h2>
            <p>
              We keep your personal information only for as long as necessary to fulfill the purposes described in this policy, or as required by applicable laws, regulations, or institutional policies. When information is no longer needed, we will delete, anonymize, or securely store it.
            </p>

            <h2>8. Your Rights</h2>
            <p>Depending on your jurisdiction, you may have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate or incomplete information</li>
              <li>Request deletion of your personal information, subject to legal obligations</li>
              <li>Object to or restrict certain types of processing</li>
              <li>Withdraw your consent at any time, where processing is based on consent</li>
            </ul>
            <p>
              To exercise these rights, please contact us using the information in the “Contact Us” section below. We may need to verify your identity before responding to your request.
            </p>

            <h2>9. Cookies and Tracking Technologies</h2>
            <p>
              Our websites may use cookies and similar technologies to improve user experience, analyze traffic, and support our marketing efforts. You can adjust your browser settings to refuse cookies or to alert you when cookies are being sent. Some website features may not function properly if cookies are disabled.
            </p>

            <h2>10. Security</h2>
            <p>
              We use reasonable technical and organizational measures to protect your personal information from unauthorized access, loss, misuse, or disclosure. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.
            </p>

            <h2>11. Third-Party Websites</h2>
            <p>
              Our websites may contain links to third-party websites. This Privacy Policy does not apply to those external sites, and we are not responsible for their content or privacy practices. You should review the privacy policies of any third-party sites you visit.
            </p>

            <h2>12. Children’s Privacy</h2>
            <p>
              Our services are generally directed to individuals who are at least the age required to apply to our programs under local law. If we learn that we have collected personal information from a child in violation of applicable law, we will take steps to delete that information as soon as reasonably possible.
            </p>

            <h2>13. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, or services. The updated version will be posted on our website with a revised “Effective date”. We encourage you to review this page periodically.
            </p>

            <h2>14. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or how your personal information is handled, please contact us at:
            </p>
            <p>Columbia College</p>
            <p>8620 Westwood Center Dr.</p>
            <p>Email: info@ccdc.edu</p>
            <p>Phone: (703) 206–0508</p>
            <p>Effective date: January 2, 2026</p>
          </div>
        </div>
      </ContentSection>

      <Footer />
      <AIChatbot />
    </div>
  );
};

export default PrivacyPolicy;
