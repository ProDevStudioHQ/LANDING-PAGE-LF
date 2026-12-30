"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import AnnouncementBar from "@/components/AnnouncementBar";
import LangBadge from "@/components/ui/LangBadge";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import type { NavLinkItem, NavModel } from "@/config/navigation";
import { SERVICE_ICONS } from "@/config/service-icons-map";
import type { CrmBanner } from "@/lib/crm-banner";
import { toneStyle } from "@/config/tones";
import { FRENCH_ARTICLES_HREF, LOCALES, PUBLISHED_LOCALES, localeOf, type Locale } from "@/config/i18n";
import { hreflangFor } from "@/config/hreflang-pairs";
import { ANNOUNCEMENT, isAnnouncementActive } from "@/config/announcement";
import { whatsappHref } from "@/config/site";

// Site header: announcement bar + floating dark-glass navbar (a rounded bar with space around it).
//  - Fixed stack at the top. On scroll the whole stack slides up by the bar's
//    height (transform only) and the bar's glass gets more opaque, the logo a
//    touch smaller — no layout shift.
//  - Desktop: Services mega-menu (6 core services with icons + one-line
//    descriptions, "By industry" column), Work, Pricing, About, Blog;
//    language switcher, WhatsApp, "Get a quote".
//  - Mobile: full-screen slide-in panel, staggered links, big CTAs at the bottom.
//  - Labels follow the page language (EN on English pages, FR on /fr/*).

