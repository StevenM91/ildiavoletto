import dynamic from 'next/dynamic';
import { HeroSection } from '../components/sections';

export const metadata = {
  title: 'Il Diavoletto | Restaurant italien à Ézy-sur-Eure (27)',
  description:
    'Il Diavoletto, restaurant italien à Ézy-sur-Eure (Eure). Cuisine italienne sur place et à emporter. 45 rue Isambard. Réservation : 07 49 76 69 15.',
  alternates: { canonical: 'https://www.diavoletto.fr/' },
  openGraph: {
    type: 'website',
    title: 'Il Diavoletto | Restaurant italien à Ézy-sur-Eure (27)',
    description: 'Cuisine italienne sur place et à emporter à Ézy-sur-Eure. Voir la carte (PDF) et réserver.',
    url: 'https://www.diavoletto.fr/',
    images: ['https://www.diavoletto.fr/images/imgHome2.webp'],
    siteName: 'Il Diavoletto',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Il Diavoletto | Restaurant italien à Ézy-sur-Eure (27)',
    description: 'Cuisine italienne à Ézy-sur-Eure. Carte en PDF, sur place et à emporter. Réservation : 07 49 76 69 15.',
    images: ['https://www.diavoletto.fr/images/imgHome2.webp'],
  },
};

// Lazy load des composants non-critiques
const InfoStrip = dynamic(() => import('../components/sections').then(mod => ({ default: mod.InfoStrip })), {
  loading: () => null,
});

const ServicesCards = dynamic(() => import('../components/sections').then(mod => ({ default: mod.ServicesCards })), {
  loading: () => null,
});

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': 'https://www.diavoletto.fr/#restaurant',
    name: 'Il Diavoletto',
    url: 'https://www.diavoletto.fr/',
    image: 'https://www.diavoletto.fr/images/imgHome2.webp',
    telephone: '+33749766915',
    email: 'contact@diavoletto.fr',
    servesCuisine: ['Italienne'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '45 rue Isambard',
      postalCode: '27530',
      addressLocality: 'Ézy-sur-Eure',
      addressRegion: 'Normandie',
      addressCountry: 'FR',
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Tuesday', opens: '11:30', closes: '14:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Tuesday', opens: '18:30', closes: '22:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Wednesday', opens: '11:30', closes: '14:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Wednesday', opens: '18:30', closes: '22:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Thursday', opens: '11:30', closes: '14:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Thursday', opens: '18:30', closes: '22:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '11:30', closes: '14:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '18:30', closes: '22:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '11:30', closes: '14:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '18:30', closes: '22:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '11:30', closes: '14:00' },
    ],
    sameAs: [
      'https://www.facebook.com/p/Il-Diavoletto-61573018222427/',
      'https://www.instagram.com/diavoletto_ristorante/',
    ],
    hasMenu: 'https://www.diavoletto.fr/lacarte',
  };

  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />
      <InfoStrip />
      <ServicesCards />
    </>
  );
}
