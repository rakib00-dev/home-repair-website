import { useState, useMemo, useEffect, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  Check,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  Printer,
  Trash2,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  BOOKING_SERVICES,
  type ServiceId,
} from '../data/siteData';
import { BrandLogo } from '../components/BrandLogo';

interface BookingPageProps {
  initialServiceId?: ServiceId | null;
  onBackHome: () => void;
}

type UrgencyOption =
  | 'Urgent Storm Damage'
  | 'Within 30 Days'
  | '1–3 Months'
  | 'Planning Ahead';

type TimeWindow =
  | 'Morning (8:00 AM – 11:00 AM)'
  | 'Midday (11:00 AM – 2:00 PM)'
  | 'Afternoon (2:00 PM – 5:00 PM)';

type ContactMethod = 'Phone Call' | 'Text Message' | 'Email';

interface SavedAppointment {
  reference: string;
  createdAt: string;
  services: ServiceId[];
  urgency: UrgencyOption;
  needsInsuranceHelp: boolean;
  interestedInFinancing: boolean;
  preferredDateIso: string;
  preferredDateLabel: string;
  timeWindow: TimeWindow;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  cityZip: string;
  contactMethod: ContactMethod;
  notes: string;
}

interface FormErrors {
  services?: string;
  preferredDateIso?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  address?: string;
}

const STORAGE_KEY = 'fse_booked_appointments_v1';

const URGENCY_OPTIONS: UrgencyOption[] = [
  'Urgent Storm Damage',
  'Within 30 Days',
  '1–3 Months',
  'Planning Ahead',
];

const TIME_WINDOWS: { value: TimeWindow; label: string; range: string }[] = [
  { value: 'Morning (8:00 AM – 11:00 AM)', label: 'Morning', range: '8:00 AM – 11:00 AM' },
  { value: 'Midday (11:00 AM – 2:00 PM)', label: 'Midday', range: '11:00 AM – 2:00 PM' },
  { value: 'Afternoon (2:00 PM – 5:00 PM)', label: 'Afternoon', range: '2:00 PM – 5:00 PM' },
];

const CONTACT_METHODS: ContactMethod[] = ['Phone Call', 'Text Message', 'Email'];

