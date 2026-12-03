import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappHref } from "@/config/site";
import { HOME_FAQ } from "@/config/home";

// Section 8 — plain questions and answers, no prices (owner decision
// 2026-12-03: prices live on /pricing, from the CRM). Native <details>
// accordion: works without JS, keyboard accessible, answers in the HTML for
// crawlers. HOME_FAQ also feeds the FAQPage JSON-LD (page.tsx), so the visible
// text and the schema can't drift apart.
export default function HomeFAQ() {
  return (
    <section aria-labelledby="faq-title" className="section-padding">
      <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* Left: heading + help card (sticky on desktop) */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="tag tag-primary mb-4">FAQ</p>
          <h2 id="faq-title" className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Questions, answered
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Short answers to what people ask before starting a project.
          </p>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="font-display text-lg font-bold text-white">Still have a question?</p>
            <p className="mt-1 text-white/70">Ask us directly. We reply within 24 hours.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="faq_whatsapp"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-ink"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp
              </a>
              <Link
                href="/faq"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 font-semibold text-white hover:bg-white/[0.06]"
              >
                All questions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right: numbered accordion */}
        <ol className="divide-y divide-white/10 border-y border-white/10">
          {HOME_FAQ.map((f, i) => (
            <li key={f.question}>
              <details className="faq-item group">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-6 text-white [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="font-display text-sm font-bold tabular-nums text-primary-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-lg font-semibold sm:text-xl">{f.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 transition duration-300 group-open:rotate-45 group-open:border-primary/50 group-open:bg-primary/15 motion-reduce:transition-none"
                  >
                    <Plus className="h-4 w-4 text-white" />
                  </span>
                </summary>
                <p className="faq-answer pb-6 sm:pl-10 sm:pr-14 text-white/75 leading-relaxed">{f.answer}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
