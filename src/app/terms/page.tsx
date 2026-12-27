import { Metadata } from "next";
import { Block, PublicPage } from "@/components/site/public-page";

export const metadata: Metadata = {
  title: "Terms of Service | Nuravya AI",
  description: "Terms of Service for Nuravya AI. Read the rules and guidelines for using our AI companion services.",
};

export default function TermsOfService() {
  return (
    <PublicPage title="The terms of using Nuravya." description="The rules that apply when you use the service, and what you can expect from us.">
      <Block>
        <div className="reading space-y-12">
          <p>Last updated: August 27, 2026</p>
            <section>
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing or using the Nuravya AI website, mobile application, and related services ("Services"), you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions, then you may not access the Services.
              </p>
            </section>

            <section>
              <h2>2. Description of Service</h2>
              <p>
                Nuravya AI provides an artificial intelligence companion designed to interact with users via voice and text, remember contextual information, and provide a warm, conversational experience. We are continuously improving the Service, which may change in form and nature without prior notice.
              </p>
            </section>

            <section>
              <h2>3. User Accounts</h2>
              <p className="mb-4">
                To access the full AI companion features, you must create an account. You are responsible for safeguarding your password and for all activities that occur under your account.
              </p>
              <p>
                You must provide accurate and complete information upon registration. Providing false information may result in immediate termination of your account.
              </p>
            </section>

            <section>
              <h2>4. Acceptable Use Policy</h2>
              <p className="mb-4">
                You agree not to use the Services for any unlawful or prohibited activities. Specifically, you agree NOT to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the AI companion to generate, promote, or distribute hate speech, harassment, or explicit content.</li>
                <li>Attempt to jailbreak, hack, or intentionally bypass the safety guardrails of our AI models.</li>
                <li>Use the Service to provide medical, legal, financial, or professional psychological advice.</li>
                <li>Impersonate any person or entity or misrepresent your affiliation.</li>
              </ul>
            </section>

            <section>
              <h2>5. Payment and Subscriptions</h2>
              <p>
                Nuravya offers free and paid tiers. Paid subscriptions renew according to the billing period shown at checkout unless canceled. A cancellation scheduled for the end of a billing cycle preserves paid access until the displayed period end. Prices, limits, and applicable taxes are shown before purchase.
              </p>
            </section>

            <section>
              <h2>6. Not a Substitute for Professional Help</h2>
              <p className="font-semibold text-amber-700 bg-amber-50 p-4 rounded-lg border border-amber-200">
                DISCLAIMER: Nuravya AI is an artificial intelligence designed for entertainment and companionship purposes only. It is NOT a human being and is NOT a substitute for professional mental health services, therapy, medical advice, or crisis intervention. If you are experiencing a mental health emergency, please contact your local emergency services or a crisis hotline immediately.
              </p>
            </section>

            <section>
              <h2>7. Intellectual Property</h2>
              <p>
                The Nuravya AI platform, including its original software, design, content, and functionality, is owned by Nuravya AI or its licensors and is protected by applicable intellectual-property laws. You retain rights in the original inputs you provide, subject to the permissions needed to operate the Service.
              </p>
            </section>

            <section>
              <h2>8. Limitation of Liability</h2>
              <p>
                In no event shall Nuravya AI Inc., nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Services.
              </p>
            </section>

            <section>
              <h2>9. Changes to Terms</h2>
              <p>
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect.
              </p>
            </section>

            <section>
              <h2>10. Contact Us</h2>
              <p>
                If you have any questions about these Terms, please contact us at:
              </p>
              <p className="mt-2 font-semibold">
                legal@nuravya.com
              </p>
            </section>
        </div>
      </Block>
    </PublicPage>
  );
}
