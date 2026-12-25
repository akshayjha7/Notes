
import { useState } from "react"

const NoteForm = ({ setNotes }) => {
  const [note, setNote] = useState("")

  const handleAddNote = () => {
    if (note.trim() === "") {
      return
    }

    setNotes(prevNotes => [...prevNotes, note.trim()])

    setNote("")
  }

  return (
    <div className="flex gap-2 w-full">

      <input
        type="text"
        placeholder="Enter your note..."
        className="px-3 py-2 border rounded-lg flex-1 min-w-0"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button
        onClick={handleAddNote}
        className="bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded-lg"
      >
        + Add Note
      </button>

    </div>
  )
}

export default NoteForm
