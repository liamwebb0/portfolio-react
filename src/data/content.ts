export type Project = {
  title: string;
  meta: string;
  href?: string;
  logo?: string;
  logoTransparent?: boolean;
  description: string;
};

export const experience: Project[] = [
  {
    title: 'Schneider Electric',
    meta: 'July - August 2026',
    description:
      'Industrial automation and software development within the EcoStruxure Automation Expert environment. Developed automated tests for SAFE blocks to detect and handle errors in Soft dPAC devices.',
    logo: '/schneiderlogo.svg',
  },
  {
    title: 'NXP Semiconductors',
    meta: 'December 2022',
    description:
      'Observation internship within the HW and SW R&D teams at NXP Semiconductors. Discovered semiconductor R&D activities, observed engineers working on electronic components, and gained insight into the technological development cycle and teamwork in an international engineering environment.',
    logo: '/NXP-Logo.svg',
  },
];

export const education: Project[] = [
  {
    title: 'Polytech Nice-Sophia',
    meta: '2025 - Present',
    logo: '/polytechlogo.webp',
    description:
      "PEIP 2 – Parcours des Écoles d'Ingénieurs (integrated preparatory cycle for engineering schools).",
  },
  {
    title: 'Lycée International de Valbonne (CIV)',
    meta: '2022 - 2025',
    logo: '/civlogo.jpeg',
    description:
      'Baccalauréat Français International, American section, with honours (mention bien). Specialities: Mathematics, Physics-Chemistry, and Digital & Computer Science (NSI). Expert mathematics option. German LV2, B1 level (DSD 1).',
  },
];

export const certifications: Project[] = [
  {
    title: 'Fortinet NSE 1',
    meta: 'December 2026',
    logo: '/fortinetlogo.png',
    logoTransparent: true,
    description:
      'Fortinet Network Security Expert (NSE) 1 certification covering the fundamentals of network security, common cybersecurity threats, and the Fortinet Security Fabric.',
  },
  {
    title: 'Fortinet NSE 2',
    meta: 'December 2026',
    logo: '/fortinetlogo.png',
    logoTransparent: true,
    description:
      'Fortinet Network Security Expert (NSE) 2 certification covering the evolution of cybersecurity, common security threats, and the Fortinet security solutions used to address them.',
  },
];

export const projects: Project[] = [
  {
    title: 'Homelab',
    meta: 'August 2026 - Present',
    description:
      'Self-hosted homelab focused on networking, virtualization, and cybersecurity. Set up and maintain servers, VMs, containers, and network infrastructure using Proxmox and OPNsense, experimenting with firewalls, routing, VLANs, VPNs, network segmentation, and access control.',
  },
  {
    title: 'Whytoff Game',
    meta: 'January 2025',
    href: 'https://github.com/liamwebb0/Whytoff_game',
    logo: '/python-logo.svg',
    description:
      'Implementation of the Wythoff game in Python with a graphical interface using Turtle. Developed three different game versions, implementing the game logic, user interactions, and graphical elements.',
  },
];

export const socials = [
  { label: 'GitHub', href: 'https://github.com/liamwebb0' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/liam-thomas-webb',
  },
];

export const email = 'liam.wweebb@gmail.com';
