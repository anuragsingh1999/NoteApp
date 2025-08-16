import { useState, useEffect } from "react";
import NoteInput from "./components/NoteInput";
import SearchBar from "./components/SearchBar";
import NoteList from "./components/NoteList";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Load notes + theme from localStorage
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);

    const savedTheme = JSON.parse(localStorage.getItem("darkMode"));
    if (savedTheme !== null) setDarkMode(savedTheme);
  }, []);

  // Save notes + theme to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [notes, darkMode]);

  const addNote = (text) => {
    setNotes([...notes, { id: Date.now(), text }]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const updateNote = (id, newText) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, text: newText } : note
      )
    );
  };

  const clearAll = () => {
    setNotes([]);
  };

  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"} min-h-screen flex items-center justify-center`}>
      <div className={`${darkMode ? "bg-gray-800" : "bg-white"} shadow-xl rounded-2xl p-6 w-[400px]`}>
        <h1 className="text-2xl font-bold text-center mb-4">📝 Notes App</h1>

        {/* Dark Mode Toggle */}
        <div className="flex justify-between items-center mb-4">
          <button
            className="bg-purple-500 text-white px-3 py-1 rounded hover:bg-purple-600"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          {/* Clear All Button */}
          <button
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            onClick={clearAll}
          >
            Clear All
          </button>
        </div>

        <NoteInput onAdd={addNote} darkMode={darkMode} />
        <SearchBar search={search} setSearch={setSearch} darkMode={darkMode} />
        <NoteList notes={filteredNotes} onDelete={deleteNote} onUpdate={updateNote} darkMode={darkMode} />
      </div>
    </div>
  );
}


