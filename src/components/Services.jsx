import { motion } from 'framer-motion'
import {
  FaCamera, FaRing, FaNewspaper, FaBuilding, FaMountain, FaVideo,
} from 'react-icons/fa'
import { servicesData } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

const iconMap = {
  FaCamera,
  FaRing,
  FaNewspaper,
  FaBuilding,
  FaMountain,
  FaVideo,
}

function ServiceCard({ service, index }) {
  const [ref, isVisible] = useScrollReveal(0.1)
  const Icon = iconMap[service.icon] || FaCamera

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: 'easeOut' }}
      className="group relative p-8 border border-white/8 bg-dark-800/50 hover:bg-dark-700/50 hover:border-accent-gold/30 transition-all duration-500 cursor-default"
    >
      {/* Number */}
      <span className="absolute top-6 right-7 text-xs font-light text-white/15 font-display">
        0{service.id}
      </span>

      {/* Icon */}
      <div className="w-10 h-10 mb-7 flex items-center justify-center border border-white/15 group-hover:border-accent-gold/50 transition-colors duration-500">
        <Icon className="text-accent-silver group-hover:text-accent-gold transition-colors duration-500" size={16} />
      </div>

      <h3 className="text-white font-light text-lg tracking-wide mb-3 group-hover:text-white transition-colors duration-300">
        {service.title}
      </h3>

      <p className="text-accent-silver/70 text-sm leading-relaxed mb-6 font-light">
        {service.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xs tracking-[0.2em] uppercase text-accent-gold/70 group-hover:text-accent-gold transition-colors duration-300">
          {service.price}
        </span>
        <div className="w-5 h-px bg-white/20 group-hover:w-10 group-hover:bg-accent-gold/60 transition-all duration-500" />
      </div>

      {/* Hover bottom border accent */}
      <div className="absolute bottom-0 left-0 w-0 h-px bg-accent-gold group-hover:w-full transition-all duration-700" />
    </motion.div>
  )
}

export default function Services() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section id="servicios" className="py-24 md:py-36 bg-dark-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6"
        >
          <div>
            <span className="section-label">Lo que ofrezco</span>
            <h2 className="section-title">
              Servicios <em className="italic">fotográficos</em>
            </h2>
          </div>
          <p className="text-body max-w-xs text-sm md:text-right">
            Cada proyecto es único. Trabajamos juntos para crear imágenes que superen tus expectativas.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {servicesData.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 pt-14 border-t border-white/8"
        >
          <p className="text-accent-silver text-sm font-light">
            ¿Tienes un proyecto personalizado?
          </p>
          <a
            href="#contacto"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-gold"
          >
            Solicitar presupuesto
          </a>
        </motion.div>
      </div>
    </section>
  )
}
