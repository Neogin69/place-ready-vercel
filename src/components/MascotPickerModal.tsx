import { AnimatePresence, motion } from 'framer-motion';
import { Check, Shuffle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MASCOTS, pickRandomMascotId } from '../lib/mascots';

interface MascotPickerModalProps {
  open: boolean;
  currentMascotId: string;
  onSelect: (mascotId: string) => void;
  onClose: () => void;
}

export function MascotPickerModal({
  open,
  currentMascotId,
  onSelect,
  onClose,
}: MascotPickerModalProps) {
  const [selectedId, setSelectedId] = useState(currentMascotId);

  useEffect(() => {
    if (open) {
      setSelectedId(currentMascotId);
    }
  }, [open, currentMascotId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleShuffle = () => {
    const next = pickRandomMascotId(selectedId);
    setSelectedId(next);
  };

  const handleConfirm = () => {
    onSelect(selectedId);
    onClose();
  };

  const selectedMascot = MASCOTS.find((m) => m.id === selectedId) ?? MASCOTS[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mascot-picker-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto glass-card rounded-[28px] p-5 sm:p-7 border border-slate-900/[0.08] dark:border-white/[0.12] bg-white/95 dark:bg-[#0d1c1f]/95 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h2
                  id="mascot-picker-title"
                  className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white"
                >
                  Choose your 3D mascot
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Pick from 10 custom characters or shuffle for a random match.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close mascot picker"
                className="w-9 h-9 rounded-full bg-slate-900/[0.06] dark:bg-white/[0.08] text-slate-600 dark:text-slate-300 hover:bg-slate-900/[0.12] dark:hover:bg-white/[0.14] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mascot Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
              {MASCOTS.map((mascot) => {
                const active = mascot.id === selectedId;
                return (
                  <button
                    key={mascot.id}
                    type="button"
                    onClick={() => setSelectedId(mascot.id)}
                    aria-pressed={active}
                    className={`group relative rounded-2xl p-2 text-left transition-all cursor-pointer border ${
                      active
                        ? 'border-[#2563EB] dark:border-[#2DD4BF] bg-[#2563EB]/[0.08] dark:bg-[#14B8A6]/[0.14] ring-2 ring-[#2563EB]/25 dark:ring-[#2DD4BF]/30'
                        : 'border-slate-900/[0.07] dark:border-white/[0.08] bg-slate-900/[0.02] dark:bg-white/[0.03] hover:border-slate-900/[0.2] dark:hover:border-white/[0.22]'
                    }`}
                  >
                    <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#0f2428] mb-2">
                      <img
                        src={mascot.image}
                        alt={`${mascot.name} 3D mascot`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {active && (
                        <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#2563EB] dark:bg-[#14B8A6] text-white flex items-center justify-center shadow-md">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight truncate">
                      {mascot.name}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight truncate mt-0.5">
                      {mascot.tagline}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-900/[0.08] dark:border-white/[0.08]">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Selected:{' '}
                <span className="font-semibold text-slate-900 dark:text-white">
                  {selectedMascot.name}
                </span>{' '}
                — {selectedMascot.tagline}
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="pr-btn-secondary min-h-[42px] px-4 rounded-full text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>Shuffle</span>
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="pr-btn-primary min-h-[42px] px-6 rounded-full text-sm font-semibold cursor-pointer"
                >
                  Save mascot
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
