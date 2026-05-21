import { FiGrid, FiImage, FiUser, FiBriefcase, FiMessageSquare, FiSettings, FiExternalLink, FiStar, FiHome } from 'react-icons/fi'

const sections = [
  { id: 'dashboard', label: 'Dashboard', icon: FiGrid },
  { id: 'hero', label: 'Hero', icon: FiHome },
  { id: 'gallery', label: 'Galería', icon: FiImage },
  { id: 'about', label: 'Sobre mí', icon: FiUser },
  { id: 'services', label: 'Servicios', icon: FiBriefcase },
  { id: 'testimonials', label: 'Testimonios', icon: FiMessageSquare },
  { id: 'cta', label: 'CTA', icon: FiStar },
  { id: 'config', label: 'Configuración', icon: FiSettings },
]

export default function AdminNav({ active, onSelect, siteConfig }) {
  return (
    <aside className="w-56 shrink-0 bg-dark-900 border-r border-white/5 flex flex-col h-screen sticky top-0 overflow-y-auto">
      {/* Brand */}
      <div className="px-5 py-6 border-b border-white/5">
        <div className="font-display text-lg font-medium text-white">AD</div>
        <div className="text-[10px] tracking-[0.3em] uppercase text-accent-gold">Panel Admin</div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 py-4 space-y-0.5 px-2">
        {sections.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onSelect(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-all duration-200 rounded-none text-left cursor-pointer border-none ${
              active === id
                ? 'bg-accent-gold/10 text-accent-gold border-l-2 border-accent-gold pl-[10px]'
                : 'text-white/50 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
            }`}
          >
            <Icon size={14} className="shrink-0" />
            <span className="tracking-wide">{label}</span>
          </button>
        ))}
      </nav>

      {/* View site link */}
      <div className="px-4 pb-5 border-t border-white/5 pt-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs text-white/30 hover:text-white/70 transition-colors"
        >
          <FiExternalLink size={12} />
          Ver sitio web
        </a>
        {siteConfig && (
          <p className="text-[10px] text-white/20 mt-2 truncate">{siteConfig.email}</p>
        )}
      </div>
    </aside>
  )
}
