import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Download, ExternalLink, X } from 'lucide-react';
import { GovernmentOrder } from '../../data/governmentOrders';
import { ResponsiveImage } from '../common/ResponsiveImage';

interface GoDocumentModalProps {
  order: GovernmentOrder | null;
  pageIndex: number;
  onClose: () => void;
  onChangePage: (nextPageIndex: number) => void;
}

export function GoDocumentModal({
  order,
  pageIndex,
  onClose,
  onChangePage,
}: GoDocumentModalProps) {
  const { i18n, t } = useTranslation();
  const isTe = i18n.language === 'te';
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isOpen = order !== null && order.pages[pageIndex] !== undefined;
  const currentPage = isOpen ? order.pages[pageIndex] : null;
  const totalPages = order?.pages.length ?? 0;

  useEffect(() => {
    if (!isOpen || !order) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && totalPages > 1) {
        onChangePage((pageIndex - 1 + totalPages) % totalPages);
      } else if (e.key === 'ArrowRight' && totalPages > 1) {
        onChangePage((pageIndex + 1) % totalPages);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [isOpen, order, pageIndex, totalPages, onClose, onChangePage]);

  if (!isOpen || !order || !currentPage) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${order.goNumber} — ${isTe ? order.titleTe : order.titleEn}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark/92 p-3 sm:p-5 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-white/15 bg-dark shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white sm:px-5">
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-serif text-sm font-bold sm:text-base">
              {order.goNumber} ({order.date})
            </h3>
            <p className="truncate text-xs text-white/70">
              {isTe
                ? `పేజీ ${currentPage.pageNumber} / ${totalPages} · ${order.departmentTe}`
                : `Page ${currentPage.pageNumber} of ${totalPages} · ${order.departmentEn}`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={order.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-primary transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isTe ? 'PDF తెరవండి' : 'Open PDF'}</span>
            </a>
            <a
              href={order.pdfUrl}
              download={order.pdfFilename}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded bg-primary px-3 py-1.5 text-xs font-bold text-white hover:bg-primary-dark transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isTe ? 'డౌన్‌లోడ్' : 'Download'}</span>
            </a>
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
        </div>

        <div className="relative flex-1 overflow-y-auto bg-black/75 p-3 sm:p-6">
          <div className="mx-auto max-w-2xl overflow-hidden rounded bg-white shadow-card">
            <ResponsiveImage
              src={currentPage.src}
              fallbackSrc={currentPage.fallbackSrc}
              srcSet={currentPage.srcSet}
              sizes="(max-width: 768px) 95vw, 720px"
              alt={`${order.goNumber} — Page ${currentPage.pageNumber}`}
              className="h-auto w-full object-contain"
              loading="eager"
            />
          </div>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-white sm:px-5">
            <button
              type="button"
              onClick={() => onChangePage((pageIndex - 1 + totalPages) % totalPages)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-white/10 px-4 py-1.5 text-xs font-bold hover:bg-primary transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t('common.previous')}</span>
            </button>

            <span className="text-xs font-semibold text-white/80">
              {isTe
                ? `పేజీ ${currentPage.pageNumber} / ${totalPages}`
                : `Page ${currentPage.pageNumber} of ${totalPages}`}
            </span>

            <button
              type="button"
              onClick={() => onChangePage((pageIndex + 1) % totalPages)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-white/10 px-4 py-1.5 text-xs font-bold hover:bg-primary transition-colors"
            >
              <span>{t('common.next')}</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
