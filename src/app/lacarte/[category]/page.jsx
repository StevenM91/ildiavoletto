import CategoryContent from './CategoryContent';

const categoryData = {
  entrees: {
    title: 'Entrées',
    materialIcon: 'tapas',
    description: 'Pour commencer : Burrata des Pouilles, charcuteries fines et légumes marinés',
    pdf: '/menus/entrees.pdf',
    image: '/antipasti.webp',
  },
  pasta: {
    title: 'Pasta',
    materialIcon: 'dinner_dining',
    description: 'Pâtes artisanales faites maison chaque matin. Recettes classiques et de saison',
    pdf: '/menus/pasta.pdf',
    image: '/pasta.webp',
  },
  secondi: {
    title: 'Secondi',
    materialIcon: 'restaurant_menu',
    description: 'Sélection premium de viandes et poissons cuisinés à l\'italienne',
    pdf: '/menus/secondi.pdf',
    image: '/secondi.webp',
  },
  desserts: {
    title: 'Desserts',
    materialIcon: 'icecream',
    description: 'La touche sucrée indispensable : Tiramisu classique, Panna Cotta et glaces',
    pdf: '/menus/desserts.pdf',
    image: '/dessert.webp',
  },
  boissons: {
    title: 'Boissons',
    materialIcon: 'local_bar',
    description: 'Cocktails signature, Spritz variés, bières artisanales et softs italiens',
    pdf: '/menus/boissons.pdf',
    image: '/Boissons.webp',
  },
};

export async function generateMetadata({ params }) {
  const { category } = await params;
  const data = categoryData[category];

  if (!data) {
    return {};
  }

  const url = `https://www.diavoletto.fr/lacarte/${category}`;
  const image = data.image.startsWith('http')
    ? data.image
    : `https://www.diavoletto.fr${data.image}`;

  const title = `${data.title} | Carte PDF Il Diavoletto`;
  const description = `${data.description}. Consultez le PDF officiel.`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      images: [image],
      siteName: 'Il Diavoletto',
      locale: 'fr_FR',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export async function generateStaticParams() {
  return Object.keys(categoryData).map((slug) => ({
    category: slug,
  }));
}

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;
  const category = categoryData[resolvedParams.category];

  return <CategoryContent category={category} />;
}
