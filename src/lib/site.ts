export const SITE_NAME = 'Shubham Shukla';
export const SITE_TITLE = 'Shubham Shukla - Software Engineer';
export const SITE_DESCRIPTION =
  'Portfolio of Shubham Shukla, a Software Engineer in Mumbai with 6+ years of experience building scalable web applications using Angular, React, TypeScript, and Node.js.';

const resolveSiteUrl = () => {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'http://localhost:3000';
};

export const SITE_URL = resolveSiteUrl();

export const SOCIAL_PROFILES = {
  github: 'https://github.com/ShubSpyder',
  linkedin: 'https://www.linkedin.com/in/shubham-shukla-719303201/',
};
