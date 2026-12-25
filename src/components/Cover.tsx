import { asset } from '../site';

interface CoverProps { image?: string; alt: string; crop?: string; title: string; lazy?: boolean }

/** A book or character's picture, or a stand-in showing the title until there is one. */
export function Cover({ image, alt, crop = 'center', title, lazy }: CoverProps) {
  return image
    ? <img className="cover" src={asset(image)} alt={alt} loading={lazy ? 'lazy' : undefined} style={{ objectPosition: `center ${crop}` }} />
    : <div className="cover no-cover" aria-hidden="true"><b>{title}</b>Cover coming soon</div>;
}
