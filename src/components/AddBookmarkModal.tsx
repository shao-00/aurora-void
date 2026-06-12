import { useState } from 'react'
import { X, Plus } from 'lucide-react'

interface AddBookmarkModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (bookmark: { name: string; url: string; icon: string; category: string }) => void
}

const availableIcons = [
  { id: 'twitter', name: 'Twitter' },
  { id: 'message-circle', name: 'Message' },
  { id: 'hash', name: 'Hash' },
  { id: 'github', name: 'GitHub' },
  { id: 'code', name: 'Code' },
  { id: 'book-open', name: 'Book' },
  { id: 'search', name: 'Search' },
  { id: 'notion', name: 'Notion' },
  { id: 'figma', name: 'Figma' },
  { id: 'youtube', name: 'YouTube' },
  { id: 'music', name: 'Music' },
  { id: 'globe', name: 'Globe' },
  { id: 'link', name: 'Link' },
  { id: 'camera', name: 'Camera' },
  { id: 'mail', name: 'Mail' },
  { id: 'video', name: 'Video' },
]

const categories = ['社交', '开发', '工具', '娱乐', '其他']

export default function AddBookmarkModal({ isOpen, onClose, onAdd }: AddBookmarkModalProps) {
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [selectedIcon, setSelectedIcon] = useState('link')
  const [category, setCategory] = useState('其他')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim() && url.trim()) {
      onAdd({ name: name.trim(), url: url.trim(), icon: selectedIcon, category })
      setName('')
      setUrl('')
      setSelectedIcon('link')
      setCategory('其他')
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative glass-card w-full max-w-md mx-4 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-outfit text-stardust">添加书签</h2>
          <button
            onClick={onClose}
            className="text-stardust/50 hover:text-stardust transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-stardust/60 mb-2">网站名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="输入网站名称"
              className="w-full glass-card px-4 py-2 text-stardust placeholder:text-stardust/30 outline-none focus:border-stardust/30 transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-stardust/60 mb-2">网站地址</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full glass-card px-4 py-2 text-stardust placeholder:text-stardust/30 outline-none focus:border-stardust/30 transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-stardust/60 mb-2">选择分类</label>
            <div className="grid grid-cols-5 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-2 px-2 rounded-lg text-sm transition-all ${
                    category === cat
                      ? 'bg-aurora-green/20 border border-aurora-green/50 text-aurora-green'
                      : 'bg-white/5 hover:bg-white/10 text-stardust/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm text-stardust/60 mb-2">选择图标</label>
            <div className="grid grid-cols-8 gap-2">
              {availableIcons.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => setSelectedIcon(icon.id)}
                  className={`p-2 rounded-lg transition-all ${
                    selectedIcon === icon.id
                      ? 'bg-aurora-green/20 border border-aurora-green/50'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                  title={icon.name}
                >
                  <span className={`text-stardust/70 ${selectedIcon === icon.id ? 'text-aurora-green' : ''}`}>
                    <IconComponent iconId={icon.id} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 glass-card px-4 py-2 text-stardust/60 hover:text-stardust transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-aurora-green/30 to-aurora-purple/30 px-4 py-2 text-stardust hover:from-aurora-green/40 hover:to-aurora-purple/40 transition-colors rounded-lg flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              添加
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function IconComponent({ iconId }: { iconId: string }) {
  const icons: Record<string, React.ReactNode> = {
    'twitter': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>,
    'message-circle': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    'hash': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9h16M9 4v16M15 4v16"/></svg>,
    'github': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-1 1.02-1 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.65 1.05-.8 1.65-.15.6-.24 1.21-.18 1.81v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>,
    'code': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
    'book-open': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
    'search': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
    'notion': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4l2 12h12l2-12H4z"/><path d="M8 16V8l4 4 4-4v8"/></svg>,
    'figma': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 5h14"/><path d="M5 12h14"/><path d="M5 19h14"/><path d="M12 5v14"/></svg>,
    'youtube': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 24.12 24.12 0 0 1 0 10"/><path d="m10 15 5-3-5-3z"/></svg>,
    'music': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
    'globe': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>,
    'link': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
    'camera': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2 3h6l2-3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>,
    'mail': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    'video': <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 7a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 1 7v10a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 23 17z"/><polygon points="9 10 15 13 9 16 9 10"/></svg>,
  }
  return icons[iconId] || icons['link']
}
