import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import './Pratiques.css'

const EASE = [0.16, 1, 0.3, 1] as const

// ── FadeUp Button animé au scroll ───────────────────────────────────────────
function FadeUpBtn({ href, className, delay = 0, children }: {
  href: string
  className: string
  delay?: number
  children: React.ReactNode
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })
  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 1.3, ease: EASE }}
    >
      {children}
    </motion.a>
  )
}

// ── rounded section wrapper ───────────────────────────────────────────────────
function RoundedSection({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <motion.section
      ref={ref}
      className={className}
      initial={{
        borderTopLeftRadius: '0% 0rem',
        borderTopRightRadius: '0% 0rem',
        borderBottomLeftRadius: '0% 0rem',
        borderBottomRightRadius: '0% 0rem',
      }}
      animate={
        inView
          ? {
              borderTopLeftRadius: '50% 8rem',
              borderTopRightRadius: '50% 8rem',
              borderBottomLeftRadius: '50% 8rem',
              borderBottomRightRadius: '50% 8rem',
            }
          : {
              borderTopLeftRadius: '0% 0rem',
              borderTopRightRadius: '0% 0rem',
              borderBottomLeftRadius: '0% 0rem',
              borderBottomRightRadius: '0% 0rem',
            }
      }
      transition={{ duration: 1.4, ease: EASE }}
    >
      {children}
    </motion.section>
  )
}

// ── Rounded image animée au scroll ───────────────────────────────────────────
function RoundedImage({
  src,
  alt,
  className,
  delay = 0,
  finalRadius = '2.5rem',
  imagePosition = 'center',
}: {
  src: string
  alt: string
  className?: string
  delay?: number
  finalRadius?: string
  imagePosition?: string
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ overflow: 'hidden' }}
      initial={{ borderRadius: '0rem', opacity: 0 }}
      animate={
        inView
          ? { borderRadius: finalRadius, opacity: 1 }
          : { borderRadius: '0rem', opacity: 0 }
      }
      transition={{ delay, duration: 1.4, ease: EASE }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: imagePosition,
          display: 'block'
        }}
      />
    </motion.div>
  )
}

const practices = [
  {
    slug: 'psychologie-clinique',
    number: '01',
    label: 'Parole',
    title: 'Psychologie clinique',
    short: "Une écoute profonde ancrée dans l'analytique : l'inconscient, le symptôme, l'individu unique.",
    tags: ['Individuel', 'Recherche', 'Profondeur'],
    image: '/psychologie-clinique.jpeg',
    imagePosition: 'center',
    icon: null,
  },
  {
    slug: 'transgenerationnel',
    number: '02',
    label: 'Transgénérationnel',
    title: 'Le transgénérationnel',
    short: "Les fils subtils qui relient les individus à travers les générations : une force silencieuse mais puissante, circulant au creux des familles.",
    tags: ['Arbre', 'Héritage', 'Répétitions'],
    image: '/transgenerationnel.jpeg',
    imagePosition: 'center',
    icon: null,
  },
  {
    slug: 'memoire-cellulaire',
    number: '03',
    label: 'Corps',
    title: 'Le corps et ses mémoires',
    short: "Les mémoires personnelle et familiale ont une place dans le corps : certains de nos symptômes les expriment.",
    tags: ['Répétitions', 'Symptômes', 'Histoire'],
    image: '/corps-et-memoires.jpeg',
    imagePosition: 'center',
    icon: null,
  },
  {
    slug: 'art-therapie',
    number: '04',
    label: 'Créativité',
    title: 'Art-thérapie',
    short: "Accéder à la personne en deçà de la parole, au-delà du contrôle conscient, par le geste et la création.",
    tags: ['Transformation', 'Symboles', 'Expression'],
    image: '/art-therapie.jpeg',
    imagePosition: 'center bottom',
    icon: null,
  }
]

