import type { Metadata } from "next";
import LegalPageHeader from "@/components/legal/LegalPageHeader";
import LegalSection from "@/components/legal/LegalSection";

export const metadata: Metadata = {
  title: "Privacy Policy — Body Lock MMA",
};

export default function PrivacyPage() {
  return (
    <>
      <LegalPageHeader crumb="Privacy" title="PRIVACY POLICY" updated="July 2026" />
      <section className="mx-auto max-w-content px-[28px] py-12">
        <div className="mb-10 border border-border-strong bg-surface px-6 py-5">
          <p className="font-body text-sm leading-[1.6] text-text-secondary">
            This is placeholder policy text for the Body Lock MMA site template.
            It is not legal advice and has not been reviewed by a lawyer — replace
            it with a policy drafted or reviewed by qualified counsel before
            collecting real user data or launching publicly.
          </p>
        </div>

        <LegalSection title="1. Information we collect">
          <p>
            When you create an account, post in the forum, or subscribe to our
            newsletter, we collect information such as your name, email address,
            and any content you choose to post. We also automatically collect
            basic usage data (pages visited, device and browser type, and
            approximate location) to help us understand how the site is used.
          </p>
        </LegalSection>

        <LegalSection title="2. How we use your information">
          <p>
            We use the information we collect to operate and improve Body Lock
            MMA, to communicate with you (including newsletters you opt into),
            to moderate the community and forum, and to understand aggregate
            traffic and engagement trends.
          </p>
        </LegalSection>

        <LegalSection title="3. Cookies and similar technologies">
          <p>
            We use cookies and similar technologies to keep you signed in,
            remember your preferences, and measure site performance. You can
            control cookies through your browser settings, though some site
            features may not work correctly if cookies are disabled.
          </p>
        </LegalSection>

        <LegalSection title="4. Sharing of information">
          <p>
            We do not sell your personal information. We may share data with
            service providers who help us run the site (such as hosting and
            analytics providers), or when required by law.
          </p>
        </LegalSection>

        <LegalSection title="5. Data security">
          <p>
            We take reasonable measures to protect your information, but no
            method of transmission or storage over the internet is completely
            secure, and we cannot guarantee absolute security.
          </p>
        </LegalSection>

        <LegalSection title="6. Your rights and choices">
          <p>
            Depending on where you live, you may have rights to access,
            correct, or delete your personal information, or to opt out of
            certain uses. To make a request, contact us using the details on
            our Contact page.
          </p>
        </LegalSection>

        <LegalSection title="7. Changes to this policy">
          <p>
            We may update this policy from time to time. We&apos;ll update the
            &quot;last updated&quot; date above when we do, and material
            changes will be highlighted on the site.
          </p>
        </LegalSection>
      </section>
    </>
  );
}
