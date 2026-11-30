// ─────────────────────────────────────────────────────────────────────────
// FOUNDER / AUTHOR — the one place the person behind the studio is described.
//
// ⚠ OWNER INPUT REQUIRED. Every field below that is null/empty is waiting for
// real information from the owner. NOTHING here may be guessed or invented:
// no made-up name, biography, photo, credentials or profile links.
//
// While `name` is null the site behaves exactly as before:
//   - /about shows the studio mark instead of a person;
//   - no Person node is emitted in JSON-LD;
//   - blog bylines and BlogPosting.author stay the business (Organization).
//
// Once `name` is filled in (and ideally `bio`, `photo`, `profiles`):
//   - a Person node (@id https://digitalstudiolf.online/#founder) is added to
//     the site-wide JSON-LD graph and linked as the business's `founder`;
//   - /about shows the founder card (photo, name, role, quote, profile links);
//   - blog posts whose CRM author is the brand are credited to the founder
//     (visible byline + BlogPosting.author → Person), linking to /about.
//
// What to provide (see digitalstudiolf.online-audit/PHASE-1-IMPLEMENTATION-REPORT.md):
//   name      – full name exactly as used publicly (e.g. on LinkedIn)
//   role      – job title (default below reflects existing site copy: "the founder building your project")
//   bio       – 2–4 factual sentences (background, years building websites, languages)
//   story     – optional first-person quote for the /about hero
//   photo     – a real photo saved under /public/images (e.g. "/images/founder.webp")
//   profiles  – public profile URLs that clearly belong to this person
//               (LinkedIn, GitHub, Malt, X…). Only real, live profiles.
//   knowsAbout – optional topics the person actually works on
// ─────────────────────────────────────────────────────────────────────────

export type FounderProfileLink = {
  /** Shown as the link text, e.g. "LinkedIn". */
  label: string;
  /** Absolute https URL of a real, public profile. */
  url: string;
};

export type Founder = {
  name: string | null;
  role: string;
  bio: string | null;
  story: string | null;
  photo: string | null;
  profiles: FounderProfileLink[];
  knowsAbout: string[];
};

export const FOUNDER: Founder = {
  name: null, // TODO(owner): real full name
  role: "Founder & lead developer",
  bio: null, // TODO(owner): short factual bio
  story: null, // TODO(owner): optional quote for /about
  photo: null, // TODO(owner): e.g. "/images/founder.webp"
  profiles: [], // TODO(owner): e.g. [{ label: "LinkedIn", url: "https://www.linkedin.com/in/…" }]
  knowsAbout: [],
};

const SITE_URL = "https://digitalstudiolf.online";
export const FOUNDER_ID = `${SITE_URL}/#founder`;

/** True once the owner has supplied a real name; gates every public use. */
export function founderIsPublished(f: Founder = FOUNDER): f is Founder & { name: string } {
  return Boolean(f.name && f.name.trim());
}

/** Only well-formed https URLs are ever emitted (guards typos in `profiles`). */
function validProfiles(f: Founder): FounderProfileLink[] {
  return f.profiles.filter((p) => {
    try {
      return new URL(p.url).protocol === "https:" && Boolean(p.label.trim());
    } catch {
      return false;
    }
  });
}

/** Public profile links (empty until filled in). */
export function founderProfiles(): FounderProfileLink[] {
  return founderIsPublished() ? validProfiles(FOUNDER) : [];
}

/**
 * schema.org Person node for the site-wide graph, or null while the founder is
 * not published. `worksFor` points at the business node by @id.
 */
export function founderPersonNode(businessId: string): Record<string, unknown> | null {
  if (!founderIsPublished()) return null;
  const sameAs = validProfiles(FOUNDER).map((p) => p.url);
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: FOUNDER.name!.trim(),
    jobTitle: FOUNDER.role,
    url: `${SITE_URL}/about`,
    ...(FOUNDER.bio ? { description: FOUNDER.bio } : {}),
    ...(FOUNDER.photo ? { image: `${SITE_URL}${FOUNDER.photo}` } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(FOUNDER.knowsAbout.length ? { knowsAbout: FOUNDER.knowsAbout } : {}),
    worksFor: { "@id": businessId },
  };
}
