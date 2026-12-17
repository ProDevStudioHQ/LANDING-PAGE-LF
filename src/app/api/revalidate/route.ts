import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { publicBlogSlug } from "@/config/blog-slugs";
import { findPlaceholders, type PlaceholderMatch } from "@/lib/content-guard";

const CRM_BASE = "https://crm.digitalstudiolf.online";

// Pre-publish placeholder check. The CRM calls this webhook when a post is
// published or updated, so this is the earliest point the site sees new
// content. The raw post is fetched uncached (bypassing the guard in
// src/lib/crm-content.ts, which strips placeholders) and every drafting
// placeholder is returned in `warnings`, so the CRM can show it to the author.
// The page itself never shows them: the render-time guard removes them.
async function placeholderWarnings(crmSlug: string): Promise<PlaceholderMatch[]> {
  try {
    const res = await fetch(`${CRM_BASE}/api/public/news/${encodeURIComponent(crmSlug)}`, { cache: "no-store" });
    if (!res.ok) return [];
    const { post } = (await res.json()) as { post?: Record<string, string | null> };
    if (!post) return [];
    return ["title", "excerpt", "seo_title", "seo_description", "content_html"].flatMap((field) =>
      findPlaceholders(post[field]).map((m) => ({ ...m, rule: `${field}: ${m.rule}` })),
    );
  } catch {
    return [];
  }
}

// On-demand revalidation receiver. The CRM POSTs here on
// publish/unpublish/update/delete so the landing page refreshes instantly
// (ISR every 300s is the fallback). Secret is server-only — never exposed.
export const dynamic = "force-dynamic";

type Body = {
  secret?: string;
  type?: "portfolio" | "news" | "product" | "landing";
  slug?: string;
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const secret = process.env.LANDING_REVALIDATE_SECRET;
  if (!secret || body.secret !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { type, slug } = body;
  let warnings: PlaceholderMatch[] = [];

  switch (type) {
    case "portfolio":
      revalidatePath("/portfolio");
      if (slug) revalidatePath(`/portfolio/${slug}`);
      break;
    case "news":
      revalidatePath("/blog");
      // The CRM sends its own slug; renamed posts are served under a public one.
      if (slug) {
        revalidatePath(`/blog/${publicBlogSlug(slug)}`);
        warnings = await placeholderWarnings(slug);
        if (warnings.length) {
          console.error(
            `[content-guard] post "${slug}" was published with ${warnings.length} placeholder(s); ` +
              "they are hidden on the site but must be removed in the CRM.",
          );
        }
      }
      break;
    case "product":
      revalidatePath("/shop");
      if (slug) revalidatePath(`/shop/${slug}`);
      break;
    case "landing":
      // Homepage copy / SEO / FAQ / settings (Landing Page Brain), the service
      // cards, a plan price or a promotion changed in the CRM. A promotion's
      // banner sits on every page, so the whole site is marked stale.
      revalidatePath("/", "layout");
      break;
    default:
      return NextResponse.json({ error: "Unknown type" }, { status: 400 });
  }

  // Featured/latest sections live on the homepage too.
  revalidatePath("/");

  return NextResponse.json({
    revalidated: true,
    type,
    slug: slug ?? null,
    ...(warnings.length
      ? {
          warnings: warnings.map((w) => ({ rule: w.rule, text: w.text, context: w.context })),
          message: "Placeholder text found — remove it in the CRM before this post is considered final.",
        }
      : {}),
  });
}
