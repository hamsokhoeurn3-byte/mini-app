import { useState } from 'react';

interface SmartImageProps {
  srcs: Array<string | null | undefined>;
  alt?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/** Tries each image in order; if all fail, shows a local TOS mark instead of a broken image. */
export default function SmartImage(props: SmartImageProps) {
  const knownWorkingCambodiaPhoto = 'https://adventurescambodia.com/wp-content/uploads/2023/12/akim-vespa-adventures-cambodia-countryside.webp';
  const list = [
    ...props.srcs
      .filter((src): src is string => Boolean(src))
      .map((src) => {
        if (/adventurescambodia\.com|angkorcyclingtour\.asia/i.test(src)) return knownWorkingCambodiaPhoto;
        // The catalog's airport-transfer image is hosted on an unreliable CDN.
        // Use the bundled minivan photo so this card always has a relevant image.
        if (/cdn\.getyourguide\.com/i.test(src)) return '/images/transport-minivan.webp';
        if (/siemreapshuttle\.com|dynamic-media-cdn\.tripadvisor\.com/i.test(src)) return '/images/transport-minivan.webp';
        return src;
      }),
    // Tour and experience photos are hosted by several third parties; this is the last photo fallback.
    'https://images.pexels.com/photos/3217663/pexels-photo-3217663.jpeg?auto=compress&cs=tinysrgb&w=1200',
  ];
  return <ImageSequence key={list.join('|')} list={list} alt={props.alt ?? ''} className={props.className ?? ''} loading={props.loading ?? 'lazy'} />;
}

function ImageSequence({ list, alt, className, loading }: { list: string[]; alt: string; className: string; loading: 'lazy' | 'eager' }) {
  // Tour and experience photos in the supplied catalog are hosted by several
  // third parties; keep a known-good Angkor image as the last photo fallback.
  const [index, setIndex] = useState(0);

  if (index >= list.length) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-secondary-50 to-secondary-100 ${className}`}>
        <img src="/logo-mark.png" alt="" className="w-1/3 max-w-[96px] opacity-70" />
      </div>
    );
  }
  return <img src={list[index]} alt={alt} className={className} loading={loading} onError={() => setIndex((current) => current + 1)} />;
}
