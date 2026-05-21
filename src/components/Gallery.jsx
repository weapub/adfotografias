import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { galleryImages, galleryCategories } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

// Masonry column layout helper
function MasonryGrid({ images, onClickImage }) {
  const columns = [[], [], []]
  images.forEach((img, i) => columns[i % 3].push({ ...img, originalIndex: i }))

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {columns.map((col, colIdx) => (
        <div key={colIdx} className="flex flex-col gap-3">
          {col.map((img, imgIdx) => (
            <GalleryItem
              key={img.src}
              img={img}
              index={colIdx * 4 + imgIdx}
              onClick={() => onClickImage(img.originalIndex)}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

function GalleryItem({ img, index, onClick }) {
  const [ref, isVisible] = useScrollReveal()
  const isPortrait = img.height > img.width

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.05, ease: 'easeOut' }}
      onClick={onClick}
      className={`group relative overflow-hidden cursor-pointer ${
        isPortrait ? 'aspect-[3/4]' : 'aspect-[4/3]'
      }`}
    >
      <img
        src={img.src}
        alt={img.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-dark-950/0 group-hover:bg-dark-950/50 transition-all duration-500" />
      <div className="absolute inset-0 flex flex-col items-start justify-end p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
        <span className="text-[10px] tracking-[0.25em] uppercase text-accent-gold mb-1">
          {img.category}
        </span>
        <span className="text-sm font-light text-white tracking-wide">{img.title}</span>
      </div>
      {/* Zoom icon */}
      <div className="absolute top-4 right-4 w-8 h-8 border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-400">
        <span className="text-white text-xs">+</span>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [lightboxIndex, setLightboxIndex] = useState(-1)
  const [ref, isVisible] = useScrollReveal()

  const filtered = useMemo(
    () =>
      activeCategory === 'Todos'
        ? galleryImages
        : galleryImages.filter((img) => img.category === activeCategory),
    [activeCategory]
  )

  const lightboxSlides = filtered.map((img) => ({ src: img.src }))

  return (
    <section id="galeria" className="py-24 md:py-36 bg-dark-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-14"
        >
          <span className="section-label">Portafolio</span>
          <h2 className="section-title mb-6">
            El arte de <em className="italic">ver</em>
          </h2>
          <div className="divider" />
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs tracking-[0.2em] uppercase px-5 py-2.5 border transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'border-accent-gold bg-accent-gold text-dark-950 font-medium'
                  : 'border-white/20 text-accent-silver hover:border-white/50 hover:text-white bg-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <MasonryGrid
              images={filtered}
              onClickImage={(idx) => setLightboxIndex(idx)}
            />
          </motion.div>
        </AnimatePresence>

        {/* Load more hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-accent-silver/50 text-xs tracking-[0.2em] uppercase mt-14"
        >
          {filtered.length} imágenes · Haz click para ampliar
        </motion.p>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={lightboxSlides}
      />
    </section>
  )
}
