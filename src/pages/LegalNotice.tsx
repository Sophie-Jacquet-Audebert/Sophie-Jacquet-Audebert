import './LegalPages.css'

export default function LegalNotice() {
  return (
    <article className="legal-page">
      <header className="legal-page__header">
        <p className="legal-page__eyebrow">Informations légales</p>
        <h1>Mentions légales</h1>
      </header>

      <section>
        <h2>Éditeur du site</h2>
        <p>
          Sophie Jacquet-Audebert<br />
          Psychologue clinicienne<br />
          189, rue du Faubourg Saint Denis, 75010 Paris<br />
          <a href="tel:0664997050">06 64 99 70 50</a><br />
          <a href="mailto:sophiejacquetaudebert@gmail.com">sophiejacquetaudebert@gmail.com</a>
        </p>
      </section>

      <section>
        <h2>Direction de la publication</h2>
        <p>Sophie Jacquet-Audebert.</p>
      </section>

      <section>
        <h2>Hébergement</h2>
        <p>Les informations de l’hébergeur doivent être complétées avant mise en production publique.</p>
      </section>

      <section>
        <h2>Propriété intellectuelle</h2>
        <p>
          L’ensemble des contenus présents sur ce site (textes, photographies, graphismes,
          logo) est protégé. Toute reproduction ou représentation sans autorisation est interdite,
          sauf pour un usage strictement privé.
        </p>
      </section>

      <section>
        <h2>Responsabilité</h2>
        <p>
          Les informations proposées sont à vocation générale et ne remplacent pas une consultation.
          L’internaute reste seul responsable de l’usage qu’il fait des contenus disponibles.
        </p>
      </section>
    </article>
  )
}
