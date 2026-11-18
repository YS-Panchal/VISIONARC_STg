import type { Metadata } from 'next';
import Script from 'next/script';
import { bankGothic, telegrafico } from './fonts';
import SmoothScroll from '@/components/layout/SmoothScroll';
import HeroIntro from '@/components/layout/HeroIntro';
import TransitionOverlay from '@/components/layout/TransitionOverlay';
import Navbar from '@/components/layout/Navbar';
import CookieBanner from '@/components/ui/CookieBanner';
import CustomCursor from '@/components/ui/CustomCursor';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://visionarchitecture.co.in'),
  title: 'Vision Architecture | Where Vision Meets Precision',
  description: 'Vision Architecture is a premier architectural and interior design firm in Ahmedabad, Gujarat — specializing in luxury residential, hospitality, commercial, and renovation projects.',
  keywords: [
    'Vision Architecture',
    'architecture firm Ahmedabad',
    'architects in Gujarat',
    'interior design Ahmedabad',
    'hospitality architecture Gujarat',
    'luxury residential architects',
    'renovation architects Ahmedabad',
    'Khantil Panchal',
    'Surbhi Panchal',
  ],
  authors: [{ name: 'Vision Architecture' }],
  creator: 'Vision Architecture',
  publisher: 'Vision Architecture',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Vision Architecture | Where Vision Meets Precision',
    description: 'Premier architecture, hospitality architecture, interior design, and renovation firm in Ahmedabad, Gujarat. Over 2.2M+ sq. ft. designed.',
    url: 'https://visionarchitecture.co.in',
    siteName: 'Vision Architecture',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/VA LOGO Full.png',
        width: 1249,
        height: 276,
        alt: 'Vision Architecture | Where Vision Meets Precision',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vision Architecture | Where Vision Meets Precision',
    description: 'Premier architecture, hospitality architecture, interior design, and renovation firm in Ahmedabad, Gujarat.',
    images: ['/images/VA LOGO Full.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      // Google Search targets — no media query so Googlebot always finds them
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      // Browser tab — dark theme (white silhouette on transparent)
      { url: '/favicons/dark/favicon-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)' },
      { url: '/favicons/dark/favicon-16x16.png', sizes: '16x16', type: 'image/png', media: '(prefers-color-scheme: dark)' },
      // Browser tab — light theme (dark silhouette on transparent)
      { url: '/favicons/light/favicon-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/favicons/light/favicon-16x16.png', sizes: '16x16', type: 'image/png', media: '(prefers-color-scheme: light)' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'icon', url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bankGothic.variable} ${telegrafico.variable}`}
    >
      <head>
        {/* Google Tag Manager Containers / Google Analytics */}
        <Script
          id="gtm-tdsr88r5"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TDSR88R5"
          strategy="afterInteractive"
        />
        <Script
          id="gtm-5f5nd9f4"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5F5ND9F4"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zc3m77dd59");
          `}
        </Script>

        {/* Structured Data (JSON-LD) - Organization & WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': ['ArchitecturalFirm', 'LocalBusiness'],
                  '@id': 'https://visionarchitecture.co.in/#organization',
                  name: 'Vision Architecture',
                  url: 'https://visionarchitecture.co.in',
                  logo: 'https://visionarchitecture.co.in/images/VA%20LOGO%201.png',
                  image: 'https://visionarchitecture.co.in/images/VA%20LOGO%20Full.png',
                  description: 'Vision Architecture is a premier architectural and interior design firm in Ahmedabad, Gujarat specializing in luxury residential, hospitality, commercial, and renovation projects.',
                  telephone: '+919687688373',
                  email: 'info.visionarchitecture@gmail.com',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Ahmedabad',
                    addressRegion: 'Gujarat',
                    addressCountry: 'IN',
                  },
                  geo: {
                    '@type': 'GeoCoordinates',
                    latitude: 23.0225,
                    longitude: 72.5714,
                  },
                  areaServed: [
                    { '@type': 'City', name: 'Ahmedabad' },
                    { '@type': 'State', name: 'Gujarat' },
                    { '@type': 'Country', name: 'India' },
                  ],
                  founder: [
                    {
                      '@type': 'Person',
                      name: 'Khantil Panchal',
                      jobTitle: 'Principal Architect & Co-Founder',
                    },
                    {
                      '@type': 'Person',
                      name: 'Surbhi Panchal',
                      jobTitle: 'Principal Architect & Co-Founder',
                    },
                  ],
                  priceRange: '$$$$',
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://visionarchitecture.co.in/#website',
                  url: 'https://visionarchitecture.co.in',
                  name: 'Vision Architecture',
                  publisher: {
                    '@id': 'https://visionarchitecture.co.in/#organization',
                  },
                  inLanguage: 'en-IN',
                },
              ],
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <CustomCursor />
        <HeroIntro />
        <TransitionOverlay />
        <Navbar />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <CookieBanner />
      </body>
    </html>
  );
}