function isActive(pathname: string, href: string): boolean {
  if (href.includes("#")) return false; // hash links (/#pricing) are never "current page"
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Same page in another language when a translation exists, else that language's home. */
function switchHref(pathname: string, target: Locale): string {
  const alt = hreflangFor(pathname);
  if (alt?.[target]) return alt[target];
  // The blog has one index for both languages, with a French section.
  if (pathname === "/blog" || pathname.startsWith("/blog/")) return target === "fr" ? FRENCH_ARTICLES_HREF : "/blog";
  return LOCALES[target].home;
}

function LinkLabel({ item }: { item: NavLinkItem }) {
  return (
    <>
      {item.label}
      {item.lang && <LangBadge lang={item.lang} />}
    </>
  );
}

export default function NavbarClient({ models, promo = null, locale: pageLocale }: { models: Record<"en" | "fr", NavModel>; promo?: CrmBanner | null; locale?: "en" | "fr" }) {
  const pathname = usePathname() || "/";
  const locale = pageLocale ?? localeOf(pathname);
  const nav = models[locale === "fr" ? "fr" : "en"];
  const copy = nav.copy;
  const hasBar = Boolean(promo) || isAnnouncementActive(ANNOUNCEMENT);

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // The mobile panel is only mounted after the first open: it would otherwise
  // add ~90 hidden elements to every page's DOM (its links are already in the
  // desktop menu and footer for crawlers).
  const [panelMounted, setPanelMounted] = useState(false);
  const megaId = useId();
  const mobileId = useId();
  const megaRef = useRef<HTMLLIElement>(null);
  const megaBtnRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  // Scroll state (passive listener, rAF-throttled).
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close menus on route change (state adjusted during render, no effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  // Mega-menu: Escape returns focus to the trigger, outside click closes.
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        megaBtnRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!megaRef.current?.contains(e.target as Node)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [megaOpen]);

  // Mobile panel: scroll lock, focus first link, Escape, simple focus trap.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        burgerRef.current?.focus();
      }
      if (e.key === "Tab" && panel) {
        const f = Array.from(panel.querySelectorAll<HTMLElement>("a[href],button:not([disabled])"));
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const openMega = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);
  const closeMegaSoon = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 150);
  }, []);

  const servicesActive = pathname.startsWith("/services") || pathname.startsWith("/fr/solutions");
  const wa = whatsappHref(
    locale === "fr" ? "Bonjour Digital Studio LF, je souhaite un devis pour mon projet." : undefined,
  );

  return (
    <>
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out ${hasBar ? "has-ann" : ""} ${
        scrolled ? "is-scrolled" : ""
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        {locale === "fr" ? "Aller au contenu" : "Skip to content"}
      </a>
      {hasBar && <AnnouncementBar locale={locale === "fr" ? "fr" : "en"} promo={promo} />}

      <nav aria-label={locale === "fr" ? "Navigation principale" : "Main"} className="container-site pt-3">
        <div className="relative flex h-16 items-center justify-between gap-2 ps-3 pe-2 sm:gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:ps-4 lg:pe-2.5">
          {/* Glass background: opacity animates on scroll (no layout change). */}
          <div aria-hidden="true" className="nav-glass absolute inset-0" />
          {/* Logo */}
          <Link
            href={LOCALES[locale].home}
            className="relative flex shrink-0 items-center gap-2.5 justify-self-start"
            aria-label="Digital Studio LF — home"
          >
            <span className="nav-mark" aria-hidden="true">
              <svg width="12" height="19" viewBox="0 0 18 28"><path d="M5 0H13L13 1L5 28H0L0 27L5 0Z" fill="currentColor" /></svg>
            </span>
            <span className="font-display font-extrabold text-lg leading-none tracking-tight whitespace-nowrap max-[359px]:hidden">
              <span className="text-white">Digital </span>
              <span className="text-white">Studio LF</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="relative hidden items-center gap-1 lg:flex">
            <li ref={megaRef} className="relative" onMouseEnter={openMega} onMouseLeave={closeMegaSoon}>
              <button
                ref={megaBtnRef}
                type="button"
                aria-expanded={megaOpen}
                aria-controls={megaId}
                /* Hover already opened it: a mouse click must not close it again. */
                onClick={(e) => setMegaOpen((v) => (e.detail > 0 ? true : !v))}
                className={`nav-link inline-flex items-center gap-1 ${servicesActive ? "is-active" : ""}`}
              >
                {copy.services}
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>

              {/* Mega-menu */}
              <div
                id={megaId}
                className={`mega-panel absolute left-1/2 top-full pt-5 w-[min(920px,calc(100vw-2rem))] ${megaOpen ? "is-open" : ""}`}
                onMouseEnter={openMega}
                onMouseLeave={closeMegaSoon}
              >
                <div className="grid grid-cols-[1fr_240px] gap-3 rounded-[28px] border border-border-dark bg-ink-deep p-3 shadow-[var(--shadow-lift)]">
                  <ul className="grid grid-cols-2 gap-1">
                    {nav.services.map((s, i) => {
                      const Icon = SERVICE_ICONS[s.iconKey];
                      return (
                        <li key={s.href} style={toneStyle(i)}>
                          <Link
                            href={s.href}
                            hrefLang={s.lang}
                            tabIndex={megaOpen ? 0 : -1}
                            className="mega-item group flex gap-3.5 rounded-2xl p-3.5"
                          >
                            <span className="tone-icon mt-0.5 h-11 w-11 shrink-0 rounded-[14px]">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span>
                              <span className="block font-semibold text-white"><LinkLabel item={s} /></span>
                              <span className="block text-sm text-muted-dark leading-snug mt-0.5">{s.note}</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="flex flex-col rounded-[20px] bg-surface-raised p-5">
                    <p className="mb-3 text-sm font-medium text-muted">{copy.byIndustry}</p>
                    <ul className="space-y-1.5 text-sm flex-1">
                      {nav.industries.map((i) => (
                        <li key={i.href}>
                          <Link href={i.href} tabIndex={megaOpen ? 0 : -1} className="text-white/80 hover:text-white">
                            <LinkLabel item={i} />
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 pt-3 border-t border-border-dark space-y-1.5 text-sm">
                      <Link href={nav.allIndustries.href} tabIndex={megaOpen ? 0 : -1} className="block text-white/80 hover:text-white">
                        <LinkLabel item={nav.allIndustries} />
                      </Link>
                      <Link href={nav.allServices.href} tabIndex={megaOpen ? 0 : -1} className="inline-flex items-center gap-1 font-semibold text-primary-soft hover:text-white">
                        <LinkLabel item={nav.allServices} />
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            {nav.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  hrefLang={l.lang}
                  aria-current={isActive(pathname, l.href) ? "page" : undefined}
                  className={`nav-link ${isActive(pathname, l.href) ? "is-active" : ""}`}
                >
                  <LinkLabel item={l} />
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="relative flex shrink-0 items-center gap-1 justify-self-end sm:gap-1.5">
            {/* Visible on phones too: the menu panel also has it, but only
                after opening and scrolling (SEO/UX audit 2026-12-03). */}
            <ul className="flex shrink-0 items-center" aria-label={copy.language}>
              {PUBLISHED_LOCALES.map((l) => (
                <li key={l.code}>
                  <Link
                    href={l.code === locale ? pathname : switchHref(pathname, l.code)}
                    hrefLang={l.code}
                    lang={l.code}
                    title={l.nativeName}
                    aria-current={l.code === locale ? "true" : undefined}
                    className={`inline-flex h-8 min-w-9 items-center justify-center whitespace-nowrap rounded-full px-2 text-[13px] font-semibold ${
                      l.code === locale ? "text-primary-soft" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.whatsapp}
              title={copy.whatsapp}
              className="hidden h-11 w-11 items-center justify-center rounded-full text-[#25D366] sm:inline-flex hover:bg-white/[0.08]"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <Link href={nav.quoteHref} className={buttonClasses({ size: "sm", className: "hidden md:inline-flex" })}>
              <span>{copy.getQuote}</span>
              <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-raised text-white lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls={panelMounted ? mobileId : undefined}
              aria-label={mobileOpen ? copy.close : copy.menu}
              onClick={() => {
                if (!panelMounted) {
                  setPanelMounted(true);
                  // Two frames: let the closed panel paint once so it slides in.
                  requestAnimationFrame(() => requestAnimationFrame(() => setMobileOpen(true)));
                  return;
                }
                setMobileOpen((v) => !v);
              }}
            >
              {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

    </header>

    {/* Mobile full-screen panel — a sibling of <header>, not a child: the
        header gets a transform on scroll, which would trap a fixed child
        inside the header box. z-[100] sits above the floating WhatsApp button. */}
      {panelMounted && (
      <div
        id={mobileId}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={copy.menu}
        className={`mobile-panel lg:hidden fixed inset-0 z-[100] bg-ink flex flex-col ${mobileOpen ? "is-open" : ""}`}
        inert={!mobileOpen}
      >
        <div className="flex h-16 items-center justify-between container-site border-b border-border-dark">
          <span className="flex items-center gap-2.5 font-display text-lg font-extrabold">
            <span className="nav-mark" aria-hidden="true">
              <svg width="12" height="19" viewBox="0 0 18 28"><path d="M5 0H13L13 1L5 28H0L0 27L5 0Z" fill="currentColor" /></svg>
            </span>
            <span>Digital Studio LF</span>
          </span>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/[0.08]"
            aria-label={copy.close}
            onClick={() => {
              setMobileOpen(false);
              burgerRef.current?.focus();
            }}
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto container-site py-6">
          <p className="mb-2 text-sm font-medium text-muted">{copy.services}</p>
          <ul className="grid grid-cols-1 gap-1 mb-6">
            {nav.services.map((s, i) => {
              const Icon = SERVICE_ICONS[s.iconKey];
              return (
                <li key={s.href} className="stagger-item" style={toneStyle(i, { ["--i" as string]: i })}>
                  <Link href={s.href} hrefLang={s.lang} className="flex items-center gap-3.5 rounded-xl py-2">
                    <span className="tone-icon h-11 w-11 shrink-0 rounded-[14px]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-lg font-semibold"><LinkLabel item={s} /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="space-y-1 border-t border-border-dark pt-4">
            {[...nav.links, nav.allServices].map((l, i) => (
              <li key={l.href} className="stagger-item" style={{ ["--i" as string]: i + nav.services.length }}>
                <Link
                  href={l.href}
                  hrefLang={l.lang}
                  aria-current={isActive(pathname, l.href) ? "page" : undefined}
                  className="block py-2.5 font-display text-2xl font-extrabold"
                >
                  <LinkLabel item={l} />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex gap-2" aria-label={copy.language}>
            {PUBLISHED_LOCALES.map((l) => (
              <li key={l.code}>
                <Link
                  href={l.code === locale ? pathname : switchHref(pathname, l.code)}
                  hrefLang={l.code}
                  lang={l.code}
                  aria-current={l.code === locale ? "true" : undefined}
                  className={`inline-flex h-10 min-w-12 items-center justify-center rounded-full px-3 text-sm font-bold border ${
                    l.code === locale ? "bg-white text-ink border-white" : "border-border-dark text-white/80"
                  }`}
                >
                  {l.nativeName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="container-site grid gap-3 py-5 border-t border-border-dark pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <Link href={nav.quoteHref} className={buttonClasses({ size: "lg", block: true })}>
            <span>{copy.getQuote}</span>
            <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
          </Link>
          <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "whatsapp", size: "lg", block: true })}>
            <WhatsAppIcon className="h-5 w-5" />
            <span>{copy.whatsapp}</span>
          </a>
        </div>
      </div>
      )}
    </>
  );
}
