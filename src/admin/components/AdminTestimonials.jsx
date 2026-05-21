import { useState } from 'react'
import { FiPlus, FiTrash2 } from 'react-icons/fi'
import { useAdmin } from '../AdminContext'
import ImageUploader from './ImageUploader'

function TestimonialCard({ item, index, onChange, onDelete }) {
  return (
    <div className="admin-card space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-white/30">Testimonio {index + 1}</span>
        <button onClick={() => onDelete(index)} className="admin-icon-btn text-red-400"><FiTrash2 size={13} /></button>
      </div>

      <div className="grid grid-cols-[80px_1fr] gap-4 items-start">
        <ImageUploader
          label="Avatar"
          value={item.avatar}
          onChange={(url) => onChange(index, 'avatar', url)}
          aspectClass="aspect-square"
        />
        <div className="space-y-3">
          <div>
            <label className="admin-label">Nombre</label>
            <input className="admin-input w-full" value={item.name} onChange={(e) => onChange(index, 'name', e.target.value)} />
          </div>
          <div>
            <label className="admin-label">Rol / Contexto</label>
            <input className="admin-input w-full" value={item.role} onChange={(e) => onChange(index, 'role', e.target.value)} placeholder="Novia — Boda en Palermo" />
          </div>
          <div>
            <label className="admin-label">Calificación</label>
            <select className="admin-input w-full" value={item.rating} onChange={(e) => onChange(index, 'rating', Number(e.target.value))}>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} estrella{n !== 1 && 's'}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className="admin-label">Testimonio</label>
        <textarea
          className="admin-input w-full resize-none text-sm"
          rows={4}
          value={item.text}
          onChange={(e) => onChange(index, 'text', e.target.value)}
          placeholder="Escribe el testimonio aquí..."
        />
      </div>
    </div>
  )
}

export default function AdminTestimonials() {
  const { data, saveSection } = useAdmin()
  const [items, setItems] = useState(() => data.testimonialsData.map((t) => ({ ...t })))

  const updateItem = (i, key, val) =>
    setItems((prev) => prev.map((t, j) => j === i ? { ...t, [key]: val } : t))

  const addItem = () => setItems((prev) => [
    ...prev,
    { id: Date.now(), name: '', role: '', avatar: '', text: '', rating: 5 },
  ])

  const deleteItem = (i) => setItems((prev) => prev.filter((_, j) => j !== i))

  const handleSave = () => saveSection('testimonialsData', items)

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-light text-white mb-1">Testimonios</h1>
          <p className="text-sm text-white/40">{items.length} testimonios configurados</p>
        </div>
      </div>

      {items.map((item, i) => (
        <TestimonialCard key={item.id} item={item} index={i} onChange={updateItem} onDelete={deleteItem} />
      ))}

      <div className="flex gap-3">
        <button onClick={addItem} className="admin-btn-secondary flex items-center gap-2">
          <FiPlus size={13} /> Agregar testimonio
        </button>
        <button onClick={handleSave} className="admin-btn-primary">
          Guardar cambios
        </button>
      </div>
    </div>
  )
}
