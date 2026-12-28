import HeroQuoteForm, { type HeroNeed } from "@/components/home/HeroQuoteForm";

// Closing block for pages without a quote form in the hero: the pitch and any
// secondary links on the left, the short quote form on the right. The form
// carries id="contact", so the page's own buttons can point to #contact
// instead of sending the visitor to another page.
export default function QuoteSection({
  locale = "en",
  title,
  text,
  need,
  formId,
  className = "",
  children,
}: {
  locale?: "en" | "fr";
  title: string;
  text: string;
  need?: HeroNeed;
  /** Analytics / CRM form id, unique per page. */
  formId: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={`pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ${className}`}>
      <div className="grid gap-10 items-center lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">{title}</h2>
          <p className="text-white/70 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">{text}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">{children}</div>}
        </div>
        <div className="mx-auto w-full max-w-[560px]">
          <HeroQuoteForm locale={locale} defaultNeed={need} formId={formId} />
        </div>
      </div>
    </section>
  );
}
