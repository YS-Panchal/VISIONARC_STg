import type { Metadata } from 'next';
import SpecialityPage from '@/components/pages/SpecialityPage';

export const metadata: Metadata = {
  title: 'Architecture | Vision Architecture | Ahmedabad, Gujarat',
  description: 'Explore architecture projects by Vision Architecture in Ahmedabad — luxury residential high-rises, private bungalows, exposed brick residences, and modern architectural design.',
  alternates: {
    canonical: '/architecture',
  },
  openGraph: {
    title: 'Architecture | Vision Architecture | Ahmedabad, Gujarat',
    description: 'Explore architecture projects by Vision Architecture in Ahmedabad — luxury residential high-rises, private bungalows, exposed brick residences, and modern architectural design.',
    url: 'https://visionarchitecture.co.in/architecture',
    siteName: 'Vision Architecture',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/Projects/PROJECTS WEBP/Architecture/HIGH RISE RESIDENTIAL BUILDING/vision-architecture-karma-astron-high-rise-residential-ahmedabad-01.webp',
        width: 1200,
        height: 675,
        alt: 'Architecture Projects by Vision Architecture in Ahmedabad',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Architecture | Vision Architecture | Ahmedabad, Gujarat',
    description: 'Explore architecture projects by Vision Architecture in Ahmedabad — luxury residential high-rises, private bungalows, exposed brick residences, and modern architectural design.',
    images: ['/images/Projects/PROJECTS WEBP/Architecture/HIGH RISE RESIDENTIAL BUILDING/vision-architecture-karma-astron-high-rise-residential-ahmedabad-01.webp'],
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
          "position": 1,
          "name": 'Home',
          "item": 'https://visionarchitecture.co.in',
        },
        {
          '@type': 'ListItem',
          "position": 2,
          "name": 'Architecture',
          "item": 'https://visionarchitecture.co.in/architecture',
        },
      ],
    },
    {
      '@type': 'Service',
      name: 'Architectural Design Services',
      serviceType: 'Architectural Design & Planning',
      provider: {
        '@type': 'ArchitecturalFirm',
        name: 'Vision Architecture',
        url: 'https://visionarchitecture.co.in',
      },
      areaServed: {
        '@type': 'State',
        name: 'Gujarat',
      },
      description: 'Comprehensive architectural design, luxury residential planning, high-rise developments, private bungalows, and contemporary façade design by Vision Architecture in Ahmedabad, Gujarat.',
    },
  ],
};

