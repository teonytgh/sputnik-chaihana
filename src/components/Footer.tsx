import { SITE, img } from '../data/site'
import { useRoute } from '../hooks/useRoute'
import { useLang } from '../i18n/LangContext'
import { IconInstagram, IconWhatsapp } from './ui/Icons'
import { OrnamentDivider } from './ui/Ornament'

export function Footer() {
  const { t } = useLang()
  const { go } = useRoute()
  const ids = ['about', 'menu', 'gallery', 'contacts'] as const
  return (
    <footer className="footer">
      <div className="container">
        <OrnamentDivider className="footer__divider" />
        <div className="footer__grid">
          <img src={img('logo.png')} alt="Чайхана «Спутник»" className="footer__logo" loading="lazy" width={909} height={337} />
          <nav className="footer__nav" aria-label={t.nav.label}>
            {ids.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="link-underline"
                onClick={(e) => {
                  e.preventDefault()
                  go('home', id)
                }}
              >
                {t.nav[id]}
              </a>
            ))}
          </nav>
          <div className="footer__contact">
            <a href={SITE.phoneHref} className="footer__phone">
              {SITE.phoneDisplay}
            </a>
            <p>{t.contacts.address}</p>
            <div className="footer__social">
              <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="icon-btn">
                <IconInstagram />
              </a>
              <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="icon-btn">
                <IconWhatsapp />
              </a>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {SITE.name}. {t.footer.rights}
          </span>
          <button type="button" className="footer__top link-underline" onClick={() => go('home')}>
            {t.footer.toTop} ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
