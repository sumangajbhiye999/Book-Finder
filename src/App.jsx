import { useState } from "react";
import Header from "./components/Header.jsx";
import SearchBar from "./components/SearchBar.jsx";
import BookGrid from "./components/BookGrid.jsx";
import Footer from "./components/Footer.jsx";

/**
 * App component:
 * - Holds state: query, mode (all/title/author), books, loading, error
 * - Fetches from Google Books API (no registration)
 * - Renders: Header, SearchBar, BookGrid, Footer
 */
export default function App() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("all"); // "all" | "title" | "author"
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Build a Google Books query string based on mode
  const buildQ = (q, m) => {
    const safe = encodeURIComponent(q.trim());
    if (m === "title") return `intitle:${safe}`;
    if (m === "author") return `inauthor:${safe}`;
    return safe; // mixed search
  };

  const fetchBooks = async () => {
    // Basic validation
    if (!query.trim()) {
      setError("Please type a book title or an author name.");
      setBooks([]);
      return;
    }

    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const apiQ = buildQ(query, mode);
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${apiQ}&maxResults=24`
      );

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();

      if (!data.items || data.totalItems === 0) {
        setError("No books found. Try a different search.");
        setBooks([]);
        return;
      }

      setBooks(data.items);
    } catch (e) {
      setError("Something went wrong while fetching books. Please try again.");
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  return (
<div className="min-h-screen flex flex-col bg-gray-100 px-4 sm:px-6 lg:px-8 py-6">
      {/* Header (app title + subtitle) */}
      <Header />

      {/* Main content */}
      <main className="flex-1 container-max py-6">
        <SearchBar
          query={query}
          setQuery={setQuery}
          mode={mode}
          setMode={setMode}
          onSearch={fetchBooks}
          loading={loading}
        />

        {/* States: loading, error, empty */}
        {loading && (
          <p className="mt-6 text-sm text-gray-600">Loading books…</p>
        )}

        {error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && books.length === 0 && (
          <p className="mt-6 text-sm text-gray-500">
            Start by typing a book title or author, then press Search.
          </p>
        )}

        {/* Books grid */}
        <BookGrid books={books} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
