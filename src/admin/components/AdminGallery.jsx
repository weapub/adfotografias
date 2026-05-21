import { useState, useRef, useCallback } from 'react'
import { FiPlus, FiTrash2, FiEdit2, FiCheck, FiX, FiUpload, FiChevronLeft, FiChevronRight, FiLink } from 'react-icons/fi'
import { AnimatePresence, motion } from 'framer-motion'
import { useAdmin } from '../AdminContext'

const ALL_CATEGORIES = ['Retratos', 'Editorial', 'Bodas', 'Paisaje', 'Urbano']

// ── Drop zone for batch upload ────────────────────────────────
function BatchUploadZone({ onFiles }) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith('image/'))
    if (files.length) onFiles(files)
  }

  return (
    <div
      onDragEnter={() => setDragging(true)}
      onDragLeave={() => setDragging(false)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`border-2 border-dashed p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300 ${
        dragging ? 'border-accent-gold bg-accent-gold/5' : 'border-white/15 hover:border-white/30'
      }`}
    >
      <FiUpload size={28} className={dragging ? 'text-accent-gold' : 'text-white/20'} />
      <div className="text-center">
        <p className="text-sm text-white/60">Arrastra fotos aquí para subir</p>
        <p className="text-xs text-white/30 mt-1">O haz click · JPG, PNG, WEBP · Máx. 25 MB c/u · Varias a la vez</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          const files = Array.from(e.target.files).filter((f) => f.type.startsWith('image/'))
          if (files.length) onFiles(files)
        }}
      />
    </div>
  )
}

