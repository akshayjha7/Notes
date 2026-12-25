
import Navbar from "./components/Navbar"
import NoteForm from "./components/NoteForm"
import { useState } from "react"

function App() {

  // Stores all notes
  const [notes, setNotes] = useState([])

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center">

      {/* Navbar */}
      <Navbar
        title="Quick Notes"
        subtitle="Your Personal Space"
      />

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search your notes..."
        className="border rounded-lg p-3 w-80 mb-6 mt-4"
      />

      {/* Main Card */}
      <div className="flex flex-col items-center bg-white mt-8 rounded-xl shadow-lg gap-4 p-8">

        <h1 className="text-3xl font-bold text-gray-800 mt-4">
          Quick Notes
        </h1>

        <p className="text-gray-600">
          Capture your thoughts, anytime.
        </p>

        {/* Note Form */}
        <NoteForm setNotes={setNotes} />

        {/* Display Notes */}
        <div className="flex flex-col gap-3 w-full">
          {notes.map((note, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-gray-100 p-4 rounded-lg w-full">
              <span className="text-gray-800">
                {note}
              </span>

              <button
                onClick={() => {
                  const updatedNote = prompt("Edit your note:", note)

                  if (updatedNote !== null && updatedNote.trim() !== "") {
                    setNotes(prevNotes =>
                      prevNotes.map((item, i) =>
                        i === index ? updatedNote : item
                      )
                    )
                  }
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={() =>
                  setNotes(prevNotes =>
                    prevNotes.filter((_, i) => i !== index)
                  )
                }
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>

    </div>
  )
}

export default App
