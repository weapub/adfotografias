import express from 'express'
import multer from 'multer'
import cors from 'cors'
import { readFileSync, writeFileSync, existsSync, mkdirSync, unlinkSync } from 'fs'
import { join, extname, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const DATA_FILE = join(ROOT, 'src', 'data', 'site-data.json')
const UPLOADS_DIR = join(ROOT, 'public', 'uploads')

if (!existsSync(UPLOADS_DIR)) {
  mkdirSync(UPLOADS_DIR, { recursive: true })
}

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json({ limit: '10mb' }))

// Multer: save uploads to public/uploads/ with unique names
const storage = multer.diskStorage({
  destination: UPLOADS_DIR,
  filename: (_req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9)
    cb(null, unique + extname(file.originalname).toLowerCase())
  },
})
const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25 MB max
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true)
    else cb(new Error('Solo se aceptan archivos de imagen'))
  },
})

// ── Content API ──────────────────────────────────────────────

app.get('/api/data', (_req, res) => {
  try {
    const data = JSON.parse(readFileSync(DATA_FILE, 'utf-8'))
    res.json(data)
  } catch {
    res.status(500).json({ error: 'No se pudo leer el archivo de datos' })
  }
})

app.put('/api/data', (req, res) => {
  try {
    writeFileSync(DATA_FILE, JSON.stringify(req.body, null, 2), 'utf-8')
    res.json({ success: true })
  } catch {
    res.status(500).json({ error: 'No se pudo guardar el archivo de datos' })
  }
})

// ── Image Upload API ─────────────────────────────────────────

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No se recibió ningún archivo' })
  res.json({
    url: `/uploads/${req.file.filename}`,
    filename: req.file.filename,
    size: req.file.size,
  })
})

// Multiple images at once
app.post('/api/upload/multiple', upload.array('images', 20), (req, res) => {
  if (!req.files?.length) return res.status(400).json({ error: 'No se recibieron archivos' })
  const files = req.files.map((f) => ({
    url: `/uploads/${f.filename}`,
    filename: f.filename,
    size: f.size,
  }))
  res.json({ files })
})

app.delete('/api/upload/:filename', (req, res) => {
  const filepath = join(UPLOADS_DIR, req.params.filename)
  if (existsSync(filepath)) {
    unlinkSync(filepath)
    res.json({ success: true })
  } else {
    res.status(404).json({ error: 'Archivo no encontrado' })
  }
})

// ── Error handler ────────────────────────────────────────────

app.use((err, _req, res, _next) => {
  console.error(err.message)
  res.status(400).json({ error: err.message })
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`\n  Admin API server → http://localhost:${PORT}`)
  console.log(`  Admin panel      → http://localhost:5173/admin\n`)
})
