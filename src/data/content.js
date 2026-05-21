// Single source of truth: src/data/site-data.json
// The admin panel reads and writes that file via the API server.
import data from './site-data.json'

export const siteConfig = data.siteConfig
export const heroSlides = data.heroSlides
export const galleryCategories = data.galleryCategories
export const galleryImages = data.galleryImages
export const aboutData = data.aboutData
export const servicesData = data.servicesData
export const testimonialsData = data.testimonialsData
export const ctaData = data.ctaData