export default function Pratiques() {
  return (
    <div>
      {/* ===== TOP BAR ===== */}
      <div className="topbar">
        <div className="topbar__left">
          <span>189, rue du Faubourg Saint Denis, 75010 Paris</span>
          <span className="topbar__sep">·</span>
          <a href="tel:0664997050">06 64 99 70 50</a>
          <span className="topbar__sep">·</span>
          <a href="mailto:sophiejacquetaudebert@gmail.com">
            sophiejacquetaudebert@gmail.com
          </a>
          <a
            href="https://www.instagram.com/scommesimplicite"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="topbar__icon"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
        <div className="topbar__right">
          <span>16, rue des Cognots, 89400 Ormoy</span>
          {/*<a 
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="topbar__icon"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            LinkedIn
          </a>*/}
        </div>
      </div>

      {/* ===== PAGE NAV (header non-hero / bulle grise) ===== */}
      <header className="page-nav">
        <div className="page-nav__inner">
          {/* Logo */}
          <div className="page-nav__logo-wrap">
            <img src="/logo.png" alt="Logo Sophie Jacquet-Audebert" className="page-nav__logo" />
          </div>

          {/* Identity */}
          <div className="page-nav__identity">
            <p className="page-nav__name-top">Sophie Jacquet-Audebert</p>
            <p className="page-nav__role">Psychologue</p>
          </div>

          {/* Nav */}
          <nav className="page-nav__links">
            {[
              { label: "Accueil", path: "/" },
              { label: "Pratiques", path: "/pratiques" },
              { label: "Parcours", path: "/parcours" },
              { label: "Actualités", path: "/actualites" },
              { label: "Contact", path: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="page-nav__link"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          
          {/* Page title block */}
          <div className="container">
            <span className="page-hero__label">Accompagnement</span>
            <h1 className="page-hero__title">Mes pratiques</h1>
            <p className="page-hero__text">
              Être psychologue demande de s'informer et de se former sans fin.
              La société bouge, les symptômes évoluent, le thérapeute se doit de suivre ce mouvement. Ma pratique s’appuie sur mes essentiels et s’enrichit sans cesse, respiration qui rend mon approche vivante.
            </p>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          {/* 2ème paragraphe sorti de la bulle grise */}
          <div className="pratiques-intro">
            <p className="pratiques-intro__text">
              Le spectre de mes formations additionnelles est vaste.
              <br className="pratiques-intro__line-break" />
              Ces approches me permettent de considérer autant la matière que l’invisible,
              <br className="pratiques-intro__line-break" />
              de prendre en charge les symptômes post-traumatiques ainsi que les fantômes familiaux,
              <br className="pratiques-intro__line-break" />
              de considérer le «&nbsp;système&nbsp;» ainsi que le vibratoire, …
            </p>
          </div>

          {/* Liste des pratiques */}
          <div className="pratiques-list">
            {practices.map((p, i) => (
              <div key={p.slug} className={`pratique-item ${i % 2 === 1 ? 'pratique-item--reverse' : ''}`} data-slug={p.slug}>

                <div className="pratique-item__visual">
                  {p.image ? (
                    <>
                      <RoundedImage
                        src={p.image}
                        alt={p.title}
                        className="pratique-item__photo"
                        delay={0}
                        finalRadius="2.5rem"
                        imagePosition={p.imagePosition}
                      />
                      <span className="pratique-item__number">{p.number}</span>
                    </>
                  ) : (
                    <>
                      <div className="pratique-item__icon">{p.icon}</div>
                      <span className="pratique-item__number">{p.number}</span>
                    </>
                  )}
                </div>

                <div className="pratique-item__content">
                  <span className="pratique-item__label">{p.label}</span>
                  <h2 className="pratique-item__title">{p.title}</h2>
                  <div className="divider divider--left"></div>
                  <p className="pratique-item__text">{p.short}</p>
                  <div className="pratique-item__tags">
                    {p.tags.map(t => (
                      <span key={t} className="pratique-item__tag">{t}</span>
                    ))}
                  </div>
                  <Link to={`/pratiques/${p.slug}`} className="btn btn--outline mt-md">
                    En savoir plus
                  </Link>
                </div>

              </div>
            ))}
          </div>

          {/* Formations supplémentaires & Citation Albert Einstein (en fin de rubrique Pratiques) */}
          <div className="pratiques-formations-block">
            <div className="pratiques-formations">
              <span className="pratiques-formations__label">Approfondissement</span>
              <h3 className="pratiques-formations__title">Formations supplémentaires</h3>
              <ul className="pratiques-formations__list">
                <li>
                  <span className="pratiques-formations__bullet" aria-hidden="true">°</span>
                  Psychogénéalogie
                </li>
                <li>
                  <span className="pratiques-formations__bullet" aria-hidden="true">°</span>
                  Constellations familiales
                </li>
                <li>
                  <span className="pratiques-formations__bullet" aria-hidden="true">°</span>
                  Technique d’Abréaction Bilatérale et Circulaire
                </li>
                <li>
                  <span className="pratiques-formations__bullet" aria-hidden="true">°</span>
                  Bio-résonance cellulaire
                </li>
              </ul>
            </div>

            <div className="pratiques-quote">
              <span className="pratiques-quote__icon" aria-hidden="true">“</span>
              <blockquote className="pratiques-quote__text">
                «&nbsp;La connaissance s'acquiert par l'expérience, tout le reste n'est que de l'information.&nbsp;»
              </blockquote>
              <cite className="pratiques-quote__author">— Albert Einstein</cite>
            </div>
          </div>
        </div>
      </section>

      {/* Section avec effet rounded + bouton animé */}
      <RoundedSection className="section section--alt">
        <div className="container" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
          <span className="section__label">Consultation</span>
          <h2 className="section__title">Prendre rendez-vous</h2>
          <div className="divider"></div>
          <p className="section__subtitle" style={{ marginBottom: '2rem' }}>
            En cabinet ou à distance, c’est avec plaisir que je vous accompagnerai.
          </p>
          <FadeUpBtn 
            href="https://www.doctolib.fr/psychologue/paris/sophie-jacquet-audebert"
            className="btn btn--primary"
            delay={0.2}
          >
            Prendre rendez-vous sur Doctolib
          </FadeUpBtn>
        </div>
      </RoundedSection>
    </div>
  )
}
