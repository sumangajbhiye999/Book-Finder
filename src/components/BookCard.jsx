/**
 * BookCard: shows image, title, authors, published date, description preview,
 * and a "More details" link.
 */
export default function BookCard({ volume }) {
  const info = volume?.volumeInfo ?? {};
  const img =
    info.imageLinks?.thumbnail ||
    info.imageLinks?.smallThumbnail ||
    null;

  const authors = Array.isArray(info.authors)
    ? info.authors.join(", ")
    : info.authors || "N/A";

  // Short description (fallback)
  const description =
    info.description?.slice(0, 220) ||
    "No description available.";

  return (
    <article className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition">
      {/* Cover */}
      {img ? (
        <img
          src={img}
          alt={info.title || "Book cover"}
          className="w-full h-56 object-contain mb-4 border-2 border-gray-300 rounded-lg"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-56 bg-gray-100 text-gray-500 grid place-items-center mb-4 border-2 border-gray-300 rounded-lg">
          No Image
        </div>
      )}

      {/* Title */}
      <h3 className="font-bold text-lg text-gray-900">{info.title || "Untitled"}</h3>

      {/* Authors & meta */}
      <p className="text-sm text-gray-700 mt-1">
        <span className="font-medium">Author(s):</span> {authors}
      </p>
      <p className="text-sm text-gray-500">
        <span className="font-medium">Published:</span>{" "}
        {info.publishedDate || "N/A"}
      </p>

      {/* Description */}
      <p className="text-sm text-gray-700 mt-2">
        {description}
        {info.description && info.description.length > 220 ? "…" : ""}
      </p>

      {/* CTA */}
      <div className="mt-3">
        {info.infoLink && (
          <a
            href={info.infoLink}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-lg border border-blue-200 px-3 py-1.5 text-sm font-semibold text-blue-700 hover:bg-blue-50"
          >
            More details
          </a>
        )}
      </div>
    </article>
  );
}
