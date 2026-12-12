import { ArrowRight, MapPin, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  FLEET_PHOTOS,
  ServiceOption,
} from '../data/fleetData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceOption) => void;
  onRequestQuote: () => void;
}

export default function ServicesSection({
  onSelectService,
  onRequestQuote,
}: ServicesSectionProps) {
  return (
    <>
      <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-heading text-sm font-semibold text-[#EFAA0A]">
              Our Services
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#051634] sm:text-4xl">
              32-Seater Bus Hire &amp; Trailer Rental from Mutare
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#051634]/80 sm:text-lg">
              Our core service is hiring 32-seater passenger buses from Mutare
              to destinations anywhere in Zimbabwe, complemented by trailer hire
              when your journey calls for extra luggage space.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {/* Service 1: 32-Seater Bus Hire */}
            <article className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#051634]/12 bg-[#F5F0E8] lg:grid-cols-12">
              <div className="aspect-[16/10] bg-[#051634] lg:col-span-5 lg:aspect-auto">
                <img
                  src={FLEET_PHOTOS[5].src}
                  alt={FLEET_PHOTOS[5].alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <p className="font-heading text-xs font-semibold tracking-wide text-[#051634]/65">
                    Service 01 · Nationwide Passenger Transport
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-[#051634] sm:text-3xl">
                    32-Seater Bus Hire
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#051634]/82">
                    Ideal for groups requiring dedicated 32-seater passenger
                    transportation. Whether you are planning an organised group
                    trip or require dependable transport from Mutare to another
                    town, city, or destination anywhere in Zimbabwe, we provide
                    tailored quotations based on your route and travel dates.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#051634]/12 pt-6 sm:grid-cols-2">
                    <div>
                      <p className="font-heading text-xs font-semibold text-[#051634]/60">
                        Departure Base
                      </p>
                      <p className="mt-1 font-heading text-sm font-bold text-[#051634]">
                        Mutare, Zimbabwe
                      </p>
                    </div>
                    <div>
                      <p className="font-heading text-xs font-semibold text-[#051634]/60">
                        Destination Coverage
                      </p>
                      <p className="mt-1 font-heading text-sm font-bold text-[#051634]">
                        Destinations Anywhere in Zimbabwe
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectService('32-Seater Bus Hire')}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#051634] px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-[#0C234B]"
                  >
                    <span>Request Bus Hire Quote</span>
                    <ArrowRight className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectService('32-Seater Bus with Trailer')}
                    className="inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap rounded-md border border-[#051634]/20 bg-white px-5 py-3 font-heading text-sm font-semibold text-[#051634] transition-colors hover:border-[#051634]"
                  >
                    Add a Trailer to Your Bus Hire
                  </button>
                </div>
              </div>
            </article>

            {/* Service 2: Trailer Hire */}
            <article className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#051634]/12 bg-white lg:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:order-1 lg:col-span-7 lg:p-10">
                <div>
                  <p className="font-heading text-xs font-semibold tracking-wide text-[#051634]/65">
                    Service 02 · Additional Luggage &amp; Transport Option
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-[#051634] sm:text-3xl">
                    Trailer Hire
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#051634]/82">
                    Trailers are available as an additional option for customers
                    who need extra carrying room for group luggage or items. You
                    can request a trailer alongside your 32-seater bus hire or
                    submit a dedicated trailer hire enquiry directly through our
                    quotation form.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#051634]/12 pt-6 sm:grid-cols-2">
                    <div>
                      <p className="font-heading text-xs font-semibold text-[#051634]/60">
                        Flexible Pairing
                      </p>
                      <p className="mt-1 font-heading text-sm font-bold text-[#051634]">
                        Available with 32-Seater Bus Hire
                      </p>
                    </div>
                    <div>
                      <p className="font-heading text-xs font-semibold text-[#051634]/60">
                        How to Request
                      </p>
                      <p className="mt-1 font-heading text-sm font-bold text-[#051634]">
                        Select &ldquo;Yes&rdquo; in Booking Form
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectService('Trailer Hire')}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#EFAA0A] px-6 py-3 font-heading text-sm font-bold text-[#051634] transition-colors hover:bg-[#D99700]"
                  >
                    <span>Enquire About Trailer Hire</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="aspect-[16/10] bg-[#051634] lg:order-2 lg:col-span-5 lg:aspect-auto">
                <img
                  src={FLEET_PHOTOS[2].src}
                  alt={FLEET_PHOTOS[2].alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_58%]"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Conversion-Focused Quotation Call-to-Action Banner */}
      <section className="bg-[#051634] py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-heading text-xs font-semibold tracking-wider text-[#EFAA0A]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Based in Mutare · Travelling Across Zimbabwe</span>
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ready to Request a Quotation for Your Group Journey?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              Share your departure location, destination, travel dates, and
              whether you need a trailer—our team will get back to you with a
              tailored quote.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#EFAA0A] px-7 py-3 font-heading text-sm font-bold text-[#051634] transition-colors hover:bg-[#D99700]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={BUSINESS_INFO.phones[0].href}
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/25 px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:border-[#EFAA0A] hover:text-[#EFAA0A]"
            >
              <Phone className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
              <span className="tabular-nums">Call {BUSINESS_INFO.phones[0].raw}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
