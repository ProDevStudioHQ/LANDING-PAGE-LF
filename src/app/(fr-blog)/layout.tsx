import RootShell from "@/components/RootShell";
import { rootMetadata, rootViewport } from "@/lib/root-metadata";

// Root layout for the blog posts written in French. They live at /blog/<slug>
// (URLs unchanged) but were served as <html lang="en">. Each one has a folder
// here, which Next.js matches before the English /blog/[slug] route.
// Adding a French post: copy a folder, change SLUG, and add the slug to
// FRENCH_BLOG_SLUGS in src/config/blog-seo.ts.
export const metadata = rootMetadata("fr");
export const viewport = rootViewport;

export default function FrenchBlogRootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="fr">{children}</RootShell>;
}
