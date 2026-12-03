import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Small "Get a free proposal" nudge between homepage sections. Jumps back to
// the hero quote form (#contact); click tracked as click_get_quote by the
// delegated listener (isQuoteHref), with data-cta as the location.
export default function InlineCTA({ location, text = "Have a project in mind?" }: { location: string; text?: string }) {
  return (
    <div className="container-site -mt-6 mb-16 md:mb-20">
      <p className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center text-white/80">
        <span>{text}</span>
        <Link
          href="/#contact"
          data-cta={location}
          className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/20 px-5 py-2 font-semibold text-white hover:border-primary-soft hover:bg-white/[0.05] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Get a free proposal
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
        </Link>
      </p>
    </div>
  );
}
