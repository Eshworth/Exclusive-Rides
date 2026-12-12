import { ArrowRight, Bus, Package } from 'lucide-react';
import { motion } from 'motion/react';
import { FLEET_PHOTOS, ServiceOption, WHY_CHOOSE_ITEMS } from '../data/fleetData';

interface OverviewSectionProps {
  onSelectService: (service: ServiceOption) => void;
}

export default function OverviewSection({ onSelectService }: OverviewSectionProps) {
  return (
    <>
      {/* What EXCLUSIVE RIDES Does & Two Core Service Highlights */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-heading text-sm font-semibold text-[#EFAA0A]">
              Mutare Passenger Transport
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#051634] sm:text-4xl">
              Dependable Group Transport Built Around Your Journey
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#051634]/80 sm:text-lg">
              EXCLUSIVE RIDES provides dedicated 32-seater bus hire and optional
              trailer rental from Mutare to destinations across Zimbabwe. We focus
              on keeping group travel organised, straightforward, and comfortable
              from departure to arrival.
            </p>
          </div>

          {/* Two Prominent Asymmetric Service Highlight Cards */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Highlight 1: 32-Seater Bus Hire (Primary Focus — 7 columns) */}
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col overflow-hidden rounded-xl border border-[#051634]/12 bg-[#F5F0E8] lg:col-span-7"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#051634]">
                <img
                  src={FLEET_PHOTOS[3].src}
                  alt={FLEET_PHOTOS[3].alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_52%] transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#051634] text-[#EFAA0A]">
                      <Bus className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-xs font-semibold tracking-wide text-[#051634]/65">
                      01 · Core Offering
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-[#051634]">
                    32-Seater Bus Hire
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#051634]/80">
                    Passenger bus hire for groups requiring 32-seater
                    transportation. Suitable for group journeys, organised trips,
                    and passenger transport from Mutare to destinations anywhere
                    in Zimbabwe.
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService('32-Seater Bus Hire')}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#051634] px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0C234B]"
                  >
                    <span>Request 32-Seater Quote</span>
                    <ArrowRight className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>

            {/* Highlight 2: Trailer Hire (5 columns) */}
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="flex flex-col overflow-hidden rounded-xl border border-[#051634]/12 bg-white lg:col-span-5"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#051634]">
                <img
                  src={FLEET_PHOTOS[2].src}
                  alt={FLEET_PHOTOS[2].alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_58%] transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFAA0A] text-[#051634]">
                      <Package className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-xs font-semibold tracking-wide text-[#051634]/65">
                      02 · Additional Option
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-[#051634]">
                    Trailer Hire
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#051634]/80">
                    Trailers are available as an additional option for groups
                    travelling with extra luggage or items. Indicate that you
                    require a trailer right inside your booking enquiry.
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService('Trailer Hire')}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-[#051634] bg-white px-5 py-2.5 font-heading text-sm font-semibold text-[#051634] transition-colors duration-150 hover:bg-[#051634] hover:text-white"
                  >
                    <span>Enquire About Trailer Hire</span>
                    <ArrowRight className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Why Choose Exclusive Rides? (Executive Ivory alternating section) */}
      <section className="border-y border-[#051634]/8 bg-[#F5F0E8] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-heading text-sm font-semibold text-[#EFAA0A]">
                Why Choose Exclusive Rides?
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#051634] sm:text-4xl">
                Straightforward Group Transport from Mutare to Across Zimbabwe
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#051634]/75 sm:text-base">
              Everything we offer is focused on practical, comfortable 32-seater
              group travel and clear communication from your first enquiry.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex flex-col rounded-xl border border-[#051634]/10 bg-white p-6"
              >
                <span className="font-heading text-2xl font-extrabold text-[#EFAA0A] tabular-nums">
                  {item.number}
                </span>
                <div className="my-4 h-px w-10 bg-[#051634]/15" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-[#051634]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#051634]/78">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
