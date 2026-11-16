import type { Metadata } from 'next';
import SpecialityPage from '@/components/pages/SpecialityPage';

export const metadata: Metadata = {
  title: 'Interior Design | Vision Architecture | Ahmedabad, Gujarat',
  description: 'Bespoke interior design projects by Vision Architecture in Ahmedabad — luxury private residences, penthouses, and corporate workspaces.',
  alternates: {
    canonical: '/interior-design',
  },
  openGraph: {
    title: 'Interior Design | Vision Architecture | Ahmedabad, Gujarat',
    description: 'Bespoke interior design projects by Vision Architecture in Ahmedabad — luxury private residences, penthouses, and corporate workspaces.',
    url: 'https://visionarchitecture.co.in/interior-design',
    siteName: 'Vision Architecture',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-09.webp',
        width: 1200,
        height: 675,
        alt: 'Interior Design Portfolio by Vision Architecture in Ahmedabad',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interior Design | Vision Architecture | Ahmedabad, Gujarat',
    description: 'Bespoke interior design projects by Vision Architecture in Ahmedabad — luxury private residences, penthouses, and corporate workspaces.',
    images: ['/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-09.webp'],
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
          name: 'Interior Design',
          item: 'https://visionarchitecture.co.in/interior-design',
        },
      ],
    },
    {
      '@type': 'Service',
      name: 'Interior Design & Architecture Services',
      serviceType: 'Bespoke Luxury Interior Design',
      provider: {
        '@type': 'ArchitecturalFirm',
        name: 'Vision Architecture',
        url: 'https://visionarchitecture.co.in',
      },
      areaServed: {
        '@type': 'City',
        name: 'Ahmedabad',
      },
      description: 'Bespoke luxury interior design, residential penthouses, bungalows, and corporate offices by Vision Architecture in Ahmedabad, Gujarat.',
    },
  ],
};

