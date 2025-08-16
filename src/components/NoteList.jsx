import NoteItem from "./NoteItem";

export default function NoteList({ notes, onDelete, onUpdate, darkMode }) {
  if (notes.length === 0) {
    return <p className="text-gray-500 text-center">No notes found</p>;
  }

  return (
    <ul className="space-y-3 max-h-64 overflow-y-auto">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDelete}
          onUpdate={onUpdate}
          darkMode={darkMode}
        />
      ))}
    </ul>
  );
}

