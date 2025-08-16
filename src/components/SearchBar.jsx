export default function SearchBar({ search, setSearch, darkMode }) {
  return (
    <input
      type="text"
      className={`w-full border px-3 py-2 rounded-lg mb-4 outline-none ${
        darkMode ? "bg-gray-700 text-white border-gray-600" : "bg-white text-black border-gray-300"
      }`}
      placeholder="Search notes..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}


