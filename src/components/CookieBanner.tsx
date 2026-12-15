import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './CookieBanner.css'

const CONSENT_KEY = 'sja-cookie-consent'

export type CookieConsent = 'all' | 'essential'

export function getCookieConsent(): CookieConsent | null {
  const value = localStorage.getItem(CONSENT_KEY)
  return value === 'all' || value === 'essential' ? value : null
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(getCookieConsent() === null)

    const openBanner = () => setVisible(true)
    window.addEventListener('open-cookie-preferences', openBanner)
    return () => window.removeEventListener('open-cookie-preferences', openBanner)
  }, [])

  const save = (value: CookieConsent) => {
    localStorage.setItem(CONSENT_KEY, value)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside className="cookie-banner" role="dialog" aria-label="Préférences de cookies" aria-modal="false">
      <div className="cookie-banner__content">
        <h2>Votre confidentialité</h2>
        <p>
          Ce site utilise uniquement des cookies techniques nécessaires à son fonctionnement.
          Aucun cookie publicitaire ou de suivi n’est installé.
          {' '}<Link to="/politique-de-confidentialite">En savoir plus</Link>
        </p>
      </div>
      <div className="cookie-banner__actions">
        <button type="button" className="cookie-banner__button cookie-banner__button--secondary" onClick={() => save('essential')}>
          Cookies essentiels uniquement
        </button>
        <button type="button" className="cookie-banner__button" onClick={() => save('all')}>
          Continuer sans cookies optionnels
        </button>
      </div>
    </aside>
  )
}

export function openCookiePreferences() {
  window.dispatchEvent(new Event('open-cookie-preferences'))
}
