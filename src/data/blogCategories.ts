export const BLOG_CATEGORIES = [
  'UI/UX Design',
  'Engineering',
  'Graphic Design',
  'AI & Automation',
  'SaaS Development',
  'SEO & Growth',
  'Web Development',
  'Mobile App Development',
  'Android Development',
  'Web Design',
  'Logo & Identity',
  'Enterprise Apps',
  'Cloud & DevOps',
  'Business Automation',
  'API & Integrations',
  'Digital Product Studio',
  'Tutorials',
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];
