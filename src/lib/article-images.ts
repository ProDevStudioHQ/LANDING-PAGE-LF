// Repairs <img> tags inside CRM article bodies at render time.
//
// The CRM editor inserts pictures as a bare <img src alt="Image">: no size (the
// text jumps when they load), no smaller versions for phones (one is 2.4 MB)
// and no useful alt text. This adds all three. The pictures themselves still
// live in the CRM; an image that is not listed below keeps its own alt text.

const MEDIA = "https://crm.digitalstudiolf.online/api/portfolio/media/";
// The CRM's second image address. Both are allowed in next.config.ts.
const HOSTED = "https://crm.digitalstudiolf.online/i/";

type Known = { w: number; h: number; alt: string };

// Alt text describes what the picture shows, in the language of its article.
const KNOWN: Record<string, Known> = {
  "bc11bd9b-e4b7-4dce-b9f9-00a0b8ae8309": { w: 1600, h: 1097, alt: "Illustration of two people drawing a rising business growth chart on a board" },
  "57441847-8659-4efb-9e53-f8b1dd8d2f3a": { w: 1600, h: 900, alt: "Developer writing website code on a laptop at a desk with notebooks" },
  "ac548fe9-c8d0-4c7f-b80a-e7b9f73cceab": { w: 1600, h: 900, alt: "Hand holding a tablet with a small shop icon, five stars and search, map and phone symbols" },
  "80ab7fb5-3c76-4997-8ca6-9efd770e8147": { w: 1600, h: 947, alt: "Hands typing on a laptop with UX and UI design panels floating above the keyboard" },
  "69dea0dd-b581-4ea3-9f28-17ab14a52335": { w: 3840, h: 2560, alt: "Ordinateur portable affichant une boutique de mode en ligne, à côté de sacs et de boîtes d'achats" },
  "620ad908-543b-4fbc-860f-893bef675096": { w: 1600, h: 966, alt: "Planche d'icônes sur le web : design, contenu, SEO, hébergement, sécurité et e-commerce" },
  "7ec698c6-6842-47ba-9dcc-91de475d9ded": { w: 1600, h: 900, alt: "Illustration d'un ordinateur portable entouré de code HTML, CSS, JS et PHP" },
  "958ed1dc-e8a4-4a5a-ab42-d0750bee0e5f": { w: 1600, h: 900, alt: "Le même site web affiché sur un ordinateur, une tablette et un téléphone" },
  "d9a8a5a8-995f-423e-a6fa-f8ba770c86a6": { w: 3840, h: 2560, alt: "Discussion en réunion autour d'une table avec un ordinateur portable et un carnet" },
  "642f517b-17fe-43d1-ad7e-c1ce8f0de5f7": { w: 3840, h: 2560, alt: "Échange entre collègues devant un ordinateur portable pendant une réunion" },
};

// Files the CRM answers with 404 (checked 28 Dec 2026). Until they are uploaded
// again, which gives them a new address, readers would see a broken picture.
const MISSING = new Set([
  "c73b20a9-5825-4195-8a25-2c4e0437c448",
  "d4c57d4b-02ce-498e-b2c8-c8c2fb0bc8f4",
  "a19e2565-693a-42e1-aa22-eaa6288c7715",
  "b4e7806a-d0f5-4815-8434-d6f3a248ec9e",
  "62b86e52-87b3-45a4-8501-4c93afa78842",
]);

// Must stay within deviceSizes in next.config.ts, or /_next/image answers 400.
const WIDTHS = [420, 768, 1024, 1200, 1920];
const SIZES = "(min-width: 768px) 720px, calc(100vw - 2rem)";

const optimized = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&amp;w=${w}&amp;q=75`;
const escapeAttr = (s: string) => s.replace(/&(?!#?\w+;)/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`, "i"))?.[1];

function renderImage(tag: string): string {
  const src = attr(tag, "src") ?? "";
  // Template placeholders such as "URL-DE-VOTRE-IMAGE" were never replaced.
  if (!/^(https?:\/\/|\/|data:)/i.test(src)) return "";
  const base = [MEDIA, HOSTED].find((b) => src.startsWith(b));
  if (!base) return /\sloading\s*=/i.test(tag) ? tag : tag.replace(/\s*\/?>$/, ' loading="lazy" decoding="async" />');

  const id = src.slice(base.length).replace(/\.\w+$/, "");
  if (MISSING.has(id)) return "";

  const known = KNOWN[id];
  const written = attr(tag, "alt") ?? "";
  const alt = known?.alt ?? (/^image$/i.test(written.trim()) ? "" : written);
  // The CRM sends the size of its own uploads with the tag.
  const w = known?.w ?? Number(attr(tag, "width"));
  const h = known?.h ?? Number(attr(tag, "height"));
  const size = w > 0 && h > 0 ? ` width="${w}" height="${h}"` : "";
  const srcset = WIDTHS.map((w) => `${optimized(src, w)} ${w}w`).join(", ");
  return `<img src="${optimized(src, 1200)}" srcset="${srcset}" sizes="${SIZES}"${size} alt="${escapeAttr(alt)}" loading="lazy" decoding="async" />`;
}

export function repairArticleImages(html: string): string {
  return html
    // A paragraph or figure holding only an image goes with it when it is dropped.
    .replace(/<(p|figure)(?:\s[^>]*)?>\s*(<img\b[^>]*>)\s*<\/\1>/gi, (whole, _el, img: string) =>
      renderImage(img) ? whole : ""
    )
    .replace(/<img\b[^>]*>/gi, renderImage);
}
