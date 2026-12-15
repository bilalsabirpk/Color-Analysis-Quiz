import Script from 'next/script';
import '@fontsource-variable/inter';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HideOnEmbed from '@/components/HideOnEmbed';
import { siteConfig, adsenseClientId, gaId, socialProfiles } from '@/lib/site-config';

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    'color analysis quiz',
    'free color analysis quiz',
    'seasonal color analysis',
    'seasonal color analysis quiz',
    'what season am i',
    'color season quiz',
    '12 season color analysis',
    'skin undertone test',
    'warm or cool undertone',
    'gold or silver jewelry quiz',
    'soft summer color palette',
    'soft autumn color palette',
    'deep autumn color palette',
    'warm autumn color palette',
    'cool summer color palette',
    'cool winter color palette',
    'deep winter color palette',
    'bright winter color palette',
    'light spring color palette',
    'warm spring color palette',
    'bright spring color palette',
    'light summer color palette',
  ],
  // Pinterest website claim (Settings → Claimed accounts → Websites).
  verification: {
    other: {
      'p:domain_verify': '4dd35d484c651d2efe177509856cda0d',
      ...(adsenseClientId ? { 'google-adsense-account': `ca-${adsenseClientId}` } : {}),
    },
  },
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: siteConfig.locale,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    ...(siteConfig.twitterHandle ? { site: siteConfig.twitterHandle } : {}),
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  manifest: '/manifest.webmanifest',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: siteConfig.themeColor,
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  alternateName: siteConfig.alternateNames,
  url: siteConfig.url,
  logo: `${siteConfig.url}/icon-512.png`,
  // Only real profile URLs (not a bare social-network homepage).
  sameAs: socialProfiles.map((s) => s.url),
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.name,
  alternateName: siteConfig.alternateNames,
  url: siteConfig.url,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${siteConfig.url}/guides?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies a saved dark/light choice before first paint (no flash).
            Light is the default; components/ThemeToggle.jsx saves the choice. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}",
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, '\\u003c'),
          }}
        />

        <HideOnEmbed>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
        </HideOnEmbed>
        {children}
        <HideOnEmbed>
          <Footer />
        </HideOnEmbed>

        <HideOnEmbed>
        {/* Google AdSense — only injected once NEXT_PUBLIC_ADSENSE_CLIENT is set
            (see lib/site-config.js and README.md for how to apply/activate). */}
        {adsenseClientId && (
          <Script
            id="adsbygoogle-init"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${adsenseClientId}`}
            crossOrigin="anonymous"
          />
        )}

        {/* Google Analytics 4 — only injected once NEXT_PUBLIC_GA_ID is set. */}
        {gaId && (
          <>
            <Script
              id="ga4-src"
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
        </HideOnEmbed>
      </body>
    </html>
  );
}
