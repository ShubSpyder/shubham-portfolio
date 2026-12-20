import type { Metadata } from 'next';
import HorizontalCard from '@/components/HorizontalCard';
import { projects } from '@/data/projects';

const title = 'Projects';
const description =
  'Selected enterprise and web projects built by Shubham Shukla, including Nysa (ICICI Lombard), MStock (Mirae Asset), and Comgo.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: `${title} | Shubham Shukla`,
    description,
    url: '/projects',
  },
  twitter: {
    title: `${title} | Shubham Shukla`,
    description,
  },
};

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="text-3xl w-full font-bold mb-5">My Projects {'</>'}</h1>

      {projects.map((project, index) => (
        <div key={project.id}>
          <HorizontalCard
            title={project.title}
            img={project.image}
            desc={project.description}
            url={project.liveLink || project.githubLink || '#'}
            target="_blank"
            disclaimer={project.disclaimer}
          />
          {index < projects.length - 1 && <div className="divider my-5"></div>}
        </div>
      ))}
    </div>
  );
}
