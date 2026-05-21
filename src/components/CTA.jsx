import { motion } from 'framer-motion'
import { FiArrowRight, FiMail, FiPhone } from 'react-icons/fi'
import { ctaData, siteConfig } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function CTA() {
  const [ref, isVisible] = useScrollReveal(0.2)

  return (
    <section
      id="contacto"
      className="relative py-32 md:py-48 overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={ctaData.image}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-dark-950/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/40 via-transparent to-dark-950/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <span className="section-label block text-center">Contacto</span>

          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-6">
            {ctaData.title}{' '}
            <em className="italic">{ctaData.titleItalic}</em>
          </h2>

          <div className="w-16 h-px bg-accent-gold/50 mx-auto mb-8" />

          <p className="text-accent-silver text-lg font-light max-w-xl mx-auto mb-12 leading-relaxed">
            {ctaData.subtitle}
          </p>

          {/* Contact options */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <motion.a
              href={`mailto:${siteConfig.email}`}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="btn-primary group w-full sm:w-auto justify-center"
            >
              <FiMail size={14} />
              Enviar email
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={14} />
            </motion.a>

            <motion.a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.45 }}
              className="btn-gold group w-full sm:w-auto justify-center"
            >
              <FiPhone size={14} />
              WhatsApp
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={14} />
            </motion.a>
          </div>

          {/* Email display */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="text-sm tracking-[0.15em] text-accent-silver/50"
          >
            {siteConfig.email}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
