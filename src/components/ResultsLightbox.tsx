import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../data/expertData';
import { ResilientImage } from './ResilientImage';

interface ResultsLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const ResultsLightbox: React.FC<ResultsLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  if (activeIndex === null) return null;

  const currentItem = items[activeIndex];
  if (!currentItem) return null;

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(items.length).padStart(2, '0');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Visualização ampliada de resultado"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#241D19]/92 backdrop-blur-sm p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-between text-[#EFE9E1]">
          <span className="text-xs tracking-wider font-semibold tabular-nums text-[#EFE9E1]/80">
            {formattedIndex} / {formattedTotal}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D57]"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="relative w-full flex items-center justify-center">
          {items.length > 1 && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Resultado anterior"
              className="absolute left-2 sm:-left-14 z-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#2A211C]/85 border border-white/15 text-white hover:bg-[#315C4D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D57]"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
            </button>
          )}

          <div className="w-full max-h-[78vh] flex items-center justify-center overflow-hidden rounded-xl bg-[#2A211C] border border-white/10">
            <ResilientImage
              src={currentItem.src}
              alt={currentItem.alt}
              loading="eager"
              className="max-h-[78vh] w-auto max-w-full object-contain"
            />
          </div>

          {items.length > 1 && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Próximo resultado"
              className="absolute right-2 sm:-right-14 z-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#2A211C]/85 border border-white/15 text-white hover:bg-[#315C4D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D57]"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
            </button>
          )}
        </div>

        <p className="text-xs text-[#EFE9E1]/70 text-center">
          Resultados podem variar de pessoa para pessoa.
        </p>
      </div>
    </div>
  );
};
