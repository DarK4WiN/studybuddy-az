import { useState } from 'react';

interface AvatarProps {
  name: string;
  initials: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  dark?: boolean;
}

const sizeMap = {
  sm: 'w-9 h-9 text-xs rounded-lg',
  md: 'w-12 h-12 text-sm rounded-xl',
  lg: 'w-14 h-14 text-base rounded-xl',
  xl: 'w-20 h-20 text-xl rounded-2xl',
};

export function Avatar({ name, initials, src, size = 'md', dark = false }: AvatarProps) {
  const [imgError, setImgError] = useState(false);

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${sizeMap[size]} object-cover shrink-0 border ${
          dark ? 'border-white/15 bg-slate-800' : 'border-slate-200 bg-slate-100'
        }`}
      />
    );
  }

  return (
    <div
      aria-label={name}
      className={`${sizeMap[size]} flex items-center justify-center font-semibold tracking-tight shrink-0 ${
        dark
          ? 'bg-slate-800 text-white border border-white/10'
          : 'bg-slate-900 text-white'
      }`}
    >
      {initials}
    </div>
  );
}
