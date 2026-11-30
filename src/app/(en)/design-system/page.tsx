import type { Metadata } from "next";
import { Globe, ShoppingCart, CalendarCheck, Code2, Sparkles, Check, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Tag, { TagList } from "@/components/ui/Tag";
import { planPrice } from "@/config/pricing";
import { whatsappHref } from "@/config/site";

// Living style guide for the design system (tokens + UI components).
// Not linked anywhere, noindex, and not in sitemap.xml.
export const metadata: Metadata = {
  title: "Design System",
  description: "Internal style guide: design tokens and UI components for Digital Studio LF.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/design-system" },
};

const COLORS: { name: string; token: string; hex: string; use: string; light?: boolean }[] = [
  { name: "Ink", token: "ink", hex: "#0B0F1A", use: "Page background, text on light" },
  { name: "Surface dark", token: "surface-dark", hex: "#121829", use: "Cards on dark" },
  { name: "Surface light", token: "surface-light", hex: "#F7F7FB", use: "Light sections", light: true },
  { name: "Primary", token: "primary", hex: "#2F4BFF", use: "Buttons, borders, focus · white text 5.88:1" },
  { name: "Primary hover", token: "primary-hover", hex: "#1F38E0", use: "Hover · white text 7.78:1" },
  { name: "Primary soft", token: "primary-soft", hex: "#7085FF", use: "Blue TEXT on dark · 5.91:1" },
  { name: "Violet", token: "violet", hex: "#7B5CFF", use: "Gradient middle stop" },
  { name: "Accent", token: "accent", hex: "#F26B3A", use: "Terracotta text on dark · 6.32:1" },
  { name: "Accent deep", token: "accent-deep", hex: "#BF552E", use: "Terracotta behind white text" },
  { name: "Success", token: "success", hex: "#16A34A", use: "Positive states" },
  { name: "WhatsApp", token: "whatsapp", hex: "#25D366", use: "WhatsApp button (ink text)" },
  { name: "Muted (light)", token: "muted", hex: "#6B7280", use: "Muted text on light · 4.52:1", light: true },
  { name: "Muted (dark)", token: "muted-dark", hex: "#9CA3AF", use: "Muted text on dark · 7.54:1" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="py-12 border-t border-border-dark">
      <h2 className="text-2xl font-extrabold mb-6">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  const web = planPrice("website")!;
  return (
    <main id="main" className="container-site py-16 text-white">
      <p className="tag tag-primary mb-4">Internal · not indexed</p>
      <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Design system</h1>
      <p className="text-muted-dark max-w-2xl">
        Tokens live in <code>src/app/globals.css</code> (<code>@theme</code> + <code>:root</code>). Components in{" "}
        <code>src/components/ui/</code>. Every contrast ratio below was checked against WCAG AA.
      </p>

      <Section title="Colors">
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {COLORS.map((c) => (
            <li key={c.token} className="card p-0 overflow-hidden">
              <div className="h-20" style={{ background: c.hex }} />
              <div className="p-4">
                <p className="font-semibold">{c.name}</p>
                <p className="text-sm text-muted-dark font-mono">{c.hex} · {c.token}</p>
                <p className="text-sm text-white/70 mt-1">{c.use}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <div className="card p-0 overflow-hidden">
            <div className="h-20" style={{ background: "var(--gradient-brand)" }} />
            <p className="p-4 text-sm"><strong>--gradient-brand</strong> · exact spec, decorative only</p>
          </div>
          <div className="card p-0 overflow-hidden">
            <div className="h-20 flex items-center justify-center font-semibold" style={{ background: "var(--gradient-cta)" }}>White text ≥ 4.6:1</div>
            <p className="p-4 text-sm"><strong>--gradient-cta</strong> · same hues, deepened for text (buttons, bars)</p>
          </div>
        </div>
      </Section>

      <Section title="Typography">
        <p className="text-sm text-muted-dark mb-4">Headings: Plus Jakarta Sans 700–800, −0.02em · Body: Inter · Arabic: IBM Plex Sans Arabic</p>
        <p className="font-display font-extrabold text-[40px] md:text-[72px] leading-[1.05]">Websites that bring you clients</p>
        <p className="font-display font-extrabold text-3xl md:text-5xl mt-4">Section heading (H2)</p>
        <p className="font-display font-bold text-xl md:text-2xl mt-3">Card heading (H3)</p>
        <p className="text-lg text-white/80 mt-3 max-w-2xl">Body large — Inter 18px. We build websites, online stores, booking systems and CRMs for businesses in Morocco and worldwide.</p>
        <p className="text-muted-dark mt-2">Body muted — #9CA3AF on ink.</p>
        <p className="gradient-text font-display font-extrabold text-3xl mt-4">Gradient headline text</p>
        <p dir="rtl" lang="ar" className="font-arabic text-2xl mt-4">مواقع وأنظمة تجلب لك العملاء</p>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <Button href="/#contact">Get a free quote</Button>
          <Button href="/portfolio" variant="secondary">See our work</Button>
          <Button href={whatsappHref()} variant="whatsapp">WhatsApp</Button>
          <Button type="button" disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap items-center gap-4 mt-6">
          <Button href="/#contact" size="sm">Small</Button>
          <Button href="/#contact" size="lg">Large</Button>
          <Button href="/#contact" variant="secondary" size="lg" arrow>Secondary + arrow</Button>
        </div>
        <p className="text-sm text-muted-dark mt-4">
          Pill, min-height 48px (sm 40 / lg 56). Hover: lift −2px, shine sweep, arrow +4px. Tab to see the focus ring.
        </p>
      </Section>

      <Section title="Cards">
        <div className="grid md:grid-cols-3 gap-6">
          <Card href="/services/business-websites" linkLabel="Business websites service">
            <Globe className="w-8 h-8 text-primary-soft mb-4" aria-hidden="true" />
            <h3 className="text-xl font-bold mb-2">Websites</h3>
            <p className="text-white/70 mb-4">Fast, multilingual business sites.</p>
            <p className="text-sm text-muted-dark">from <strong className="text-white">{web.usd}</strong> · {web.mad}</p>
          </Card>
          <Card highlight>
            <span className="tag tag-primary mb-4"><Sparkles aria-hidden="true" /> Most popular</span>
            <h3 className="text-xl font-bold mb-2">Highlighted</h3>
            <p className="text-white/70">Permanent gradient border.</p>
          </Card>
          <Card>
            <h3 className="text-xl font-bold mb-2">Static card</h3>
            <p className="text-white/70">No hover state (not a link).</p>
          </Card>
        </div>
        <div className="on-light mt-6 rounded-2xl bg-surface-light p-6">
          <Card light interactive>
            <h3 className="text-xl font-bold mb-2">Light card</h3>
            <p className="text-muted">For light sections. Muted text #6B7280.</p>
          </Card>
        </div>
      </Section>

      <Section title="Tags">
        <TagList>
          <li><Tag icon={<Globe />}>Websites</Tag></li>
          <li><Tag icon={<ShoppingCart />}>E-commerce</Tag></li>
          <li><Tag icon={<CalendarCheck />}>Booking</Tag></li>
          <li><Tag icon={<Code2 />}>Next.js</Tag></li>
          <li><Tag tone="primary" icon={<Zap />}>Quote in 24h</Tag></li>
          <li><Tag tone="accent">Marrakech</Tag></li>
          <li><Tag tone="success" icon={<Check />}>Live</Tag></li>
        </TagList>
      </Section>

      <Section title="Spacing & shape">
        <p className="text-white/80">8px grid · sections py-16 / py-24 · max-width 1200px · cards 16px radius · buttons 999px · soft shadows.</p>
      </Section>
    </main>
  );
}
