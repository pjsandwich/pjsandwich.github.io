export type ExperienceItem = {
  company: string;
  title: string;
  period: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  tags: string[];
  current?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    company: 'Huml Health',
    title: 'Senior Software Engineer',
    period: 'Nov 2025 — Present',
    start: '2025-11',
    end: 'Present',
    current: true,
    summary:
      'Own end-to-end full-stack, mobile, and infrastructure engineering across a TypeScript Turborepo monorepo powering clinician dashboards, microservices, and patient health devices.',
    highlights: [
      'Architected clinical lifecycle-review workflows and Kipu EMR reconciliation with PostgreSQL advisory locks, facility-admin authorization, and audit logging.',
      'Engineered a dry-run/apply production data-repair CLI for duplicate patient-chart reconciliation, with transactional locking, biometric sample deduplication, and PHI-safe logging.',
      'Built a HIPAA-conscious mobile Face ID app lock, led an MVVM migration across web and mobile, upgraded Expo SDK 54, and integrated Galaxy Watch device workflows.',
    ],
    tags: ['TypeScript', 'Turborepo', 'PostgreSQL', 'Expo', 'Kotlin', 'Terraform', 'Kubernetes', 'Datadog'],
  },
  {
    company: 'UnitedHealth Group',
    title: 'Software Engineer, Mobile Platform Team',
    period: 'Dec 2022 — Nov 2025',
    start: '2022-12',
    end: '2025-11',
    summary:
      'Co-designed UnitedHealthcare’s RxJS event-driven federated architecture for the React Native app so 10+ independent feature teams could ship from separate repositories.',
    highlights: [
      'Moved into platform governance and developer-experience leadership, owning cross-repo architecture guardrails, engineering documentation, and system-level troubleshooting.',
      'Owned the entire Google Wallet implementation end-to-end from product handoff through production rollout, and built Apple Wallet and device biometrics alongside HSID Login and UCard ID serving millions of primary and dependent members.',
      'Owned mobile CI/CD pipelines and led the migration from GitHub Actions to Bitrise.',
    ],
    tags: ['React Native', 'RxJS', 'iOS', 'Android', 'Bitrise', 'GitHub Actions'],
  },
  {
    company: 'Psily',
    title: 'Full Stack Engineer & Founder',
    period: 'Jan 2021 — Feb 2025',
    start: '2021-01',
    end: '2025-02',
    summary:
      'Architected and scaled a 0→1 React Native/Expo wellness and supplement-tracking app with HealthKit, Google Fit, Apple Sign-In, custom reminders, and EAS release pipelines.',
    highlights: [
      'Built an AWS serverless backend with Amplify, AppSync GraphQL, Lambda, DynamoDB, and Cognito, including stream anonymization pipelines and custom batch resolvers.',
      'Added OpenAI-powered check-in sentiment and topic reporting on anonymized data.',
      'Shipped a Next.js research portal with real-time anonymized data delivery and Stripe-billed subscriptions, plus partner and marketing web properties.',
    ],
    tags: ['Expo', 'React Native', 'AWS', 'GraphQL', 'Next.js', 'Stripe', 'OpenAI'],
  },
  {
    company: 'Your Perfect Dose',
    title: 'Full Stack Engineer',
    period: 'Dec 2019 — Dec 2022',
    start: '2019-12',
    end: '2022-12',
    summary:
      'Hired as the first engineer to build the React Native mobile app, web platform, and serverless AWS backend from design specs through launch.',
    highlights: [
      'Designed a machine-learning dosage-protocol backend and analytics dashboard to support personalized guidance and customer data workflows.',
    ],
    tags: ['React Native', 'AWS Lambda', 'DynamoDB', 'AppSync', 'Machine Learning'],
  },
];

export const education = [
  {
    school: 'Syracuse University, School of Information Studies',
    credential: 'M.S. in Applied Data Science',
    period: 'May 2021',
    notes: "Chancellor's Award, John R. Weitzel Award",
  },
  {
    school: 'SUNY Oswego',
    credential: 'B.S. in Business Administration & Economics',
    period: 'May 2018',
    notes: "Cum Laude, Dean's List",
  },
] as const;
