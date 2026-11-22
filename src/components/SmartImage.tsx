import { useEffect, useState } from 'react';

interface SmartImageProps {
  srcs: Array<string | null | undefined>;
  alt?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/** Tries each image in order; if all fail, shows the TOS logo instead of a blank box. */
export default function SmartImage({ srcs, alt = '', className = '', loading = 'lazy' }: SmartImageProps) {
  const list = srcs.filter((s): s is string => Boolean(s));
  const key = list.join('|');
  const [index, setIndex] = useState(0);

  useEffect(() => setIndex(0), [key]);

  if (index >= list.length) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-secondary-50 to-secondary-100 ${className}`}>
        <img src="/logo-mark.png" alt="" className="w-1/3 max-w-[96px] opacity-70" />
      </div>
    );
  }
  return <img src={list[index]} alt={alt} className={className} loading={loading} onError={() => setIndex((i) => i + 1)} />;
}
