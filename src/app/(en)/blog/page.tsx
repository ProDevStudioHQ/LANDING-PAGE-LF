import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageGraphJson } from "@/lib/schema";
import BlogList, { type Post } from "@/components/BlogList";
import NewsletterCTA from "@/components/NewsletterCTA";
import { getAllNews } from "@/lib/crm-content";
import { isRetiredBlogSlug } from "@/config/retired-content";
import { publicBlogSlug } from "@/config/blog-slugs";
import { blogHeading, blogLanguage } from "@/config/blog-seo";

// ISR — refresh from the CRM every 5 minutes (matches the CRM cache TTL).
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog — Web Design & Morocco Insights",
  description:
    "Practical web design, CRM development, and digital strategy guides for businesses in Marrakech, Morocco, and worldwide. Read the latest from Digital Studio LF.",
  alternates: { canonical: "/blog" },
  openGraph: {
    locale: "en_US",
    siteName: "Digital Studio LF",
    type: "website",
    images: ["https://digitalstudiolf.online/images/og-digital-studio-lf.jpg"],
    title: "Blog | Digital Studio LF",
    description: "Web design, CRM, and digital strategy articles for Moroccan businesses and global clients.",
    url: "https://digitalstudiolf.online/blog",
  },
};

const SITE_URL = "https://digitalstudiolf.online";

const breadcrumbSchema = {
  "@type": "BreadcrumbList",
  "@id": `${SITE_URL}/blog#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
  ],
};

export default async function BlogIndexPage() {
  // Read live articles from the CRM (one source of truth). If the CRM is
  // unreachable/empty, posts is empty and BlogList shows a graceful empty state.
  // getAllNews, not getNewsList: the CRM caps a single page at 20 posts, so a
  // one-shot fetch silently dropped every article past the 20th from the only
  // page that links to them.
  const news = await getAllNews();
  // Retired posts still come back from the CRM. Listing one here would point
  // the blog index's only link at a URL that immediately 308s away.
  const posts: Post[] = news
    .filter((p) => !isRetiredBlogSlug(p.slug))
    .map((p) => ({
      slug: publicBlogSlug(p.slug),
      title: blogHeading(publicBlogSlug(p.slug), p.title),
      desc: p.excerpt || "",
      date: p.published_at || "",
      category: p.category_name || "",
      read: p.reading_time_minutes ? `${p.reading_time_minutes} min` : "",
      featured: p.is_featured,
      image: p.cover_image_url,
      imageAlt: p.cover_image_alt,
      lang: blogLanguage(publicBlogSlug(p.slug), p.language),
    }));

  const DESCRIPTION =
    "Practical web design, CRM development, and digital strategy guides for businesses in Morocco and worldwide.";

  // The Blog node used to take the bare `/blog` URL as its @id, which declared
  // that URL to *be* a Blog rather than a page listing one. The page is now a
  // CollectionPage at `#webpage` whose mainEntity is the Blog at `#blog`, and
  // each listed post carries the same `#article` @id its own page emits — so
  // the index and the article agree on which entity they are describing.
  const blogSchema = {
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: "Digital Studio LF Blog",
    description: DESCRIPTION,
    url: `${SITE_URL}/blog`,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#business` },
    blogPost: posts.map((a) => ({
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/${a.slug}#article`,
      headline: a.title,
      url: `${SITE_URL}/blog/${a.slug}`,
      inLanguage: a.lang,
      ...(a.date ? { datePublished: a.date } : {}),
      ...(a.image ? { image: a.image } : {}),
      publisher: { "@id": `${SITE_URL}/#business` },
    })),
  };

  const webPageSchema = {
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/blog#webpage`,
    url: `${SITE_URL}/blog`,
    name: "Blog",
    description: DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    breadcrumb: { "@id": `${SITE_URL}/blog#breadcrumb` },
    mainEntity: { "@id": `${SITE_URL}/blog#blog` },
    inLanguage: "en",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: pageGraphJson(webPageSchema, blogSchema, breadcrumbSchema),
        }}
      />
      <Navbar locale="en" />
      <main id="main" className="relative min-h-screen blog-surface text-white">
        <section className="pt-40 pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <nav className="text-sm text-white/60 mb-8 flex gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">Blog</span>
          </nav>
          <p className="text-primary-soft text-sm font-medium uppercase tracking-wider mb-4">Insights</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">
            Web design &amp; CRM insights, guides &amp; case studies
          </h1>
          <p className="text-white/55 text-lg leading-relaxed max-w-2xl">
            Practical guides on web design, CRM development, and digital strategy for businesses in Morocco and worldwide.
          </p>
        </section>

        <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <BlogList posts={posts} />
        </section>

        <NewsletterCTA />
      </main>
      <Footer />
    </>
  );
}
