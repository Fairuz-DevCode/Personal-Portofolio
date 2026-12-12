export interface SocialLink {
  label: string;
  href: string;
}

export const profile = {
  brandName: 'FAIRUZ IRHAB',
  heroLine1: 'HEY, I’M FAIRUZ',
  heroLine2: 'IRHAB',
  roleTitle: 'Full-Stack Developer & UI/UX Designer',
  metaDescription:
    'Portfolio of Fairuz Irhab — Full-Stack Developer & UI/UX Designer building scalable web systems, spatial platforms, and cross-platform mobile apps.',
  // Ganti path ini dengan foto profil Anda di folder public/images/
  portraitUrl: '/images/portrait-placeholder.svg',
  portraitAlt: 'Fairuz Irhab — Full-Stack Developer',
  location: {
    city: 'Gresik & Surabaya,',
    country: 'East Java, Indonesia',
    short: 'Gresik & Surabaya, ID',
  },
  contact: {
    email: 'fairuzirhab.dev@gmail.com',
    website: 'fairuzirhab.my.id',
    websiteUrl: 'https://fairuzirhab.my.id',
    githubUrl: 'https://github.com/Fairuz-DevCode',
    githubHandle: '@Fairuz-DevCode',
    availability: 'Open for Freelance & Internship',
  },
  footerBio:
    'Building resilient full-stack web systems, spatial platforms, and cross-platform mobile experiences from East Java, Indonesia.',
  copyright: '© 2026 Fairuz Irhab. All Rights Reserved',
  socials: [
    { label: 'GH.', href: 'https://github.com/Fairuz-DevCode' },
    { label: 'LI.', href: 'https://www.linkedin.com/in/fairuz-irhab-857859453/' },
    { label: 'IG.', href: 'https://instagram.com' },
    { label: 'WEB.', href: 'https://fairuzirhab.my.id' },
  ] as SocialLink[],
  aboutParagraphs: [
    [
      { text: 'As a ', muted: false },
      { text: 'full-stack developer', muted: true },
      { text: ' and software engineer I build scalable web and mobile applications that connect users with ', muted: false },
      { text: 'reliable systems', muted: true },
      { text: ' and drive ', muted: false },
      { text: 'real impact.', muted: true },
    ],
    [
      { text: 'Projects can be built end-to-end from ', muted: false },
      { text: 'database architecture', muted: true },
      { text: ' to clean interfaces for startups and ', muted: false },
      { text: 'growing businesses.', muted: true },
    ],
  ],
  servicesIntro: [
    { text: 'Everything starts with thorough ', muted: false },
    { text: 'research', muted: true },
    { text: ' and system architecture. Then I build from scratch, ', muted: false },
    { text: 'designing,', muted: true },
    { text: ' coding and ', muted: false },
    { text: 'developing,', muted: true },
    { text: ' what users need.', muted: false },
  ],
};
