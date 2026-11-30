import NotFound from "../(en)/not-found";

// notFound() thrown inside a /fr/* page. The 404 copy only exists in English,
// so it is marked lang="en" inside the French document.
export { metadata } from "../(en)/not-found";

export default function FrNotFound() {
  return (
    <div lang="en" className="contents">
      <NotFound />
    </div>
  );
}
