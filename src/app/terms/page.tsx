import type { Metadata } from "next";
import LegalPageHeader from "@/components/legal/LegalPageHeader";
import LegalSection from "@/components/legal/LegalSection";

export const metadata: Metadata = {
  title: "Terms of Service — Body Lock MMA",
};

export default function TermsPage() {
  return (
    <>
      <LegalPageHeader crumb="Terms" title="TERMS OF SERVICE" updated="July 2026" />
      <section className="mx-auto max-w-content px-[28px] py-12">
        <div className="mb-10 border border-border-strong bg-surface px-6 py-5">
          <p className="font-body text-sm leading-[1.6] text-text-secondary">
            This is placeholder terms text for the Body Lock MMA site template.
            It is not legal advice and has not been reviewed by a lawyer — replace
            it with terms drafted or reviewed by qualified counsel before
            launching publicly.
          </p>
        </div>

        <LegalSection title="1. Acceptance of terms">
          <p>
            By accessing or using Body Lock MMA, you agree to these Terms of
            Service. If you do not agree, please do not use the site.
          </p>
        </LegalSection>

        <LegalSection title="2. Use of the site">
          <p>
            Body Lock MMA provides news, rankings, fighter information, and a
            community forum related to MMA and BJJ. Content is provided for
            informational purposes only and should not be relied on as
            professional, medical, or betting advice.
          </p>
        </LegalSection>

        <LegalSection title="3. Accounts and user content">
          <p>
            If you create an account to post in the forum, you&apos;re
            responsible for the content you post and for keeping your account
            credentials secure. You retain ownership of content you post, but
            grant us a licence to display it on the site.
          </p>
        </LegalSection>

        <LegalSection title="4. Prohibited conduct">
          <p>
            You agree not to post content that is illegal, harassing,
            defamatory, or infringes on the rights of others, and not to
            attempt to disrupt or gain unauthorised access to the site or
            other users&apos; accounts.
          </p>
        </LegalSection>

        <LegalSection title="5. Fighter and ranking data">
          <p>
            Rankings and fighter statistics reflect our own editorial process
            and may differ from other sources. We aim for accuracy but do not
            guarantee that all data is complete, current, or error-free.
          </p>
        </LegalSection>

        <LegalSection title="6. Disclaimers and limitation of liability">
          <p>
            The site is provided &quot;as is&quot; without warranties of any
            kind. To the fullest extent permitted by law, Body Lock MMA is not
            liable for any indirect, incidental, or consequential damages
            arising from your use of the site.
          </p>
        </LegalSection>

        <LegalSection title="7. Changes to these terms">
          <p>
            We may update these terms from time to time. Continued use of the
            site after changes take effect constitutes acceptance of the
            revised terms.
          </p>
        </LegalSection>

        <LegalSection title="8. Contact">
          <p>
            Questions about these terms? Reach out via our Contact page.
          </p>
        </LegalSection>
      </section>
    </>
  );
}
