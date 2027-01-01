import { crmBlogSlug } from "@/config/blog-slugs";
import { getNewsPost } from "@/lib/crm-content";

// `slug` is the public slug. Renamed posts are still stored under their old
// CRM slug (src/config/blog-slugs.ts); fall back to the public slug in case
// the CRM has since been renamed to match.
export async function getBlogPost(slug: string) {
  const crmSlug = crmBlogSlug(slug);
  return (await getNewsPost(crmSlug)) ?? (crmSlug !== slug ? getNewsPost(slug) : null);
}
