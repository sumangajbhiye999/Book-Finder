import BookCard from "./BookCard.jsx";

/**
 * Renders a responsive grid of BookCard
 * - books: array from Google Books API
 */
export default function BookGrid({ books }) {
  if (!books || books.length === 0) return null;

  return (
    <section className="mt-6">
      <h2 className="sr-only">Search results</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((b) => (
          <BookCard key={b.id} volume={b} />
        ))}
      </div>
    </section>
  );
}
