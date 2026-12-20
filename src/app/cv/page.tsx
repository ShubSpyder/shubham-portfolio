import type { Metadata } from 'next';
import CVHeader from '@/components/cv/CVHeader';
import Overview from '@/components/cv/Overview';
import Education from '@/components/cv/Education';
import Experience from '@/components/cv/Experience';
import TechnicalSkills from '@/components/cv/TechnicalSkills';
import CVProjects from '@/components/cv/CVProjects';

const title = 'CV';
const description =
  'Curriculum Vitae of Shubham Shukla — work experience, technical skills, education, and key projects across fintech, insurance, and e-commerce.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/cv',
  },
  openGraph: {
    title: `${title} | Shubham Shukla`,
    description,
    url: '/cv',
  },
  twitter: {
    title: `${title} | Shubham Shukla`,
    description,
  },
};

export default function CVPage() {
  return (
    <div className="max-w-4xl">
      <CVHeader />
      <Overview />
      <Education />
      <Experience />
      <TechnicalSkills />
      <CVProjects />
    </div>
  );
}
