import { useEffect } from 'react';
import { X, Wine, Sparkles } from 'lucide-react';
import { DishItem, SpecialShowcaseItem, AmbienceItem } from '../data/studioData';
import { StudioImage } from './CulinaryArtworks';

export type ModalPayload =
  | { type: 'dish'; item: DishItem }
  | { type: 'special'; item: SpecialShowcaseItem }
  | { type: 'ambience'; item: AmbienceItem };

interface DetailModalProps {
  payload: ModalPayload | null;
  onClose: () => void;
  onBookWithSelection: (selectionLabel: string) => void;
}

export function DetailModal({ payload, onClose, onBookWithSelection }: DetailModalProps) {
  useEffect(() => {
    if (!payload) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [payload, onClose]);

  if (!payload) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl luxury-card overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail dialog"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-[#0B0C10]/85 border border-[#E6C58D]/35 text-[#F4EFE6] hover:text-[#E6C58D] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Visual Frame */}
        <div className="h-60 sm:h-64 w-full overflow-hidden border-b border-[#E6C58D]/20 bg-[#0D0E12]">
          <StudioImage
            src={payload.item.image}
            alt={payload.item.title}
            fallbackTitle={payload.item.title}
            className={`w-full h-full object-cover ${
              payload.type === 'dish' ? payload.item.imageCropClass || '' : ''
            }`}
          />
        </div>

        {/* Copy & Details */}
        <div className="p-6 sm:p-7 space-y-4">
          {payload.type === 'dish' && (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#E6C58D] mb-1">
                    {payload.item.category} Course
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4EFE6]">
                    {payload.item.title}
                  </h3>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-md bg-[#E6C58D] text-[#121318] text-sm font-semibold tabular-nums">
                  ${payload.item.price}
                </span>
              </div>

              <p className="text-sm text-[#D6D0C4] leading-relaxed">{payload.item.description}</p>
              <p className="text-sm text-[#A7A197] leading-relaxed">{payload.item.tastingNotes}</p>

              <div className="pt-3 border-t border-[#E6C58D]/15 flex items-center gap-2.5 text-xs text-[#E6C58D]">
                <Wine className="w-4 h-4 shrink-0" />
                <span>Sommelier Pairing: {payload.item.pairing}</span>
              </div>
            </>
          )}

          {payload.type === 'special' && (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#E6C58D] mb-1">
                    {payload.item.subtitle}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4EFE6]">
                    {payload.item.title}
                  </h3>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-md bg-[#E6C58D] text-[#121318] text-sm font-semibold tabular-nums">
                  ${payload.item.price}
                </span>
              </div>

              <p className="text-sm text-[#D6D0C4] leading-relaxed">{payload.item.description}</p>
              <p className="text-xs text-[#A7A197]">{payload.item.courseMeta}</p>

              <div className="pt-3 border-t border-[#E6C58D]/15 flex items-center gap-2.5 text-xs text-[#E6C58D]">
                <Wine className="w-4 h-4 shrink-0" />
                <span>Reserve Cellar Match: {payload.item.pairing}</span>
              </div>
            </>
          )}

          {payload.type === 'ambience' && (
            <>
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#E6C58D] mb-1">
                  {payload.item.seating} · {payload.item.lightingMood}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4EFE6]">
                  {payload.item.title}
                </h3>
              </div>
              <p className="text-sm text-[#D6D0C4] leading-relaxed">{payload.item.caption}</p>
              <div className="pt-3 border-t border-[#E6C58D]/15 flex items-center gap-2.5 text-xs text-[#E6C58D]">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Available for evening tasting seatings and private studio inquiries.</span>
              </div>
            </>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-[#E6C58D]/30 text-xs font-medium text-[#D6D0C4] hover:text-[#F4EFE6] hover:border-[#E6C58D]/60 transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onBookWithSelection(payload.item.title);
                onClose();
              }}
              className="px-5 py-2 rounded-full text-xs font-semibold gold-gradient-btn transition-transform active:scale-[0.98] cursor-pointer"
            >
              Inquire for Reservation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
