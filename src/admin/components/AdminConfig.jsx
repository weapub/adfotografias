import { useState } from 'react'
import { useAdmin } from '../AdminContext'

function Field({ label, value, onChange, type = 'text', placeholder }) {
  return (
    <div>
      <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="admin-input w-full"
      />
    </div>
  )
}

export default function AdminConfig() {
  const { data, saveSection } = useAdmin()
  const [cfg, setCfg] = useState(() => ({ ...data.siteConfig }))

  const update = (key, val) => setCfg((prev) => ({ ...prev, [key]: val }))

  const handleSave = () => saveSection('siteConfig', cfg)

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-display font-light text-white mb-1">Configuración del Sitio</h1>
        <p className="text-sm text-white/40">Datos generales, contacto y redes sociales</p>
      </div>

      {/* General */}
      <section className="admin-card space-y-4">
        <h2 className="admin-section-title">General</h2>
        <Field label="Nombre del sitio" value={cfg.name} onChange={(v) => update('name', v)} />
        <Field label="Tagline" value={cfg.tagline} onChange={(v) => update('tagline', v)} />
        <Field label="Ubicación" value={cfg.location} onChange={(v) => update('location', v)} />
      </section>

      {/* Contact */}
      <section className="admin-card space-y-4">
        <h2 className="admin-section-title">Contacto</h2>
        <Field label="Email" value={cfg.email} onChange={(v) => update('email', v)} type="email" placeholder="contacto@ejemplo.com" />
        <Field label="Teléfono" value={cfg.phone} onChange={(v) => update('phone', v)} placeholder="+54 9 11 0000-0000" />
        <Field label="WhatsApp (URL)" value={cfg.whatsapp} onChange={(v) => update('whatsapp', v)} placeholder="https://wa.me/54911..." />
      </section>

      {/* Social */}
      <section className="admin-card space-y-4">
        <h2 className="admin-section-title">Redes Sociales</h2>
        <Field label="Instagram (URL)" value={cfg.instagram} onChange={(v) => update('instagram', v)} placeholder="https://instagram.com/usuario" />
        <Field label="Facebook (URL)" value={cfg.facebook} onChange={(v) => update('facebook', v)} placeholder="https://facebook.com/usuario" />
      </section>

      <button onClick={handleSave} className="admin-btn-primary">
        Guardar configuración
      </button>
    </div>
  )
}
