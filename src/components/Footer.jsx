import { motion } from 'framer-motion'
import { FiInstagram, FiFacebook, FiMail, FiMapPin } from 'react-icons/fi'
import { siteConfig } from '../data/content'

const navLinks = [
  { label: 'Galería', href: '#galeria' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  const handleClick = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-dark-900 border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="font-display text-2xl font-medium text-white tracking-wide block">
                AD
              </span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-accent-gold font-light">
                Fotografías
              </span>
            </div>
            <p className="text-accent-silver/60 text-sm font-light leading-relaxed max-w-xs">
              Fotografía editorial y creativa. Capturando lo efímero con visión artística y técnica impecable.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-accent-gold mb-5">
              Navegación
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="text-sm text-accent-silver/60 hover:text-white transition-colors duration-300 cursor-pointer bg-transparent border-none tracking-wide"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-accent-gold mb-5">
              Contacto
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-sm text-accent-silver/60 hover:text-white transition-colors duration-300"
                >
                  <FiMail size={13} className="shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span className="flex items-center gap-2 text-sm text-accent-silver/60">
                  <FiMapPin size={13} className="shrink-0" />
                  {siteConfig.location}
                </span>
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-accent-silver/50 hover:border-accent-gold/50 hover:text-accent-gold transition-all duration-300"
                aria-label="Instagram"
              >
                <FiInstagram size={14} />
              </a>
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-accent-silver/50 hover:border-accent-gold/50 hover:text-accent-gold transition-all duration-300"
                aria-label="Facebook"
              >
                <FiFacebook size={14} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-accent-silver/50 hover:border-accent-gold/50 hover:text-accent-gold transition-all duration-300"
                aria-label="Email"
              >
                <FiMail size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
          <p className="text-[11px] tracking-[0.15em] uppercase text-accent-silver/30">
            © {new Date().getFullYear()} AD Fotografías. Todos los derechos reservados.
          </p>
          <p className="text-[11px] tracking-[0.15em] uppercase text-accent-silver/20">
            Fotografía · Arte · Visión
          </p>
        </div>
      </div>
    </footer>
  )
}
