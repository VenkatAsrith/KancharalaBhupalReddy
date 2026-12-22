import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../../data/gallery';
import { ResponsiveImage } from '../common/ResponsiveImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const { i18n, t } = useTranslation();
  const isTe = i18n.language === 'te';
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight' && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || !current || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isTe ? current.titleTe : current.titleEn}
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark/92 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded bg-dark border border-white/15 shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
          <div className="min-w-0 pr-4">
            <h3 className="truncate font-serif text-sm font-bold sm:text-base">
              {isTe ? current.titleTe : current.titleEn}
            </h3>
            <p className="truncate text-xs text-white/65">
              {activeIndex + 1} / {items.length}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-white/10 text-white hover:bg-primary transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center bg-black/70 p-3 sm:p-6 overflow-hidden">
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label={t('common.previous')}
            className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-dark/80 text-white border border-white/20 hover:bg-primary transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <ResponsiveImage
            src={current.image}
            fallbackSrc={current.fallbackImage}
            srcSet={current.srcSet}
            sizes="90vw"
            alt={isTe ? current.captionTe : current.captionEn}
            className="max-h-[65vh] w-auto max-w-full rounded object-contain"
            loading="eager"
          />

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label={t('common.next')}
            className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-dark/80 text-white border border-white/20 hover:bg-primary transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="border-t border-white/10 bg-dark px-5 py-4 text-sm text-white/85">
          <p className="leading-relaxed">{isTe ? current.captionTe : current.captionEn}</p>
        </div>
      </div>
    </div>
  );
}
