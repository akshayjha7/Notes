
function App() {
  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center" >

      <div className="flex-col flex items-center justify-center bg-white rounded-xl shadow-lg gap-4">
        <h1 className="text-3xl font-bold text-gray-800 mt-4">
          Quick Notes
        </h1>
        <p className="text-gray-600 ">Capture your thoughts, anytime.</p>

        <button className="bg-purple-400 hover:bg-purple-600 px-6 py-3 rounded-lg text-white">+ Create Note</button>
      </div>


    </div>
  )
}

export default App
