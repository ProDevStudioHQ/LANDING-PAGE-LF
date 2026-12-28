import { getPortfolioList } from "@/lib/crm-content";
import { orderForTerm } from "@/lib/project-match";

/** Data for /start and /fr/start: projects ordered for the campaign's utm_term. */
export async function loadStartData(searchParams: Promise<Record<string, string | string[] | undefined>>) {
  const sp = await searchParams;
  const term = typeof sp.utm_term === "string" ? sp.utm_term.slice(0, 100) : null;
  const { items } = await getPortfolioList("limit=50");
  return { items: orderForTerm(items, term) };
}