const projects = [
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Architecture/HIGH RISE RESIDENTIAL BUILDING/vision-architecture-karma-astron-high-rise-residential-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/HIGH RISE RESIDENTIAL BUILDING/vision-architecture-karma-astron-high-rise-residential-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/HIGH RISE RESIDENTIAL BUILDING/vision-architecture-karma-astron-high-rise-residential-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/HIGH RISE RESIDENTIAL BUILDING/vision-architecture-karma-astron-high-rise-residential-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/HIGH RISE RESIDENTIAL BUILDING/vision-architecture-karma-astron-high-rise-residential-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/HIGH RISE RESIDENTIAL BUILDING/vision-architecture-karma-astron-high-rise-residential-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/HIGH RISE RESIDENTIAL BUILDING/vision-architecture-karma-astron-high-rise-residential-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/HIGH RISE RESIDENTIAL BUILDING/vision-architecture-karma-astron-high-rise-residential-ahmedabad-08.webp"
    ],
    "alt": "Karma Astron – Luxury High-Rise Residential Building in Baroda | Vision Architecture",
    "title": "KARMA ASTRON – HIGH-RISE RESIDENTIAL BUILDING",
    "description": "Karma Astron is a luxury 3BHK high-rise residential development shaped with crisp lines, contemporary detailing and a refined urban identity. The project brings together efficient planning, elegant façade composition and calm residential spaces to create a sophisticated living experience.",
    "tags": [
      "Residential",
      "High-Rise",
      "Luxury 3BHK",
      "Baroda"
    ]
  },
  {
    "coverImage": "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-13.webp",
    "images": [
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-08.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-09.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-10.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-11.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-12.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR DHIREN SHAH PRIVATE RESIDENCE/vision-architecture-dhiren-shah-private-residence-ahmedabad-13.webp"
    ],
    "alt": "Mr. Dhiren Shah Private Residence – Classic Contemporary Home in Ahmedabad | Vision Architecture",
    "title": "MR. DHIREN SHAH PRIVATE RESIDENCE",
    "description": "This private residence blends classic architectural grace with the comfort of modern living. Elegant proportions, traditional façade character and fresh interior planning come together to create a home that feels timeless, composed and functionally refined.",
    "tags": [
      "Private Residence",
      "Classic Grace",
      "Modern Living",
      "Ahmedabad"
    ]
  },
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Architecture/MR RAJESH PATEL PRIVATE RESIDENCE/vision-architecture-rajesh-patel-exposed-brick-residence-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR RAJESH PATEL PRIVATE RESIDENCE/vision-architecture-rajesh-patel-exposed-brick-residence-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR RAJESH PATEL PRIVATE RESIDENCE/vision-architecture-rajesh-patel-exposed-brick-residence-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/MR RAJESH PATEL PRIVATE RESIDENCE/vision-architecture-rajesh-patel-exposed-brick-residence-ahmedabad-04.webp"
    ],
    "alt": "Mr. Rajesh Patel Private Residence – Exposed Brick Modern Architecture in Ahmedabad | Vision Architecture",
    "title": "MR. RAJESH PATEL PRIVATE RESIDENCE",
    "description": "A contemporary residence designed with exposed brick, clean volumes, glass balconies and soft landscape pockets. The façade carries a warm yet bold expression, creating a home that feels grounded, modern and naturally elegant.",
    "tags": [
      "Private Residence",
      "Glass Balconies",
      "Ahmedabad"
    ]
  },
  {
    "coverImage": "/images/Projects/PROJECTS WEBP/Architecture/NITIN THAKKAR PRIVATE RESIDENCE/vision-architecture-nitin-thakkar-modern-residence-ahmedabad-07.webp",
    "images": [
      "/images/Projects/PROJECTS WEBP/Architecture/NITIN THAKKAR PRIVATE RESIDENCE/vision-architecture-nitin-thakkar-modern-residence-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITIN THAKKAR PRIVATE RESIDENCE/vision-architecture-nitin-thakkar-modern-residence-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITIN THAKKAR PRIVATE RESIDENCE/vision-architecture-nitin-thakkar-modern-residence-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITIN THAKKAR PRIVATE RESIDENCE/vision-architecture-nitin-thakkar-modern-residence-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITIN THAKKAR PRIVATE RESIDENCE/vision-architecture-nitin-thakkar-modern-residence-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITIN THAKKAR PRIVATE RESIDENCE/vision-architecture-nitin-thakkar-modern-residence-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITIN THAKKAR PRIVATE RESIDENCE/vision-architecture-nitin-thakkar-modern-residence-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITIN THAKKAR PRIVATE RESIDENCE/vision-architecture-nitin-thakkar-modern-residence-ahmedabad-08.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITIN THAKKAR PRIVATE RESIDENCE/vision-architecture-nitin-thakkar-modern-residence-ahmedabad-09.webp"
    ],
    "alt": "Mr. Nitin Thakkar Private Residence – Contemporary Minimalist Architecture in Ahmedabad | Vision Architecture",
    "title": "MR. NITIN THAKKAR PRIVATE RESIDENCE",
    "description": "This residence brings together earthy brick textures, minimal white forms and layered balcony projections. Planned with a focus on openness, daylight and outdoor connection, the design creates a refined modern façade with a calm residential character.",
    "tags": [
      "Private Residence",
      "Earthy Textures",
      "Minimal Forms",
      "Ahmedabad"
    ]
  },
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Architecture/NITYAM BUNGLOWS/vision-architecture-nityam-bungalows-5bhk-luxury-residential-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITYAM BUNGLOWS/vision-architecture-nityam-bungalows-5bhk-luxury-residential-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITYAM BUNGLOWS/vision-architecture-nityam-bungalows-5bhk-luxury-residential-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITYAM BUNGLOWS/vision-architecture-nityam-bungalows-5bhk-luxury-residential-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/NITYAM BUNGLOWS/vision-architecture-nityam-bungalows-5bhk-luxury-residential-ahmedabad-05.webp"
    ],
    "alt": "Nityam Bungalows – 5BHK Luxury Residential Scheme in Ahmedabad | Vision Architecture",
    "title": "NITYAM BUNGALOWS – 5BHK LUXURY BUNGALOWS",
    "description": "Nityam Bungalows is a high-end 5BHK residential scheme designed with generous planning, refined architecture and premium lifestyle comfort. Each home is envisioned to offer privacy, spaciousness and a quiet sense of luxury.",
    "tags": [
      "5BHK Luxury Bungalows",
      "Residential Scheme",
      "Ahmedabad"
    ]
  },
  {
    "coverImage": "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-08.webp",
    "images": [
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-08.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-09.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-10.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-11.webp",
      "/images/Projects/PROJECTS WEBP/Architecture/SARVASV (VINAY JOSHI RESIDENCE)/vision-architecture-sarvasva-vinay-joshi-luxury-bungalow-ahmedabad-12.webp"
    ],
    "alt": "સર્વસ્વ (SARVASVA) – Luxury Bungalow Architecture in Ahmedabad | Vision Architecture",
    "title": "સર્વસ્વ (SARVASVA)",
    "description": "સર્વસ્વ, meaning one’s everything, is a luxury bungalow designed as a complete expression of personal living. Elegant architecture, minimal interiors and expansive landscaped spaces come together to create a calm, private and deeply meaningful residence.",
    "tags": [
      "Luxury Bungalow",
      "Minimal Interiors",
      "Personal Living",
      "Ahmedabad"
    ]
  }
];

export default function Architecture() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SpecialityPage
        heroTitle="Architecture"
        heroSubtitle="Creating spaces that are thoughtful, functional, and visually refined — focusing on planning, proportion, façade design, and material expression."
        heroBackground="/images/Projects/PROJECTS WEBP/Architecture/HIGH RISE RESIDENTIAL BUILDING/vision-architecture-karma-astron-high-rise-residential-ahmedabad-01.webp"
        introHeading="Purposeful Architectural Design in Ahmedabad &amp; Beyond"
        introParagraphs={[
          "Our architecture projects showcase our design expertise in creating spaces that are thoughtful, functional, and visually refined. From concept to built form, we focus on planning, proportion, façade design, material expression, and user experience to deliver architecture with purpose and character.",
          "Led by principal architects Khantil Panchal and Surbhi Panchal, Vision Architecture delivers comprehensive architectural solutions across Gujarat. Our portfolio spans high-rise residential towers, private luxury residences, contemporary bungalows, and mixed-use structures — each characterized by structural clarity, climatically responsive planning, and timeless material integrity.",
          "From high-rise residential developments to bespoke private residences and luxury bungalow schemes across Ahmedabad and Baroda, we craft environments that elevate daily life and withstand the test of time."
        ]}
        projects={projects}
        ctaHeading="Envision Your Architecture?"
        ctaText="From private residences to high-rise developments, we design structures that endure and inspire."
      />
    </>
  );
}
