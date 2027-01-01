import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import { blogLanguage } from "@/config/blog-seo";
import { getBlogPost } from "@/lib/blog-post";
import { rootMetadata, rootViewport } from "@/lib/root-metadata";

// Root layout of one blog article. It reads the article's own language, so a
// French article is served as <html lang="fr"> as soon as the CRM publishes it,
// without a folder or a line of code per article. The post is the same cached
// CRM answer the page uses: no extra request.
type Props = { params: Promise<{ slug: string }> };

async function languageOf(params: Props["params"]) {
  const { slug } = await params;
  return blogLanguage(slug, (await getBlogPost(slug))?.post.language ?? null);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return rootMetadata(await languageOf(params));
}
export const viewport = rootViewport;

export default async function ArticleRootLayout({ children, params }: Props & { children: React.ReactNode }) {
  return <RootShell locale={await languageOf(params)}>{children}</RootShell>;
}
