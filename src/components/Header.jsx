export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center rounded-b-lg">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-700 mb-3">
          📚 Alex&apos;s Book Finder
        </h1>
        <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto">
          Search any <strong>book title</strong> or <strong>author</strong> and
          view details instantly. Discover new books and explore authors easily!
        </p>
        
      </div>
    </header>
  );
}
