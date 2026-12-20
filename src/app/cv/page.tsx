import type { Metadata } from 'next';
import CVHeader from '@/components/cv/CVHeader';
import Overview from '@/components/cv/Overview';
import Education from '@/components/cv/Education';
import Experience from '@/components/cv/Experience';
import TechnicalSkills from '@/components/cv/TechnicalSkills';
import CVProjects from '@/components/cv/CVProjects';

export const metadata: Metadata = {
  title: 'CV',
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
