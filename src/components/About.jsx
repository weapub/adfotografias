import { motion } from 'framer-motion'
import { aboutData } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function About() {
  const [imageRef, imageVisible] = useScrollReveal(0.15)
  const [textRef, textVisible] = useScrollReveal(0.15)

  return (
    <section id="sobre-mi" className="py-24 md:py-36 bg-dark-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: -40 }}
            animate={imageVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative overflow-hidden aspect-[3/4] max-w-md">
              <img
                src={aboutData.image}
                alt={aboutData.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {/* Corner accent */}
              <div className="absolute top-6 left-6 w-12 h-12 border-t border-l border-accent-gold/60" />
              <div className="absolute bottom-6 right-6 w-12 h-12 border-b border-r border-accent-gold/60" />
            </div>
            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={imageVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="absolute -bottom-8 -right-4 lg:-right-12 glass-dark p-6 max-w-[200px]"
            >
              <div className="text-3xl font-display font-light text-white mb-1">
                {aboutData.stats[0].value}
              </div>
              <div className="text-xs tracking-[0.2em] uppercase text-accent-silver">
                {aboutData.stats[0].label}
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            ref={textRef}
            initial={{ opacity: 0, x: 40 }}
            animate={textVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="pt-12 lg:pt-0"
          >
            <span className="section-label">{aboutData.label}</span>
            <h2 className="section-title mb-3">
              {aboutData.name}
            </h2>
            <p className="text-sm tracking-[0.15em] uppercase text-accent-gold mb-6">
              {aboutData.title}
            </p>
            <div className="divider" />

            {aboutData.bio.map((paragraph, i) => (
              <p key={i} className="text-body mb-5 last:mb-0">
                {paragraph}
              </p>
            ))}

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-10 border-t border-white/10">
              {aboutData.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={textVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                >
                  <div className="text-2xl md:text-3xl font-display font-light text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-[11px] tracking-[0.15em] uppercase text-accent-silver leading-tight">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#contacto"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' }) }}
              initial={{ opacity: 0 }}
              animate={textVisible ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="btn-primary mt-10 inline-flex"
            >
              Trabajemos juntos
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
