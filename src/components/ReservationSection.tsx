import { FormEvent, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Mail, MapPin, Phone, Users } from 'lucide-react';
import { CULINARY_SERVICES, STUDIO_INFO } from '../data/studioData';

interface ReservationSectionProps {
  preselectedSubject: string;
}

interface FormState {
  guestName: string;
  email: string;
  phone: string;
  date: string;
  seatingTime: string;
  partySize: string;
  experience: string;
  notes: string;
}

export function ReservationSection({ preselectedSubject }: ReservationSectionProps) {
  const [form, setForm] = useState<FormState>({
    guestName: '',
    email: '',
    phone: '',
    date: '2026-12-18',
    seatingTime: '18:00',
    partySize: '2 Guests',
    experience: CULINARY_SERVICES[0].title,
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedSubject) return;
    setForm((prev) => {
      const matchedService = CULINARY_SERVICES.find(
        (s) => s.title.toLowerCase() === preselectedSubject.toLowerCase()
      );
      if (matchedService) {
        return { ...prev, experience: matchedService.title };
      }
      return {
        ...prev,
        notes: prev.notes
          ? prev.notes
          : `Interested in featuring: ${preselectedSubject}`,
      };
    });
  }, [preselectedSubject]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.guestName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.phone.trim().length < 7) {
      setError('Please enter a valid contact phone number.');
      return;
    }
    if (!form.date) {
      setError('Please select a preferred date.');
      return;
    }

    const code = `ME-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 border-t border-[#E6C58D]/15 bg-[#0D0E13]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#E6C58D] tracking-wide mb-3 text-balance">
            Reservations & Studio Inquiries
          </h2>
          <p className="text-sm sm:text-base text-[#A7A197] leading-relaxed">
            Request an evening tasting seating, reserve Amelia Laurent&apos;s Chef&apos;s Counter, or coordinate a private studio dinner in Brooklyn Heights.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Reservation & Inquiry Form */}
          <div className="lg:col-span-7 luxury-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            {submittedRef ? (
              <div className="my-auto py-8 text-center space-y-5">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#E6C58D]/15 border border-[#E6C58D]/40 flex items-center justify-center text-[#E6C58D]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#E6C58D]">
                    Inquiry Received · Reference {submittedRef}
                  </p>
                  <h3 className="font-display text-3xl font-medium text-[#F4EFE6]">
                    Thank you, {form.guestName}
                  </h3>
                  <p className="text-sm text-[#A7A197] max-w-md mx-auto leading-relaxed">
                    Our studio concierge has logged your request for <strong className="text-[#F4EFE6] font-medium">{form.experience}</strong> on{' '}
                    <span className="text-[#F4EFE6] tabular-nums">{form.date}</span> ({form.partySize}). Expect a personal confirmation at{' '}
                    <span className="text-[#E6C58D]">{form.email}</span> during studio hours ({STUDIO_INFO.businessHours}).
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-6 py-2.5 rounded-full border border-[#E6C58D]/40 text-xs font-medium text-[#E6C58D] hover:bg-[#E6C58D]/10 transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="guestName" className="block text-xs font-medium text-[#D6D0C4] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="guestName"
                      type="text"
                      required
                      value={form.guestName}
                      onChange={(e) => setForm({ ...form, guestName: e.target.value })}
                      placeholder="Evelyn Mercer"
                      className="w-full rounded-lg bg-[#0B0C10] border border-[#E6C58D]/25 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#6D6860] focus:outline-none focus:border-[#E6C58D]"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-[#D6D0C4] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="guest@domain.example"
                      className="w-full rounded-lg bg-[#0B0C10] border border-[#E6C58D]/25 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#6D6860] focus:outline-none focus:border-[#E6C58D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-medium text-[#D6D0C4] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 (202) 555-0192"
                      className="w-full rounded-lg bg-[#0B0C10] border border-[#E6C58D]/25 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#6D6860] focus:outline-none focus:border-[#E6C58D]"
                    />
                  </div>
                  <div>
                    <label htmlFor="experience" className="block text-xs font-medium text-[#D6D0C4] mb-1.5">
                      Experience or Service
                    </label>
                    <select
                      id="experience"
                      value={form.experience}
                      onChange={(e) => setForm({ ...form, experience: e.target.value })}
                      className="w-full rounded-lg bg-[#0B0C10] border border-[#E6C58D]/25 px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:outline-none focus:border-[#E6C58D]"
                    >
                      {CULINARY_SERVICES.map((srv) => (
                        <option key={srv.index} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="date" className="flex items-center gap-1.5 text-xs font-medium text-[#D6D0C4] mb-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#E6C58D]" />
                      Preferred Date
                    </label>
                    <input
                      id="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full rounded-lg bg-[#0B0C10] border border-[#E6C58D]/25 px-3 py-2.5 text-sm text-[#F4EFE6] tabular-nums focus:outline-none focus:border-[#E6C58D]"
                    />
                  </div>
                  <div>
                    <label htmlFor="seatingTime" className="flex items-center gap-1.5 text-xs font-medium text-[#D6D0C4] mb-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#E6C58D]" />
                      Seating
                    </label>
                    <select
                      id="seatingTime"
                      value={form.seatingTime}
                      onChange={(e) => setForm({ ...form, seatingTime: e.target.value })}
                      className="w-full rounded-lg bg-[#0B0C10] border border-[#E6C58D]/25 px-3 py-2.5 text-sm text-[#F4EFE6] tabular-nums focus:outline-none focus:border-[#E6C58D]"
                    >
                      <option value="18:00">6:00 PM Tasting</option>
                      <option value="19:30">7:30 PM Salon</option>
                      <option value="20:45">8:45 PM Late Seating</option>
                      <option value="Custom">Private Event Timing</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="partySize" className="flex items-center gap-1.5 text-xs font-medium text-[#D6D0C4] mb-1.5">
                      <Users className="w-3.5 h-3.5 text-[#E6C58D]" />
                      Party Size
                    </label>
                    <select
                      id="partySize"
                      value={form.partySize}
                      onChange={(e) => setForm({ ...form, partySize: e.target.value })}
                      className="w-full rounded-lg bg-[#0B0C10] border border-[#E6C58D]/25 px-3 py-2.5 text-sm text-[#F4EFE6] focus:outline-none focus:border-[#E6C58D]"
                    >
                      <option value="2 Guests">2 Guests</option>
                      <option value="4 Guests">4 Guests</option>
                      <option value="6 Guests">6 Guests</option>
                      <option value="8–14 Guests (Conservatory)">8–14 Guests (Conservatory)</option>
                      <option value="15–34 Guests (Full Buyout)">15–34 Guests (Full Buyout)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-xs font-medium text-[#D6D0C4] mb-1.5">
                    Dietary Preferences or Celebration Notes
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Allergies, sommelier pairing requests, or occasion details..."
                    className="w-full rounded-lg bg-[#0B0C10] border border-[#E6C58D]/25 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#6D6860] focus:outline-none focus:border-[#E6C58D] resize-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#F29B8D]" role="alert">
                    {error}
                  </p>
                )}

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs text-[#A7A197]">
                    Concierge desk replies within one business day.
                  </span>
                  <button
                    type="submit"
                    className="px-7 py-3 rounded-full text-xs font-semibold tracking-wide gold-gradient-btn transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Submit Reservation Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Studio Directory & Contact Card */}
          <div className="lg:col-span-5 luxury-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="pb-5 border-b border-[#E6C58D]/15">
                <p className="text-xs tracking-[0.14em] uppercase text-[#E6C58D] mb-1.5">
                  Studio Directory
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F4EFE6]">
                  {STUDIO_INFO.brandName}
                </h3>
                <p className="text-sm text-[#A7A197] mt-1">
                  Founded by <span className="text-[#F4EFE6]">{STUDIO_INFO.founder}</span> · {STUDIO_INFO.founderTitle}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#E6C58D] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A7A197] mb-0.5">Brooklyn Studio Address</p>
                    <p className="text-[#F4EFE6] leading-relaxed">{STUDIO_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#E6C58D] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A7A197] mb-0.5">Concierge Telephone</p>
                    <a
                      href={`tel:${STUDIO_INFO.phone}`}
                      className="text-[#F4EFE6] hover:text-[#E6C58D] transition-colors tabular-nums"
                    >
                      {STUDIO_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#E6C58D] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A7A197] mb-0.5">Direct Email</p>
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="text-[#F4EFE6] hover:text-[#E6C58D] transition-colors"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#E6C58D] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A7A197] mb-0.5">Studio & Office Hours</p>
                    <p className="text-[#F4EFE6]">{STUDIO_INFO.businessHours}</p>
                    <p className="text-xs text-[#A7A197] mt-1">{STUDIO_INFO.serviceHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E6C58D]/15 text-xs text-[#A7A197] leading-relaxed">
              Private event tastings, press inquiries, and culinary collaborations are scheduled by appointment through our Brooklyn Heights office.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
