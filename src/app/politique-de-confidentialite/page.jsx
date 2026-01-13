import { sanitizeMailto } from '@/utils/security';
import styles from '../mentions-legales/mentions-legales.module.css';

export const metadata = {
  title: 'Politique de Confidentialité - Il Diavoletto',
  description: 'Politique de confidentialité et gestion des données personnelles du site Il Diavoletto.',
};

const lastUpdate = '13 janvier 2026';

const sections = [
  {
    id: 'donnees-collectees',
    title: 'Données collectées',
    content: (
      <>
        <p>
          Nous collectons uniquement les données nécessaires au fonctionnement du site et au traitement de vos demandes :
        </p>
        <ul className={styles.list}>
          <li><strong>Formulaire de contact / réservation :</strong> nom, prénom, email, téléphone (si fourni), objet et contenu du message.</li>
          <li><strong>Données de navigation techniques :</strong> logs serveurs (adresse IP, user-agent, pages consultées) et cookies strictement nécessaires au fonctionnement du site.</li>
          <li><strong>Réservation :</strong> si vous réservez via un prestataire externe, les données sont collectées par ce prestataire selon ses propres conditions. Si vous réservez via notre formulaire, nous collectons les informations nécessaires au traitement de la demande.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'finalites',
    title: 'Finalités et bases légales',
    content: (
      <>
        <p>Nous traitons vos données uniquement lorsque cela est nécessaire :</p>
        <ul className={styles.list}>
          <li><strong>Répondre à vos demandes et réservations :</strong> intérêt légitime et/ou mesures précontractuelles.</li>
          <li><strong>Sécurité et maintenance du site :</strong> intérêt légitime (logs techniques, prévention fraude).</li>
          <li><strong>Amélioration du site et mesure d’audience :</strong> uniquement si des cookies/traceurs non essentiels sont activés avec votre consentement.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'destinataires',
    title: 'Destinataires',
    content: (
      <>
        <p>Vos données sont accessibles à :</p>
        <ul className={styles.list}>
          <li>Notre équipe habilitée pour traiter vos demandes.</li>
          <li>Nos prestataires techniques nécessaires (hébergeur, maintenance, outils de réservation/analytics le cas échéant).</li>
        </ul>
        <div className={styles.card}>
          <p className={styles.cardTitle}>Hébergement</p>
          <p>IONOS SE – Elgendorfer Str. 57, 56410 Montabaur, Allemagne</p>
          <p className={styles.cardSmall}>Tél. +49 (0) 721 170 5522 · info@ionos.de</p>
          <p className={styles.cardSmall}>Registre : Amtsgericht Montabaur / HRB 24498 · TVA intracom : DE815563912</p>
        </div>
      </>
    ),
  },
  {
    id: 'durees',
    title: 'Durées de conservation',
    content: (
      <>
        <ul className={styles.list}>
          <li><strong>Demandes de contact :</strong> jusqu’à 24 mois après le dernier échange.</li>
          <li><strong>Données de réservation (si formulaires internes) :</strong> jusqu’à 24 mois après la date de réservation.</li>
          <li><strong>Logs techniques :</strong> jusqu’à 12 mois pour la sécurité et la traçabilité.</li>
          <li><strong>Pièces comptables (si applicables) :</strong> 10 ans (obligation légale).</li>
          <li><strong>Cookies :</strong> durée variable selon le type (voir Cookies).</li>
        </ul>
      </>
    ),
  },
  {
    id: 'transferts',
    title: 'Transferts hors UE',
    content: (
      <>
        <p>
          Nous privilégions des prestataires situés dans l’Union européenne. Si un transfert hors UE devait avoir lieu, il serait encadré par des garanties appropriées (pays adéquat ou clauses contractuelles types).
        </p>
      </>
    ),
  },
  {
    id: 'securite',
    title: 'Sécurité',
    content: (
      <>
        <p>
          Nous mettons en œuvre des mesures techniques et organisationnelles raisonnables : contrôle d’accès, mises à jour régulières, mots de passe robustes, limitation des habilitations et surveillance des logs.
        </p>
      </>
    ),
  },
  {
    id: 'droits',
    title: 'Vos droits',
    content: (
      <>
        <p>
          Conformément au RGPD, vous disposez des droits d’accès, rectification, effacement, opposition, limitation, portabilité (lorsque applicable) et retrait du consentement lorsque le traitement repose sur celui-ci.
        </p>
        <div className={styles.callout}>
          <p className={styles.calloutTitle}>Exercer vos droits</p>
          <p>Email : <a href={sanitizeMailto('contact@diavoletto.fr')}>contact@diavoletto.fr</a></p>
          <p>Adresse : 45 rue Isambard, 27530 Ézy-sur-Eure, France</p>
          <p>Téléphone : +33 (0)7 49 76 69 15</p>
          <p className={styles.cardSmall}>Une preuve d’identité peut être demandée en cas de doute raisonnable.</p>
        </div>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies et consentement',
    content: (
      <>
        <p>
          Le site utilise des cookies strictement nécessaires (fonctionnement, sécurité). Les cookies de mesure d’audience ou de marketing ne sont activés qu’avec votre consentement, le cas échéant via un bandeau ou vos préférences navigateur.
        </p>
        <p className={styles.muted}>
          Vous pouvez paramétrer vos choix dans votre navigateur. Si un gestionnaire de cookies est déployé, un lien « Gestion des cookies » figurera en bas de page.
        </p>
      </>
    ),
  },
  {
    id: 'cnil',
    title: 'Réclamation auprès de la CNIL',
    content: (
      <>
        <p>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL (www.cnil.fr) ou votre autorité de contrôle locale.
        </p>
      </>
    ),
  },
  {
    id: 'maj',
    title: 'Mise à jour de la politique',
    content: (
      <>
        <p>
          Nous pouvons modifier cette politique pour refléter les évolutions du site, de nos services ou de la réglementation. La date de mise à jour figure en en-tête.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <p className={styles.kicker}>Protection des données</p>
        <h1 className={styles.title}>Politique de confidentialité</h1>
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
