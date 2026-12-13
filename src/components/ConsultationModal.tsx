import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PROPERTIES } from '../data/properties';
import type { Property, ServiceType } from '../types/realEstate';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProperty?: Property | null;
  initialService?: ServiceType;
}

const SERVICES: ServiceType[] = [
  'Private Viewing',
  'Buy Property',
  'Sell Property',
  'Valuation',
  'Architectural Advisory',
];

function localDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 2);
  return localDate(tomorrow);
}

export function ConsultationModal({
  isOpen,
  onClose,
  initialProperty,
  initialService,
}: ConsultationModalProps) {
  const { user, signInWithGoogle, createConsultation, authError } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState<ServiceType>('Private Viewing');
  const [propertyId, setPropertyId] = useState('');
  const [preferredDate, setPreferredDate] = useState(getDefaultDate());
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    persisted: boolean;
    service: string;
    date: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setFullName(user?.displayName || '');
      setPhone('');
      setNotes('');
      setEmail(user?.email || '');
      setServiceType(initialService || (initialProperty ? 'Private Viewing' : 'Buy Property'));
      setPropertyId(initialProperty?.id || '');
      setPreferredDate(getDefaultDate());
      setError(null);
      setConfirmation(null);
    }
  }, [isOpen, initialProperty, initialService]);

  if (!isOpen) return null;

  const selectedProperty = PROPERTIES.find((p) => p.id === propertyId);

  const submitForm = async (requireGoogleSignIn: boolean) => {
    setError(null);
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!preferredDate || preferredDate < localDate(new Date())) {
      setError('Please choose today or a future date.');
      return;
    }

    setSubmitting(true);
    try {
      let activeUser = user;
      if (requireGoogleSignIn && !activeUser) {
        activeUser = await signInWithGoogle();
        if (!activeUser) {
          setError('Sign-in did not complete. Try again or use the demo booking.');
          setSubmitting(false);
          return;
        }
      }

      const result = await createConsultation({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        serviceType,
        propertyId: selectedProperty?.id || '',
        propertyTitle: selectedProperty?.title || '',
        preferredDate,
        notes: notes.trim(),
      });

      setConfirmation({
        persisted: result.persisted,
        service: serviceType,
        date: preferredDate,
      });
    } catch {
      setError('Unable to submit your consultation request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book Private Consultation"
      className="fixed inset-0 z-50 bg-[#090E1A]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-neutral-200 max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-neutral-200">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#9A7B4F] font-semibold">
              Private Client Desk
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0F141E] mt-1">
              Schedule Consultation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-[#090E1A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmation ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#0F141E]">
              {confirmation.persisted ? 'Consultation Request Received' : 'Demo Booking Created'}
            </h3>
            <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
              Your <span className="font-medium text-[#0F141E]">{confirmation.service}</span>{' '}
              appointment for{' '}
              <span className="font-medium text-[#0F141E] tabular-nums">
                {confirmation.date}
              </span>{' '}
              {confirmation.persisted ? 'has been requested.' : 'has been added to this demo session.'}{' '}
              {confirmation.persisted
                ? 'You can track or manage this appointment anytime in your Client Portal.'
                : 'No enquiry was sent. Open Client Portal to view or cancel the sample booking. Your contact information was not stored.'}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-full bg-[#090E1A] text-white text-sm font-medium hover:bg-[#161F33] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void submitForm(false);
            }}
            className="pt-6 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="James Sterling"
                  className="w-full h-11 px-3.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#9A7B4F]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client@sterlingcapital.com"
                  className="w-full h-11 px-3.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#9A7B4F]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Advisory Service
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value as ServiceType)}
                  className="w-full h-11 px-3.5 rounded-lg border border-neutral-300 text-sm bg-white focus:outline-none focus:border-[#9A7B4F]"
                >
                  {SERVICES.map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Preferred Date *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    required
                    min={localDate(new Date())}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full h-11 pl-10 pr-3.5 rounded-lg border border-neutral-300 text-sm tabular-nums focus:outline-none focus:border-[#9A7B4F]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Residence of Interest
                </label>
                <select
                  value={propertyId}
                  onChange={(e) => setPropertyId(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-neutral-300 text-sm bg-white focus:outline-none focus:border-[#9A7B4F]"
                >
                  <option value="">General Portfolio Consultation</option>
                  {PROPERTIES.map((prop) => (
                    <option key={prop.id} value={prop.id}>
                      {prop.title} — {prop.location}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Telephone (Optional)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (310) 555-0192"
                  className="w-full h-11 px-3.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#9A7B4F]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                Private Notes &amp; Requirements
              </label>
              <textarea
                rows={3}
                maxLength={600}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share preferred viewing hours, architectural preferences, or off-market criteria..."
                className="w-full p-3.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#9A7B4F] resize-none"
              />
            </div>

            {!user && <p className="text-xs text-neutral-600 bg-[#F3F1EC] rounded-lg p-3">Portfolio demo: use sample contact details. Guest bookings are not sent to any agent.</p>}
            {(error || authError) && (
              <p className="text-xs text-rose-600 font-medium">{error || authError}</p>
            )}

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              {user ? (
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-full bg-[#090E1A] text-white text-sm font-semibold hover:bg-[#161F33] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting
                    ? 'Saving to Client Portal...'
                    : 'Request Appointment'}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => void submitForm(true)}
                    className="flex-1 py-3.5 px-5 rounded-full bg-[#090E1A] text-white text-sm font-semibold hover:bg-[#161F33] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    Sign In with Google &amp; Save
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="py-3.5 px-5 rounded-full border border-neutral-300 text-[#0F141E] text-sm font-medium hover:border-[#090E1A] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    Create Demo Booking
                  </button>
                </>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