function getUpcomingBusinessDates(count: number) {
  const results: {
    iso: string;
    dayShort: string;
    dateNum: string;
    monthShort: string;
    fullLabel: string;
  }[] = [];

  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (results.length < count) {
    if (cursor.getDay() !== 0) {
      const iso = cursor.toISOString().split('T')[0];
      results.push({
        iso,
        dayShort: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
        dateNum: String(cursor.getDate()),
        monthShort: cursor.toLocaleDateString('en-US', { month: 'short' }),
        fullLabel: cursor.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return results;
}

function formatPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function BookingPage({ initialServiceId, onBackHome }: BookingPageProps) {
  const availableDates = useMemo(() => getUpcomingBusinessDates(12), []);

  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(() =>
    initialServiceId ? [initialServiceId] : ['roofing']
  );
  const [urgency, setUrgency] = useState<UrgencyOption>(
    initialServiceId === 'storm-damage' ? 'Urgent Storm Damage' : 'Within 30 Days'
  );
  const [needsInsuranceHelp, setNeedsInsuranceHelp] = useState(
    initialServiceId === 'storm-damage'
  );
  const [interestedInFinancing, setInterestedInFinancing] = useState(false);

  const [preferredDateIso, setPreferredDateIso] = useState<string>(
    availableDates[0]?.iso ?? ''
  );
  const [timeWindow, setTimeWindow] = useState<TimeWindow>(TIME_WINDOWS[0].value);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [cityZip, setCityZip] = useState('Vanceburg, KY 41179');
  const [contactMethod, setContactMethod] = useState<ContactMethod>('Phone Call');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmedBooking, setConfirmedBooking] = useState<SavedAppointment | null>(null);
  const [savedBookings, setSavedBookings] = useState<SavedAppointment[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSavedBookings(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    if (initialServiceId) {
      setSelectedServices((prev) =>
        prev.includes(initialServiceId) ? prev : [...prev, initialServiceId]
      );
      if (initialServiceId === 'storm-damage') {
        setUrgency('Urgent Storm Damage');
        setNeedsInsuranceHelp(true);
      }
    }
  }, [initialServiceId]);

  const toggleService = (id: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const selectedDateObj =
    availableDates.find((d) => d.iso === preferredDateIso) ?? availableDates[0];

  const selectedServiceLabels = BOOKING_SERVICES.filter((s) =>
    selectedServices.includes(s.id)
  ).map((s) => s.label);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (selectedServices.length === 0) {
      nextErrors.services = 'Select at least one service so we can prepare for your walkthrough.';
    }
    if (!preferredDateIso) {
      nextErrors.preferredDateIso = 'Please choose a preferred appointment date.';
    }
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address for your confirmation.';
    }
    if (address.trim().length < 4) {
      nextErrors.address = 'Please enter the property street address for the on-site estimate.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(`field-${firstErrorKey}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const appointment: SavedAppointment = {
      reference: `FSE-${new Date().getFullYear()}-${randomCode}`,
      createdAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
      services: selectedServices,
      urgency,
      needsInsuranceHelp,
      interestedInFinancing,
      preferredDateIso,
      preferredDateLabel: selectedDateObj?.fullLabel ?? preferredDateIso,
      timeWindow,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      cityZip: cityZip.trim() || BUSINESS_INFO.location,
      contactMethod,
      notes: notes.trim(),
    };

    const updated = [appointment, ...savedBookings].slice(0, 5);
    setSavedBookings(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }

    setConfirmedBooking(appointment);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRemoveSaved = (reference: string) => {
    const updated = savedBookings.filter((b) => b.reference !== reference);
    setSavedBookings(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetForm = () => {
    setConfirmedBooking(null);
    setNotes('');
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FBF8F1] min-h-[calc(100vh-80px)] pb-16">
      {/* Warm Gold Rounded Hero Banner */}
      <section className="px-3 sm:px-6 pt-2">
        <div className="max-w-7xl mx-auto rounded-[32px] bg-[#F2C94C] text-[#111110] p-7 sm:p-11 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <button
              type="button"
              onClick={onBackHome}
              className="no-print inline-flex items-center gap-2 text-sm font-medium text-[#111110]/75 hover:text-[#111110] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Four Seasons Exteriors Overview</span>
            </button>

            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#111110] leading-[1.06]">
              Schedule your free on-site estimate.
            </h1>

            <p className="text-sm sm:text-base text-[#111110]/80 leading-relaxed max-w-2xl">
              Tell us what your property needs — roofing, storm damage repair, siding, windows,
              doors, pole barns, garages, additions, or interior/exterior repairs — and select
              an arrival window that fits your schedule.
            </p>
          </div>

          <div className="text-xs sm:text-sm font-medium text-[#111110]/80 space-y-1 shrink-0">
            <p>32+ Years Experience · Licensed & Insured</p>
            <p>Free, No-Obligation Quotes · Financing Available</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        {confirmedBooking ? (
          /* CONFIRMATION RECEIPT VIEW */
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto bg-white rounded-[28px] border border-[#111110]/12 overflow-hidden"
          >
            <div className="bg-[#111110] text-[#FAF8F2] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center shrink-0">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-mono text-[#F2C94C] tabular-nums">
                    Reference {confirmedBooking.reference}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#FAF8F2] mt-0.5">
                    Estimate Request Confirmed
                  </h2>
                </div>
              </div>
              <BrandLogo
                variant="emblem"
                tone="light"
                className="h-16 w-auto shrink-0 self-start sm:self-center"
              />
            </div>

            <div className="p-7 sm:p-9 space-y-8">
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                Thank you, <strong className="text-[#111110]">{confirmedBooking.fullName}</strong>.
                We have logged your on-site estimate request and will reach out via{' '}
                <strong className="text-[#111110]">{confirmedBooking.contactMethod}</strong> to
                confirm your exact arrival time.
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#111110]/10 text-sm">
                <div>
                  <dt className="text-xs text-[#78716C]">Preferred Date</dt>
                  <dd className="font-semibold text-[#111110] mt-1">
                    {confirmedBooking.preferredDateLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#78716C]">Arrival Window</dt>
                  <dd className="font-semibold text-[#111110] mt-1 font-mono tabular-nums">
                    {confirmedBooking.timeWindow}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#78716C]">Property Location</dt>
                  <dd className="font-semibold text-[#111110] mt-1">
                    {confirmedBooking.address}, {confirmedBooking.cityZip}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#78716C]">Timeline & Priority</dt>
                  <dd className="font-semibold text-[#111110] mt-1">
                    {confirmedBooking.urgency}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs text-[#78716C]">Requested Services</dt>
                  <dd className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 font-medium text-[#111110]">
                    {BOOKING_SERVICES.filter((s) =>
                      confirmedBooking.services.includes(s.id)
                    ).map((s, i, arr) => (
                      <span key={s.id}>
                        {s.label}
                        {i < arr.length - 1 ? ' ·' : ''}
                      </span>
                    ))}
                  </dd>
                </div>
                {(confirmedBooking.needsInsuranceHelp ||
                  confirmedBooking.interestedInFinancing) && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#78716C]">Additional Requests</dt>
                    <dd className="mt-1.5 space-y-1.5 text-[#292524]">
                      {confirmedBooking.needsInsuranceHelp && (
                        <p className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#111110]" aria-hidden="true" />
                          <span>Storm damage inspection & insurance documentation requested</span>
                        </p>
                      )}
                      {confirmedBooking.interestedInFinancing && (
                        <p className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#111110]" aria-hidden="true" />
                          <span>Include financing options with written estimate</span>
                        </p>
                      )}
                    </dd>
                  </div>
                )}
                {confirmedBooking.notes && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#78716C]">Project Notes</dt>
                    <dd className="mt-1 text-[#292524] leading-relaxed">
                      {confirmedBooking.notes}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="bg-[#F3EEE1] border border-[#111110]/10 rounded-2xl p-5 text-sm text-[#57534E] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-[#111110]">Need immediate storm assistance?</p>
                  <p className="text-xs text-[#57534E] mt-0.5">
                    Call Nicholas directly for active leaks or urgent roof tarping.
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-mono font-semibold text-[#111110] hover:underline tabular-nums whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="no-print flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#111110] bg-white hover:bg-[#F3EEE1] border border-[#111110]/20 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Print Confirmation</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#111110] bg-[#F3EEE1] hover:bg-[#EAE3D1] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book Another Estimate</span>
                </button>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-2.5 pl-5 pr-2 py-2 text-sm font-medium text-[#FAF8F2] bg-[#111110] hover:bg-[#262624] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Return to Home</span>
                  <span className="w-7 h-7 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          /* INTERACTIVE BOOKING WORKSPACE */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT: 3-Step Structured Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-8 space-y-7"
            >
              {/* STEP 01: CUSTOMER NEEDS */}
              <section
                id="field-services"
                className="bg-white rounded-[24px] border border-[#111110]/10 p-6 sm:p-8 space-y-6"
              >
                <div className="space-y-1">
                  <p className="font-mono text-xs font-medium text-[#78716C]">01.</p>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#111110]">
                    What can we help you with?
                  </h2>
                  <p className="text-sm text-[#57534E]">
                    Select one or more services so we bring the right inspection tools and
                    material samples.
                  </p>
                </div>

                {errors.services && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 text-sm text-red-800 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.services}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {BOOKING_SERVICES.map((service) => {
                    const isSelected = selectedServices.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleService(service.id)}
                        className={`text-left p-4 rounded-2xl border transition-colors duration-150 cursor-pointer flex items-start justify-between gap-3 ${
                          isSelected
                            ? 'bg-[#F2C94C]/22 border-[#111110] text-[#111110]'
                            : 'bg-[#FBF8F1]/60 border-[#111110]/12 hover:border-[#111110]/35 text-[#111110]'
                        }`}
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-semibold text-[#111110]">
                            {service.label}
                          </p>
                          <p className="text-xs text-[#57534E] leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isSelected
                              ? 'bg-[#111110] border-[#111110] text-[#F2C94C]'
                              : 'border-[#111110]/25 bg-white'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Project Urgency & Optional Assistance */}
                <div className="pt-5 border-t border-[#111110]/10 space-y-5">
                  <div className="space-y-2.5">
                    <label className="block text-sm font-semibold text-[#111110]">
                      Project Timeline
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {URGENCY_OPTIONS.map((option) => {
                        const active = urgency === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setUrgency(option)}
                            className={`px-3 py-2.5 text-xs sm:text-sm font-medium rounded-full border transition-colors cursor-pointer text-center ${
                              active
                                ? 'bg-[#111110] text-[#FAF8F2] border-[#111110]'
                                : 'bg-[#FBF8F1] text-[#44403C] border-[#111110]/15 hover:border-[#111110]/40'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-[#111110]/12 bg-[#FBF8F1]/60 hover:border-[#111110]/30 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={needsInsuranceHelp}
                        onChange={(e) => setNeedsInsuranceHelp(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#111110] rounded-xs cursor-pointer"
                      />
                      <span className="text-sm text-[#44403C]">
                        <strong className="block text-[#111110] font-medium">
                          Storm Damage / Insurance Review
                        </strong>
                        <span className="text-xs text-[#78716C]">
                          Include photo documentation for wind or hail damage
                        </span>
                      </span>
                    </label>

                    <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-[#111110]/12 bg-[#FBF8F1]/60 hover:border-[#111110]/30 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={interestedInFinancing}
                        onChange={(e) => setInterestedInFinancing(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#111110] rounded-xs cursor-pointer"
                      />
                      <span className="text-sm text-[#44403C]">
                        <strong className="block text-[#111110] font-medium">
                          Financing Options
                        </strong>
                        <span className="text-xs text-[#78716C]">
                          Review monthly payment plans during my estimate
                        </span>
                      </span>
                    </label>
                  </div>
                </div>
              </section>

              {/* STEP 02: PREFERRED DATE & ARRIVAL WINDOW */}
              <section
                id="field-preferredDateIso"
                className="bg-white rounded-[24px] border border-[#111110]/10 p-6 sm:p-8 space-y-6"
              >
                <div className="space-y-1">
                  <p className="font-mono text-xs font-medium text-[#78716C]">02.</p>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#111110]">
                    Choose preferred date & arrival window
                  </h2>
                  <p className="text-sm text-[#57534E]">
                    Monday through Saturday on-site visits across Vanceburg and neighboring
                    counties.
                  </p>
                </div>

                {errors.preferredDateIso && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 text-sm text-red-800 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.preferredDateIso}</span>
                  </div>
                )}

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                  {availableDates.map((d) => {
                    const isSelected = preferredDateIso === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setPreferredDateIso(d.iso);
                          if (errors.preferredDateIso) {
                            setErrors((prev) => ({ ...prev, preferredDateIso: undefined }));
                          }
                        }}
                        className={`py-3 px-2 rounded-2xl border text-center transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-[#111110] text-[#FAF8F2] border-[#111110]'
                            : 'bg-[#FBF8F1]/60 text-[#111110] border-[#111110]/12 hover:border-[#111110]/35'
                        }`}
                      >
                        <span
                          className={`block text-[11px] font-medium ${
                            isSelected ? 'text-[#F2C94C]' : 'text-[#78716C]'
                          }`}
                        >
                          {d.dayShort}
                        </span>
                        <span className="block font-mono text-lg font-semibold tabular-nums mt-0.5">
                          {d.dateNum}
                        </span>
                        <span
                          className={`block text-[11px] ${
                            isSelected ? 'text-[#D6D3CD]' : 'text-[#78716C]'
                          }`}
                        >
                          {d.monthShort}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5 pt-2">
                  <label className="block text-sm font-semibold text-[#111110]">
                    Preferred Arrival Window
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {TIME_WINDOWS.map((slot) => {
                      const isSelected = timeWindow === slot.value;
                      return (
                        <button
                          key={slot.value}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setTimeWindow(slot.value)}
                          className={`p-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#F2C94C]/25 border-[#111110] text-[#111110]'
                              : 'bg-[#FBF8F1]/60 border-[#111110]/12 hover:border-[#111110]/35 text-[#44403C]'
                          }`}
                        >
                          <span className="flex items-center gap-2 text-sm font-semibold text-[#111110]">
                            <Clock
                              className={`w-4 h-4 ${
                                isSelected ? 'text-[#111110]' : 'text-[#78716C]'
                              }`}
                              aria-hidden="true"
                            />
                            {slot.label}
                          </span>
                          <span className="block font-mono text-xs text-[#57534E] tabular-nums mt-1 pl-6">
                            {slot.range}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* STEP 03: PROPERTY & CONTACT INFO */}
              <section className="bg-white rounded-[24px] border border-[#111110]/10 p-6 sm:p-8 space-y-6">
                <div className="space-y-1">
                  <p className="font-mono text-xs font-medium text-[#78716C]">03.</p>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#111110]">
                    Property & contact details
                  </h2>
                  <p className="text-sm text-[#57534E]">
                    Your contact details are used solely to confirm your walkthrough and
                    deliver your written estimate.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div id="field-fullName" className="space-y-1.5">
                    <label
                      htmlFor="input-fullName"
                      className="block text-sm font-medium text-[#111110]"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="input-fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="e.g. Jordan Miller"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-[#FBF8F1]/50 text-[#111110] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-offset-0 focus:outline-[#111110] ${
                        errors.fullName ? 'border-red-500' : 'border-[#111110]/18'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="flex items-center gap-1.5 text-xs text-red-700 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div id="field-phone" className="space-y-1.5">
                    <label
                      htmlFor="input-phone"
                      className="block text-sm font-medium text-[#111110]"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="input-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatPhoneInput(e.target.value));
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="606-555-0194"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-4 py-2.5 text-sm font-mono tabular-nums rounded-xl border bg-[#FBF8F1]/50 text-[#111110] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-offset-0 focus:outline-[#111110] ${
                        errors.phone ? 'border-red-500' : 'border-[#111110]/18'
                      }`}
                    />
                    {errors.phone && (
                      <p className="flex items-center gap-1.5 text-xs text-red-700 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div id="field-email" className="space-y-1.5">
                    <label
                      htmlFor="input-email"
                      className="block text-sm font-medium text-[#111110]"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="input-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-[#FBF8F1]/50 text-[#111110] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-offset-0 focus:outline-[#111110] ${
                        errors.email ? 'border-red-500' : 'border-[#111110]/18'
                      }`}
                    />
                    {errors.email && (
                      <p className="flex items-center gap-1.5 text-xs text-red-700 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-sm font-medium text-[#111110]">
                      Preferred Contact Method
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {CONTACT_METHODS.map((method) => {
                        const active = contactMethod === method;
                        return (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setContactMethod(method)}
                            className={`py-2.5 px-2 text-xs font-medium rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[#111110] text-[#FAF8F2] border-[#111110]'
                                : 'bg-[#FBF8F1]/60 text-[#44403C] border-[#111110]/18 hover:border-[#111110]/40'
                            }`}
                          >
                            {method}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div id="field-address" className="space-y-1.5">
                    <label
                      htmlFor="input-address"
                      className="block text-sm font-medium text-[#111110]"
                    >
                      Property Street Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="input-address"
                      type="text"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errors.address) setErrors((p) => ({ ...p, address: undefined }));
                      }}
                      placeholder="142 Oak Ridge Rd"
                      aria-invalid={Boolean(errors.address)}
                      className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-[#FBF8F1]/50 text-[#111110] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-offset-0 focus:outline-[#111110] ${
                        errors.address ? 'border-red-500' : 'border-[#111110]/18'
                      }`}
                    />
                    {errors.address && (
                      <p className="flex items-center gap-1.5 text-xs text-red-700 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="input-cityZip"
                      className="block text-sm font-medium text-[#111110]"
                    >
                      City, State & ZIP
                    </label>
                    <input
                      id="input-cityZip"
                      type="text"
                      value={cityZip}
                      onChange={(e) => setCityZip(e.target.value)}
                      placeholder="Vanceburg, KY 41179"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#111110]/18 bg-[#FBF8F1]/50 text-[#111110] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-offset-0 focus:outline-[#111110]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="input-notes"
                    className="block text-sm font-medium text-[#111110]"
                  >
                    Tell us about your project or specific concerns
                  </label>
                  <textarea
                    id="input-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share approximate square footage, roof pitch, leak location, pole barn dimensions, or any gate/access notes..."
                    className="w-full px-4 py-3 text-sm rounded-xl border border-[#111110]/18 bg-[#FBF8F1]/50 text-[#111110] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-offset-0 focus:outline-[#111110]"
                  />
                </div>

                <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#111110]/10">
                  <p className="text-xs text-[#78716C]">
                    Free on-site estimates with zero obligation.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-between gap-3 pl-6 pr-2 py-2.5 text-sm sm:text-base font-medium text-[#FAF8F2] bg-[#111110] hover:bg-[#262624] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#F2C94C]" aria-hidden="true" />
                      <span>Confirm Appointment Request</span>
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </section>
            </form>

            {/* RIGHT: STICKY OBSIDIAN & SAND LIVE SUMMARY */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="bg-[#111110] text-[#FAF8F2] rounded-[24px] border border-white/10 overflow-hidden">
                <div className="p-6 flex items-center gap-4 border-b border-white/10">
                  <BrandLogo
                    variant="emblem"
                    tone="light"
                    className="h-16 w-auto shrink-0"
                  />
                  <div>
                    <p className="font-display text-base font-semibold text-[#FAF8F2]">
                      Appointment Summary
                    </p>
                    <p className="text-xs text-[#F2C94C] mt-0.5">
                      Free On-Site Estimate
                    </p>
                  </div>
                </div>

                <div className="p-6 space-y-5 text-sm">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#A8A29E]">Selected Services</p>
                    {selectedServiceLabels.length > 0 ? (
                      <ul className="space-y-1.5">
                        {selectedServiceLabels.map((label) => (
                          <li
                            key={label}
                            className="flex items-start gap-2 text-[#FAF8F2] font-medium"
                          >
                            <Check
                              className="w-4 h-4 text-[#F2C94C] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{label}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[#78716C] italic">No service selected yet</p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/10 grid grid-cols-1 gap-3">
                    <div>
                      <p className="text-xs text-[#A8A29E]">Preferred Date</p>
                      <p className="font-semibold text-[#FAF8F2] mt-0.5">
                        {selectedDateObj?.fullLabel || 'Select a date'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A8A29E]">Arrival Window</p>
                      <p className="font-mono text-xs font-medium text-[#F2C94C] tabular-nums mt-0.5">
                        {timeWindow}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A8A29E]">Priority</p>
                      <p className="font-medium text-[#FAF8F2] mt-0.5">{urgency}</p>
                    </div>
                  </div>

                  {(needsInsuranceHelp || interestedInFinancing) && (
                    <div className="pt-4 border-t border-white/10 space-y-1.5 text-xs text-[#D6D3CD]">
                      {needsInsuranceHelp && (
                        <p className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#F2C94C]" aria-hidden="true" />
                          <span>Storm insurance documentation included</span>
                        </p>
                      )}
                      {interestedInFinancing && (
                        <p className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#F2C94C]" aria-hidden="true" />
                          <span>Financing options requested</span>
                        </p>
                      )}
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs text-[#A8A29E]">
                    <p className="font-semibold text-[#FAF8F2] text-sm">Direct Contact</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="flex items-center gap-2 text-[#FAF8F2] hover:text-[#F2C94C] font-mono tabular-nums font-medium"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#F2C94C]" aria-hidden="true" />
                      <span>{BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="flex items-center gap-2 text-[#A8A29E] hover:text-white break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#F2C94C] shrink-0" aria-hidden="true" />
                      <span>{BUSINESS_INFO.email}</span>
                    </a>
                    <p className="flex items-center gap-2 text-[#A8A29E]">
                      <MapPin className="w-3.5 h-3.5 text-[#F2C94C] shrink-0" aria-hidden="true" />
                      <span>{BUSINESS_INFO.location}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Previously Booked Requests on This Device */}
              {savedBookings.length > 0 && (
                <div className="bg-[#F3EEE1] rounded-[24px] border border-[#111110]/10 p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-[#111110]">
                      Your Recent Requests
                    </h3>
                    <span className="font-mono text-xs text-[#57534E] tabular-nums">
                      {savedBookings.length} saved
                    </span>
                  </div>
                  <div className="space-y-3">
                    {savedBookings.map((booking) => (
                      <div
                        key={booking.reference}
                        className="p-3.5 rounded-2xl bg-white border border-[#111110]/8 space-y-1.5 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setConfirmedBooking(booking)}
                            className="font-mono font-semibold text-[#111110] hover:underline cursor-pointer tabular-nums"
                          >
                            {booking.reference}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveSaved(booking.reference)}
                            aria-label={`Remove saved request ${booking.reference}`}
                            className="text-[#78716C] hover:text-red-600 transition-colors cursor-pointer p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="font-medium text-[#111110]">
                          {booking.preferredDateLabel}
                        </p>
                        <p className="text-[#57534E] font-mono tabular-nums">
                          {booking.timeWindow}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
