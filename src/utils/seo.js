import { brand, contact, googleBusiness, services } from '@/data/site'

const setMetaTag = (name, content) => {
  if (!content) return
  let el = document.querySelector(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export const setPageMeta = ({ title, description, keywords }) => {
  const fullTitle = title.includes(brand.name) ? title : `${title} | ${brand.name}`
  document.title = fullTitle
  setMetaTag('description', description)
  setMetaTag('keywords', keywords?.join(', '))
}

export const getRouteMeta = (to) => {
  if (to.name === 'service-detail') {
    const service = services.find((s) => s.slug === to.params.slug)
    if (service) {
      return {
        title: `${service.gmbName} | ${googleBusiness.city}`,
        description: service.metaDescription || service.description,
        keywords: service.keywords,
      }
    }
  }

  const key = to.name || 'home'
  return googleBusiness.pageMeta[key] || googleBusiness.pageMeta.home
}

export const getLocalBusinessJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: googleBusiness.name,
  description: googleBusiness.shortDescription,
  url: typeof window !== 'undefined' ? window.location.origin : '',
  telephone: contact.phone,
  email: contact.email,
  image: typeof window !== 'undefined' ? `${window.location.origin}${brand.logo}` : brand.logo,
  address: {
    '@type': 'PostalAddress',
    streetAddress: googleBusiness.streetAddress,
    addressLocality: googleBusiness.city,
    addressRegion: googleBusiness.region,
    postalCode: googleBusiness.postalCode,
    addressCountry: googleBusiness.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: googleBusiness.geo.lat,
    longitude: googleBusiness.geo.lng,
  },
  areaServed: googleBusiness.serviceAreas.map((area) => ({
    '@type': 'AdministrativeArea',
    name: area,
  })),
  knowsAbout: googleBusiness.keywords,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Hizmetler',
    itemListElement: services.map((service, index) => ({
      '@type': 'Offer',
      position: index + 1,
      itemOffered: {
        '@type': 'Service',
        name: service.gmbName,
        description: service.description,
      },
    })),
  },
})

export const injectLocalBusinessSchema = () => {
  const id = 'local-business-schema'
  document.getElementById(id)?.remove()
  const script = document.createElement('script')
  script.id = id
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(getLocalBusinessJsonLd())
  document.head.appendChild(script)
}
