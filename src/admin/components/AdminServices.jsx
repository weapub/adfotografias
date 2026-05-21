import { useState } from 'react'
import { FiPlus, FiTrash2, FiChevronUp, FiChevronDown } from 'react-icons/fi'
import { useAdmin } from '../AdminContext'

const ICON_OPTIONS = [
  'FaCamera', 'FaRing', 'FaNewspaper', 'FaBuilding', 'FaMountain', 'FaVideo',
  'FaPortrait', 'FaStar', 'FaHeart', 'FaLightbulb',
]

function ServiceRow({ service, index, total, onChange, onDelete, onMove }) {
  return (
    <div className="admin-card space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-white/30">Servicio {index + 1}</span>
        <div className="flex gap-1">
          <button onClick={() => onMove(index, -1)} disabled={index === 0} className="admin-icon-btn disabled:opacity-30"><FiChevronUp size={13} /></button>
          <button onClick={() => onMove(index, 1)} disabled={index === total - 1} className="admin-icon-btn disabled:opacity-30"><FiChevronDown size={13} /></button>
          <button onClick={() => onDelete(index)} className="admin-icon-btn text-red-400"><FiTrash2 size={13} /></button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="admin-label">Nombre</label>
          <input className="admin-input w-full" value={service.title} onChange={(e) => onChange(index, 'title', e.target.value)} />
        </div>
        <div>
          <label className="admin-label">Precio</label>
          <input className="admin-input w-full" value={service.price} onChange={(e) => onChange(index, 'price', e.target.value)} placeholder="Desde $150" />
        </div>
      </div>

      <div>
        <label className="admin-label">Descripción</label>
        <textarea
          className="admin-input w-full resize-none text-sm"
          rows={2}
          value={service.description}
          onChange={(e) => onChange(index, 'description', e.target.value)}
        />
      </div>

      <div>
        <label className="admin-label">Ícono</label>
        <select className="admin-input w-full" value={service.icon} onChange={(e) => onChange(index, 'icon', e.target.value)}>
          {ICON_OPTIONS.map((icon) => <option key={icon} value={icon}>{icon}</option>)}
        </select>
      </div>
    </div>
  )
}

export default function AdminServices() {
  const { data, saveSection } = useAdmin()
  const [services, setServices] = useState(() => data.servicesData.map((s) => ({ ...s })))

  const updateService = (i, key, val) =>
    setServices((prev) => prev.map((s, j) => j === i ? { ...s, [key]: val } : s))

  const addService = () => setServices((prev) => [
    ...prev,
    { id: Date.now(), icon: 'FaCamera', title: 'Nuevo servicio', description: '', price: 'Desde $0' },
  ])

  const deleteService = (i) => setServices((prev) => prev.filter((_, j) => j !== i))

  const moveService = (i, dir) => {
    const next = i + dir
    if (next < 0 || next >= services.length) return
    setServices((prev) => {
      const arr = [...prev]
      ;[arr[i], arr[next]] = [arr[next], arr[i]]
      return arr
    })
  }

  const handleSave = () => saveSection('servicesData', services)

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-light text-white mb-1">Servicios</h1>
          <p className="text-sm text-white/40">{services.length} servicios configurados</p>
        </div>
      </div>

      {services.map((service, i) => (
        <ServiceRow
          key={service.id}
          service={service}
          index={i}
          total={services.length}
          onChange={updateService}
          onDelete={deleteService}
          onMove={moveService}
        />
      ))}

      <div className="flex gap-3">
        <button onClick={addService} className="admin-btn-secondary flex items-center gap-2">
          <FiPlus size={13} /> Agregar servicio
        </button>
        <button onClick={handleSave} className="admin-btn-primary">
          Guardar cambios
        </button>
      </div>
    </div>
  )
}
