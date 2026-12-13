import { useState } from 'react';
import { Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { ServiceType } from '../types/realEstate';

interface FooterProps {
  onOpenStory: () => void;
  onOpenConsultation: (service?: ServiceType) => void;
  onOpenLegal: (docType: 'privacy' | 'terms') => void;
  onOpenPortal: () => void;
}

export function Footer({
  onOpenStory,
  onOpenConsultation,
  onOpenLegal,
  onOpenPortal,
}: FooterProps) {
  const { user, subscribeNewsletter } = useAuth();
  const [email, setEmail] = useState(user?.email || '');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle',
  );
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    try {
      const result = await subscribeNewsletter(trimmed);
      setStatus('success');
      setFeedback(
        result.persisted
          ? 'Subscribed to Valmont Market Intelligence in your member account.'
          : 'Demo completed. No email was stored and no real newsletter subscription was created.',
      );
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Unable to subscribe right now. Please try again.');
    }
  };

  return (
    <footer className="bg-[#090E1A] text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <a href="#" className="inline-flex items-center gap-2.5">
              <span className="w-7 h-7 bg-white text-[#090E1A] font-serif font-semibold text-lg flex items-center justify-center rounded-sm">
                V
              </span>
              <span className="font-serif text-lg tracking-[0.24em] font-semibold">
                VALMONT
              </span>
            </a>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              Curating architectural residences and private estates across 12
              international advisory offices.
            </p>
            <button
              type="button"
              onClick={onOpenPortal}
              className="text-xs text-[#E6C79C] hover:underline cursor-pointer"
            >
              {user ? `Signed in as ${user.displayName || user.email}` : 'Access Client Portal →'}
            </button>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <button
                  type="button"
                  onClick={onOpenStory}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Our Philosophy
                </a>
              </li>
              <li>
                <a
                  href="#insights"
                  className="hover:text-white transition-colors"
                >
                  Market Intelligence
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Private Viewing')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Buy Property')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Buy Property
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Sell Property')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Sell Property
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Valuation')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Valuation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Architectural Advisory')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Consulting
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white mb-3">
              Newsletter
            </h3>
            <p className="text-sm text-neutral-400 mb-4">
              Subscribe for exclusive listings and market insights.
            </p>
            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Your email address"
                aria-label="Email address for newsletter"
                className="w-full h-11 px-4 rounded-lg bg-[#141B2D] border border-white/10 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#9A7B4F]"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full h-11 rounded-lg bg-white text-[#090E1A] text-sm font-semibold hover:bg-neutral-100 transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
              </button>
              {status === 'success' && (
                <p className="flex items-center gap-1.5 text-xs text-emerald-400">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{feedback}</span>
                </p>
              )}
              {status === 'error' && (
                <p className="text-xs text-rose-400">{feedback}</p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© 2026 Valmont Estates. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-neutral-300 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-neutral-300 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
