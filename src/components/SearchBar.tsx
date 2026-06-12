import { useState, KeyboardEvent } from 'react'
import { Search } from 'lucide-react'

export default function SearchBar() {
  const [query, setQuery] = useState('')

  const handleSearch = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && query.trim()) {
      window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank')
    }
  }

  return (
    <div className="w-full max-w-2xl mb-16 relative z-20">
      <div className="glass-card px-6 py-4 flex items-center gap-4">
        <Search className="w-6 h-6 text-stardust/50 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleSearch}
          placeholder="探索星际..."
          className="flex-1 bg-transparent outline-none text-stardust placeholder:text-stardust/30 text-lg font-space"
        />
      </div>
    </div>
  )
}
