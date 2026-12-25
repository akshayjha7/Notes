
import { useState } from "react"

const NoteForm = ({ setNotes }) => {

  // Stores the text entered in the input
  const [note, setNote] = useState("")

  // Function to add a note
  const handleAddNote = () => {

    // Don't add an empty note
    if (note.trim() === "") {
      return
    }

    // Add the new note to the notes array
    setNotes(prevNotes => [...prevNotes, note])

    // Clear the input
    setNote("")
  }

  return (
    <div className="flex gap-2 w-full">

      <input
        type="text"
        placeholder="Enter your note..."
        className="px-3 py-2 border rounded-lg"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button
        onClick={handleAddNote}
        className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg"
      >
        + Add Note
      </button>

    </div>
  )
}

export default NoteForm
