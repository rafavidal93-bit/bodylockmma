import type { Metadata } from "next";
import LegalPageHeader from "@/components/legal/LegalPageHeader";

export const metadata: Metadata = {
  title: "Contact — Body Lock MMA",
};

export default function ContactPage() {
  return (
    <>
      <LegalPageHeader crumb="Contact" title="CONTACT" updated="July 2026" />
      <section className="mx-auto grid max-w-content grid-cols-1 gap-11 px-[28px] py-12 lg:grid-cols-[1fr_380px]">
        <div>
          <p className="font-body max-w-[60ch] text-[15px] leading-[1.7] text-text-muted">
            Got a tip, a partnership idea, or something that doesn&apos;t look
            right on the site? We&apos;d like to hear from you.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            <input
              placeholder="Name"
              className="font-body border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-faint focus:outline-none"
            />
            <input
              placeholder="Email address"
              type="email"
              className="font-body border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-faint focus:outline-none"
            />
            <textarea
              placeholder="Message"
              rows={5}
              className="font-body border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-faint focus:outline-none"
            />
            <button className="font-cond self-start bg-accent px-7 py-[13px] text-sm font-bold uppercase tracking-[0.1em] text-black shadow-glow">
              Send message
            </button>
          </div>
        </div>

        <div className="border border-border bg-surface-alt p-6">
          <div className="font-cond mb-4 text-xs font-bold uppercase tracking-[0.12em] text-text-secondary">
            Other ways to reach us
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <div className="font-cond text-xs uppercase tracking-[0.1em] text-accent">
                Email
              </div>
              <a
                href="mailto:bodylockmmapro@gmail.com"
                className="font-body mt-1 block text-sm text-text-bright hover:text-accent"
              >
                bodylockmmapro@gmail.com
              </a>
            </div>
            <div>
              <div className="font-cond text-xs uppercase tracking-[0.1em] text-accent">
                Instagram
              </div>
              <a
                href="https://instagram.com/bodylockmma"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body mt-1 block text-sm text-text-bright hover:text-accent"
              >
                @bodylockmma
              </a>
            </div>
            <div>
              <div className="font-cond text-xs uppercase tracking-[0.1em] text-accent">
                Brand & partnership enquiries
              </div>
              <p className="font-body mt-1 text-sm text-text-muted">
                Reach out via email above with &quot;Partnership&quot; in the
                subject line.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
