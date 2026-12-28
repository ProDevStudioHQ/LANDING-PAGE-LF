import BlogPostPage, { generateMetadata as blogMetadata } from "@/app/(en)/blog/[slug]/page";

const SLUG = "meilleure-agence-web-design-2026-choisir-le-bon-partenaire";
const params = Promise.resolve({ slug: SLUG });

export const revalidate = 300;

export function generateMetadata() {
  return blogMetadata({ params });
}

export default function FrenchPost() {
  return <BlogPostPage params={params} />;
}
