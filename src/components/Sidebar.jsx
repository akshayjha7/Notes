
const Sidebar = ({ notesCount, activeView, onNavigate }) => {
  return (
    <aside className="w-full md:w-64 md:min-h-screen bg-slate-900 text-white p-5 md:p-6 shrink-0">

      {/* Logo */}
      <h1 className="text-2xl font-bold mb-6 md:mb-10">
        Quick Notes
      </h1>

      {/* Navigation */}
      <nav className="flex flex-row md:flex-col gap-2">

        <button
          onClick={() => onNavigate("all")}
          className={`flex-1 md:w-full text-left p-3 rounded-xl transition ${
            activeView === "all"
              ? "bg-purple-600 text-white"
              : "text-gray-400 hover:bg-slate-800 hover:text-white"
          }`}
        >
          📝 All Notes
        </button>

        <button
          onClick={() => onNavigate("workspace")}
          className={`flex-1 md:w-full text-left p-3 rounded-xl transition ${
            activeView === "workspace"
              ? "bg-purple-600 text-white"
              : "text-gray-400 hover:bg-slate-800 hover:text-white"
          }`}
        >
          📁 My Workspace
        </button>

      </nav>

      {/* Notes Count */}
      <div className="hidden md:block mt-10 border-t border-gray-700 pt-5">

        <p className="text-gray-400 text-sm">
          Total Notes
        </p>

        <h2 className="text-3xl font-bold mt-2">
          {notesCount}
        </h2>

      </div>

      {/* Mobile Notes Count */}
      <div className="md:hidden mt-4 text-sm text-gray-400">
        Total Notes: <span className="text-white font-bold">{notesCount}</span>
      </div>

    </aside>
  )
}

export default Sidebar
