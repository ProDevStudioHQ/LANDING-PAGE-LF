import { Quote } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/home/SectionHeader";
import { TESTIMONIALS } from "@/config/testimonials";

// Section 7 — real client quotes ONLY, from src/config/testimonials.ts.
// TODO(owner): add real, permission-granted quotes there. Until then this
// section renders nothing (no placeholder text ever reaches visitors, and no
// review is invented).
export default function Testimonials() {
  if (!TESTIMONIALS.length) return null;
  return (
    <section aria-labelledby="testimonials-title" className="section-padding">
      <div className="container-site">
        <SectionHeader id="testimonials-title" eyebrow="Clients" title="What clients say" align="center" />
        <ul className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.slice(0, 3).map((t) => (
            <li key={t.name} className="flex">
              <Card as="div" padding="lg" className="w-full">
                <figure>
                  <Quote className="w-8 h-8 text-primary-soft mb-4" aria-hidden="true" />
                  <blockquote className="text-white/85 leading-relaxed">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <strong className="text-white">{t.name}</strong>
                    <span className="text-white/65">{[t.role, t.business, t.city].filter(Boolean).map((x) => ` · ${x}`)}</span>
                  </figcaption>
                </figure>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
