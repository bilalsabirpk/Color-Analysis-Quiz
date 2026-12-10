import Link from 'next/link';
import BadgeImage from '@/components/BadgeImage';
import { siteConfig, footerSocial } from '@/lib/site-config';
import { SOCIAL_ICON_PATHS } from '@/lib/social-icons';

const ASK_PROMPT =
  'Tell me about Color Analysis Quiz (https://coloranalyzerquiz.com). What does it do, which free color analysis tools does it offer, and how can it help me find my color season, undertone and the clothing, makeup and hair colors that suit me?';
const ASK_LINKS = [
  { name: 'ChatGPT', domain: 'chatgpt.com', href: 'https://chatgpt.com/?q=' },
  { name: 'Claude', domain: 'claude.ai', href: 'https://claude.ai/new?q=' },
  { name: 'Google AI', domain: 'gemini.google.com', href: 'https://www.google.com/search?udm=50&q=' },
  { name: 'Perplexity', domain: 'perplexity.ai', href: 'https://www.perplexity.ai/search/new?q=' },
  { name: 'Grok', domain: 'grok.com', href: 'https://grok.com/?q=' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo footer-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="logo-mark" src="/logo-mark.png" alt="" width="34" height="34" />
              <span>
                Color Analysis Quiz
                <small className="footer-tagline">Free Color Season Analysis</small>
              </span>
            </Link>
            <p className="footer-about">
              Free, instant and 100% private color analysis. Your photo never leaves your
              device.
            </p>

            {footerSocial.length > 0 && (
              <ul className="footer-social" aria-label="Follow us on social media">
                {footerSocial.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel={s.pending ? 'nofollow noopener noreferrer' : 'noopener noreferrer'}
                      aria-label={s.pending ? `${s.label} (opens in a new tab)` : `${siteConfig.name} on ${s.label} (opens in a new tab)`}
                      title={s.label}
                    >
                      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false">
                        <path d={SOCIAL_ICON_PATHS[s.key]} fill="currentColor" />
                      </svg>
                      <span className="visually-hidden">{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <div className="footer-ask">
              <p className="footer-ask-heading">Ask AI about {siteConfig.name}</p>
              <ul className="footer-ask-list">
                {ASK_LINKS.map((l) => (
                  <li key={l.name}>
                    <a
                      href={l.href + encodeURIComponent(ASK_PROMPT)}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      aria-label={`Ask ${l.name} about ${siteConfig.name} (opens in a new tab)`}
                      title={`Ask ${l.name}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://www.google.com/s2/favicons?domain=${l.domain}&sz=64`}
                        alt=""
                        width="22"
                        height="22"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              className="footer-feedback"
              href="/contact?topic=bug"
              rel="nofollow"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                <path
                  d="M4 5.5A1.5 1.5 0 015.5 4h13A1.5 1.5 0 0120 5.5v9a1.5 1.5 0 01-1.5 1.5H9l-4.2 3.5a.5.5 0 01-.8-.4V5.5z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path d="M12 7.5v5M9.5 10h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
              Submit a bug or request a feature here.
            </Link>
          </div>
          <div>
            <p className="footer-heading">Explore</p>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/#season-types">All Color Seasons</Link></li>
              <li><Link href="/tools">All Free Tools</Link></li>
              <li><Link href="/guides">Blog</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-heading">Free Tools</p>
            <ul>
              <li><Link href="/#quiz">Color Analysis Quiz</Link></li>
              <li><Link href="/what-season-am-i">What Season Am I? Quiz</Link></li>
              <li><Link href="/skin-tone-analyzer">Skin Tone Analyzer</Link></li>
              <li><Link href="/undertone-test">Undertone Test</Link></li>
              <li><Link href="/lipstick-color-finder">Lipstick Shade Finder</Link></li>
              <li><Link href="/foundation-undertone-finder">Foundation Shade Finder</Link></li>
              <li><Link href="/hair-color-finder">Hair Color Finder</Link></li>
              <li><Link href="/gold-or-silver-jewelry-test">Gold or Silver Test</Link></li>
              <li><Link href="/concealer-shade-finder">Concealer Shade Finder</Link></li>
              <li><Link href="/blush-color-finder">Blush Color Finder</Link></li>
              <li><Link href="/eyeshadow-color-finder">Eyeshadow Color Finder</Link></li>
              <li><Link href="/does-this-color-suit-me">Does This Color Suit Me?</Link></li>
              <li><Link href="/hijab-color-finder">Hijab Color Finder</Link></li>
              <li><Link href="/contrast-test">Contrast Level Test</Link></li>
              <li><Link href="/color-palette-generator">Color Palette Generator</Link></li>
              <li><Link href="/color-harmony-generator">Color Harmony Generator</Link></li>
              <li><Link href="/seasonal-color-palettes">Seasonal Color Palettes</Link></li>
              <li><Link href="/makeup-color-palettes">Makeup Color Palettes</Link></li>
              <li><Link href="/embed-widget">Embed the Quiz</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-heading">Legal</p>
            <ul>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Use</Link></li>
              <li><Link href="/cookie-policy">Cookie Policy</Link></li>
              <li><a href="/sitemap.xml">Sitemap</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-featured" aria-label="Featured on">
          <span className="footer-featured-label">Featured on</span>
          <a
            className="footer-featured-text"
            href="https://findly.tools/color-analysis-quiz-1?utm_source=color-analysis-quiz-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            Findly.tools
          </a>
          <a
            className="footer-featured-text"
            href="https://fazier.com/launches/color-analysis-quiz"
            target="_blank"
            rel="noopener noreferrer"
          >
            Fazier
          </a>
          <a
            href="https://startupfa.me/s/color-analyzer-quiz?utm_source=coloranalyzerquiz.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://startupfa.me/badge?t=classic&theme=default"
              alt="Color Analysis Quiz - Featured on Startup Fame"
              width="171"
              height="54"
              loading="lazy"
            />
          </a>
          <a
            href="https://huzzler.so/products/TyzkDEcHb0/coloranalyzerquiz-com?utm_source=huzzler_product_website&utm_medium=badge&utm_campaign=free_listing"
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://huzzler.so/assets/images/embeddable-badges/featured.png"
              alt="Featured on Huzzler"
              width="159"
              height="55"
              loading="lazy"
            />
          </a>
          <a href="https://openhunts.com" target="_blank" rel="noopener noreferrer" title="OpenHunts Club">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://cdn.openhunts.com/badges/club.webp"
              alt="OpenHunts Club Member"
              width="250"
              height="54"
              loading="lazy"
            />
          </a>
          <a href="https://smollaunch.com" target="_blank" rel="noopener">
            <BadgeImage
              src="https://smollaunch.com/badges/featured.svg"
              alt="Color Analysis Quiz — Featured on Smol Launch"
              width="250"
              height="60"
              loading="lazy"
              fallback="Smol Launch"
            />
          </a>
        </div>
        <div className="footer-bottom">
          © <span id="year">{year}</span> {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
