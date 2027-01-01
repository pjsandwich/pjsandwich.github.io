import { withBase } from '../lib/paths';

export const site = {
  name: 'Patrick Prioletti',
  role: 'Senior Software Engineer',
  positioning:
    'Full-stack, mobile, and AI engineer building clinical systems, federated mobile platforms, and 0→1 products.',
  email: 'patrickjprioletti@gmail.com',
  github: 'https://github.com/pjsandwich',
  linkedin: 'https://www.linkedin.com/in/patrick-prioletti-502748141/',
  resumePath: withBase('/Patrick_Prioletti_Resume.pdf'),
  homePath: withBase('/'),
  description:
    'Patrick Prioletti is a senior software engineer building clinical systems, federated mobile platforms, and 0→1 products across full-stack, mobile, and AI.',
} as const;

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects & Research' },
] as const;
