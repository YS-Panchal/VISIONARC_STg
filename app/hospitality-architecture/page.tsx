import type { Metadata } from 'next';
import SpecialityPage from '@/components/pages/SpecialityPage';

export const metadata: Metadata = {
  title: 'Hospitality Architecture | Vision Architecture | Gujarat',
  description: 'Hospitality architecture portfolio by Vision Architecture — luxury resorts, banquets, theme restaurants, and 4-star hotels across Gujarat.',
  alternates: {
    canonical: '/hospitality-architecture',
  },
  openGraph: {
    title: 'Hospitality Architecture | Vision Architecture | Gujarat',
    description: 'Hospitality architecture portfolio by Vision Architecture — luxury resorts, banquets, theme restaurants, and 4-star hotels across Gujarat.',
    url: 'https://visionarchitecture.co.in/hospitality-architecture',
    siteName: 'Vision Architecture',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-01.webp',
        width: 1200,
        height: 675,
        alt: 'Hospitality Architecture by Vision Architecture — Santorini Resort Bharuch',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hospitality Architecture | Vision Architecture | Gujarat',
    description: 'Hospitality architecture portfolio by Vision Architecture — luxury resorts, banquets, theme restaurants, and 4-star hotels across Gujarat.',
    images: ['/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-01.webp'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://visionarchitecture.co.in',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Hospitality Architecture',
          item: 'https://visionarchitecture.co.in/hospitality-architecture',
        },
      ],
    },
    {
      '@type': 'Service',
      name: 'Hospitality Architectural Design Services',
      serviceType: 'Hospitality Architecture & Resort Design',
      provider: {
        '@type': 'ArchitecturalFirm',
        name: 'Vision Architecture',
        url: 'https://visionarchitecture.co.in',
      },
      areaServed: {
        '@type': 'State',
        name: 'Gujarat',
      },
      description: 'Luxury resort planning, hotel architecture, grand banquet design, and theme restaurants across Gujarat by Vision Architecture.',
    },
  ],
};

const projects = [
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-01.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-02.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-03.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-04.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-05.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-06.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-07.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-08.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-09.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-10.webp"
    ],
    "alt": "SANTORINI RESORT AT BHARUCH",
    "title": "SANTORINI RESORT AT BHARUCH",
    "description": "A 4.5 lakh sq.ft. luxury resort inspired by Santorini’s white architecture, open courtyards and accent blue details. The project creates a serene hospitality destination with airy spaces, Mediterranean charm and a visually iconic resort identity.",
    "tags": [
      "4.5 Lakh Sq.Ft.",
      "Luxury Resort",
      "Mediterranean Architecture",
      "Bharuch"
    ]
  },
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE ARC BANQUET AND RESTAURANT/vision-architecture-the-arc-elliptical-banquet-restaurant-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE ARC BANQUET AND RESTAURANT/vision-architecture-the-arc-elliptical-banquet-restaurant-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE ARC BANQUET AND RESTAURANT/vision-architecture-the-arc-elliptical-banquet-restaurant-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE ARC BANQUET AND RESTAURANT/vision-architecture-the-arc-elliptical-banquet-restaurant-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE ARC BANQUET AND RESTAURANT/vision-architecture-the-arc-elliptical-banquet-restaurant-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE ARC BANQUET AND RESTAURANT/vision-architecture-the-arc-elliptical-banquet-restaurant-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE ARC BANQUET AND RESTAURANT/vision-architecture-the-arc-elliptical-banquet-restaurant-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE ARC BANQUET AND RESTAURANT/vision-architecture-the-arc-elliptical-banquet-restaurant-ahmedabad-08.webp"
    ],
    "alt": "THE ARC BANQUET AND RESTAURANT",
    "title": "THE ARC BANQUET AND RESTAURANT",
    "description": "The Arc is a 72,500 sq.ft. restaurant and banquet destination imagined with a bold, dream-like architectural presence. Designed as Ahmedabad’s first elliptical banquet with a 30 ft. height, it creates a grand setting for dining and celebration.",
    "tags": [
      "72,500 Sq.Ft.",
      "Elliptical Banquet",
      "30ft Height",
      "Ahmedabad"
    ]
  },
  {
    "coverImage": "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-11.webp",
    "images": [
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-08.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-09.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-10.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-11.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-12.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE VAAV THEME RESTAURANT/vision-architecture-the-vaav-stepwell-theme-restaurant-banquet-ahmedabad-06.webp"
    ],
    "alt": "THE VAAV – THEME RESTAURANT AND BANQUET",
    "title": "THE VAAV – THEME RESTAURANT AND BANQUET",
    "description": "Inspired by the soul of Gujarat’s traditional stepwells, The Vaav is envisioned as a premium hospitality landmark in Ahmedabad. Layered spaces, crafted details and a 22,000 sq.ft. banquet create an iconic destination for dining and grand celebrations.",
    "tags": [
      "22,000 Sq.Ft. Banquet",
      "Stepwell Inspired",
      "Theme Landmark",
      "Ahmedabad"
    ]
  },
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE CROWN BY KINGS KRAFT/vision-architecture-the-crown-kings-kraft-4star-hotel-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE CROWN BY KINGS KRAFT/vision-architecture-the-crown-kings-kraft-4star-hotel-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE CROWN BY KINGS KRAFT/vision-architecture-the-crown-kings-kraft-4star-hotel-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE CROWN BY KINGS KRAFT/vision-architecture-the-crown-kings-kraft-4star-hotel-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE CROWN BY KINGS KRAFT/vision-architecture-the-crown-kings-kraft-4star-hotel-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE CROWN BY KINGS KRAFT/vision-architecture-the-crown-kings-kraft-4star-hotel-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Hospitality Architecture/THE CROWN BY KINGS KRAFT/vision-architecture-the-crown-kings-kraft-4star-hotel-ahmedabad-07.webp"
    ],
    "alt": "THE CROWN BY KINGS KRAFT",
    "title": "THE CROWN BY KINGS KRAFT",
    "description": "The Crown by Kings Kraft is a 10-storey luxury 4-star hotel designed as a premium hospitality address. A 10,000 sq.ft. banquet, fine dine restaurant and ultra-luxurious presidential suites create a complete experience of stay, celebration and refinement.",
    "tags": [
      "10-Storey Hotel",
      "4-Star Address",
      "10,000 Sq.Ft. Banquet",
      "Rajkot"
    ]
  }
];

export default function HospitalityArchitecture() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SpecialityPage
        heroTitle="Hospitality Architecture"
        heroSubtitle="Creating memorable guest experiences through thoughtful planning, strong design identity, and refined spatial detailing."
        heroBackground="/images/Projects/PROJECTS WEBP/Hospitality Architecture/SANTORINI RESORT BHARUCH/vision-architecture-santorini-luxury-resort-bharuch-gujarat-01.webp"
        introHeading="Designing Iconic Hospitality Spaces"
        introParagraphs={[
          "Our hospitality projects focus on creating memorable guest experiences through thoughtful planning, strong design identity, and refined spatial detailing. From restaurants and cafés to lounges, hotels, and banquet spaces, we design environments that balance functionality, ambience, comfort, and commercial impact.",
          "From Mediterranean resort destinations in Bharuch to grand elliptical banquets and luxury 4-star hotels in Ahmedabad, we craft spaces that leave lasting impressions."
        ]}
        projects={projects}
        ctaHeading="Envision Your Hospitality Landmark?"
        ctaText="From boutique cafes to grand resorts and hotels, we design hospitality spaces that endure and inspire."
      />
    </>
  );
}
