import React, { useEffect, useState } from 'react';
import {
  Archive,
  Check,
  ExternalLink,
  FileText,
  Inbox,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CREATOR_PROFILE, SERVICES } from '../data/portfolioData';
import { useFirebase } from '../firebase/FirebaseProvider';
import {
  StoredInquiry,
  deleteInquiry,
  submitContactInquiry,
  subscribeToInquiries,
  updateInquiryStatus,
} from '../firebase/inquiriesService';
import {
  ContactFormErrors,
  INQUIRY_CONSTRAINTS,
  validateContactForm,
} from '../utils/portfolioMath';
import { submitToWeb3Forms } from '../services/web3formsService';
import { ContactButton } from './ContactButton';

export interface ContactModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function ContactModal({
  isOpen,
  initialService = SERVICES[0].name,
  onClose,
}: ContactModalProps) {
  const {
    user,
    authReady,
    isAdminUser,
    authBusy,
    authError,
    signInWithGoogle,
    signOutUser,
  } = useFirebase();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [web3Sent, setWeb3Sent] = useState(false);

  const [activeTab, setActiveTab] = useState<'form' | 'inbox'>('form');
  const [inquiries, setInquiries] = useState<StoredInquiry[]>([]);
  const [inboxError, setInboxError] = useState<string | null>(null);

  useEffect(() => {
    setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setSubmittedId(null);
      setWeb3Sent(false);
      setSubmitError(null);
      setErrors({});
      setActiveTab('form');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen && user) {
      return;
    }
    if (!authReady || !user) {
      setInquiries([]);
      setInboxError(null);
      return;
    }
    if (!user.emailVerified) {
      setInquiries([]);
      return;
    }

    const unsubscribe = subscribeToInquiries(
      { isAdmin: isAdminUser, uid: user.uid },
      (items) => {
        setInquiries(items);
        setInboxError(null);
      },
      (err) => {
        setInboxError(
          err.message.includes('Quota exceeded')
            ? 'Firestore daily quota exceeded. Quota resets tomorrow.'
            : 'Unable to load inquiries from Firestore.'
        );
      }
    );

    return () => unsubscribe();
  }, [authReady, user, isAdminUser, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validateContactForm({
      name,
      email,
      service,
      message,
    });
    setErrors(validationErrors);
    setSubmitError(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const [web3Result, firestoreResult] = await Promise.allSettled([
        submitToWeb3Forms({ name, email, service, message }),
        submitContactInquiry({ name, email, service, message }),
      ]);

      const web3Ok =
        web3Result.status === 'fulfilled' && web3Result.value.success;
      const firestoreOk = firestoreResult.status === 'fulfilled';

      if (firestoreOk) {
        setSubmittedId(firestoreResult.value.id);
      }
      setWeb3Sent(web3Ok);

      if (web3Ok || firestoreOk) {
        setSubmitted(true);
      } else {
        const web3Msg =
          web3Result.status === 'rejected'
            ? web3Result.reason instanceof Error
              ? web3Result.reason.message
              : String(web3Result.reason)
            : 'Email delivery failed.';
        const fsMsg =
          firestoreResult.status === 'rejected'
            ? firestoreResult.reason instanceof Error
              ? firestoreResult.reason.message
              : String(firestoreResult.reason)
            : '';

        if (fsMsg.includes('Quota exceeded')) {
          setSubmitError(
            `${web3Msg} Daily Firestore quota was also exceeded. Please email directly below.`
          );
        } else {
          setSubmitError(
            'Could not send your inquiry right now. Please try again or use Email directly.'
          );
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitError(null);
    setSubmittedId(null);
    setWeb3Sent(false);
    setSubmitted(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[32px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] text-[#D7E2EA] p-6 sm:p-8 my-auto"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60">
                  {CREATOR_PROFILE.fullName}
                </p>
                <h3
                  id="contact-modal-title"
                  className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mt-1"
                >
                  Let&apos;s Collaborate
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="cursor-pointer p-2.5 rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 sm:gap-8">
              {/* Direct Info Column */}
              <div className="md:col-span-2 flex flex-col justify-between gap-6 border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-6">
                <div className="space-y-4 text-sm">
                  <a
                    href={`mailto:${CREATOR_PROFILE.email}`}
                    className="flex items-center gap-3 text-[#D7E2EA] hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-[#BBCCD7]" aria-hidden="true" />
                    <span>{CREATOR_PROFILE.email}</span>
                  </a>

                  <a
                    href={`tel:${CREATOR_PROFILE.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 text-[#D7E2EA] hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0 text-[#BBCCD7]" aria-hidden="true" />
                    <span>{CREATOR_PROFILE.phone}</span>
                  </a>

                  <div className="flex items-center gap-3 text-[#D7E2EA]/80">
                    <MapPin className="w-4 h-4 shrink-0 text-[#BBCCD7]" aria-hidden="true" />
                    <span>{CREATOR_PROFILE.location}</span>
                  </div>
                </div>

                <div className="space-y-3 text-xs uppercase tracking-widest">
                  <a
                    href={CREATOR_PROFILE.cvPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:opacity-75 transition-opacity"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV (PDF)</span>
                  </a>

                  <div className="flex flex-wrap gap-4 pt-1 text-[#D7E2EA]/70">
                    <a
                      href={CREATOR_PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <a
                      href={CREATOR_PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white transition-colors"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <a
                      href={CREATOR_PROFILE.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white transition-colors"
                    >
                      <span>Portfolio</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Firebase Google Account / Inbox Control */}
                  <div className="pt-3 border-t border-white/10 space-y-2 normal-case tracking-normal">
                    {user ? (
                      <div className="space-y-2">
                        <p className="text-[11px] text-[#BBCCD7]/75 truncate">
                          Signed in as {user.email ?? user.displayName}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setActiveTab(activeTab === 'form' ? 'inbox' : 'form')
                            }
                            className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/35 px-3 py-1.5 text-[11px] uppercase tracking-wider text-[#D7E2EA] hover:bg-white/10 transition-colors"
                          >
                            <Inbox className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {activeTab === 'inbox'
                                ? 'New Inquiry'
                                : `${isAdminUser ? 'Admin Inbox' : 'My Inquiries'} (${inquiries.length})`}
                            </span>
                          </button>
                          <button
                            type="button"
                            disabled={authBusy}
                            onClick={() => void signOutUser()}
                            className="cursor-pointer inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] uppercase tracking-wider text-[#D7E2EA]/65 hover:text-white transition-colors"
                          >
                            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={authBusy}
                        onClick={() => void signInWithGoogle()}
                        className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-[11px] uppercase tracking-wider text-[#D7E2EA]/80 hover:text-white hover:border-white/35 transition-colors disabled:opacity-50"
                      >
                        <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{authBusy ? 'Signing in...' : 'Sign in with Google'}</span>
                      </button>
                    )}
                    {authError && (
                      <p role="alert" className="text-[11px] text-rose-400">
                        {authError}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Form OR Live Firestore Inbox */}
              <div className="md:col-span-3">
                {activeTab === 'inbox' && user ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold uppercase tracking-widest text-white">
                        {isAdminUser ? 'Firestore Inquiries Inbox' : 'Your Saved Inquiries'}
                      </h4>
                      <span className="text-xs text-[#BBCCD7]/70">
                        {inquiries.length} total
                      </span>
                    </div>

                    {inboxError && (
                      <p role="alert" className="text-xs text-rose-400">
                        {inboxError}
                      </p>
                    )}

                    {inquiries.length === 0 ? (
                      <div className="rounded-2xl border border-white/10 bg-[#141414] p-6 text-center text-xs text-[#D7E2EA]/70">
                        No saved inquiries yet.
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                        {inquiries.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-2xl border border-white/15 bg-[#141414] p-4 space-y-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-white truncate">
                                  {item.name} · {item.email}
                                </p>
                                <p className="text-[11px] uppercase tracking-wider text-[#BBCCD7]/75">
                                  {item.service}
                                </p>
                              </div>
                              <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-[#D7E2EA]">
                                {item.status}
                              </span>
                            </div>

                            <p className="text-xs font-light text-[#D7E2EA]/85 leading-relaxed">
                              {item.message}
                            </p>

                            {isAdminUser && (
                              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                                {item.status === 'new' && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void updateInquiryStatus(item.id, 'reviewed')
                                    }
                                    className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-wider text-white hover:bg-white/10"
                                  >
                                    <Check className="w-3 h-3" aria-hidden="true" />
                                    <span>Mark Reviewed</span>
                                  </button>
                                )}
                                {item.status !== 'archived' && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void updateInquiryStatus(item.id, 'archived')
                                    }
                                    className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-wider text-[#D7E2EA]/80 hover:bg-white/10"
                                  >
                                    <Archive className="w-3 h-3" aria-hidden="true" />
                                    <span>Archive</span>
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => void deleteInquiry(item.id)}
                                  className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-rose-400/30 px-3 py-1 text-[10px] uppercase tracking-wider text-rose-300 hover:bg-rose-500/10 ml-auto"
                                >
                                  <Trash2 className="w-3 h-3" aria-hidden="true" />
                                  <span>Delete</span>
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : submitted ? (
                  <div className="flex flex-col items-start justify-center h-full py-6 space-y-4">
                    <div className="w-11 h-11 rounded-full bg-white text-[#0C0C0C] flex items-center justify-center">
                      <Check className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h4 className="text-xl font-semibold uppercase tracking-wide text-white">
                      {web3Sent && submittedId
                        ? 'Inquiry Sent & Saved'
                        : web3Sent
                          ? 'Inquiry Sent'
                          : 'Inquiry Saved'}
                    </h4>
                    <p className="text-sm font-light text-[#D7E2EA]/80 leading-relaxed">
                      Thanks, {name.trim()}. Your inquiry for{' '}
                      <span className="text-white font-medium">{service}</span>{' '}
                      {web3Sent && submittedId
                        ? `has been sent and saved securely (Ref: ${submittedId}).`
                        : web3Sent
                          ? 'has been sent via email.'
                          : `was saved securely (Ref: ${submittedId}), though automated email delivery failed.`}{' '}
                      You can also open your email client to follow up directly at{' '}
                      {CREATOR_PROFILE.email}.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={`mailto:${CREATOR_PROFILE.email}?subject=${encodeURIComponent(
                          `Portfolio Inquiry — ${service}`
                        )}&body=${encodeURIComponent(
                          `Name: ${name}\nEmail: ${email}\nService: ${service}\nReference: ${submittedId ?? ''}\n\n${message}`
                        )}`}
                        className="rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
                      >
                        Open Email Client
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="cursor-pointer rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/70 hover:text-white transition-colors"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-rose-400/40 bg-rose-950/30 px-4 py-2.5 text-xs text-rose-300"
                      >
                        {submitError}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs uppercase tracking-widest text-[#D7E2EA]/70 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        maxLength={INQUIRY_CONSTRAINTS.name.maxLength}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Alex Morgan"
                        className="w-full rounded-xl border border-white/20 bg-[#141414] px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#D7E2EA] focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs uppercase tracking-widest text-[#D7E2EA]/70 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={INQUIRY_CONSTRAINTS.email.maxLength}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@studio.com"
                        className="w-full rounded-xl border border-white/20 bg-[#141414] px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#D7E2EA] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs uppercase tracking-widest text-[#D7E2EA]/70 mb-1.5"
                      >
                        Service
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-[#141414] px-4 py-2.5 text-sm text-white focus:border-[#D7E2EA] focus:outline-none"
                      >
                        {SERVICES.map((item) => (
                          <option key={item.number} value={item.name}>
                            {item.number} — {item.name} ({item.startingRate})
                          </option>
                        ))}
                        {!SERVICES.some((item) => item.name === service) && (
                          <option value={service}>{service}</option>
                        )}
                      </select>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="contact-message"
                          className="block text-xs uppercase tracking-widest text-[#D7E2EA]/70"
                        >
                          Project Details
                        </label>
                        <span className="text-[11px] tabular-nums text-[#D7E2EA]/45">
                          {message.trim().length} / {INQUIRY_CONSTRAINTS.message.maxLength}
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={3}
                        maxLength={INQUIRY_CONSTRAINTS.message.maxLength}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        placeholder="Tell me about your web app, SaaS, 3D UI, or security goals..."
                        className="w-full rounded-xl border border-white/20 bg-[#141414] px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#D7E2EA] focus:outline-none resize-none"
                      />
                      {errors.message && (
                        <p role="alert" className="mt-1 text-xs text-rose-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex justify-end">
                      <ContactButton
                        type="submit"
                        disabled={submitting}
                        label={submitting ? 'Sending...' : 'Send Inquiry'}
                      />
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
