import LaCarteClient from './LaCarteClient';

export const metadata = {
  title: 'La carte (PDF) | Il Diavoletto – Ézy-sur-Eure',
  description:
    'Consultez la carte en PDF : Entrées, Pasta, Secondi, Desserts et Boissons. Affichage optimisé mobile. Il Diavoletto à Ézy-sur-Eure.',
  alternates: { canonical: 'https://www.diavoletto.fr/lacarte' },
  openGraph: {
    type: 'website',
    title: 'La carte (PDF) | Il Diavoletto – Ézy-sur-Eure',
    description: 'Entrées, Pasta, Secondi, Desserts, Boissons : cartes officielles en PDF.',
    url: 'https://www.diavoletto.fr/lacarte',
    images: ['https://www.diavoletto.fr/images/imgHome2.webp'],
    siteName: 'Il Diavoletto',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'La carte (PDF) | Il Diavoletto – Ézy-sur-Eure',
    description: 'Entrées, Pasta, Secondi, Desserts, Boissons : cartes officielles en PDF.',
    images: ['https://www.diavoletto.fr/images/imgHome2.webp'],
  },
};

export default function LaCartePage() {
  return <LaCarteClient />;
}
