import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AdminContext = createContext(null)

export function AdminProvider({ children }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() })
    setTimeout(() => setToast(null), 3500)
  }, [])

  const loadData = useCallback(async () => {
    try {
      const res = await fetch('/api/data')
      if (!res.ok) throw new Error()
      const json = await res.json()
      setData(json)
    } catch {
      showToast('No se pudo conectar con el servidor API. Ejecuta npm run dev', 'error')
    } finally {
      setLoading(false)
    }
  }, [showToast])

  useEffect(() => { loadData() }, [loadData])

  const saveData = useCallback(async (newData) => {
    setSaving(true)
    try {
      const res = await fetch('/api/data', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newData),
      })
      if (!res.ok) throw new Error()
      setData(newData)
      showToast('Cambios guardados correctamente')
    } catch {
      showToast('Error al guardar. Verifica que el servidor esté corriendo', 'error')
    } finally {
      setSaving(false)
    }
  }, [showToast])

  const saveSection = useCallback(async (key, value) => {
    const newData = { ...data, [key]: value }
    await saveData(newData)
  }, [data, saveData])

  const uploadImage = useCallback(async (file) => {
    const formData = new FormData()
    formData.append('image', file)
    const res = await fetch('/api/upload', { method: 'POST', body: formData })
    if (!res.ok) {
      const err = await res.json()
      throw new Error(err.error || 'Error al subir imagen')
    }
    return res.json()
  }, [])

  const uploadMultiple = useCallback(async (files) => {
    const formData = new FormData()
    files.forEach((f) => formData.append('images', f))
    const res = await fetch('/api/upload/multiple', { method: 'POST', body: formData })
    if (!res.ok) {
      const err = await res.json()
      throw new Error(err.error || 'Error al subir imágenes')
    }
    return res.json()
  }, [])

  const deleteImage = useCallback(async (filename) => {
    await fetch(`/api/upload/${filename}`, { method: 'DELETE' })
  }, [])

  return (
    <AdminContext.Provider value={{
      data, loading, saving, toast,
      saveSection, saveData, uploadImage, uploadMultiple, deleteImage, showToast,
    }}>
      {children}
    </AdminContext.Provider>
  )
}

export const useAdmin = () => {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider')
  return ctx
}
