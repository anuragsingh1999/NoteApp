import { useState } from "react";

export default function NoteInput({ onAdd, darkMode }) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() === "") return;
    onAdd(input);
    setInput("");
  };

  return (
    <div className="flex mb-4">
      <input
        type="text"
        className={`flex-1 border px-3 py-2 outline-none rounded-l-lg ${
          darkMode ? "bg-gray-700 text-white border-gray-600" : "bg-white text-black border-gray-300"
        }`}
        placeholder="Write a note..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white px-4 rounded-r-lg hover:bg-blue-600"
        onClick={handleAdd}
      >
        Add
      </button>
    </div>
  );
}

