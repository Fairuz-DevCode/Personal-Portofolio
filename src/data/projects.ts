export interface ProjectItem {
  id: 'webgis' | 'streetwear' | 'mobile';
  meta: string;
  title: string;
  subtitle: string;
  domain: string;
  statusText: string;
  statusTone: 'emerald' | 'zinc' | 'amber';
  repoUrl: string;
  overview: string;
  highlightsTitle: string;
  highlights: string[];
  tags: string[];
}

export const projects: ProjectItem[] = [
  {
    id: 'webgis',
    meta: 'Project 01 / Spatial & Cloud Platform',
    title: 'Karhutla WebGIS Monitoring',
    subtitle: 'React, Leaflet, Python FastAPI & PostgreSQL/PostGIS',
    domain: 'webgis.fairuzirhab.my.id',
    statusText: 'Production Live',
    statusTone: 'emerald',
    repoUrl: 'https://webgis.fairuzirhab.my.id',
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
    meta: 'Project 02 / Full-Stack Commerce',
    title: 'StreetWear E-Commerce',
    subtitle: 'NestJS · React · Prisma · HTTP-Only JWT · Midtrans QRIS · Biteship',
    domain: 'streetwear.fairuzirhab.my.id',
    statusText: 'Full-Stack Platform',
    statusTone: 'zinc',
    repoUrl: 'https://github.com/Fairuz-bit',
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
    meta: 'Project 03 / Cross-Platform Mobile MVP',
    title: 'Aplikasi Mobile (Pre-APK)',
    subtitle: 'Flutter & React Native Expo + Laravel API',
    domain: 'github.com/Fairuz-bit',
    statusText: 'In Development · Pre-APK Build',
    statusTone: 'amber',
    repoUrl: 'https://github.com/Fairuz-bit',
    overview:
      'Cross-platform mobile application prototype and REST API integration currently in active development using Flutter & React Native (Expo) backed by a Laravel API. Core reservation & mobile commerce flows are wired and verified, while the signed Android APK release build is pending final compilation.',
    highlightsTitle: 'Development Milestone Tracker',
    highlights: [
      'Completed: Interactive mobile UI screens, navigation flows, and local state management in Flutter & Expo.',
      'Completed: Backend REST API endpoints in Laravel with token authentication and real-time slot/order sync.',
      'Pending Milestone: Final QA pass and signed Android APK compilation / release packaging.',
    ],
    tags: [
      'Flutter',
      'React Native',
      'Expo',
      'Laravel REST API',
      'TypeScript',
      'Pre-APK Build',
    ],
  },
];
