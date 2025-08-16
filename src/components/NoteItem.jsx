import React, { useState } from "react";

export default function NoteItem({ note, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(note.text);

  const handleUpdate = () => {
    if (text.trim() !== "") {
      onUpdate(note.id, text);
      setIsEditing(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md flex flex-col justify-between">
      {isEditing ? (
        <>
          <textarea
            className="w-full p-2 rounded-md border border-gray-400 dark:border-gray-600 
                       dark:bg-gray-700 dark:text-white bg-gray-50 text-gray-900 
                       resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={4}
            placeholder="Edit your note..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="flex justify-end gap-2 mt-3">
            <button
              onClick={handleUpdate}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-400 hover:bg-gray-500 text-black px-3 py-1 rounded-md"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-gray-800 dark:text-gray-200 whitespace-pre-line leading-relaxed break-words">
            {note.text}
          </p>
          <div className="flex justify-end gap-2 mt-3">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-2 py-1 rounded-md"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(note.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-md"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}



