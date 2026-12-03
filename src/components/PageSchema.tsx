import { pageGraphJson, webPageNode, type PageType } from "@/lib/schema";

// WebPage node for simple pages that emit no other page-level graph. Pass the
// page's own metadata title/description so the node never drifts from them.
// The page's <Breadcrumbs> emits the BreadcrumbList this node points at.
export default function PageSchema({
  path,
  name,
  description,
  type = "WebPage",
}: {
  path: string;
  name: unknown;
  description: unknown;
  type?: PageType;
}) {
  const node = webPageNode({
    path,
    name: String(name ?? ""),
    description: String(description ?? ""),
    type,
    breadcrumb: true,
  });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageGraphJson(node) }} />;
}
