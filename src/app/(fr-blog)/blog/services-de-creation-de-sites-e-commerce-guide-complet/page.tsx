import BlogPostPage, { generateMetadata as blogMetadata } from "@/app/(en)/blog/[slug]/page";

const SLUG = "services-de-creation-de-sites-e-commerce-guide-complet";
const params = Promise.resolve({ slug: SLUG });

export const revalidate = 300;

export function generateMetadata() {
  return blogMetadata({ params });
}

export default function FrenchPost() {
  return <BlogPostPage params={params} />;
}
