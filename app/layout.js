import './globals.css';
import NavorScripts from '@/components/NavorScripts';

export const metadata = {
  title: 'Navor Inteligência logística em movimento',
  description:
    'Centros logísticos, fulfillment e distribuição operados por dados. Para empresas que tratam logística como vantagem competitiva.',
  icons: {
    icon:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%230A1F3D'/%3E%3Cpath d='M14 50V14h7l22 25V14h7v36h-7L21 25v25z' fill='%23FF6B1A'/%3E%3C/svg%3E",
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
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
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
        <NavorScripts />
      </body>
    </html>
  );
}
