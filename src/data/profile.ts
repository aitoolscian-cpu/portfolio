/**
 * Identity, contact and positioning copy.
 * Edit here to change the hero, the location line, or any contact detail.
 */

export const SITE_URL = 'https://cianodonovan.vercel.app';

export const profile = {
  name: "Cian O'Donovan",
  role: 'Product & Delivery Leader',
  // The hero headline. Holds both lanes in one sentence.
  headline:
    "Product & delivery leader. 8+ years shipping enterprise platforms — and a shelf of self-built sports, AI and game projects to prove I don't just manage software.",
  locationLine: [
    'Irish & Canadian citizen',
    'Buenos Aires & Vancouver, BC',
    'EU + Canadian work rights',
    'Remote, NA/EU hours',
  ],
  availability: 'Open to full-time and contract · Remote · NA & EU hours',
  // Email is assembled client-side to blunt naive scrapers.
  emailUser: 'cianodonovan92',
  emailDomain: 'gmail.com',
  linkedin: 'https://www.linkedin.com/in/cianodonovan1',
  github: 'https://github.com/aitoolscian-cpu',
  education: 'BSc, Business Information Systems — Cork Institute of Technology, Ireland',
  certifications: [
    'Certified ScrumMaster',
    'Salesforce Administrator',
    'Salesforce AI Specialist',
    'Salesforce AI Associate',
    'Nonprofit Cloud Consultant',
  ],
} as const;

export const getEmail = () => `${profile.emailUser}@${profile.emailDomain}`;
