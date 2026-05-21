import { useState } from 'react'
import { useAdmin } from '../AdminContext'
import ImageUploader from './ImageUploader'

export default function AdminCTA() {
  const { data, saveSection } = useAdmin()
  const [cta, setCta] = useState(() => ({ ...data.ctaData }))

  const update = (key, val) => setCta((prev) => ({ ...prev, [key]: val }))
  const handleSave = () => saveSection('ctaData', cta)

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-light text-white mb-1">CTA — Llamada a la Acción</h1>
        <p className="text-sm text-white/40">Sección de contacto con imagen de fondo</p>
      </div>

      <section className="admin-card space-y-4">
        <h2 className="admin-section-title">Imagen de fondo</h2>
        <ImageUploader
          label="Imagen fullscreen"
          value={cta.image}
          onChange={(url) => update('image', url)}
          aspectClass="aspect-video"
        />
      </section>

      <section className="admin-card space-y-4">
        <h2 className="admin-section-title">Textos</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="admin-label">Título</label>
            <input className="admin-input w-full" value={cta.title} onChange={(e) => update('title', e.target.value)} />
          </div>
          <div>
            <label className="admin-label">Título en cursiva</label>
            <input className="admin-input w-full" value={cta.titleItalic} onChange={(e) => update('titleItalic', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="admin-label">Subtítulo</label>
          <textarea
            className="admin-input w-full resize-none"
            rows={3}
            value={cta.subtitle}
            onChange={(e) => update('subtitle', e.target.value)}
          />
        </div>
      </section>

      <button onClick={handleSave} className="admin-btn-primary">
        Guardar cambios
      </button>
    </div>
  )
}
