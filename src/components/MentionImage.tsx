import { useEffect, useState } from 'react';
import { Award, GraduationCap, Users } from 'lucide-react';
import { MentionCategory } from '../data/hospitalData';

interface MentionImageProps {
  src?: string;
  alt: string;
  category: Exclude<MentionCategory, 'all'>;
  index: string;
  aspectClassName?: string;
  objectPosition?: 'center' | 'top';
  className?: string;
  eager?: boolean;
}

const FALLBACK_CONFIG: Record<
  Exclude<MentionCategory, 'all'>,
  { bg: string; iconColor: string; Icon: typeof Award }
> = {
  awards: {
    bg: 'bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200',
    iconColor: 'text-teal-clinical',
    Icon: Award,
  },
  fellowships: {
    bg: 'bg-gradient-to-br from-slate-100 via-slate-200 to-cyan-50',
    iconColor: 'text-navy',
    Icon: GraduationCap,
  },
  community: {
    bg: 'bg-gradient-to-br from-slate-100 via-slate-100 to-sky-100/70',
    iconColor: 'text-slate-600',
    Icon: Users,
  },
};

export default function MentionImage({
  src,
  alt,
  category,
  index,
  aspectClassName = 'aspect-[4/3]',
  objectPosition = 'center',
  className = '',
  eager = false,
}: MentionImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const showImage = Boolean(src) && !hasError;
  const fallback = FALLBACK_CONFIG[category];
  const FallbackIcon = fallback.Icon;

  return (
    <div
      className={`relative w-full overflow-hidden bg-slate-100 ${aspectClassName} ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03] ${
            objectPosition === 'top' ? 'object-top' : 'object-center'
          }`}
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2 ${fallback.bg}`}
          role="img"
          aria-label={alt}
        >
          <FallbackIcon
            className={`h-8 w-8 ${fallback.iconColor}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            Milestone {index}
          </span>
        </div>
      )}
    </div>
  );
}
