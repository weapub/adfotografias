import { useState } from 'react'
import { FiPlus, FiTrash2 } from 'react-icons/fi'
import { useAdmin } from '../AdminContext'
import ImageUploader from './ImageUploader'

export default function AdminAbout() {
  const { data, saveSection } = useAdmin()
  const [about, setAbout] = useState(() => ({ ...data.aboutData, bio: [...data.aboutData.bio], stats: data.aboutData.stats.map(s => ({...s})) }))

  const update = (key, val) => setAbout((prev) => ({ ...prev, [key]: val }))
  const updateBio = (i, val) => setAbout((prev) => ({ ...prev, bio: prev.bio.map((b, j) => j === i ? val : b) }))
  const addBio = () => setAbout((prev) => ({ ...prev, bio: [...prev.bio, ''] }))
  const removeBio = (i) => setAbout((prev) => ({ ...prev, bio: prev.bio.filter((_, j) => j !== i) }))

  const updateStat = (i, key, val) => setAbout((prev) => ({
    ...prev,
    stats: prev.stats.map((s, j) => j === i ? { ...s, [key]: val } : s)
  }))
  const addStat = () => setAbout((prev) => ({ ...prev, stats: [...prev.stats, { value: '', label: '' }] }))
  const removeStat = (i) => setAbout((prev) => ({ ...prev, stats: prev.stats.filter((_, j) => j !== i) }))

  const handleSave = () => saveSection('aboutData', about)

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-light text-white mb-1">Sobre Mí</h1>
        <p className="text-sm text-white/40">Información personal, biografía y estadísticas</p>
      </div>

      {/* Photo */}
      <section className="admin-card">
        <h2 className="admin-section-title mb-4">Foto de perfil</h2>
        <ImageUploader
          label="Imagen principal"
          value={about.image}
          onChange={(url) => update('image', url)}
          aspectClass="aspect-[3/4] max-w-xs"
        />
      </section>

      {/* Identity */}
      <section className="admin-card space-y-4">
        <h2 className="admin-section-title">Identidad</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="admin-label">Nombre</label>
            <input className="admin-input w-full" value={about.name} onChange={(e) => update('name', e.target.value)} />
          </div>
          <div>
            <label className="admin-label">Título / Cargo</label>
            <input className="admin-input w-full" value={about.title} onChange={(e) => update('title', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="admin-label">Etiqueta de sección</label>
          <input className="admin-input w-full" value={about.label} onChange={(e) => update('label', e.target.value)} />
        </div>
      </section>

      {/* Bio paragraphs */}
      <section className="admin-card space-y-3">
        <h2 className="admin-section-title">Biografía</h2>
        {about.bio.map((paragraph, i) => (
          <div key={i} className="flex gap-2">
            <textarea
              className="admin-input w-full resize-none text-sm"
              rows={3}
              value={paragraph}
              onChange={(e) => updateBio(i, e.target.value)}
              placeholder="Párrafo de biografía..."
            />
            <button onClick={() => removeBio(i)} className="admin-icon-btn text-red-400 self-start mt-1 shrink-0">
              <FiTrash2 size={13} />
            </button>
          </div>
        ))}
        <button onClick={addBio} className="admin-btn-secondary flex items-center gap-2 text-xs">
          <FiPlus size={12} /> Agregar párrafo
        </button>
      </section>

      {/* Stats */}
      <section className="admin-card space-y-3">
        <h2 className="admin-section-title">Estadísticas</h2>
        {about.stats.map((stat, i) => (
          <div key={i} className="flex gap-3 items-center">
            <input
              className="admin-input w-24 text-center font-display"
              value={stat.value}
              onChange={(e) => updateStat(i, 'value', e.target.value)}
              placeholder="10+"
            />
            <input
              className="admin-input flex-1"
              value={stat.label}
              onChange={(e) => updateStat(i, 'label', e.target.value)}
              placeholder="Años de experiencia"
            />
            <button onClick={() => removeStat(i)} className="admin-icon-btn text-red-400 shrink-0">
              <FiTrash2 size={13} />
            </button>
          </div>
        ))}
        <button onClick={addStat} className="admin-btn-secondary flex items-center gap-2 text-xs">
          <FiPlus size={12} /> Agregar estadística
        </button>
      </section>

      <button onClick={handleSave} className="admin-btn-primary">
        Guardar cambios
      </button>
    </div>
  )
}
