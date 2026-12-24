import Navbar from "./components/Navbar"

function App() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center " >
      
      <Navbar title="Quick Notes" subtitle="Your Personal Space" />
      <input type="text" placeholder="Search your notes..." className="border rounded-lg p-3 w-80 mb-6 mt-4" />



      <div className="flex-col flex items-center justify-center bg-white mt-8 rounded-xl shadow-lg gap-4 p-8">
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
