import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import {
  FLEET_PHOTOS,
  FleetPhoto,
  GalleryCategory,
} from '../data/fleetData';

interface GallerySectionProps {
  onOpenLightbox: (photo: FleetPhoto) => void;
}

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'buses', label: '32-Seater Buses' },
  { id: 'interior', label: 'Interior Cabin' },
  { id: 'trailer', label: 'Trailer Setup' },
];

export default function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');

  const filteredPhotos =
    activeCategory === 'all'
      ? FLEET_PHOTOS
      : FLEET_PHOTOS.filter((photo) => photo.category === activeCategory);

  return (
    <section
      id="gallery"
      className="border-b border-[#051634]/8 bg-[#F5F0E8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-semibold text-[#EFAA0A]">
              Vehicle Gallery
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#051634] sm:text-4xl">
              Authentic Photographs of Our Fleet
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#051634]/78">
              Explore real exterior, interior, and trailer photographs of
              EXCLUSIVE RIDES vehicles. Select any image to enlarge.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter vehicle gallery by category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#051634]/12 bg-white p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const count =
                tab.id === 'all'
                  ? FLEET_PHOTOS.length
                  : FLEET_PHOTOS.filter((p) => p.category === tab.id).length;
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-10 cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 font-heading text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? 'bg-[#051634] text-white'
                      : 'text-[#051634]/75 hover:bg-[#F5F0E8] hover:text-[#051634]'
                  }`}
                >
                  {tab.label}{' '}
                  <span
                    className={`ml-1 tabular-nums ${
                      isSelected ? 'text-[#EFAA0A]' : 'text-[#051634]/50'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Image Grid — All 7 unique real photos with zero duplication */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, index) => {
            const isHeroFeature =
              activeCategory === 'all' && index === 0;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenLightbox(photo)}
                aria-label={`Open ${photo.title} in full-screen viewer`}
                className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#051634]/12 bg-white text-left shadow-xs transition-transform duration-200 hover:-translate-y-0.5 ${
                  isHeroFeature ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#051634] ${
                    isHeroFeature
                      ? 'aspect-[16/10] sm:aspect-[16/9]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                      photo.objectPosition ?? 'object-center'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#051634]/75 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Maximize2 className="h-4 w-4 text-[#EFAA0A]" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#051634]">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#051634]/75">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