// ── Category & title quick-edit ───────────────────────────────
function PhotoCard({ photo, index, total, onUpdate, onDelete, onMove }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState({ title: photo.title, category: photo.category })

  const commitEdit = () => {
    onUpdate(index, draft)
    setEditing(false)
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group relative bg-dark-800 border border-white/8 overflow-hidden"
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden">
        <img src={photo.src} alt={photo.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>

      {/* Overlay actions */}
      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={() => setEditing(true)} className="admin-overlay-btn" title="Editar">
          <FiEdit2 size={12} />
        </button>
        <button onClick={() => onDelete(index)} className="admin-overlay-btn text-red-400" title="Eliminar">
          <FiTrash2 size={12} />
        </button>
      </div>

      {/* Reorder */}
      <div className="absolute top-2 left-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={() => onMove(index, -1)} disabled={index === 0} className="admin-overlay-btn disabled:opacity-30">
          <FiChevronLeft size={12} />
        </button>
        <button onClick={() => onMove(index, 1)} disabled={index === total - 1} className="admin-overlay-btn disabled:opacity-30">
          <FiChevronRight size={12} />
        </button>
      </div>

      {/* Info bar / edit form */}
      {editing ? (
        <div className="p-3 space-y-2 bg-dark-700">
          <input
            className="admin-input w-full text-xs"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            placeholder="Título"
            autoFocus
          />
          <div className="flex gap-2">
            <select
              className="admin-input flex-1 text-xs"
              value={draft.category}
              onChange={(e) => setDraft({ ...draft, category: e.target.value })}
            >
              {ALL_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <button onClick={commitEdit} className="admin-overlay-btn text-accent-gold border-accent-gold/40"><FiCheck size={12} /></button>
            <button onClick={() => setEditing(false)} className="admin-overlay-btn"><FiX size={12} /></button>
          </div>
        </div>
      ) : (
        <div className="p-3 flex items-center justify-between">
          <div>
            <p className="text-xs text-white/70 font-light">{photo.title}</p>
            <p className="text-[10px] tracking-[0.15em] uppercase text-accent-gold/60 mt-0.5">{photo.category}</p>
          </div>
          <span className="text-[10px] text-white/20">#{index + 1}</span>
        </div>
      )}
    </motion.div>
  )
}

// ── Add by URL dialog ─────────────────────────────────────────
function AddUrlDialog({ onAdd, onClose, categories }) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(categories[1] || 'Retratos')

  const handleAdd = () => {
    if (!url.trim()) return
    onAdd({ src: url.trim(), title: title || 'Sin título', category, width: 800, height: 600 })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-950/80 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-dark-800 border border-white/10 p-6 w-full max-w-md space-y-4"
      >
        <h3 className="text-sm font-medium text-white">Agregar imagen por URL</h3>
        <div>
          <label className="admin-label">URL de la imagen</label>
          <input className="admin-input w-full" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." autoFocus />
        </div>
        {url && (
          <div className="aspect-video bg-dark-900 overflow-hidden">
            <img src={url} alt="" className="w-full h-full object-cover" onError={(e) => e.target.style.display = 'none'} />
          </div>
        )}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="admin-label">Título</label>
            <input className="admin-input w-full" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Sin título" />
          </div>
          <div>
            <label className="admin-label">Categoría</label>
            <select className="admin-input w-full" value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.filter(c => c !== 'Todos').map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <button onClick={handleAdd} className="admin-btn-primary flex-1">Agregar</button>
          <button onClick={onClose} className="admin-btn-secondary">Cancelar</button>
        </div>
      </motion.div>
    </div>
  )
}

// ── Main gallery admin ────────────────────────────────────────
export default function AdminGallery() {
  const { data, saveSection, uploadMultiple, showToast } = useAdmin()
  const [images, setImages] = useState(() => data.galleryImages.map((img) => ({ ...img })))
  const [categories, setCategories] = useState(() => [...data.galleryCategories])
  const [filterCat, setFilterCat] = useState('Todos')
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({ done: 0, total: 0 })
  const [showUrlDialog, setShowUrlDialog] = useState(false)
  const [newCategory, setNewCategory] = useState('')

  const filtered = filterCat === 'Todos' ? images : images.filter((img) => img.category === filterCat)
  const filteredIndices = filterCat === 'Todos'
    ? images.map((_, i) => i)
    : images.reduce((acc, img, i) => { if (img.category === filterCat) acc.push(i); return acc }, [])

  const handleBatchUpload = useCallback(async (files) => {
    setUploading(true)
    setUploadProgress({ done: 0, total: files.length })
    try {
      const result = await uploadMultiple(files)
      const newImages = result.files.map((f) => ({
        src: f.url,
        title: 'Sin título',
        category: filterCat !== 'Todos' ? filterCat : (categories.find(c => c !== 'Todos') || 'Retratos'),
        width: 800,
        height: 600,
      }))
      setImages((prev) => [...prev, ...newImages])
      setUploadProgress({ done: files.length, total: files.length })
      showToast(`${files.length} foto${files.length > 1 ? 's' : ''} subida${files.length > 1 ? 's' : ''} correctamente`)
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setUploading(false)
      setUploadProgress({ done: 0, total: 0 })
    }
  }, [uploadMultiple, categories, filterCat, showToast])

  const updatePhoto = (globalIndex, draft) => {
    setImages((prev) => prev.map((img, i) => i === globalIndex ? { ...img, ...draft } : img))
  }

  const deletePhoto = (globalIndex) => {
    setImages((prev) => prev.filter((_, i) => i !== globalIndex))
  }

  const movePhoto = (globalIndex, dir) => {
    const targetIndex = globalIndex + dir
    if (targetIndex < 0 || targetIndex >= images.length) return
    setImages((prev) => {
      const arr = [...prev]
      ;[arr[globalIndex], arr[targetIndex]] = [arr[targetIndex], arr[globalIndex]]
      return arr
    })
  }

  const addByUrl = (photo) => setImages((prev) => [...prev, photo])

  const addCategory = () => {
    const val = newCategory.trim()
    if (!val || categories.includes(val)) return
    setCategories((prev) => [...prev, val])
    setNewCategory('')
  }

  const removeCategory = (cat) => {
    if (cat === 'Todos') return
    setCategories((prev) => prev.filter((c) => c !== cat))
  }

  const handleSave = () => saveSection('galleryImages', images).then(() => saveSection('galleryCategories', categories))

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-display font-light text-white mb-1">Galería de Fotos</h1>
          <p className="text-sm text-white/40">{images.length} imágenes · Arrastra para reordenar</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowUrlDialog(true)}
            className="admin-btn-secondary flex items-center gap-2"
          >
            <FiLink size={13} /> URL
          </button>
          <button onClick={handleSave} className="admin-btn-primary">
            Guardar cambios
          </button>
        </div>
      </div>

      {/* Upload zone */}
      {uploading ? (
        <div className="border border-accent-gold/20 bg-accent-gold/5 p-6 flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-accent-gold/40 border-t-accent-gold rounded-full animate-spin" />
          <p className="text-sm text-accent-gold">
            Subiendo {uploadProgress.total} foto{uploadProgress.total > 1 ? 's' : ''}...
          </p>
          <div className="w-48 h-1 bg-dark-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-accent-gold transition-all duration-300"
              style={{ width: `${uploadProgress.total ? (uploadProgress.done / uploadProgress.total) * 100 : 0}%` }}
            />
          </div>
        </div>
      ) : (
        <BatchUploadZone onFiles={handleBatchUpload} />
      )}

      {/* Category filters + management */}
      <div className="admin-card space-y-3">
        <h2 className="admin-section-title">Categorías</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <div key={cat} className="flex items-center">
              <button
                onClick={() => setFilterCat(cat)}
                className={`text-xs tracking-[0.15em] uppercase px-3 py-1.5 border transition-all duration-200 cursor-pointer ${
                  filterCat === cat ? 'border-accent-gold bg-accent-gold text-dark-950' : 'border-white/15 text-white/50 hover:text-white hover:border-white/30 bg-transparent'
                }`}
              >
                {cat}
                {cat !== 'Todos' && (
                  <span className="ml-1.5 text-[10px] opacity-60">
                    ({images.filter(img => img.category === cat).length})
                  </span>
                )}
              </button>
              {cat !== 'Todos' && (
                <button
                  onClick={() => removeCategory(cat)}
                  className="ml-1 text-white/20 hover:text-red-400 transition-colors bg-transparent border-none cursor-pointer"
                  title="Eliminar categoría"
                >
                  <FiX size={11} />
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-2 pt-1">
          <input
            className="admin-input text-xs w-40"
            placeholder="Nueva categoría..."
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addCategory()}
          />
          <button onClick={addCategory} className="admin-btn-secondary flex items-center gap-1 text-xs">
            <FiPlus size={12} /> Añadir
          </button>
        </div>
      </div>

      {/* Photo grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-white/30 text-sm">
          No hay fotos en esta categoría. Sube imágenes o cámbialas de categoría.
        </div>
      ) : (
        <AnimatePresence>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {filtered.map((photo, displayIdx) => {
              const globalIndex = filteredIndices[displayIdx]
              return (
                <PhotoCard
                  key={photo.src + globalIndex}
                  photo={photo}
                  index={globalIndex}
                  total={images.length}
                  onUpdate={updatePhoto}
                  onDelete={deletePhoto}
                  onMove={movePhoto}
                />
              )
            })}
          </div>
        </AnimatePresence>
      )}

      {/* Save footer */}
      <div className="sticky bottom-0 bg-dark-950/90 backdrop-blur-sm border-t border-white/5 -mx-6 md:-mx-8 px-6 md:px-8 py-4 flex items-center justify-between">
        <span className="text-xs text-white/30">
          {images.length} fotos · {categories.length - 1} categorías
        </span>
        <button onClick={handleSave} className="admin-btn-primary">
          Guardar todos los cambios
        </button>
      </div>

      {showUrlDialog && (
        <AddUrlDialog
          categories={categories}
          onAdd={addByUrl}
          onClose={() => setShowUrlDialog(false)}
        />
      )}
    </div>
  )
}
