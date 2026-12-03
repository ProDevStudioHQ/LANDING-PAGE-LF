import Link from "next/link";
import { Plus } from "lucide-react";
import SectionHeader from "@/components/home/SectionHeader";
import { HOME_FAQ } from "@/config/home";

// Section 8 — the 6 questions people ask before buying (price, timeline, what
// to provide, hosting, changes, payment). Native <details> accordion: works
// without JS, keyboard accessible, answers in the HTML for crawlers. The same
// HOME_FAQ list feeds the FAQPage node in the homepage JSON-LD (page.tsx), so
// the visible text and the schema can't drift apart.
export default function HomeFAQ() {
  return (
    <section aria-labelledby="faq-title" className="section-padding">
      <div className="container-site max-w-3xl">
        <SectionHeader id="faq-title" eyebrow="FAQ" title="Questions, answered" align="center" />
        <div className="space-y-3">
          {HOME_FAQ.map((f) => (
            <details key={f.question} className="faq-item group card px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-white [&::-webkit-details-marker]:hidden">
                <span>{f.question}</span>
                <Plus className="h-5 w-5 shrink-0 text-primary-soft transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="faq-answer pb-5 text-white/75 leading-relaxed">{f.answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-white/70">
          More answers on the{" "}
          <Link href="/faq" className="font-semibold text-primary-soft hover:text-white underline underline-offset-4">
            full FAQ page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
