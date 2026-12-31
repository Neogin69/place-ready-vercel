import { useEffect, useState } from 'react';
import { Pencil } from 'lucide-react';
import { getMascotById, loadUserMascotId } from '../lib/mascots';

export const MASCOT_CHANGE_EVENT = 'placeready-mascot-changed';

export function dispatchMascotChange(uid: string, mascotId: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(MASCOT_CHANGE_EVENT, { detail: { uid, mascotId } }));
}

export function useUserMascot(uid: string | null | undefined) {
  const [mascotId, setMascotId] = useState<string>(() => loadUserMascotId(uid));

  useEffect(() => {
    setMascotId(loadUserMascotId(uid));
  }, [uid]);

  useEffect(() => {
    if (!uid || typeof window === 'undefined') return;
    const handleEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ uid?: string; mascotId?: string }>).detail;
      if (detail?.uid === uid && detail.mascotId) {
        setMascotId(detail.mascotId);
      }
    };
    window.addEventListener(MASCOT_CHANGE_EVENT, handleEvent);
    return () => window.removeEventListener(MASCOT_CHANGE_EVENT, handleEvent);
  }, [uid]);

  return {
    mascotId,
    mascot: getMascotById(mascotId),
    setMascotId,
  };
}

interface MascotAvatarProps {
  mascotId: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  editable?: boolean;
  onEdit?: () => void;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<MascotAvatarProps['size']>, string> = {
  sm: 'w-9 h-9 rounded-xl',
  md: 'w-12 h-12 rounded-2xl',
  lg: 'w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl',
  xl: 'w-24 h-24 rounded-3xl',
};

export function MascotAvatar({
  mascotId,
  size = 'lg',
  editable = false,
  onEdit,
  className = '',
}: MascotAvatarProps) {
  const mascot = getMascotById(mascotId);
  const frameClass = `${SIZE_CLASSES[size]} relative overflow-hidden shrink-0 ring-2 ring-[#2563EB]/25 dark:ring-[#2DD4BF]/35 shadow-lg shadow-slate-900/20 dark:shadow-black/40 bg-[#0f2428] ${className}`;

  if (editable && onEdit) {
    return (
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Change mascot avatar (currently ${mascot.name})`}
        title={`Change mascot (${mascot.name})`}
        className="group relative shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#2DD4BF] rounded-2xl"
      >
        <div className={frameClass}>
          <img
            src={mascot.image}
            alt={`${mascot.name} 3D mascot avatar`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors" />
        </div>
        <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#2563EB] dark:bg-[#14B8A6] text-white flex items-center justify-center shadow-md ring-2 ring-white dark:ring-[#0F1B1D] transition-transform duration-200 group-hover:scale-110">
          <Pencil className="w-3 h-3" strokeWidth={2.4} />
        </span>
      </button>
    );
  }

  return (
    <div className={frameClass} title={`${mascot.name} — ${mascot.tagline}`}>
      <img
        src={mascot.image}
        alt={`${mascot.name} 3D mascot avatar`}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
