import type { Metadata } from 'next';
import SpecialityPage from '@/components/pages/SpecialityPage';

export const metadata: Metadata = {
  title: 'Renovation & Planning | Vision Architecture | Ahmedabad, Gujarat',
  description: 'Renovation and planning portfolio by Vision Architecture in Ahmedabad — transforming existing villas, bungalows, and residences with contemporary design.',
  alternates: {
    canonical: '/renovation',
  },
  openGraph: {
    title: 'Renovation & Planning | Vision Architecture | Ahmedabad, Gujarat',
    description: 'Renovation and planning portfolio by Vision Architecture in Ahmedabad — transforming existing villas, bungalows, and residences with contemporary design.',
    url: 'https://visionarchitecture.co.in/renovation',
    siteName: 'Vision Architecture',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-06.webp',
        width: 1200,
        height: 675,
        alt: 'Renovation & Planning Portfolio by Vision Architecture in Ahmedabad',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Renovation & Planning | Vision Architecture | Ahmedabad, Gujarat',
    description: 'Renovation and planning portfolio by Vision Architecture in Ahmedabad — transforming existing villas, bungalows, and residences with contemporary design.',
    images: ['/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-06.webp'],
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
          name: 'Renovation & Planning',
          item: 'https://visionarchitecture.co.in/renovation',
        },
      ],
    },
    {
      '@type': 'Service',
      name: 'Architectural Renovation & Planning Services',
      serviceType: 'Bespoke Architectural Renovation',
      provider: {
        '@type': 'ArchitecturalFirm',
        name: 'Vision Architecture',
        url: 'https://visionarchitecture.co.in',
      },
      areaServed: {
        '@type': 'City',
        name: 'Ahmedabad',
      },
      description: 'Transformative architectural renovation, heritage home remodelling, luxury villa revamps, and planning services by Vision Architecture in Ahmedabad, Gujarat.',
    },
  ],
};

const projects = [
  {
    "coverImage": "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-06.webp",
    "images": [
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-08.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-04.webp"
    ],
    "alt": "MR. SURESH CHAUHAN PRIVATE RESIDENCE",
    "title": "MR. SURESH CHAUHAN PRIVATE RESIDENCE",
    "description": "This renovated residence preserves the charm of its old architectural identity while introducing a fresh modern language. Traditional elements are carefully retained, while minimal interiors enhance light, openness and everyday functionality.",
    "tags": [
      "Heritage & Modern",
      "Residence Renovation",
      "Open Interiors",
      "Ahmedabad"
    ]
  },
  {
    "coverImage": "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-06.webp",
    "images": [
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-08.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-09.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-10.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-11.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR URVISH TRIVEDI PRIVATE RESIDENCE/vision-architecture-urvish-trivedi-bungalow-renovation-ahmedabad-12.webp"
    ],
    "alt": "MR. URVISH TRIVEDI PRIVATE RESIDENCE",
    "title": "MR. URVISH TRIVEDI PRIVATE RESIDENCE",
    "description": "A traditional bungalow reimagined as a refined modern residence with improved comfort, openness and functionality. Its old-world character is retained, while contemporary elements, warm lighting and upgraded spaces bring a renewed lifestyle experience.",
    "tags": [
      "Traditional Reimagined",
      "Bungalow Transformation",
      "Warm Lighting",
      "Ahmedabad"
    ]
  },
  {
    "coverImage": "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-12.webp",
    "images": [
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-08.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-09.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-10.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-11.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR MITUL SHAH PRIVATE RESIDENCE/vision-architecture-mitul-shah-residence-renovation-ahmedabad-12.webp"
    ],
    "alt": "MR. MITUL SHAH PRIVATE RESIDENCE",
    "title": "MR. MITUL SHAH PRIVATE RESIDENCE",
    "description": "This residence renovation transforms an existing home into a more open, comfortable and functional living space. Spacious bedrooms, refined common areas and scarlet highlights introduce freshness, warmth and a distinct design personality.",
    "tags": [
      "Residence Renovation",
      "Open Living",
      "Scarlet Highlights",
      "Ahmedabad"
    ]
  },
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR ANIL CHAUHAN PRIVATE RESIDENCE/vision-architecture-anil-chauhan-residence-renovation-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR ANIL CHAUHAN PRIVATE RESIDENCE/vision-architecture-anil-chauhan-residence-renovation-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/MR ANIL CHAUHAN PRIVATE RESIDENCE/vision-architecture-anil-chauhan-residence-renovation-ahmedabad-03.webp"
    ],
    "alt": "MR. ANIL CHAUHAN PRIVATE RESIDENCE",
    "title": "MR. ANIL CHAUHAN PRIVATE RESIDENCE",
    "description": "A comprehensive architectural and spatial renovation aimed at maximizing daylight, ventilation, and contemporary aesthetic appeal.",
    "tags": [
      "Architectural Renovation",
      "Modern Living",
      "Spatial Planning",
      "Baroda"
    ]
  },
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/SHANKAR PRAJAPATI PRIVATE RESIDENCE/vision-architecture-shankar-prajapati-de-elegante-villa-renovation-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/SHANKAR PRAJAPATI PRIVATE RESIDENCE/vision-architecture-shankar-prajapati-de-elegante-villa-renovation-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/SHANKAR PRAJAPATI PRIVATE RESIDENCE/vision-architecture-shankar-prajapati-de-elegante-villa-renovation-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Renovation and Planning/SHANKAR PRAJAPATI PRIVATE RESIDENCE/vision-architecture-shankar-prajapati-de-elegante-villa-renovation-ahmedabad-04.webp"
    ],
    "alt": "SHANKAR PRAJAPATI PRIVATE RESIDENCE",
    "title": "SHANKAR PRAJAPATI PRIVATE RESIDENCE",
    "description": "De Elegante Villa presents a balanced identity of modern contemporary architecture and interiors rooted in traditional elegance. Carved elements, warm materials and refined planning create a luxurious residence with depth, detail and character.",
    "tags": [
      "Contemporary Villa",
      "Traditional Elegance",
      "Villa Renovation",
      "Ahmedabad"
    ]
  }
];

export default function Renovation() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SpecialityPage
        heroTitle="Renovation & Planning"
        heroSubtitle="Breathing new life into existing spaces through thoughtful restructuring, modern aesthetic upgrades, and functional optimization."
        heroBackground="/images/Projects/PROJECTS WEBP/Renovation and Planning/MR SURESH CHAUHAN PRIVATE RESIDENCE/vision-architecture-suresh-chauhan-heritage-residence-renovation-ahmedabad-01.webp"
        introHeading="Transformative Space Renewal"
        introParagraphs={[
          "Our renovation projects focus on honoring existing architectural character while seamlessly infusing modern layout efficiencies, enhanced natural light, and contemporary finishes.",
          "From complete bungalow transformations to refined residential revamps, we reimagine spaces to meet changing lifestyle needs."
        ]}
        projects={projects}
        ctaHeading="Ready to Transform Your Space?"
        ctaText="Let us help you reimagine your existing property with visionary architectural renovation."
      />
    </>
  );
}
