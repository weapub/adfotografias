import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowDown, FiArrowRight } from 'react-icons/fi'
import { heroSlides } from '../data/content'

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length)
  }, [])

  useEffect(() => {
    setLoaded(true)
    const interval = setInterval(next, 6000)
    return () => clearInterval(interval)
  }, [next])

  const scrollToGallery = () => {
    document.querySelector('#galeria')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={heroSlides[current].image}
            alt=""
            className="w-full h-full object-cover"
            loading="eager"
          />
          {/* Cinematic gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-dark-950/60 via-dark-950/20 to-dark-950/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-950/50 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Slide counter */}
      <div className="absolute top-1/2 right-8 -translate-y-1/2 flex flex-col items-center gap-2 z-10 hidden md:flex">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-500 rounded-full cursor-pointer bg-transparent border-none p-0 ${
              i === current ? 'w-px h-8 bg-accent-gold' : 'w-px h-3 bg-white/30'
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-8 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.3 }}
            className="max-w-3xl"
          >
            {loaded && (
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="section-label"
              >
                Portfolio & Galería
              </motion.span>
            )}

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-white leading-none mb-6">
              {heroSlides[current].headline}{' '}
              <em className="italic text-accent-light/90">
                {heroSlides[current].headlineItalic}
              </em>
            </h1>

            <p className="text-accent-silver text-base md:text-lg font-light max-w-md mb-10 leading-relaxed">
              {heroSlides[current].sub}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                onClick={scrollToGallery}
                className="btn-primary group"
              >
                Ver Galería
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <a
                href="#sobre-mi"
                onClick={(e) => { e.preventDefault(); document.querySelector('#sobre-mi')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="text-xs tracking-[0.2em] uppercase text-accent-silver hover:text-white transition-colors duration-300 flex items-center gap-2"
              >
                Sobre mí
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToGallery}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-colors duration-300 cursor-pointer bg-transparent border-none"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <FiArrowDown size={16} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}
