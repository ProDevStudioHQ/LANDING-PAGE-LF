import BlogPostPage, { generateMetadata as blogMetadata } from "@/app/(en)/blog/[slug]/page";

const SLUG = "claude-ai-au-maroc-nouveautes-prix-et-usages-en-2026";
const params = Promise.resolve({ slug: SLUG });

export const revalidate = 300;

export function generateMetadata() {
  return blogMetadata({ params });
}

export default function FrenchPost() {
  return <BlogPostPage params={params} />;
}
