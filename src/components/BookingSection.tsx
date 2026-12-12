import { FormEvent, MouseEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, ServiceOption } from '../data/fleetData';

interface BookingSectionProps {
  preselectedService: ServiceOption | null;
  selectionTimestamp: number;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  preferredService: ServiceOption;
  departureLocation: string;
  destination: string;
  travelDate: string;
  returnDate: string;
  passengers: string;
  requireTrailer: 'Yes' | 'No';
  additionalInfo: string;
  botField: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const SERVICE_OPTIONS: ServiceOption[] = [
  '32-Seater Bus Hire',
  'Trailer Hire',
  '32-Seater Bus with Trailer',
];

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function encodeFormData(data: Record<string, string>): string {
  return Object.keys(data)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key] ?? '')}`
    )
    .join('&');
}

function buildWhatsAppEnquiryUrl(formData: FormState): string {
  const lines = [
    'Hello EXCLUSIVE RIDES, I would like to request a booking quote:',
    '',
    `Full Name: ${formData.fullName.trim() || '-'}`,
    `Phone: ${formData.phone.trim() || '-'}`,
    ...(formData.email.trim() ? [`Email: ${formData.email.trim()}`] : []),
    `Service: ${formData.preferredService}`,
    `Departure: ${formData.departureLocation.trim() || '-'}`,
    `Destination: ${formData.destination.trim() || '-'}`,
    `Travel Date: ${formData.travelDate || '-'}`,
    ...(formData.returnDate ? [`Return Date: ${formData.returnDate}`] : []),
    `Passengers: ${formData.passengers.trim() || 'N/A (Trailer Hire)'}`,
    `Trailer Required: ${formData.requireTrailer}`,
    ...(formData.additionalInfo.trim()
      ? [`Additional Info: ${formData.additionalInfo.trim()}`]
      : []),
  ];

  return `https://wa.me/263780996016?text=${encodeURIComponent(lines.join('\n'))}`;
}

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.48 0 .12 5.36.12 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.18-3.49-8.42ZM12.07 21.82h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.71.97.99-3.62-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function BookingSection({
  preselectedService,
  selectionTimestamp,
}: BookingSectionProps) {
  const fullNameInputRef = useRef<HTMLInputElement>(null);
  const todayIso = getTodayIsoDate();

  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    preferredService: '32-Seater Bus Hire',
    departureLocation: 'Mutare',
    destination: '',
    travelDate: '',
    returnDate: '',
    passengers: '',
    requireTrailer: 'No',
    additionalInfo: '',
    botField: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [serverErrorMessage, setServerErrorMessage] = useState('');

  useEffect(() => {
    if (!preselectedService || selectionTimestamp === 0) return;

    setFormData((prev) => ({
      ...prev,
      preferredService: preselectedService,
      requireTrailer:
        preselectedService === 'Trailer Hire' ||
        preselectedService === '32-Seater Bus with Trailer'
          ? 'Yes'
          : prev.requireTrailer,
    }));
    setStatus('idle');
    setServerErrorMessage('');

    const timer = window.setTimeout(() => {
      fullNameInputRef.current?.focus({ preventScroll: true });
    }, 450);

    return () => window.clearTimeout(timer);
  }, [preselectedService, selectionTimestamp]);

  const updateField = <K extends keyof FormState>(
    field: K,
    value: FormState[K]
  ) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };

      if (field === 'preferredService') {
        if (
          value === 'Trailer Hire' ||
          value === '32-Seater Bus with Trailer'
        ) {
          next.requireTrailer = 'Yes';
        }
      }

      if (
        field === 'requireTrailer' &&
        value === 'Yes' &&
        prev.preferredService === '32-Seater Bus Hire'
      ) {
        next.preferredService = '32-Seater Bus with Trailer';
      }

      if (
        field === 'requireTrailer' &&
        value === 'No' &&
        prev.preferredService === '32-Seater Bus with Trailer'
      ) {
        next.preferredService = '32-Seater Bus Hire';
      }

      return next;
    });

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const cleanedPhone = formData.phone.replace(/[\s()-]/g, '');
    if (!cleanedPhone || !/^\+?\d{7,15}$/.test(cleanedPhone)) {
      nextErrors.phone =
        'Please enter a valid phone number (e.g. 0780996016 or +263780996016).';
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address or leave this field blank.';
    }

    if (!formData.departureLocation.trim()) {
      nextErrors.departureLocation = 'Please enter your departure location.';
    }

    if (!formData.destination.trim()) {
      nextErrors.destination = 'Please enter your destination in Zimbabwe.';
    }

    if (!formData.travelDate) {
      nextErrors.travelDate = 'Please select your intended travel date.';
    } else if (formData.travelDate < todayIso) {
      nextErrors.travelDate = 'Travel date cannot be in the past.';
    }

    if (
      formData.returnDate &&
      formData.travelDate &&
      formData.returnDate < formData.travelDate
    ) {
      nextErrors.returnDate = 'Return date must be on or after your travel date.';
    }

    const requiresPassengers = formData.preferredService !== 'Trailer Hire';
    if (requiresPassengers || formData.passengers.trim() !== '') {
      const passengerCount = Number(formData.passengers);
      if (
        !formData.passengers.trim() ||
        !Number.isInteger(passengerCount) ||
        passengerCount < 1
      ) {
        nextErrors.passengers = 'Please enter the number of passengers.';
      } else if (passengerCount > 320) {
        nextErrors.passengers =
          'Please enter a realistic passenger count or note large multi-bus requirements below.';
      }
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerErrorMessage('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const targetEl = document.getElementById(`booking-${firstErrorField}`);
      targetEl?.focus();
      return;
    }

    setStatus('submitting');

    try {
      const payload: Record<string, string> = {
        'form-name': 'booking-enquiry',
        'bot-field': formData.botField,
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        preferredService: formData.preferredService,
        departureLocation: formData.departureLocation.trim(),
        destination: formData.destination.trim(),
        travelDate: formData.travelDate,
        returnDate: formData.returnDate,
        passengers: formData.passengers.trim() || 'N/A (Trailer Hire)',
        requireTrailer: formData.requireTrailer,
        additionalInfo: formData.additionalInfo.trim(),
      };

      const response = await fetch('/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: encodeFormData(payload),
      });

      if (!response.ok) {
        throw new Error(
          `The enquiry could not be submitted (status ${response.status}).`
        );
      }

      // Guard against local Vite dev server echoing index.html instead of Netlify Forms processing the POST
      const responseText = await response.text();
      if (responseText.includes('/@vite/client')) {
        throw new Error(
          'Online form submission activates automatically once deployed on Netlify. You can send these exact details immediately using "Send via WhatsApp" below or call 0780996016 / 0713191565.'
        );
      }

      setStatus('success');
      setErrors({});
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        preferredService: '32-Seater Bus Hire',
        departureLocation: 'Mutare',
        destination: '',
        travelDate: '',
        returnDate: '',
        passengers: '',
        requireTrailer: 'No',
        additionalInfo: '',
        botField: '',
      });
    } catch (error) {
      setStatus('error');
      setServerErrorMessage(
        error instanceof Error
          ? error.message
          : 'We could not send your enquiry right now. Please try "Send via WhatsApp" below or call our team directly.'
      );
    }
  };

  const whatsappEnquiryUrl = buildWhatsAppEnquiryUrl(formData);

  const handleWhatsAppEnquiryClick = (
    event: MouseEvent<HTMLAnchorElement>
  ) => {
    setServerErrorMessage('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      event.preventDefault();
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const targetEl = document.getElementById(`booking-${firstErrorField}`);
      targetEl?.focus();
      return;
    }
    setErrors({});
  };

  return (
    <section id="booking" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-heading text-sm font-semibold text-[#EFAA0A]">
            Booking &amp; Quotation Enquiry
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#051634] sm:text-4xl">
            Request a Quote for Your Journey
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#051634]/78">
            Complete the enquiry form below with your travel details to request
            a quotation for 32-seater bus hire or trailer rental. Submitting
            this form requests a quote and does not require online payment.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Direct Assistance & Phone Panel */}
          <aside className="rounded-xl bg-[#051634] p-6 text-white sm:p-8 lg:col-span-4">
            <p className="font-heading text-xs font-semibold tracking-wider text-[#EFAA0A]">
              Prefer to Speak Directly?
            </p>
            <h3 className="mt-2 font-heading text-xl font-bold text-white">
              Call Our Mutare Team
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80">
              Need a quick quotation or prefer to discuss your group&apos;s
              route over the phone? Tap either number below to call us directly.
            </p>

            <div className="mt-6 space-y-3">
              {BUSINESS_INFO.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={phone.href}
                  className="flex min-h-13 items-center justify-between gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3 transition-colors duration-150 hover:border-[#EFAA0A] hover:bg-white/10"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#EFAA0A] text-[#051634]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-base font-bold text-white tabular-nums">
                        {phone.raw}
                      </p>
                      <p className="text-xs text-white/70">{phone.label}</p>
                    </div>
                  </div>
                  <span className="font-heading text-xs font-semibold text-[#EFAA0A]">
                    Call
                  </span>
                </a>
              ))}

              <a
                href={BUSINESS_INFO.phones[0].whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#EFAA0A]/40 bg-[#EFAA0A]/12 px-4 py-3 font-heading text-sm font-bold text-[#EFAA0A] transition-colors duration-150 hover:bg-[#EFAA0A] hover:text-[#051634]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp 0780996016</span>
              </a>
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#EFAA0A]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-heading text-sm font-bold text-white">
                    {BUSINESS_INFO.location}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    32-seater bus hire and optional trailer rental from Mutare
                    to destinations anywhere in Zimbabwe.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Netlify Booking Enquiry Form */}
          <div className="rounded-xl border border-[#051634]/12 bg-[#F5F0E8] p-6 sm:p-8 lg:col-span-8">
            {status === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-[#051634]/15 bg-white p-6 text-center sm:p-10"
              >
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#EFAA0A]/20 text-[#051634]">
                  <CheckCircle2 className="h-8 w-8 text-[#051634]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-2xl font-bold text-[#051634]">
                  Booking Enquiry Received
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#051634]/80 sm:text-base">
                  Thank you for contacting EXCLUSIVE RIDES. Your quotation
                  request has been submitted successfully, and our team in
                  Mutare will follow up with you regarding availability and
                  pricing.
                </p>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md bg-[#051634] px-6 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#0C234B]"
                  >
                    Submit Another Enquiry
                  </button>
                  <a
                    href={BUSINESS_INFO.phones[0].href}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#051634]/20 bg-white px-6 py-2.5 font-heading text-sm font-semibold text-[#051634] transition-colors hover:border-[#051634]"
                  >
                    <Phone className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
                    <span className="tabular-nums">
                      Call {BUSINESS_INFO.phones[0].raw}
                    </span>
                  </a>
                </div>
              </div>
            ) : (
              <form
                name="booking-enquiry"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="booking-enquiry" />
                <p className="hidden" aria-hidden="true">
                  <label>
                    Do not fill this out if you are human:{' '}
                    <input
                      name="bot-field"
                      value={formData.botField}
                      onChange={(e) => updateField('botField', e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </p>

                {status === 'error' && serverErrorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-lg border border-red-300 bg-white p-4 text-sm text-[#051634]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <p className="font-heading font-bold text-red-700">
                        Enquiry Not Delivered
                      </p>
                      <p className="leading-relaxed text-[#051634]/85">
                        {serverErrorMessage}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 pt-1">
                        <a
                          href={whatsappEnquiryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#051634] px-3.5 py-2 font-heading text-xs font-bold text-white transition-colors hover:bg-[#0C234B]"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5 text-[#EFAA0A]" />
                          <span>Send This Enquiry via WhatsApp</span>
                        </a>
                        {BUSINESS_INFO.phones.map((phone) => (
                          <a
                            key={phone.raw}
                            href={phone.href}
                            className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#051634] underline decoration-[#EFAA0A] underline-offset-4 tabular-nums"
                          >
                            <Phone className="h-3.5 w-3.5 text-[#EFAA0A]" aria-hidden="true" />
                            {phone.raw}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Contact Details */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* 1. Full Name */}
                  <div>
                    <label
                      htmlFor="booking-fullName"
                      className="block font-heading text-sm font-semibold text-[#051634]"
                    >
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      ref={fullNameInputRef}
                      id="booking-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'error-fullName' : undefined
                      }
                      className={`mt-1.5 block min-h-11 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#051634] placeholder:text-[#051634]/45 focus:border-[#051634] ${
                        errors.fullName
                          ? 'border-red-600'
                          : 'border-[#051634]/20'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-fullName"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* 2. Phone Number */}
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block font-heading text-sm font-semibold text-[#051634]"
                    >
                      Phone Number <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="e.g. 0772 123 456"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`mt-1.5 block min-h-11 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#051634] placeholder:text-[#051634]/45 focus:border-[#051634] ${
                        errors.phone ? 'border-red-600' : 'border-[#051634]/20'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* 3. Email Address & 4. Preferred Service */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block font-heading text-sm font-semibold text-[#051634]"
                    >
                      Email Address{' '}
                      <span className="font-normal text-[#051634]/60">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`mt-1.5 block min-h-11 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#051634] placeholder:text-[#051634]/45 focus:border-[#051634] ${
                        errors.email ? 'border-red-600' : 'border-[#051634]/20'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-preferredService"
                      className="block font-heading text-sm font-semibold text-[#051634]"
                    >
                      Preferred Service <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="booking-preferredService"
                      name="preferredService"
                      required
                      value={formData.preferredService}
                      onChange={(e) =>
                        updateField(
                          'preferredService',
                          e.target.value as ServiceOption
                        )
                      }
                      className="mt-1.5 block min-h-11 w-full rounded-md border border-[#051634]/20 bg-white px-3.5 py-2.5 text-sm text-[#051634] focus:border-[#051634]"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 5. Departure Location & 6. Destination */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-departureLocation"
                      className="block font-heading text-sm font-semibold text-[#051634]"
                    >
                      Departure Location <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="booking-departureLocation"
                      name="departureLocation"
                      type="text"
                      required
                      placeholder="e.g. Mutare"
                      value={formData.departureLocation}
                      onChange={(e) =>
                        updateField('departureLocation', e.target.value)
                      }
                      aria-invalid={Boolean(errors.departureLocation)}
                      aria-describedby={
                        errors.departureLocation
                          ? 'error-departureLocation'
                          : undefined
                      }
                      className={`mt-1.5 block min-h-11 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#051634] placeholder:text-[#051634]/45 focus:border-[#051634] ${
                        errors.departureLocation
                          ? 'border-red-600'
                          : 'border-[#051634]/20'
                      }`}
                    />
                    {errors.departureLocation && (
                      <p
                        id="error-departureLocation"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.departureLocation}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-destination"
                      className="block font-heading text-sm font-semibold text-[#051634]"
                    >
                      Destination <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="booking-destination"
                      name="destination"
                      type="text"
                      required
                      placeholder="e.g. Harare, Bulawayo, Masvingo, Nyanga"
                      value={formData.destination}
                      onChange={(e) =>
                        updateField('destination', e.target.value)
                      }
                      aria-invalid={Boolean(errors.destination)}
                      aria-describedby={
                        errors.destination ? 'error-destination' : undefined
                      }
                      className={`mt-1.5 block min-h-11 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#051634] placeholder:text-[#051634]/45 focus:border-[#051634] ${
                        errors.destination
                          ? 'border-red-600'
                          : 'border-[#051634]/20'
                      }`}
                    />
                    {errors.destination && (
                      <p
                        id="error-destination"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.destination}
                      </p>
                    )}
                  </div>
                </div>

                {/* 7. Travel Date & 8. Return Date */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-travelDate"
                      className="block font-heading text-sm font-semibold text-[#051634]"
                    >
                      Travel Date <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="booking-travelDate"
                      name="travelDate"
                      type="date"
                      required
                      min={todayIso}
                      value={formData.travelDate}
                      onChange={(e) => updateField('travelDate', e.target.value)}
                      aria-invalid={Boolean(errors.travelDate)}
                      aria-describedby={
                        errors.travelDate ? 'error-travelDate' : undefined
                      }
                      className={`mt-1.5 block min-h-11 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#051634] focus:border-[#051634] ${
                        errors.travelDate
                          ? 'border-red-600'
                          : 'border-[#051634]/20'
                      }`}
                    />
                    {errors.travelDate && (
                      <p
                        id="error-travelDate"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.travelDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-returnDate"
                      className="block font-heading text-sm font-semibold text-[#051634]"
                    >
                      Return Date{' '}
                      <span className="font-normal text-[#051634]/60">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="booking-returnDate"
                      name="returnDate"
                      type="date"
                      min={formData.travelDate || todayIso}
                      value={formData.returnDate}
                      onChange={(e) => updateField('returnDate', e.target.value)}
                      aria-invalid={Boolean(errors.returnDate)}
                      aria-describedby={
                        errors.returnDate ? 'error-returnDate' : undefined
                      }
                      className={`mt-1.5 block min-h-11 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#051634] focus:border-[#051634] ${
                        errors.returnDate
                          ? 'border-red-600'
                          : 'border-[#051634]/20'
                      }`}
                    />
                    {errors.returnDate && (
                      <p
                        id="error-returnDate"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.returnDate}
                      </p>
                    )}
                  </div>
                </div>

                {/* 9. Number of Passengers & 10. Do You Require a Trailer? */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-passengers"
                      className="block font-heading text-sm font-semibold text-[#051634]"
                    >
                      Number of Passengers{' '}
                      {formData.preferredService !== 'Trailer Hire' ? (
                        <span className="text-red-700">*</span>
                      ) : (
                        <span className="font-normal text-[#051634]/60">
                          (Optional for trailer only)
                        </span>
                      )}
                    </label>
                    <input
                      id="booking-passengers"
                      name="passengers"
                      type="number"
                      min={1}
                      max={320}
                      inputMode="numeric"
                      placeholder="Up to 32 per bus"
                      value={formData.passengers}
                      onChange={(e) => updateField('passengers', e.target.value)}
                      aria-invalid={Boolean(errors.passengers)}
                      aria-describedby={
                        errors.passengers ? 'error-passengers' : 'hint-passengers'
                      }
                      className={`mt-1.5 block min-h-11 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#051634] placeholder:text-[#051634]/45 focus:border-[#051634] ${
                        errors.passengers
                          ? 'border-red-600'
                          : 'border-[#051634]/20'
                      }`}
                    />
                    {errors.passengers ? (
                      <p
                        id="error-passengers"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.passengers}
                      </p>
                    ) : (
                      <p
                        id="hint-passengers"
                        className="mt-1.5 text-xs text-[#051634]/65"
                      >
                        Each EXCLUSIVE RIDES bus accommodates 32 passengers.
                      </p>
                    )}
                  </div>

                  <fieldset>
                    <legend className="block font-heading text-sm font-semibold text-[#051634]">
                      Do You Require a Trailer?{' '}
                      <span className="text-red-700">*</span>
                    </legend>
                    <div className="mt-1.5 grid grid-cols-2 gap-3">
                      {(['Yes', 'No'] as const).map((option) => {
                        const isSelected = formData.requireTrailer === option;
                        return (
                          <label
                            key={option}
                            className={`flex min-h-11 cursor-pointer items-center justify-center rounded-md border px-4 py-2.5 font-heading text-sm font-semibold transition-colors ${
                              isSelected
                                ? 'border-[#051634] bg-[#051634] text-white'
                                : 'border-[#051634]/20 bg-white text-[#051634] hover:border-[#051634]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="requireTrailer"
                              value={option}
                              checked={isSelected}
                              onChange={() => updateField('requireTrailer', option)}
                              className="sr-only"
                            />
                            <span>{option}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>

                {/* 11. Additional Information */}
                <div>
                  <label
                    htmlFor="booking-additionalInfo"
                    className="block font-heading text-sm font-semibold text-[#051634]"
                  >
                    Additional Information{' '}
                    <span className="font-normal text-[#051634]/60">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="booking-additionalInfo"
                    name="additionalInfo"
                    rows={4}
                    placeholder="Share pick-up point details in Mutare, stops along the route, luggage notes, or any questions for our team..."
                    value={formData.additionalInfo}
                    onChange={(e) =>
                      updateField('additionalInfo', e.target.value)
                    }
                    className="mt-1.5 block w-full rounded-md border border-[#051634]/20 bg-white px-3.5 py-2.5 text-sm text-[#051634] placeholder:text-[#051634]/45 focus:border-[#051634]"
                  />
                </div>

                {/* Submit Actions: WhatsApp + Netlify Form */}
                <div className="flex flex-col gap-4 border-t border-[#051634]/10 pt-5">
                  <p className="text-xs leading-relaxed text-[#051634]/70">
                    This form submits a quotation enquiry. Send your details
                    directly via WhatsApp for a faster response, or submit the
                    online enquiry form.
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                    <a
                      href={whatsappEnquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleWhatsAppEnquiryClick}
                      className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#051634] px-6 py-3.5 font-heading text-sm font-bold tracking-wide text-white shadow-xs transition-colors duration-150 hover:bg-[#0C234B]"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#EFAA0A]" />
                      <span>SEND VIA WHATSAPP</span>
                    </a>
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#EFAA0A] px-7 py-3.5 font-heading text-sm font-bold tracking-wide text-[#051634] shadow-xs transition-colors duration-150 hover:bg-[#D99700] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>SENDING ENQUIRY...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>SUBMIT BOOKING ENQUIRY</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
