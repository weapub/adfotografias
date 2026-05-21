import { useState } from 'react'
import { FiPlus, FiTrash2, FiChevronUp, FiChevronDown } from 'react-icons/fi'
import { useAdmin } from '../AdminContext'
import ImageUploader from './ImageUploader'

function SlideEditor({ slide, index, total, onChange, onDelete, onMove }) {
  return (
    <div className="admin-card space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-white">Slide {index + 1}</h3>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onMove(index, -1)}
            disabled={index === 0}
            className="admin-icon-btn disabled:opacity-30"
            title="Mover arriba"
          >
            <FiChevronUp size={14} />
          </button>
          <button
            onClick={() => onMove(index, 1)}
            disabled={index === total - 1}
            className="admin-icon-btn disabled:opacity-30"
            title="Mover abajo"
          >
            <FiChevronDown size={14} />
          </button>
          <button
            onClick={() => onDelete(index)}
            className="admin-icon-btn text-red-400 hover:text-red-300"
            title="Eliminar slide"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      </div>

      <ImageUploader
        label="Imagen de fondo"
        value={slide.image}
        onChange={(url) => onChange(index, 'image', url)}
        aspectClass="aspect-video"
      />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="admin-label">Titular</label>
          <input
            className="admin-input w-full"
            value={slide.headline}
            onChange={(e) => onChange(index, 'headline', e.target.value)}
            placeholder="Capturando"
          />
        </div>
        <div>
          <label className="admin-label">Titular en cursiva</label>
          <input
            className="admin-input w-full"
            value={slide.headlineItalic}
            onChange={(e) => onChange(index, 'headlineItalic', e.target.value)}
            placeholder="lo efímero"
          />
        </div>
      </div>

      <div>
        <label className="admin-label">Subtítulo</label>
        <textarea
          className="admin-input w-full resize-none"
          rows={2}
          value={slide.sub}
          onChange={(e) => onChange(index, 'sub', e.target.value)}
        />
      </div>
    </div>
  )
}

export default function AdminHero() {
  const { data, saveSection } = useAdmin()
  const [slides, setSlides] = useState(() => data.heroSlides.map((s) => ({ ...s })))

  const updateSlide = (index, key, value) => {
    setSlides((prev) => prev.map((s, i) => i === index ? { ...s, [key]: value } : s))
  }

  const addSlide = () => {
    setSlides((prev) => [
      ...prev,
      { id: Date.now(), image: '', headline: 'Nuevo', headlineItalic: 'slide', sub: '' },
    ])
  }

  const deleteSlide = (index) => {
    if (slides.length <= 1) return
    setSlides((prev) => prev.filter((_, i) => i !== index))
  }

  const moveSlide = (index, dir) => {
    const next = index + dir
    if (next < 0 || next >= slides.length) return
    setSlides((prev) => {
      const arr = [...prev]
      ;[arr[index], arr[next]] = [arr[next], arr[index]]
      return arr
    })
  }

  const handleSave = () => saveSection('heroSlides', slides)

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-light text-white mb-1">Hero — Portada</h1>
          <p className="text-sm text-white/40">Slideshow fullscreen de la página principal</p>
        </div>
        <span className="text-xs text-white/30">{slides.length} slide{slides.length !== 1 && 's'}</span>
      </div>

      {slides.map((slide, i) => (
        <SlideEditor
          key={slide.id}
          slide={slide}
          index={i}
          total={slides.length}
          onChange={updateSlide}
          onDelete={deleteSlide}
          onMove={moveSlide}
        />
      ))}

      <div className="flex gap-3">
        <button onClick={addSlide} className="admin-btn-secondary flex items-center gap-2">
          <FiPlus size={14} /> Agregar slide
        </button>
        <button onClick={handleSave} className="admin-btn-primary">
          Guardar cambios
        </button>
      </div>
    </div>
  )
}
