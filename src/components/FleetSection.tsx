import { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import {
  BUS_CAROUSEL_PHOTOS,
  FleetPhoto,
  ServiceOption,
  TRAILER_PHOTOS,
} from '../data/fleetData';

interface FleetSectionProps {
  onSelectService: (service: ServiceOption) => void;
  onOpenLightbox: (photo: FleetPhoto) => void;
}

export default function FleetSection({
  onSelectService,
  onOpenLightbox,
}: FleetSectionProps) {
  const [busIndex, setBusIndex] = useState(0);
  const [trailerIndex, setTrailerIndex] = useState(0);

  const activeBusPhoto = BUS_CAROUSEL_PHOTOS[busIndex];
  const activeTrailerPhoto = TRAILER_PHOTOS[trailerIndex];

  const handlePrevBus = () => {
    setBusIndex((prev) =>
      prev === 0 ? BUS_CAROUSEL_PHOTOS.length - 1 : prev - 1
    );
  };

  const handleNextBus = () => {
    setBusIndex((prev) =>
      prev === BUS_CAROUSEL_PHOTOS.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrevTrailer = () => {
    setTrailerIndex((prev) =>
      prev === 0 ? TRAILER_PHOTOS.length - 1 : prev - 1
    );
  };

  const handleNextTrailer = () => {
    setTrailerIndex((prev) =>
      prev === TRAILER_PHOTOS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="fleet"
      className="border-y border-[#051634]/8 bg-[#F5F0E8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-semibold text-[#EFAA0A]">
              Our Fleet
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#051634] sm:text-4xl">
              Real Vehicles Ready for Your Next Journey
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#051634]/75 sm:text-base">
            Every photograph below shows our actual 32-seater buses and trailer
            equipment operating out of Mutare, Zimbabwe.
          </p>
        </div>

        {/* Fleet Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Category 1: 32-Seater Buses (7 columns with interactive carousel) */}
          <article className="flex flex-col overflow-hidden rounded-xl border border-[#051634]/12 bg-white shadow-xs lg:col-span-7">
            {/* Main Interactive Carousel Frame */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#051634]">
              <img
                src={activeBusPhoto.src}
                alt={activeBusPhoto.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover transition-opacity duration-300 ${
                  activeBusPhoto.objectPosition ?? 'object-center'
                }`}
              />

              {/* Carousel Navigation Controls */}
              <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrevBus}
                  aria-label="Previous 32-seater bus photograph"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#051634]/80 text-white backdrop-blur-xs transition-colors hover:bg-[#EFAA0A] hover:text-[#051634]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextBus}
                  aria-label="Next 32-seater bus photograph"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#051634]/80 text-white backdrop-blur-xs transition-colors hover:bg-[#EFAA0A] hover:text-[#051634]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Bottom Caption Bar + Enlarge Button */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-[#051634]/90 via-[#051634]/50 to-transparent px-4 pb-3 pt-10 text-white sm:px-5">
                <div className="min-w-0">
                  <p className="truncate font-heading text-xs font-semibold text-[#EFAA0A] tabular-nums">
                    Photo {busIndex + 1} of {BUS_CAROUSEL_PHOTOS.length} ·{' '}
                    {activeBusPhoto.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(activeBusPhoto)}
                  aria-label={`Enlarge ${activeBusPhoto.title}`}
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md bg-white/15 text-white backdrop-blur-xs transition-colors hover:bg-[#EFAA0A] hover:text-[#051634]"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-5 gap-2 border-b border-[#051634]/10 bg-[#F5F0E8]/60 p-3">
              {BUS_CAROUSEL_PHOTOS.map((photo, index) => {
                const isSelected = index === busIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setBusIndex(index)}
                    aria-label={`View ${photo.title}`}
                    aria-pressed={isSelected}
                    className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-md border-2 transition-all ${
                      isSelected
                        ? 'border-[#EFAA0A] opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${
                        photo.objectPosition ?? 'object-center'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Vehicle Details */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="font-heading text-xs font-semibold tracking-wide text-[#051634]/65">
                  Vehicle Category 01 · Passenger Capacity: 32 Seats
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold text-[#051634]">
                  32-Seater Buses
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#051634]/80">
                  Our dedicated 32-seater buses are available for group hire from
                  Mutare to destinations across Zimbabwe. Designed to keep
                  organised groups travelling together comfortably, with the
                  option to add a trailer when extra luggage space is required.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#051634]/10 pt-4 text-sm text-[#051634]/75">
                  <span className="font-heading font-semibold text-[#051634]">
                    32-Seater Passenger Bus
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Mutare to Anywhere in Zimbabwe</span>
                  <span aria-hidden="true">·</span>
                  <span>Optional Trailer Compatible</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectService('32-Seater Bus Hire')}
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#EFAA0A] px-6 py-3 font-heading text-sm font-bold text-[#051634] transition-colors duration-150 hover:bg-[#D99700]"
                >
                  <span>Request This Vehicle</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectService('32-Seater Bus with Trailer')}
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center whitespace-nowrap rounded-md border border-[#051634]/20 bg-white px-5 py-3 font-heading text-sm font-semibold text-[#051634] transition-colors duration-150 hover:border-[#051634] hover:bg-[#F5F0E8]"
                >
                  Book Bus + Trailer
                </button>
              </div>
            </div>
          </article>

          {/* Category 2: Trailers (5 columns) */}
          <article className="flex flex-col overflow-hidden rounded-xl border border-[#051634]/12 bg-white shadow-xs lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#051634] lg:aspect-[4/3]">
              <img
                src={activeTrailerPhoto.src}
                alt={activeTrailerPhoto.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover transition-opacity duration-300 ${
                  activeTrailerPhoto.objectPosition ?? 'object-center'
                }`}
              />

              {/* Prev / Next Trailer Photo Controls */}
              {TRAILER_PHOTOS.length > 1 && (
                <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrevTrailer}
                    aria-label="Previous trailer photograph"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#051634]/80 text-white backdrop-blur-xs transition-colors hover:bg-[#EFAA0A] hover:text-[#051634]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTrailer}
                    aria-label="Next trailer photograph"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#051634]/80 text-white backdrop-blur-xs transition-colors hover:bg-[#EFAA0A] hover:text-[#051634]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-[#051634]/90 via-[#051634]/50 to-transparent px-4 pb-3 pt-10 text-white sm:px-5">
                <p className="truncate font-heading text-xs font-semibold text-[#EFAA0A] tabular-nums">
                  {TRAILER_PHOTOS.length > 1
                    ? `Photo ${trailerIndex + 1} of ${TRAILER_PHOTOS.length} · ${activeTrailerPhoto.title}`
                    : activeTrailerPhoto.title}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(activeTrailerPhoto)}
                  aria-label={`Enlarge ${activeTrailerPhoto.title}`}
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md bg-white/15 text-white backdrop-blur-xs transition-colors hover:bg-[#EFAA0A] hover:text-[#051634]"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="font-heading text-xs font-semibold tracking-wide text-[#051634]/65">
                  Vehicle Category 02 · Optional Add-On or Rental
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold text-[#051634]">
                  Trailers
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#051634]/80">
                  Trailers are available as an additional hire option for
                  customers needing extra space for suitcases, supplies, or
                  group luggage. Simply indicate that you require a trailer when
                  submitting your booking enquiry.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#051634]/10 pt-4 text-sm text-[#051634]/75">
                  <span className="font-heading font-semibold text-[#051634]">
                    Available With Bus Hire
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Standalone Enquiries Welcome</span>
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelectService('Trailer Hire')}
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#051634] px-6 py-3 font-heading text-sm font-bold text-white transition-colors duration-150 hover:bg-[#0C234B] sm:w-auto"
                >
                  <span>Enquire About Trailer Hire</span>
                  <ArrowRight className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
