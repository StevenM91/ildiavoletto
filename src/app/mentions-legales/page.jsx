import { sanitizeMailto } from '@/utils/security';
import styles from './mentions-legales.module.css';

export const metadata = {
  title: 'Mentions Légales - Il Diavoletto',
  description: 'Informations légales et hébergement du site Il Diavoletto.',
};

const lastUpdate = '13 janvier 2026';

const sections = [
  {
    id: 'hebergement',
    title: 'Hébergement',
    content: (
      <>
        <p>Le site est hébergé par :</p>
        <div className={styles.card}>
          <p className={styles.cardTitle}>IONOS SE</p>
          <p>Elgendorfer Str. 57</p>
          <p>56410 Montabaur, Allemagne</p>
          <p>Téléphone : +49 (0) 721 170 5522</p>
          <p>Email : info@ionos.de</p>
          <p className={styles.cardSmall}>Registre : Amtsgericht Montabaur / HRB 24498</p>
          <p className={styles.cardSmall}>TVA intracom : DE815563912</p>
        </div>
        <p className={styles.muted}>Si votre contrat/facture mentionne IONOS SARL : 7 Place de la Gare, 57200 Sarreguemines, SIRET 431 303 775 00016.</p>
      </>
    ),
  },
  {
    id: 'propriete',
    title: 'Propriété intellectuelle',
    content: (
      <>
        <p>
          La structure générale du site Il Diavoletto, ainsi que les textes, images et autres
          contenus, sont la propriété de Il Diavoletto ou de ses partenaires. Toute
          reproduction, représentation ou exploitation sans autorisation écrite est interdite
          et peut constituer une contrefaçon au sens des articles L335-2 et suivants du Code de
          la propriété intellectuelle.
        </p>
        <p>
          Les marques « Il Diavoletto » sont déposées. Toute reproduction ou exploitation, même
          partielle, est prohibée sans autorisation écrite.
        </p>
      </>
    ),
  },
  {
    id: 'donnees',
    title: 'Données personnelles (RGPD)',
    content: (
      <>
        <p>
          Conformément au RGPD et à la Loi Informatique et Libertés, les données collectées sont
          utilisées pour gérer les réservations, améliorer nos services et communiquer nos
          offres (avec votre accord).
        </p>
        <ul className={styles.list}>
          <li><strong>Responsable de traitement :</strong> Il Diavoletto.</li>
          <li><strong>Destinataires :</strong> Il Diavoletto uniquement; aucune transmission à des tiers sans accord.</li>
          <li><strong>Durée de conservation :</strong> limitée à la finalité du traitement.</li>
        </ul>
        <div className={styles.callout}>
          <p className={styles.calloutTitle}>Vos droits</p>
          <p>
            Vous disposez d’un droit d’accès, rectification, effacement, limitation et
            portabilité. Pour l'exercer : <a href={sanitizeMailto('contact@diavoletto.fr')}>contact@diavoletto.fr</a>.
          </p>
        </div>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    content: (
      <>
        <p>
          Le site peut collecter des données techniques (logs, mesures d’audience). Ces
          informations servent uniquement à améliorer le service et à des fins de sécurité et de
          statistiques internes.
        </p>
      </>
    ),
  },
];

export default function MentionsLegalesPage() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <p className={styles.kicker}>Informations juridiques</p>
        <h1 className={styles.title}>Mentions Légales</h1>
        <p className={styles.updated}>Dernière mise à jour : {lastUpdate}</p>
      </header>

      <div className={styles.layout}>
        <aside className={styles.toc}>
          <h2 className={styles.tocTitle}>Table des matières</h2>
          <ul>
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  {index + 1}. {section.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <section className={styles.content}>
          {sections.map((section, index) => (
            <article key={section.id} id={section.id} className={styles.section}>
              <div className={styles.sectionHeader}>
                <span className={styles.badge}>{index + 1}</span>
                <h2>{section.title}</h2>
              </div>
              <div className={styles.sectionBody}>{section.content}</div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
