import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';

interface HorizontalCardProps {
  title: string;
  img: StaticImageData | string;
  desc: string;
  url: string;
  badge?: string;
  target?: string;
  disclaimer?: string;
}

const HorizontalCard = ({
  title,
  img,
  desc,
  url,
  badge,
  target,
  disclaimer,
}: HorizontalCardProps) => {
  const isExternal =
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('mailto:') ||
    url.startsWith('tel:') ||
    url === '#';

  const content = (
    <div className="hero-content flex-col md:flex-row">
      {img && (
        <Image
          src={img}
          alt={title}
          className="max-w-full md:max-w-[13rem] h-auto rounded-lg shadow"
        />
      )}
      <div className="grow w-full">
        <h2 className="text-xl font-bold">
          {title}
          {badge && <div className="badge badge-secondary ml-2">{badge}</div>}
        </h2>
        <p className="py-1 text-1xl">{desc}</p>
        {disclaimer && (
          <p className="text-xs text-gray-400 italic mt-2">{disclaimer}</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="rounded-lg bg-base-100 hover:shadow-xl transition-all mb-10 ease-in-out hover:scale-[102%]">
      {isExternal ? (
        <a
          href={url}
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        >
          {content}
        </a>
      ) : (
        <Link href={url} target={target}>
          {content}
        </Link>
      )}
    </div>
  );
};

export default HorizontalCard;
