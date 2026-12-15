import './LegalPages.css'
import { openCookiePreferences } from '../components/CookieBanner'

export default function PrivacyPolicy() {
  return (
    <article className="legal-page">
      <header className="legal-page__header">
        <p className="legal-page__eyebrow">Informations juridiques</p>
        <h1>Politique de confidentialité</h1>
      </header>

      <section>
        <h2>Responsable du traitement</h2>
        <p>
          Sophie Jacquet-Audebert, psychologue clinicienne — 189, rue du Faubourg Saint Denis,
          75010 Paris — <a href="mailto:sophiejacquetaudebert@gmail.com">sophiejacquetaudebert@gmail.com</a> —
          06 64 99 70 50.
        </p>
      </section>

      <section>
        <h2>Données collectées</h2>
        <p>Lorsqu’un formulaire est complété, nous pouvons recueillir :</p>
        <ul>
          <li>Nom, prénom, adresse électronique et numéro de téléphone ;</li>
          <li>Motif de consultation, message ou préférence de rendez-vous ;</li>
          <li>Date, heure et information nécessaire à la gestion du rendez-vous.</li>
        </ul>
      </section>

      <section>
        <h2>Finalités et base juridique</h2>
        <p>
          Les données sont utilisées pour répondre aux demandes, organiser les consultations,
          assurer le suivi administratif des rendez-vous et la sécurité du site. Elles sont traitées
          sur la base de votre consentement, de mesures précontractuelles ou contractuelles et,
          pour les données relatives à la santé, dans le cadre des obligations professionnelles
          applicables au psychologue clinicien.
        </p>
      </section>

      <section>
        <h2>Destinataires et hébergement</h2>
        <p>
          Les données sont destinées uniquement à Sophie Jacquet-Audebert. Elles sont hébergées
          par les prestataires techniques nécessaires au fonctionnement du site et ne sont pas
          vendues ni transmises à des tiers à des fins publicitaires.
        </p>
      </section>

      <section>
        <h2>Durée de conservation</h2>
        <p>
          Les demandes de contact non suivies peuvent être conservées jusqu’à leur traitement,
          puis supprimées sous trois ans. Les données liées à une prise en charge sont conservées
          conformément aux obligations légales et aux règles professionnelles applicables.
        </p>
      </section>

      <section>
        <h2>Vos droits</h2>
        <p>
          Vous disposez des droits d’accès, de rectification, d’effacement, de limitation,
          d’opposition et de portabilité lorsque la loi l’autorise. Pour les exercer :
          <a href="mailto:sophiejacquetaudebert@gmail.com"> sophiejacquetaudebert@gmail.com</a>.
          Une copie d’identité pourra être demandée pour vérifier votre identité.
          Vous pouvez aussi déposer une réclamation auprès de la CNIL : <a href="https://www.cnil.fr" target="_blank" rel="noreferrer">cnil.fr</a>.
        </p>
      </section>

      <section>
        <h2>Cookies</h2>
        <p>
          Le site n’utilise pas de traceur publicitaire ni d’outil d’audience. Un stockage local
          peut mémoriser votre préférence de confidentialité. Vous pouvez à tout moment ouvrir
          le gestionnaire ci-dessous.
        </p>
        <button className="legal-cookie-button" type="button" onClick={openCookiePreferences}>Gérer mes préférences</button>
      </section>

      <section>
        <h2>Actualisation</h2>
        <p>Dernière mise à jour : 15 décembre 2026.</p>
      </section>
    </article>
  )
}
