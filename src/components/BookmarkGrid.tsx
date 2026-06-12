import { useState } from 'react'
import {
  Twitter,
  MessageCircle,
  Hash,
  Github,
  Code2,
  BookOpen,
  Search,
  Figma,
  Youtube,
  Music,
  Globe,
  Plus,
  Link,
  Camera,
  Mail,
  Video,
} from 'lucide-react'
import { Notion } from './NotionIcon'
import AddBookmarkModal from './AddBookmarkModal'

interface Bookmark {
  id: string
  name: string
  url: string
  icon: string
}

interface BookmarkCategory {
  title: string
  items: Bookmark[]
}

const iconComponents: Record<string, React.ReactNode> = {
  twitter: <Twitter className="w-6 h-6" />,
  'message-circle': <MessageCircle className="w-6 h-6" />,
  hash: <Hash className="w-6 h-6" />,
  github: <Github className="w-6 h-6" />,
  code: <Code2 className="w-6 h-6" />,
  'book-open': <BookOpen className="w-6 h-6" />,
  search: <Search className="w-6 h-6" />,
  notion: <Notion className="w-6 h-6" />,
  figma: <Figma className="w-6 h-6" />,
  youtube: <Youtube className="w-6 h-6" />,
  music: <Music className="w-6 h-6" />,
  globe: <Globe className="w-6 h-6" />,
  link: <Link className="w-6 h-6" />,
  camera: <Camera className="w-6 h-6" />,
  mail: <Mail className="w-6 h-6" />,
  video: <Video className="w-6 h-6" />,
}

const initialBookmarkData: BookmarkCategory[] = [
  {
    title: '社交',
    items: [
      { id: '1', name: 'Twitter/X', url: 'https://twitter.com', icon: 'twitter' },
      { id: '2', name: 'Telegram', url: 'https://t.me', icon: 'message-circle' },
      { id: '3', name: 'Discord', url: 'https://discord.com', icon: 'hash' },
    ]
  },
  {
    title: '开发',
    items: [
      { id: '4', name: 'GitHub', url: 'https://github.com', icon: 'github' },
      { id: '5', name: 'Stack Overflow', url: 'https://stackoverflow.com', icon: 'code' },
      { id: '6', name: 'Dev.to', url: 'https://dev.to', icon: 'book-open' },
    ]
  },
  {
    title: '工具',
    items: [
      { id: '7', name: 'Google', url: 'https://google.com', icon: 'search' },
      { id: '8', name: 'Notion', url: 'https://notion.so', icon: 'notion' },
      { id: '9', name: 'Figma', url: 'https://figma.com', icon: 'figma' },
    ]
  },
  {
    title: '娱乐',
    items: [
      { id: '10', name: 'YouTube', url: 'https://youtube.com', icon: 'youtube' },
      { id: '11', name: 'Spotify', url: 'https://spotify.com', icon: 'music' },
      { id: '12', name: 'Reddit', url: 'https://reddit.com', icon: 'globe' },
    ]
  }
]

export default function BookmarkGrid() {
  const [bookmarks, setBookmarks] = useState<BookmarkCategory[]>(initialBookmarkData)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAddBookmark = (newBookmark: { name: string; url: string; icon: string; category: string }) => {
    const bookmark: Bookmark = {
      ...newBookmark,
      id: Date.now().toString(),
    }
    
    setBookmarks(prev => {
      const existingCategory = prev.find(cat => cat.title === newBookmark.category)
      if (existingCategory) {
        return prev.map(cat =>
          cat.title === newBookmark.category
            ? { ...cat, items: [...cat.items, bookmark] }
            : cat
        )
      } else {
        return [...prev, { title: newBookmark.category, items: [bookmark] }]
      }
    })
  }

  return (
    <>
      <div className="w-full max-w-4xl relative z-20">
        <div className="flex items-center justify-between mb-4">
          <span className="text-stardust/30 text-xs uppercase tracking-widest font-space">
            快捷书签
          </span>
          <button
            onClick={() => setIsModalOpen(true)}
            className="glass-card px-3 py-1.5 flex items-center gap-2 text-stardust/60 hover:text-stardust hover:bg-white/8 transition-all text-sm"
          >
            <Plus className="w-4 h-4" />
            添加书签
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {bookmarks.map((category) => (
            <div key={category.title} className="space-y-3">
              <h3 className="text-stardust/40 text-xs uppercase tracking-widest font-space">
                {category.title}
              </h3>
              <div className="space-y-2">
                {category.items.map((bookmark) => (
                  <a
                    key={bookmark.id}
                    href={bookmark.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card block px-4 py-3 flex items-center gap-3 group"
                  >
                    <span className="text-stardust/60 group-hover:text-aurora-green transition-colors">
                      {iconComponents[bookmark.icon] || iconComponents['link']}
                    </span>
                    <span className="text-stardust/70 group-hover:text-stardust font-noto text-sm truncate">
                      {bookmark.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <AddBookmarkModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddBookmark}
      />
    </>
  )
}
