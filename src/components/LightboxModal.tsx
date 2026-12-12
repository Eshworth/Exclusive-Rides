import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { FleetPhoto } from '../data/fleetData';

interface LightboxModalProps {
  photos: FleetPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export default function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate(currentIndex === 0 ? photos.length - 1 : currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        onNavigate(currentIndex === photos.length - 1 ? 0 : currentIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  if (!isOpen || currentIndex === null) {
    return null;
  }

  const activePhoto = photos[currentIndex];

  const handlePrev = () => {
    onNavigate(currentIndex === 0 ? photos.length - 1 : currentIndex - 1);
  };

  const handleNext = () => {
    onNavigate(currentIndex === photos.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${activePhoto.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#051634]/95 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#030E22] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 text-white sm:px-6">
          <div className="min-w-0">
            <p className="truncate font-heading text-sm font-bold text-white sm:text-base">
              {activePhoto.title}
            </p>
            <p className="font-heading text-xs text-[#EFAA0A] tabular-nums">
              {currentIndex + 1} of {photos.length} · Actual EXCLUSIVE RIDES Vehicle
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:border-[#EFAA0A] hover:bg-[#EFAA0A] hover:text-[#051634]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative flex min-h-[280px] flex-1 items-center justify-center bg-[#030E22] p-2 sm:p-4">
          <img
            src={activePhoto.src}
            alt={activePhoto.alt}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-auto max-w-full rounded-md object-contain"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous vehicle photograph"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#051634]/85 text-white shadow-md transition-colors hover:bg-[#EFAA0A] hover:text-[#051634] sm:left-5"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next vehicle photograph"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#051634]/85 text-white shadow-md transition-colors hover:bg-[#EFAA0A] hover:text-[#051634] sm:right-5"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Footer Caption */}
        <div className="border-t border-white/10 bg-[#051634] px-4 py-3.5 text-sm text-white/85 sm:px-6">
          {activePhoto.caption}
        </div>
      </div>
    </div>
  );
}
