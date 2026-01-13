import ContactClient from './ContactClient';

export const metadata = {
  title: 'Contact | Il Diavoletto – Réservations et accès',
  description:
    'Contactez Il Diavoletto à Ézy-sur-Eure : réservations au +33 (0)7 49 76 69 15, email contact@diavoletto.fr. Horaires, adresse et itinéraire.',
  alternates: { canonical: 'https://www.diavoletto.fr/contact' },
  openGraph: {
    type: 'website',
    title: 'Contact | Il Diavoletto – Réservations et accès',
    description:
      'Téléphone, email, horaires et itinéraire pour Il Diavoletto à Ézy-sur-Eure. Réservation et informations pratiques.',
    url: 'https://www.diavoletto.fr/contact',
    images: ['https://www.diavoletto.fr/images/imgHome2.webp'],
    siteName: 'Il Diavoletto',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Il Diavoletto – Réservations et accès',
    description: 'Téléphone, email, horaires et itinéraire pour Il Diavoletto à Ézy-sur-Eure.',
    images: ['https://www.diavoletto.fr/images/imgHome2.webp'],
  },
};

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Il Diavoletto',
  url: 'https://www.diavoletto.fr/contact',
  image: 'https://www.diavoletto.fr/images/imgHome2.webp',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '45 rue Isambard',
    addressLocality: 'Ézy-sur-Eure',
    postalCode: '27530',
    addressCountry: 'FR',
  },
  telephone: '+33749766915',
  email: 'contact@diavoletto.fr',
  sameAs: ['https://www.instagram.com/diavoletto.ezy/'],
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '11:30', closes: '22:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '11:30', closes: '22:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday'], opens: '10:00', closes: '14:30' },
  ],
  servesCuisine: ['Italian'],
  priceRange: '€€',
  acceptsReservations: true,
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactClient />
    </>
  );
}