const projects = [
  {
    "coverImage": "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-09.webp",
    "images": [
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-17.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-08.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-09.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-10.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-11.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-12.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-13.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-14.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-15.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-16.webp"
    ],
    "alt": "MR. DIPESH JHAVERI PRIVATE RESIDENCE",
    "title": "MR. DIPESH JHAVERI PRIVATE RESIDENCE",
    "description": "A luxury interior design project centred around a grand double-height living space, crafted details and a creatively layered design language. Rich materials, sculpted lighting and thoughtful spatial composition create a home that feels dramatic, elegant and personal.",
    "tags": [
      "Luxury Residence",
      "Double-Height Living",
      "Rich Materials",
      "Jamnagar"
    ]
  },
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Interior Design/MR GAURANG PATEL PRIVATE RESIDENCE/vision-architecture-gaurang-patel-4bhk-interior-design-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR GAURANG PATEL PRIVATE RESIDENCE/vision-architecture-gaurang-patel-4bhk-interior-design-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR GAURANG PATEL PRIVATE RESIDENCE/vision-architecture-gaurang-patel-4bhk-interior-design-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR GAURANG PATEL PRIVATE RESIDENCE/vision-architecture-gaurang-patel-4bhk-interior-design-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR GAURANG PATEL PRIVATE RESIDENCE/vision-architecture-gaurang-patel-4bhk-interior-design-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR GAURANG PATEL PRIVATE RESIDENCE/vision-architecture-gaurang-patel-4bhk-interior-design-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR GAURANG PATEL PRIVATE RESIDENCE/vision-architecture-gaurang-patel-4bhk-interior-design-ahmedabad-07.webp"
    ],
    "alt": "MR. GAURANG PATEL PRIVATE RESIDENCE",
    "title": "MR. GAURANG PATEL PRIVATE RESIDENCE",
    "description": "A cozy 4BHK residence designed with soft pastel tones, warm textures and subtle detailing. The interiors create a soothing visual experience, balancing comfort, elegance and a deeply welcoming atmosphere for everyday living.",
    "tags": [
      "4BHK Residence",
      "Pastel Tones",
      "Warm Textures",
      "Ahmedabad"
    ]
  },
  {
    "coverImage": "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-12.webp",
    "images": [
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-08.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-09.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-10.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-11.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR LINAY PATEL PRIVATE RESIDENCE/vision-architecture-linay-patel-house-of-warmth-interiors-ahmedabad-12.webp"
    ],
    "alt": "MR. LINAY PATEL PRIVATE RESIDENCE",
    "title": "MR. LINAY PATEL PRIVATE RESIDENCE",
    "description": "House of Warmth is a contemporary residence defined by natural textures, soft tones and understated elegance. Wood, exposed brick, neutral fabrics and subtle stone finishes form a refined palette that feels calm, intimate and inviting.",
    "tags": [
      "House of Warmth",
      "Natural Textures",
      "Wood & Brick",
      "Ahmedabad"
    ]
  },
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Interior Design/MR VIJAY PANCHAL PRIVATE RESIDENCE/vision-architecture-vijay-panchal-5bhk-penthouse-interiors-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR VIJAY PANCHAL PRIVATE RESIDENCE/vision-architecture-vijay-panchal-5bhk-penthouse-interiors-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR VIJAY PANCHAL PRIVATE RESIDENCE/vision-architecture-vijay-panchal-5bhk-penthouse-interiors-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR VIJAY PANCHAL PRIVATE RESIDENCE/vision-architecture-vijay-panchal-5bhk-penthouse-interiors-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/MR VIJAY PANCHAL PRIVATE RESIDENCE/vision-architecture-vijay-panchal-5bhk-penthouse-interiors-ahmedabad-05.webp"
    ],
    "alt": "MR. VIJAY PANCHAL PRIVATE RESIDENCE",
    "title": "MR. VIJAY PANCHAL PRIVATE RESIDENCE",
    "description": "A finely crafted 5BHK luxury penthouse designed with warm tones, rich textures and refined material detailing. The interiors celebrate spacious living, premium finishes and a sophisticated atmosphere created for elevated urban comfort.",
    "tags": [
      "5BHK Penthouse",
      "Urban Comfort",
      "Premium Finishes",
      "Ahmedabad"
    ]
  },
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-05.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-06.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-07.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-08.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-09.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-10.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-11.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-12.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/SARK EPC PVT LTD/vision-architecture-sark-epc-corporate-office-interiors-ahmedabad-13.webp"
    ],
    "alt": "SARK EPC PVT. LTD. CORPORATE OFFICE",
    "title": "SARK EPC PVT. LTD. CORPORATE OFFICE",
    "description": "A modern corporate office designed for SARK EPC Pvt. Ltd. focusing on functional zoning, sleek glass partitions, ergonomic workspaces and a commanding corporate aesthetic.",
    "tags": [
      "5000 Sq. Feet Corporate Office",
      "Commercial Interior",
      "Modern Workplace",
      "Ahmedabad"
    ]
  },
  {
    "images": [
      "/images/Projects/PROJECTS WEBP/Interior Design/VISION OFFICE/vision-architecture-studio-office-interior-design-ahmedabad-01.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/VISION OFFICE/vision-architecture-studio-office-interior-design-ahmedabad-02.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/VISION OFFICE/vision-architecture-studio-office-interior-design-ahmedabad-03.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/VISION OFFICE/vision-architecture-studio-office-interior-design-ahmedabad-04.webp",
      "/images/Projects/PROJECTS WEBP/Interior Design/VISION OFFICE/vision-architecture-studio-office-interior-design-ahmedabad-05.webp"
    ],
    "alt": "VISION ARCHITECTURE STUDIO OFFICE",
    "title": "VISION ARCHITECTURE STUDIO OFFICE",
    "description": "Our own creative sanctuary — designed with exposed materials, custom timber detailing, collaborative design bays and an inspiring architectural atmosphere.",
    "tags": [
      "Studio Office",
      "Creative Workspace",
      "Design Sanctuary",
      "Ahmedabad"
    ]
  }
];

export default function InteriorDesign() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SpecialityPage
        heroTitle="Interior Design"
        heroSubtitle="Transforming spaces through curated palettes, refined detailing, and bespoke craftsmanship — balancing form, function, and emotion."
        heroBackground="/images/Projects/PROJECTS WEBP/Interior Design/MR DIPESH JHAVERI PRIVATE RESIDENCE/vision-architecture-dipesh-jhaveri-double-height-luxury-residence-ahmedabad-17.webp"
        introHeading="Elevated Interior Architecture"
        introParagraphs={[
          "Our interior design approach combines spatial flow, material warmth, and lighting design to create environments that feel luxury, personal, and enduring.",
          "From expansive penthouses and bespoke family residences to high-end commercial headquarters across Ahmedabad, we design interiors that harmonize elegance with practical living."
        ]}
        projects={projects}
        ctaHeading="Envision Your Interior Sanctuary?"
        ctaText="From private residences to corporate headquarters, we design interiors that inspire every day."
      />
    </>
  );
}
