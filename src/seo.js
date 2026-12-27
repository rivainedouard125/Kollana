import { faqs } from './faqs.js';

export const SITE_URL = 'https://kollana.fr/';
export const CONTACT_EMAIL = 'contact@kollana.fr';

export const professionalServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['ProfessionalService', 'LocalBusiness'],
  name: 'Kollana',
  url: SITE_URL,
  email: CONTACT_EMAIL,
  image: `${SITE_URL}favicon.svg`,
  founder: {
    '@type': 'Person',
    name: 'Edouard Rivain',
  },
  identifier: {
    '@type': 'PropertyValue',
    name: 'SIREN',
    value: '992 286 005',
  },
  taxID: '992286005',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Aix-en-Provence',
    addressRegion: "Bouches-du-Rhône",
    addressCountry: 'FR',
  },
  areaServed: [
    { '@type': 'City', name: 'Aix-en-Provence' },
    { '@type': 'City', name: 'Éguilles' },
    { '@type': 'AdministrativeArea', name: "Pays d'Aix" },
    { '@type': 'AdministrativeArea', name: 'Bouches-du-Rhône' },
    { '@type': 'Country', name: 'France' },
  ],
  description:
    "Studio indépendant à Aix-en-Provence : automatisation IA et n8n, création de site web, organisation de données, marketing digital et design 3D pour les commerces et TPE/PME du Pays d'Aix.",
  knowsAbout: [
    'automatisation IA Aix-en-Provence',
    'n8n',
    'création site web Aix-en-Provence',
    'solutions IA',
    'organisation de données',
    'marketing digital',
    'design 3D',
  ],
  makesOffer: [
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Automatisations IA & n8n',
        description: 'Workflows n8n et solutions IA sur mesure pour automatiser les tâches répétitives.',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Création de sites web',
        description: "Création de site web à Aix-en-Provence : vitrines rapides, modernes et adaptées au mobile.",
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Organisation & gestion de données',
        description: 'Structuration des stocks, fichiers et suivis pour un usage quotidien plus clair.',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Marketing digital & Design 3D',
        description: 'Présence digitale, contenus et visuels 3D pour rendre une activité plus lisible.',
      },
    },
  ],
};

export const faqPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};

export function jsonLdScript(data) {
  return JSON.stringify(data);
}
