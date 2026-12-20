import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import profilePhoto from '@/assets/images/profile-photo.jpg';
import { SITE_DESCRIPTION, SITE_TITLE } from '@/lib/site';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
  },
};

export default function HomePage() {
  return (
    <div>
      <div className="pb-12 mt-5">
        <div className="hero-content flex-col md:flex-row-reverse">
          <Image
            src={profilePhoto}
            alt="Shubham Shukla"
            preload
            fetchPriority="high"
            className="max-w-sm rounded-lg shadow-2xl w-40 md:w-60 h-auto"
          />
          <div>
            <div className="text-xl py-1">Hi there 👋</div>
            <h1 className="text-5xl font-bold">I&apos;m Shubham Shukla</h1>
            <h2 className="text-3xl py-3 font-bold">Software Engineer</h2>
            <div className="py-2">
              <p className="text-lg">
                I am a passionate developer with over 6 years of experience building enterprise web applications using Angular, React, and Express.js. With a solid foundation in TypeScript, MongoDB, and Git, I specialize in designing scalable software and collaborating with cross-functional teams to deliver high-quality code. I hold a B.Sc. in IT and a proven track record of building maintainable, user-focused solutions.
              </p>
            </div>
            <div className="mt-8">
              <Link href="/contact" className="btn btn-outline ml-5">
                Let&apos;s connect!
              </Link>
              <Link href="/projects" className="btn btn-outline ml-5">
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
