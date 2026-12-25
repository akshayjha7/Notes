
import NoteCard from "./NoteCard"

const NoteList = ({ notes, search, onEdit, onDelete }) => {

  const filteredNotes = notes
    .map((note, index) => ({ note, index }))
    .filter(item =>
      item.note.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <div className="flex flex-col gap-3 w-full">

      {filteredNotes.length === 0 ? (
        <p className="text-gray-400 text-center">
          No notes found.
        </p>
      ) : (
        filteredNotes.map(({ note, index }) => (
          <NoteCard
            key={index}
            note={note}
            onEdit={() => onEdit(index, note)}
            onDelete={() => onDelete(index)}
          />
        ))
      )}

    </div>
  )
}

export default NoteList
