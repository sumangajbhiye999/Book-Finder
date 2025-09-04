/**
 * Props:
 * - query, setQuery
 * - mode, setMode ("all" | "title" | "author")
 * - onSearch() -> triggers API call
 * - loading (bool)
 */
export default function SearchBar({
  query,
  setQuery,
  mode,
  setMode,
  onSearch,
  loading,
}) {
  const submit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form
      onSubmit={submit}
      className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto] items-stretch"
      aria-label="Book search"
    >
      <div className="grid gap-2">
        <label htmlFor="search" className="sr-only">
          Search books
        </label>
        <input
          id="search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., The Alchemist or Paulo Coelho"
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Search mode selector */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-700">
          <span className="font-medium">Search by:</span>
          <label className="inline-flex items-center gap-1">
            <input
              type="radio"
              name="mode"
              value="all"
              checked={mode === "all"}
              onChange={() => setMode("all")}
              className="accent-blue-600"
            />
            All
          </label>
          <label className="inline-flex items-center gap-1">
            <input
              type="radio"
              name="mode"
              value="title"
              checked={mode === "title"}
              onChange={() => setMode("title")}
              className="accent-blue-600"
            />
            Title
          </label>
          <label className="inline-flex items-center gap-1">
            <input
              type="radio"
              name="mode"
              value="author"
              checked={mode === "author"}
              onChange={() => setMode("author")}
              className="accent-blue-600"
            />
            Author
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-blue-600 px-5 py-2 text-black font-semibold shadow hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Searching…" : "Search"}
      </button>
    </form>
  );
}
