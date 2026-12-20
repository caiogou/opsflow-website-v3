import type { Metadata } from 'next'
import HomeV3 from '@/components/home3/HomeV3'

export const metadata: Metadata = {
  title: 'OpsFlow Advisory: Senior Supply Chain People, Accountable for the Result',
  description:
    'A senior network of supply chain and SAP planning practitioners in Nyon, Switzerland. One OpsFlow lead answers for the outcome. Free 45-minute session.',
  alternates: {
    canonical: 'https://www.opsflow-advisory.ch/en',
    languages: { fr: 'https://www.opsflow-advisory.ch/fr', de: 'https://www.opsflow-advisory.ch/de', en: 'https://www.opsflow-advisory.ch/en', 'x-default': 'https://www.opsflow-advisory.ch/en' },
  },
  openGraph: { title: 'OpsFlow Advisory', description: 'Senior supply chain people, matched to your problem, accountable for the result.', url: 'https://www.opsflow-advisory.ch/en', type: 'website' },
}

const homeSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'OpsFlow Advisory',
  url: 'https://www.opsflow-advisory.ch/en',
  email: 'hello@opsflow-advisory.ch',
  description: 'Swiss supply chain advisory in Nyon. S&OP/IBP, supply planning, order management and logistics for European companies.',
  address: { '@type': 'PostalAddress', addressLocality: 'Nyon', addressCountry: 'CH' },
  areaServed: { '@type': 'Place', name: 'Europe' },
  knowsLanguage: ['en', 'fr', 'de'],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }} />
      <HomeV3 />
    </>
  )
}
