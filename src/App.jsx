
import { useState } from "react"

import Navbar from "./components/Navbar"
import NoteForm from "./components/NoteForm"
import NoteList from "./components/NoteList"
import Sidebar from "./components/Sidebar"

function App() {

  const [notes, setNotes] = useState([])
  const [search, setSearch] = useState("")
  const [activeView, setActiveView] = useState("all")

  // Edit Note
  const handleEdit = (index, note) => {

    const updatedNote = prompt("Edit your note:", note)

    if (updatedNote !== null && updatedNote.trim() !== "") {

      setNotes(prevNotes =>
        prevNotes.map((item, i) =>
          i === index ? updatedNote.trim() : item
        )
      )

    }
  }

  // Delete Note
  const handleDelete = (index) => {

    setNotes(prevNotes =>
      prevNotes.filter((_, i) => i !== index)
    )

  }

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col md:flex-row">

      {/* Sidebar */}
      <Sidebar
        notesCount={notes.length}
        activeView={activeView}
        onNavigate={setActiveView}
      />

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">

        <Navbar
          title={activeView === "all" ? "Quick Notes" : "My Workspace"}
          subtitle={
            activeView === "all"
              ? "Your Personal Space"
              : "Manage your productivity"
          }
        />

        <main className="w-full max-w-5xl mx-auto p-4 md:p-8">

          {/* Workspace Dashboard */}
          {activeView === "workspace" && (

            <div className="mb-8">

              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Welcome to My Workspace 👋
              </h2>

              <p className="text-gray-500 mb-6">
                Here's an overview of your notes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <p className="text-gray-500 text-sm">
                    Total Notes
                  </p>

                  <h3 className="text-3xl font-bold text-purple-600 mt-2">
                    {notes.length}
                  </h3>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <p className="text-gray-500 text-sm">
                    Workspace Status
                  </p>

                  <h3 className="text-xl font-bold text-green-600 mt-2">
                    Active
                  </h3>
                </div>

              </div>

            </div>

          )}

          {/* All Notes Heading */}
          {activeView === "all" && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                All Notes
              </h2>

              <p className="text-gray-500 mt-1">
                Create and manage your notes.
              </p>
            </div>
          )}

          {/* Search */}
          <input
            type="text"
            placeholder="Search your notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 w-full mb-6 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          {/* Notes Container */}
          <div className="bg-white rounded-xl shadow-lg p-5 md:p-8 flex flex-col gap-5">

            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {activeView === "all" ? "Quick Notes" : "Your Notes"}
              </h2>

              <p className="text-gray-500 mt-1">
                Capture your thoughts, anytime.
              </p>
            </div>

            {/* Add Note */}
            <NoteForm setNotes={setNotes} />

            {/* Notes List */}
            <NoteList
              notes={notes}
              search={search}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />

          </div>

        </main>

      </div>

    </div>
  )
}

export default App
