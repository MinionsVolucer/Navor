import './globals.css';
import { Sora, Inter, JetBrains_Mono } from 'next/font/google';
import NavorScripts from '@/components/NavorScripts';
import CookieConsent from '@/components/CookieConsent';
import { siteConfig } from '@/shared/config/site';
import { JsonLd } from '@/shared/seo/JsonLd';
import { organizationSchema, websiteSchema } from '@/shared/seo/schema';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});
const jetMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetmono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Navor — Inteligência logística em movimento',
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  publisher: siteConfig.legalName,
  alternates: { canonical: siteConfig.url },
  icons: {
    icon: '/Imagens/navor-favicon.svg',
  },
  openGraph: {
    title: 'Navor — Inteligência logística em movimento',
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: 'website',
    images: [
      { url: `${siteConfig.url}${siteConfig.defaultOgImage}`, width: 1200, height: 630 },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Navor — Inteligência logística em movimento',
    description: siteConfig.description,
    images: [`${siteConfig.url}${siteConfig.defaultOgImage}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0A1F3D',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${sora.variable} ${inter.variable} ${jetMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        {/* Preload the home page's largest contentful image (.coverage-list bg).
            Wasteful on other routes, but the home gets a measurable LCP win. */}
        <link
          rel="preload"
          as="image"
          href="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=900&q=55"
          fetchPriority="high"
        />
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
      </head>
      <body>
        {/* Mark <html> as JS-driven SYNCHRONOUSLY before body content parses,
            so .reveal elements are born at opacity:0 and only animate via the IO. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js-reveal');",
          }}
        />
        {children}
        <CookieConsent />
        <NavorScripts />
      </body>
    </html>
  );
}
