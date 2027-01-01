import type { CSSProperties } from 'react';

type Props = { src: string; isPlaying: boolean; isLoading?: boolean; size?: 'large' | 'mini' };
export function SpinningDisc({ src, isPlaying, isLoading = false, size = 'large' }: Props) {
  const className = size === 'mini' ? 'h-12 w-12' : 'h-44 w-44 sm:h-[280px] sm:w-[280px]';
  const style = { '--disc-duration': size === 'mini' ? '6s' : '8s' } as CSSProperties;
  return <div aria-hidden="true" className={`${className} disc-surface relative shrink-0 overflow-hidden rounded-full border border-[rgba(198,161,91,0.22)] bg-[var(--surface)] shadow-2xl ${isPlaying ? 'disc-running' : ''} ${isLoading ? 'disc-loading' : ''}`} style={style}><img src={src} alt="" className="disc-image h-full w-full object-cover contrast-110" /><div className="pointer-events-none absolute inset-0 rounded-full opacity-20 [background:repeating-radial-gradient(circle_at_center,transparent_0_3px,rgba(255,255,255,.35)_4px_5px)]" /><div className="pointer-events-none absolute inset-0 rounded-full opacity-20 [background:conic-gradient(from_0deg,transparent,white,transparent,transparent)]" /><div className="absolute left-1/2 top-1/2 h-[18%] w-[18%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black" /></div>;
}
