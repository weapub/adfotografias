import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { testimonialsData } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

function StarRating({ count }) {
  return (
    <div className="flex gap-1 mb-6">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-accent-gold text-sm">★</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [ref, isVisible] = useScrollReveal()

  const prev = useCallback(() => setCurrent((c) => (c === 0 ? testimonialsData.length - 1 : c - 1)), [])
  const next = useCallback(() => setCurrent((c) => (c + 1) % testimonialsData.length), [])

  useEffect(() => {
    const interval = setInterval(next, 7000)
    return () => clearInterval(interval)
  }, [next])

  const testimonial = testimonialsData[current]

  return (
    <section id="testimonios" className="py-24 md:py-36 bg-dark-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-label">Clientes</span>
          <h2 className="section-title">
            Lo que dicen <em className="italic">ellos</em>
          </h2>
        </motion.div>

        {/* Slider */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="glass-dark p-10 md:p-14 text-center"
            >
              {/* Quote mark */}
              <div className="font-display text-8xl text-accent-gold/20 leading-none mb-2 select-none">
                "
              </div>

              <StarRating count={testimonial.rating} />

              <blockquote className="font-display text-xl md:text-2xl font-light text-white leading-relaxed italic mb-10">
                "{testimonial.text}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border border-white/15"
                />
                <div className="text-left">
                  <div className="text-white text-sm font-medium tracking-wide">
                    {testimonial.name}
                  </div>
                  <div className="text-xs tracking-[0.15em] uppercase text-accent-silver/60">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 rounded-full cursor-pointer border-none ${
                    i === current
                      ? 'w-6 h-1 bg-accent-gold'
                      : 'w-1 h-1 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/50 hover:border-white/40 hover:text-white transition-all duration-300 cursor-pointer bg-transparent"
              >
                <FiChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/50 hover:border-white/40 hover:text-white transition-all duration-300 cursor-pointer bg-transparent"
              >
                <FiChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
