export interface ServiceItem {
  number: string;
  category: string;
  title: string;
  skills: string[];
  visualType: 'uiux' | 'web' | 'mobile';
  align: 'left' | 'right';
  tiltClass: string;
}

export const services: ServiceItem[] = [
  {
    number: '01',
    category: 'UI / UX DESIGN',
    title: 'UI/UX Design',
    skills: [
      'Figma',
      'Figcraft MCP',
      'Wireframing',
      'Prototyping',
      'Tailwind Design Tokens',
    ],
    visualType: 'uiux',
    align: 'left',
    tiltClass: '-rotate-[11deg]',
  },
  {
    number: '02',
    category: 'WEB DEVELOPMENT',
    title: 'Web Development',
    skills: [
      'React & TypeScript',
      'Next.js',
      'Node.js / NestJS',
      'PHP Laravel',
      'Python FastAPI',
      'PostgreSQL / PostGIS',
      'Docker & AWS EC2',
    ],
    visualType: 'web',
    align: 'right',
    tiltClass: 'rotate-[10deg]',
  },
  {
    number: '03',
    category: 'MOBILE DEVELOPMENT',
    title: 'Mobile Development',
    skills: [
      'Flutter',
      'React Native',
      'Expo',
      'TypeScript',
      'REST API Integration',
      'State Management',
    ],
    visualType: 'mobile',
    align: 'left',
    tiltClass: '-rotate-[10deg]',
  },
];
