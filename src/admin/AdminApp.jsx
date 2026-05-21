import { useState } from 'react'
import { AdminProvider, useAdmin } from './AdminContext'
import AdminLayout from './components/AdminLayout'
import AdminDashboard from './components/AdminDashboard'
import AdminConfig from './components/AdminConfig'
import AdminHero from './components/AdminHero'
import AdminGallery from './components/AdminGallery'
import AdminAbout from './components/AdminAbout'
import AdminServices from './components/AdminServices'
import AdminTestimonials from './components/AdminTestimonials'
import AdminCTA from './components/AdminCTA'

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-accent-gold/30 border-t-accent-gold rounded-full animate-spin" />
        <p className="text-xs tracking-[0.3em] uppercase text-white/30">Cargando panel...</p>
      </div>
    </div>
  )
}

function ErrorScreen() {
  const isProduction = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center px-6">
      <div className="max-w-md text-center space-y-5">
        <div className="w-14 h-14 border border-accent-gold/30 flex items-center justify-center mx-auto">
          <span className="text-accent-gold text-2xl">{isProduction ? '🔒' : '⚙️'}</span>
        </div>

        <h2 className="font-display text-2xl font-light text-white">
          {isProduction ? 'Panel solo disponible en local' : 'Servidor no disponible'}
        </h2>

        {isProduction ? (
          <>
            <p className="text-sm text-white/50 leading-relaxed">
              El panel de administración funciona únicamente en tu computadora local.
              No es accesible desde el sitio publicado en Vercel por razones de seguridad.
            </p>
            <div className="bg-dark-800 border border-white/8 p-5 text-left space-y-3">
              <p className="text-xs tracking-[0.2em] uppercase text-accent-gold">Flujo de trabajo</p>
              <ol className="text-sm text-white/60 space-y-2 list-decimal list-inside">
                <li>Abre el proyecto en VS Code</li>
                <li>Ejecuta <code className="text-accent-gold bg-dark-700 px-1.5 py-0.5 text-xs">npm run dev</code> en la terminal</li>
                <li>Edita el contenido en <code className="text-accent-gold bg-dark-700 px-1.5 py-0.5 text-xs">localhost:5173/admin</code></li>
                <li>Haz commit de los cambios y push a GitHub</li>
                <li>Vercel redespliega automáticamente</li>
              </ol>
            </div>
            <a href="/" className="admin-btn-primary inline-flex mx-auto">
              Ver el sitio publicado
            </a>
          </>
        ) : (
          <>
            <p className="text-sm text-white/50 leading-relaxed">
              El panel admin necesita el servidor API corriendo en paralelo.
            </p>
            <code className="block bg-dark-800 border border-white/10 px-4 py-3 text-accent-gold text-sm">
              npm run dev
            </code>
            <button onClick={() => window.location.reload()} className="admin-btn-primary mx-auto">
              Reintentar
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function AdminContent() {
  const { data, loading } = useAdmin()
  const [section, setSection] = useState('dashboard')

  if (loading) return <LoadingScreen />
  if (!data) return <ErrorScreen />

  const sectionMap = {
    dashboard: <AdminDashboard onNavigate={setSection} />,
    hero: <AdminHero />,
    gallery: <AdminGallery />,
    about: <AdminAbout />,
    services: <AdminServices />,
    testimonials: <AdminTestimonials />,
    cta: <AdminCTA />,
    config: <AdminConfig />,
  }

  return (
    <AdminLayout activeSection={section} onSectionChange={setSection}>
      {sectionMap[section] || sectionMap.dashboard}
    </AdminLayout>
  )
}

export default function AdminApp() {
  return (
    <AdminProvider>
      <AdminContent />
    </AdminProvider>
  )
}
