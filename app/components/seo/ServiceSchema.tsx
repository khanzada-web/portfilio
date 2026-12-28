import { SITE_URL } from '../../lib/site'

interface ServiceSchemaProps {
  name: string
  description: string
  path: string
}

/** One service offered by the site-wide ProfessionalService node (see SiteSchema). */
export function ServiceSchema({ name, description, path }: ServiceSchemaProps) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}${path}#service`,
    name,
    description,
    url: `${SITE_URL}${path}`,
    serviceType: name,
    provider: { '@id': `${SITE_URL}/#service` },
  }

  return (
    <script
      type="application/ld+json"
      // `<` escaped so no string in the data can close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
    />
  )
}
