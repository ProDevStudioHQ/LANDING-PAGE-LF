"use client";

import { useState } from "react";
import ServiceCard from "@/components/ServiceCard";
import { serviceGroups, categoryId } from "@/config/services";
import { getServiceContent, priceLabel, getAccent } from "@/config/services-content";
import { getServiceIcon } from "@/config/service-icons";

// Short pill label + one-line gray description per category (presentation copy).
const CATEGORY_META: Record<string, { nav: string; description: string }> = {
  Websites: {
    nav: "Websites",
    description: "Landing pages, business sites, and industry-specific websites that convert.",
  },
  "E-Commerce": {
    nav: "E-Commerce",
    description: "Online stores, marketplaces, and subscription platforms built to sell.",
  },
  "Dashboards & Portals": {
    nav: "Dashboards",
    description: "Real-time admin, analytics, and self-service portals for your team and clients.",
  },
  "CRM & Business Systems": {
    nav: "CRM",
    description: "Custom CRMs and internal tools shaped around how your business actually works.",
  },
  "Booking & Reservations": {
    nav: "Booking",
    description: "Direct booking and reservation systems that fill your calendar — no OTA fees.",
  },
  "AI & Automation": {
    nav: "AI",
    description: "Chatbots, WhatsApp, and workflow automation that save hours every week.",
  },
  Authentication: {
    nav: "Auth",
    description: "Secure login, user portals, and authentication systems done right.",
  },
  "Niche Solutions": {
    nav: "Niche",
    description: "Specialized solutions for travel, startups, and the Moroccan market.",
  },
  Enterprise: {
    nav: "Enterprise",
    description: "Large-scale, bespoke platforms built to your exact requirements.",
  },
};

const ALL = "all";

export default function ServicesBrowser() {
  const [active, setActive] = useState<string>(ALL);

  const filters = [{ id: ALL, label: "All" }].concat(
    serviceGroups.map((g) => ({ id: g.title, label: CATEGORY_META[g.title]?.nav ?? g.title }))
  );

  return (
    <>
      {/* Sticky category filter — click a pill to show only that category */}
      <nav
        aria-label="Filter services by category"
        className="sticky top-[4.5rem] z-30 -mx-6 border-b border-white/[0.06] bg-ink/95 px-6 py-3 backdrop-blur-lg lg:top-[4.75rem]"
      >
        <ul className="no-scrollbar mx-auto flex max-w-[1240px] gap-2 overflow-x-auto">
          {filters.map((f) => {
            const isActive = active === f.id;
            return (
              <li key={f.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setActive(f.id)}
                  aria-pressed={isActive}
                  className={
                    "block rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200 " +
                    (isActive ? "bg-white text-ink" : "bg-surface-dark text-white/80 hover:bg-surface-raised")
                  }
                >
                  {f.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Category sections. All are rendered (links stay in the HTML for SEO);
          non-active categories are hidden when a filter is applied. */}
      <div className="space-y-16 pt-12 sm:space-y-20">
        {serviceGroups.map((group) => {
          const id = categoryId(group.title);
          const meta = CATEGORY_META[group.title];
          const accent = getAccent(group.title);
          const visible = active === ALL || active === group.title;
          return (
            <section key={group.title} id={id} hidden={!visible} className="scroll-mt-32">
              <header className="mb-7">
                <h2 className="mb-2 font-display text-2xl font-semibold sm:text-3xl">{group.title}</h2>
                {meta?.description && (
                  <p className="max-w-2xl leading-relaxed text-white/70">
                    {meta.description}
                  </p>
                )}
              </header>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {group.items.map((item, i) => {
                  const content = getServiceContent(item.href.split("/").pop() ?? "");
                  const isEnterprise = group.title === "Enterprise" || content?.isContactOnly;
                  const price = isEnterprise ? "Contact" : content ? priceLabel(content) : "Contact us";
                  return (
                    <ServiceCard
                      key={item.href}
                      href={item.href}
                      title={item.label}
                      description={content?.subheadline}
                      price={price}
                      accent={accent}
                      icon={getServiceIcon(item.href, group.title)}
                      index={i}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
