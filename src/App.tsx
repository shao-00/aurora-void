import AuroraBackground from './components/AuroraBackground'
import StardustParticles from './components/StardustParticles'
import SearchBar from './components/SearchBar'
import BookmarkGrid from './components/BookmarkGrid'
import Clock from './components/Clock'

function App() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-deep-space">
      <AuroraBackground />
      <StardustParticles />
      <Clock />
      <main className="relative z-10 flex flex-col items-center justify-center h-full px-8">
        <SearchBar />
        <BookmarkGrid />
      </main>
    </div>
  )
}

export default App
