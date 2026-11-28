import { Check, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/home/SectionHeader";
import { PRICING_PREVIEW } from "@/config/home";
import { PLANS, planPrice, contactHref } from "@/config/pricing";

// Section 6 — 3 most popular plans (prices from src/config/pricing.ts).
// id="pricing" keeps every /#pricing link working. Full list: /pricing.
export default function PricingPreview() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section-padding scroll-mt-24 bg-white/[0.015]">
      <div className="container-site">
        <SectionHeader
          id="pricing-title"
          eyebrow="Pricing"
          title="Clear starting prices"
          intro="Your final price is fixed in writing before we start. No surprise invoices."
          link={{ label: "See all plans", href: "/pricing" }}
        />
        <ul className="grid md:grid-cols-3 gap-6 items-stretch">
          {PRICING_PREVIEW.map((p, i) => {
            const plan = PLANS[p.plan];
            const price = planPrice(p.plan)!;
            return (
              <Reveal as="li" key={p.plan} index={i} className="flex">
                <Card highlight={p.popular} padding="lg" className={`relative flex flex-col w-full ${p.popular ? "md:-translate-y-3" : ""}`}>
                  {p.popular && (
                    <p className="tag tag-primary absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-primary">
                      <Sparkles aria-hidden="true" /> Most popular
                    </p>
                  )}
                  <h3 className="font-display font-bold text-xl">{plan.name}</h3>
                  <p className="mt-2 text-white/70">{p.blurb}</p>
                  <p className="mt-6">
                    <span className="text-sm text-white/65">from </span>
                    <span className="font-display font-extrabold text-4xl text-white">{price.usd}</span>
                    <span className="block text-sm text-white/60 mt-1">{price.mad} · delivered in {plan.delivery}</span>
                  </p>
                  <ul className="mt-6 mb-8 space-y-2.5 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-white/80">
                        <Check className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href={contactHref(p.plan)}
                    variant={p.popular ? "primary" : "secondary"}
                    block
                    aria-label={`Get a quote for a ${plan.name}`}
                  >
                    Get a quote
                  </Button>
                </Card>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
