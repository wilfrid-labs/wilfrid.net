export const site = {
  name: 'wilfrid.net',
  fullName: 'Wilfrid Girard',
  jobTitle: 'Software Engineer',
  url: 'https://wilfrid.net/',
  title: 'Wilfrid Girard - Software Engineer in Real-Time Graphics and GPU Systems',
  description: 'Wilfrid Girard is a software engineer with 20+ years of experience, including 15+ in real-time graphics and GPU systems. Open to senior, principal, and technical leadership roles.',
  portrait: '/wilfrid-girard.webp',
  githubOrganization: 'https://github.com/wilfrid-labs',
};

export const profiles = {
  linkedin: 'https://www.linkedin.com/in/wilfrid/',
  github: 'https://github.com/wilfrid-tech',
  cgDevX: 'https://x.com/_cg_dev',
  cgDevMastodon: 'https://mastodon.gamedev.place/@_cg_dev',
  stackExchange: 'https://computergraphics.stackexchange.com/users/110/wip',
  area51: 'https://area51.stackexchange.com/users/78014/wil?tab=activity',
};

export const projects = [
  {
    name: 'RgbToSpectrum',
    year: '2014',
    profile: 'wip-',
    profileUrl: 'https://github.com/wip-',
    category: 'Color & light',
    description: 'A C# tool for visualizing Brian Smits’ RGB-to-spectrum algorithm, with spectral power distribution filtering.',
    tags: ['C#', 'Color science'],
    url: 'https://github.com/wip-/RgbToSpectrum',
    visual: 'spectrum',
  },
  {
    name: 'MSAA sample patterns',
    year: '2020',
    profile: 'Wilfrid-Unity',
    profileUrl: 'https://github.com/Wilfrid-Unity',
    category: 'Real-time rendering',
    description: 'A Unity project implementing an MSAA sample pattern detector. A closer look at how pixels are sampled.',
    tags: ['Unity', 'Anti-aliasing'],
    url: 'https://github.com/Wilfrid-Unity/unity-msaa-pattern',
    visual: 'samples',
  },
] as const;
