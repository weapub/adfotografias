import { useState, useRef, useCallback } from 'react'
import { FiUpload, FiLink, FiX, FiImage } from 'react-icons/fi'
import { useAdmin } from '../AdminContext'

export default function ImageUploader({ value, onChange, label = 'Imagen', aspectClass = 'aspect-video' }) {
  const { uploadImage, showToast } = useAdmin()
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [urlMode, setUrlMode] = useState(false)
  const [urlInput, setUrlInput] = useState('')
  const inputRef = useRef(null)

  const handleFile = useCallback(async (file) => {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Solo se aceptan archivos de imagen', 'error')
      return
    }
    setUploading(true)
    try {
      const result = await uploadImage(file)
      onChange(result.url)
      showToast('Imagen subida correctamente')
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setUploading(false)
    }
  }, [uploadImage, onChange, showToast])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      onChange(urlInput.trim())
      setUrlInput('')
      setUrlMode(false)
    }
  }

  return (
    <div className="space-y-2">
      <label className="text-xs tracking-[0.2em] uppercase text-admin-muted block">{label}</label>

      {value ? (
        <div className="relative group">
          <div className={`${aspectClass} overflow-hidden bg-dark-800 border border-white/10`}>
            <img src={value} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-dark-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              onClick={() => inputRef.current?.click()}
              className="admin-btn-sm"
              title="Cambiar imagen"
            >
              <FiUpload size={13} /> Cambiar
            </button>
            <button
              onClick={() => setUrlMode(!urlMode)}
              className="admin-btn-sm"
              title="Usar URL"
            >
              <FiLink size={13} /> URL
            </button>
            <button
              onClick={() => onChange('')}
              className="admin-btn-sm text-red-400 border-red-500/40"
              title="Eliminar"
            >
              <FiX size={13} />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragEnter={() => setDragging(true)}
          onDragLeave={() => setDragging(false)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => !urlMode && inputRef.current?.click()}
          className={`${aspectClass} border-2 border-dashed flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300 ${
            dragging ? 'border-accent-gold bg-accent-gold/5' : 'border-white/15 hover:border-white/30'
          } ${uploading ? 'pointer-events-none opacity-60' : ''}`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-6 h-6 border-2 border-accent-gold/40 border-t-accent-gold rounded-full animate-spin" />
              <span className="text-xs text-admin-muted">Subiendo...</span>
            </div>
          ) : (
            <>
              <FiImage size={24} className="text-white/20" />
              <div className="text-center">
                <p className="text-xs text-white/50">Arrastra una imagen aquí</p>
                <p className="text-xs text-white/30 mt-1">o haz click para seleccionar</p>
              </div>
            </>
          )}
        </div>
      )}

      {/* URL input panel */}
      {urlMode && (
        <div className="flex gap-2">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleUrlSubmit()}
            placeholder="https://..."
            className="admin-input flex-1 text-sm"
            autoFocus
          />
          <button onClick={handleUrlSubmit} className="admin-btn-sm px-4">OK</button>
          <button onClick={() => setUrlMode(false)} className="admin-btn-sm"><FiX size={13} /></button>
        </div>
      )}

      {!value && !urlMode && (
        <button
          onClick={() => setUrlMode(true)}
          className="flex items-center gap-1.5 text-xs text-admin-muted hover:text-white transition-colors"
        >
          <FiLink size={12} /> Usar URL externa
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])}
      />
    </div>
  )
}
