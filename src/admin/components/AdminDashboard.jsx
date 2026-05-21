import { FiImage, FiStar, FiBriefcase, FiMessageSquare, FiArrowRight } from 'react-icons/fi'
import { useAdmin } from '../AdminContext'

function StatCard({ icon: Icon, label, value, color, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-dark-800 border border-white/8 p-6 flex items-center gap-4 hover:border-accent-gold/30 transition-all duration-300 cursor-pointer text-left w-full group"
    >
      <div className={`w-10 h-10 border flex items-center justify-center shrink-0 ${color}`}>
        <Icon size={16} />
      </div>
      <div>
        <div className="text-2xl font-display font-light text-white">{value}</div>
        <div className="text-xs tracking-[0.15em] uppercase text-white/40 mt-0.5">{label}</div>
      </div>
      <FiArrowRight size={14} className="ml-auto text-white/20 group-hover:text-accent-gold transition-colors" />
    </button>
  )
}

export default function AdminDashboard({ onNavigate }) {
  const { data } = useAdmin()
  if (!data) return null

  const stats = [
    { icon: FiImage, label: 'Fotos en galería', value: data.galleryImages.length, color: 'border-accent-gold/30 text-accent-gold', section: 'gallery' },
    { icon: FiStar, label: 'Slides en hero', value: data.heroSlides.length, color: 'border-blue-500/30 text-blue-400', section: 'hero' },
    { icon: FiBriefcase, label: 'Servicios', value: data.servicesData.length, color: 'border-purple-500/30 text-purple-400', section: 'services' },
    { icon: FiMessageSquare, label: 'Testimonios', value: data.testimonialsData.length, color: 'border-green-500/30 text-green-400', section: 'testimonials' },
  ]

  const categories = data.galleryImages.reduce((acc, img) => {
    acc[img.category] = (acc[img.category] || 0) + 1
    return acc
  }, {})

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-display font-light text-white mb-1">Panel de Control</h1>
        <p className="text-sm text-white/40">{data.siteConfig.name} · {data.siteConfig.location}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((s) => (
          <StatCard key={s.section} {...s} onClick={() => onNavigate(s.section)} />
        ))}
      </div>

      {/* Gallery by category */}
      <div className="bg-dark-800 border border-white/8 p-6">
        <h2 className="text-xs tracking-[0.25em] uppercase text-accent-gold mb-4">Galería por categoría</h2>
        <div className="flex flex-wrap gap-3">
          {Object.entries(categories).map(([cat, count]) => (
            <div key={cat} className="flex items-center gap-2 bg-dark-700 px-3 py-2 border border-white/8">
              <span className="text-white/70 text-sm">{cat}</span>
              <span className="text-accent-gold font-light text-lg">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="bg-dark-800 border border-white/8 p-6">
        <h2 className="text-xs tracking-[0.25em] uppercase text-accent-gold mb-4">Acciones rápidas</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Subir fotos', section: 'gallery' },
            { label: 'Editar Hero', section: 'hero' },
            { label: 'Editar textos', section: 'about' },
            { label: 'Configuración', section: 'config' },
          ].map((a) => (
            <button
              key={a.section}
              onClick={() => onNavigate(a.section)}
              className="py-3 px-4 border border-white/15 text-xs tracking-[0.15em] uppercase text-white/50 hover:border-accent-gold/40 hover:text-accent-gold transition-all duration-200 cursor-pointer bg-transparent text-center"
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* Contact info */}
      <div className="bg-dark-800 border border-white/8 p-6">
        <h2 className="text-xs tracking-[0.25em] uppercase text-accent-gold mb-4">Información del sitio</h2>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {[
            ['Nombre', data.siteConfig.name],
            ['Email', data.siteConfig.email],
            ['Teléfono', data.siteConfig.phone],
            ['Ubicación', data.siteConfig.location],
          ].map(([k, v]) => (
            <div key={k}>
              <span className="text-white/30 text-xs block">{k}</span>
              <span className="text-white/70">{v}</span>
            </div>
          ))}
        </div>
        <button
          onClick={() => onNavigate('config')}
          className="mt-4 text-xs tracking-[0.15em] uppercase text-accent-gold/60 hover:text-accent-gold transition-colors flex items-center gap-1"
        >
          Editar configuración <FiArrowRight size={11} />
        </button>
      </div>
    </div>
  )
}
