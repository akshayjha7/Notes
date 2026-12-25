
const NoteCard = ({ note, onEdit, onDelete }) => {
  return (
    <div className="flex items-center justify-between bg-gray-100 p-4 rounded-lg w-full gap-3">

      <span className="text-gray-800 break-all">
        {note}
      </span>

      <div className="flex gap-2 shrink-0">

        <button
          onClick={onEdit}
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg"
        >
          Edit
        </button>

        <button
          onClick={onDelete}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
        >
          Delete
        </button>

      </div>
    </div>
  )
}

export default NoteCard
