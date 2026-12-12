export interface ProjectItem {
  id: 'webgis' | 'streetwear' | 'mobile';
  meta: string;
  title: string;
  subtitle: string;
  domain: string;
  statusText: string;
  statusTone: 'emerald' | 'zinc' | 'amber';
  repoUrl: string;
  liveUrl?: string;
  githubUrl: string;
  overview: string;
  highlightsTitle: string;
  highlights: string[];
  tags: string[];
}

export const projects: ProjectItem[] = [
  {
    id: 'webgis',
    meta: 'Project 03 / Spatial & Cloud Platform',
    title: 'Karhutla WebGIS Monitoring',
    subtitle: 'React, Leaflet, Python FastAPI & PostgreSQL/PostGIS',
    domain: 'webgis.fairuzirhab.my.id',
    statusText: 'Production Live',
    statusTone: 'emerald',
    repoUrl: 'https://github.com/Fairuz-DevCode/FIRMS-WEBGIS',
    liveUrl: 'https://webgis.fairuzirhab.my.id',
    githubUrl: 'https://github.com/Fairuz-DevCode/FIRMS-WEBGIS',
    overview:
      'Interactive peatland fire hotspot monitoring and environmental factor analysis GIS deployed at webgis.fairuzirhab.my.id. Aggregates NASA FIRMS satellite thermal anomalies and ERA5 climate reanalysis data for real-time spatial decision-making.',
    highlightsTitle: 'Architecture Highlights',
    highlights: [
      'Built PostGIS spatial indexing (GIST) in PostgreSQL for sub-second bounding-box and administrative polygon queries.',
      'Engineered asynchronous Python FastAPI endpoints serving GeoJSON layers to an interactive React + Leaflet map.',
      'Containerized multi-service deployment with Docker behind Nginx SSL reverse proxy on AWS EC2.',
    ],
    tags: [
      'React',
      'Leaflet',
      'Python FastAPI',
      'PostgreSQL / PostGIS',
      'Docker',
      'NASA FIRMS',
      'ERA5',
      'AWS EC2',
    ],
  },
  {
    id: 'streetwear',
    meta: 'Project 01 / Full-Stack Commerce',
    title: 'StreetWear E-Commerce',
    subtitle: 'NestJS · React · Prisma · HTTP-Only JWT · Midtrans QRIS · Biteship',
    domain: 'streetwear.fairuzirhab.my.id',
    statusText: 'Full-Stack Platform',
    statusTone: 'zinc',
    repoUrl: 'https://github.com/Fairuz-DevCode/NEXA',
    liveUrl: 'https://streetwear.fairuzirhab.my.id',
    githubUrl: 'https://github.com/Fairuz-DevCode/NEXA',
    overview:
      'End-to-end footwear commerce architecture built with NestJS, React, TypeScript, and Prisma ORM. Features secure HTTP-Only JWT cookie rotation, webhook-verified Midtrans QRIS payments, and automated Biteship courier logistics.',
    highlightsTitle: 'Architecture Highlights',
    highlights: [
      'Implemented strict HTTP-Only refresh/access JWT authentication eliminating client-side XSS token exposure.',
      'Built idempotent Midtrans QRIS payment webhook reconciliation and live Biteship courier rate calculation.',
      'Managed relational product variants, inventory locks, and order lifecycles using Prisma ORM & PostgreSQL.',
    ],
    tags: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'NestJS',
      'Prisma ORM',
      'PostgreSQL',
      'JWT HTTP-Only',
      'Midtrans QRIS',
      'Biteship',
    ],
  },
  {
    id: 'mobile',
    meta: 'Project 02 / Mobile Reservation App',
    title: 'Restaurant Booking App',
    subtitle: 'React Native · Laravel REST API · Real-Time Table Reservation',
    domain: 'github.com/Fairuz-DevCode',
    statusText: 'In Development',
    statusTone: 'amber',
    repoUrl: 'https://github.com/Fairuz-DevCode',
    liveUrl: '',
    githubUrl: 'https://github.com/Fairuz-DevCode',
    overview:
      'Mobile restaurant table booking application built with React Native and backed by a Laravel REST API. Enables guests to browse dining venues, check real-time table availability, pre-order menu items, and confirm reservations with instant QR check-in passes.',
    highlightsTitle: 'Core Features',
    highlights: [
      'Real-time table availability and time-slot booking with instant reservation confirmation.',
      'Interactive restaurant discovery, digital menu browsing, and optional pre-order checkout.',
      'Automated QR code booking pass for seamless front-desk check-in synced with Laravel API.',
    ],
    tags: [
      'React Native',
      'TypeScript',
      'Laravel API',
      'PostgreSQL',
      'QR Check-In',
    ],
  },
];
