import { useState } from 'react';
import {
  Bookmark,
  Calendar,
  LogOut,
  ShieldCheck,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, PROPERTIES } from '../data/properties';
import type { CurrencyCode, Property } from '../types/realEstate';

interface ClientPortalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  authReason?: string | null;
  onSelectProperty: (property: Property) => void;
  onOpenConsultation: () => void;
}

export function ClientPortalDrawer({
  isOpen,
  onClose,
  authReason,
  onSelectProperty,
  onOpenConsultation,
}: ClientPortalDrawerProps) {
  const {
    user,
    isAdmin,
    currency,
    setCurrency,
    savedProperties,
    consultations,
    allConsultations,
    signInWithGoogle,
    signOut,
    toggleSavedProperty,
    updateSavedNote,
    cancelConsultation,
    updateConsultationStatus,
    authError,
    clearAuthError,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<'saved' | 'consultations' | 'admin'>(
    'saved',
  );
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  if (!isOpen) return null;

  const handleOpenProperty = (propertyId: string) => {
    const found = PROPERTIES.find((p) => p.id === propertyId);
    if (found) {
      onClose();
      onSelectProperty(found);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Valmont Client Portal"
      className="fixed inset-0 z-50 bg-[#090E1A]/65 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between gap-4 sticky top-0 bg-white z-10">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#9A7B4F] font-semibold">
              Valmont Membership
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#0F141E]">
              Client Portal
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Client Portal"
            className="w-10 h-10 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-[#090E1A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex-1 space-y-6">
          {!user && (
            <div className="py-8 space-y-6">
              {authReason && (
                <div className="rounded-xl bg-[#F3F1EC] border border-[#9A7B4F]/30 p-4 text-sm text-[#0F141E]">
                  {authReason}
                </div>
              )}

              <div className="space-y-2">
                <h3 className="font-serif text-3xl font-semibold text-[#0F141E]">
                  Sign in to your private portfolio
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Explore your demo shortlist and sample bookings below without signing in. Google sign-in is optional for cloud sync. Do not enter sensitive information in the demo.
                </p>
              </div>

              <div className="bg-[#F8F7F4] rounded-xl p-5 border border-neutral-200 space-y-3 text-sm text-neutral-700">
                <div className="flex items-center gap-2.5">
                  <Bookmark className="w-4 h-4 text-[#9A7B4F]" />
                  <span>Sync saved properties and personal notes</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-[#9A7B4F]" />
                  <span>Manage private viewings and valuation mandates</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <UserCheck className="w-4 h-4 text-[#9A7B4F]" />
                  <span>Persist preferred display currency (USD / EUR / GBP)</span>
                </div>
              </div>

              {authError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs text-rose-700 flex items-center justify-between gap-2">
                  <span>{authError}</span>
                  <button
                    type="button"
                    onClick={clearAuthError}
                    className="underline cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="w-full py-3.5 px-6 rounded-full bg-[#090E1A] text-white text-sm font-semibold hover:bg-[#161F33] transition-colors cursor-pointer flex items-center justify-center gap-2.5"
              >
                <span>Continue with Google</span>
              </button>
            </div>
          )}
          {(
            <>
              {/* Profile Summary */}
              <div className="bg-[#F8F7F4] border border-neutral-200 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    {user?.photoURL ? (
                      <img
                        src={user?.photoURL}
                        alt={user?.displayName || 'Client avatar'}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full object-cover border border-neutral-200 shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-[#090E1A] text-white font-serif text-lg flex items-center justify-center shrink-0">
                        {(user?.displayName || user?.email || 'V')[0].toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F141E] truncate">
                        {user?.displayName || 'Demo visitor'}
                      </p>
                      <p className="text-xs text-neutral-500 truncate">
                        {user?.email || 'Local demo · not an account'}
                      </p>
                    </div>
                  </div>

                  {user && <button
                    type="button"
                    onClick={() => void signOut()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 text-xs font-medium text-neutral-700 hover:text-[#090E1A] hover:border-[#090E1A] transition-colors cursor-pointer shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>}
                </div>

                <div className="pt-3 border-t border-neutral-200 flex items-center justify-between">
                  <span className="text-xs text-neutral-600">
                    Preferred Valuation Currency
                  </span>
                  <div className="inline-flex items-center p-0.5 bg-white border border-neutral-200 rounded-lg">
                    {(['USD', 'EUR', 'GBP'] as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => void setCurrency(code)}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          currency === code
                            ? 'bg-[#090E1A] text-white'
                            : 'text-neutral-600 hover:text-[#090E1A]'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-1 p-1 bg-[#F3F1EC] rounded-xl">
                <button
                  type="button"
                  onClick={() => setActiveTab('saved')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === 'saved'
                      ? 'bg-white text-[#090E1A] shadow-xs'
                      : 'text-neutral-600 hover:text-[#090E1A]'
                  }`}
                >
                  Shortlist ({savedProperties.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('consultations')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === 'consultations'
                      ? 'bg-white text-[#090E1A] shadow-xs'
                      : 'text-neutral-600 hover:text-[#090E1A]'
                  }`}
                >
                  Bookings ({consultations.length})
                </button>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('admin')}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-1 ${
                      activeTab === 'admin'
                        ? 'bg-[#090E1A] text-white shadow-xs'
                        : 'text-neutral-600 hover:text-[#090E1A]'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Admin ({allConsultations.length})</span>
                  </button>
                )}
              </div>

              {/* Tab Content */}
              {activeTab === 'saved' && (
                <div className="space-y-4">
                  {savedProperties.length === 0 ? (
                    <div className="rounded-xl border border-neutral-200 p-8 text-center">
                      <p className="font-serif text-xl text-[#0F141E] mb-1">
                        Your shortlist is empty
                      </p>
                      <p className="text-xs text-neutral-500">
                        Bookmark any residence from Featured Collections to
                        compare valuations and add private viewing notes.
                      </p>
                    </div>
                  ) : (
                    savedProperties.map((saved) => {
                      const propObj = PROPERTIES.find(
                        (p) => p.id === saved.propertyId,
                      );
                      const isEditing = editingNoteId === saved.propertyId;
                      return (
                        <div
                          key={saved.propertyId}
                          className="rounded-xl border border-neutral-200 p-4 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <button
                                type="button"
                                onClick={() =>
                                  handleOpenProperty(saved.propertyId)
                                }
                                className="font-serif text-xl font-semibold text-[#0F141E] hover:text-[#9A7B4F] text-left cursor-pointer"
                              >
                                {saved.propertyTitle}
                              </button>
                              <p className="text-xs text-neutral-500 tabular-nums mt-0.5">
                                {saved.location} ·{' '}
                                {formatCurrency(saved.priceUsd, currency)}
                              </p>
                            </div>
                            {propObj && (
                              <button
                                type="button"
                                aria-label={`Remove ${saved.propertyTitle}`}
                                onClick={() =>
                                  void toggleSavedProperty(propObj)
                                }
                                className="p-2 text-neutral-400 hover:text-rose-600 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>

                          {isEditing ? (
                            <div className="space-y-2">
                              <textarea
                                rows={2}
                                maxLength={400}
                                value={noteDraft}
                                onChange={(e) => setNoteDraft(e.target.value)}
                                placeholder="Add a sample property note (no sensitive information)..."
                                className="w-full p-2.5 text-xs rounded-lg border border-neutral-300 focus:outline-none focus:border-[#9A7B4F]"
                              />
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    void updateSavedNote(
                                      saved.propertyId,
                                      noteDraft,
                                    );
                                    setEditingNoteId(null);
                                  }}
                                  className="px-3 py-1.5 rounded-md bg-[#090E1A] text-white text-xs font-medium cursor-pointer"
                                >
                                  Save Note
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingNoteId(null)}
                                  className="px-3 py-1.5 rounded-md text-xs text-neutral-600 cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between gap-2 pt-2 border-t border-neutral-100">
                              <p className="text-xs text-neutral-600 italic truncate">
                                {saved.notes || 'No personal notes added yet.'}
                              </p>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingNoteId(saved.propertyId);
                                  setNoteDraft(saved.notes || '');
                                }}
                                className="text-xs font-medium text-[#9A7B4F] hover:underline shrink-0 cursor-pointer"
                              >
                                {saved.notes ? 'Edit Note' : 'Add Note'}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {activeTab === 'consultations' && (
                <div className="space-y-4">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenConsultation();
                      }}
                      className="text-xs font-semibold text-[#9A7B4F] hover:underline cursor-pointer"
                    >
                      + New Appointment
                    </button>
                  </div>

                  {consultations.length === 0 ? (
                    <div className="rounded-xl border border-neutral-200 p-8 text-center">
                      <p className="font-serif text-xl text-[#0F141E] mb-1">
                        No consultations scheduled
                      </p>
                      <p className="text-xs text-neutral-500">
                        Book a private residence viewing or asset valuation
                        mandate from any property card.
                      </p>
                    </div>
                  ) : (
                    consultations.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-neutral-200 p-4 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-semibold text-[#9A7B4F]">
                              {item.serviceType}
                            </p>
                            <p className="font-serif text-lg font-semibold text-[#0F141E]">
                              {item.propertyTitle || 'Portfolio Advisory Session'}
                            </p>
                          </div>
                          <span
                            className={`text-xs font-semibold capitalize ${
                              item.status === 'confirmed'
                                ? 'text-emerald-700'
                                : item.status === 'cancelled'
                                  ? 'text-neutral-400'
                                  : 'text-[#9A7B4F]'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-600 tabular-nums">
                          Preferred Date: {item.preferredDate}
                        </p>
                        {item.notes && (
                          <p className="text-xs text-neutral-500">
                            &ldquo;{item.notes}&rdquo;
                          </p>
                        )}
                        {item.status !== 'cancelled' && (
                          <div className="pt-2 flex justify-end">
                            <button
                              type="button"
                              onClick={() => void cancelConsultation(item.id)}
                              className="text-xs text-rose-600 hover:underline cursor-pointer"
                            >
                              Cancel Request
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'admin' && isAdmin && (
                <div className="space-y-4">
                  {allConsultations.length === 0 ? (
                    <p className="text-sm text-neutral-500 text-center py-8">
                      No client inquiries recorded yet.
                    </p>
                  ) : (
                    allConsultations.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-neutral-200 p-4 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs text-neutral-500">
                              {item.fullName} · {item.email}
                            </p>
                            <p className="font-serif text-lg font-semibold text-[#0F141E]">
                              {item.serviceType}
                              {item.propertyTitle
                                ? ` — ${item.propertyTitle}`
                                : ''}
                            </p>
                          </div>
                          <span className="text-xs font-semibold capitalize text-[#9A7B4F]">
                            {item.status}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-600 tabular-nums">
                          Date: {item.preferredDate}{' '}
                          {item.phone ? `· ${item.phone}` : ''}
                        </p>
                        <div className="pt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              void updateConsultationStatus(
                                item.id,
                                'confirmed',
                              )
                            }
                            className="px-3 py-1 rounded-md bg-emerald-700 text-white text-xs font-medium cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void updateConsultationStatus(
                                item.id,
                                'cancelled',
                              )
                            }
                            className="px-3 py-1 rounded-md border border-neutral-300 text-neutral-700 text-xs font-medium cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
