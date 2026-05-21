import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { useAdmin } from '../AdminContext'
import AdminNav from './AdminNav'
import Toast from './Toast'

export default function AdminLayout({ children, activeSection, onSectionChange }) {
  const { toast, data, saving } = useAdmin()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-dark-950 text-accent-light">
      {/* Sidebar — desktop */}
      <div className="hidden md:block">
        <AdminNav
          active={activeSection}
          onSelect={(s) => { onSectionChange(s); setMobileOpen(false) }}
          siteConfig={data?.siteConfig}
        />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-dark-950/80" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-56">
            <AdminNav
              active={activeSection}
              onSelect={(s) => { onSectionChange(s); setMobileOpen(false) }}
              siteConfig={data?.siteConfig}
            />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between px-6 py-4 bg-dark-900 border-b border-white/5 sticky top-0 z-10">
          <button
            className="md:hidden text-white/50 hover:text-white bg-transparent border-none cursor-pointer"
            onClick={() => setMobileOpen(true)}
          >
            <FiMenu size={18} />
          </button>
          <div className="flex items-center gap-3 ml-auto">
            {saving && (
              <span className="flex items-center gap-2 text-xs text-accent-gold">
                <span className="w-3 h-3 border-2 border-accent-gold/40 border-t-accent-gold rounded-full animate-spin inline-block" />
                Guardando...
              </span>
            )}
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-[0.15em] uppercase text-white/40 hover:text-accent-gold transition-colors"
            >
              Ver sitio →
            </a>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {children}
        </main>
      </div>

      <Toast toast={toast} />
    </div>
  )
}
