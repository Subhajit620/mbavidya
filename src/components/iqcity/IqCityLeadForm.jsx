import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  Award,
  ChevronDown,
  Check,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  AlertCircle
} from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];

const SPECIALIZATION_OPTIONS = [
  { value: 'MBA — Marketing & Digital Growth', tag: 'Popular' },
  { value: 'MBA — Finance & Financial Markets', tag: 'BFSI' },
  { value: 'MBA — Business Analytics, AI & Systems', tag: 'AI-Enabled' },
  { value: 'MBA — Human Resource Management (HR)', tag: 'Leadership' },
  { value: 'MBA — Operations & Supply Chain', tag: 'Core' },
  { value: 'MBA — Dual Specialization (Undecided)', tag: 'Flexible' }
];

const EXAM_OPTIONS = [
  'CAT / XAT',
  'MAT / CMAT / ATMA',
  'WBJEMAT / JEMAT',
  'Yet to Appear / Not Taken'
];

export default function IqCityLeadForm({
  admissionSession = '2027-28',
  preselectedProgram = '',
  onSubmitLead,
  sourceForm = 'iqcityHeroLeadForm',
  compact = false
}) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    location: '',
    exam: '',
    specialization: preselectedProgram || SPECIALIZATION_OPTIONS[0].value
  });

  const [errors, setErrors] = useState({});
  const [progOpen, setProgOpen] = useState(false);
  const [examOpen, setExamOpen] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [submitError, setSubmitError] = useState('');

  const progRef = useRef(null);
  const examRef = useRef(null);

  useEffect(() => {
    if (preselectedProgram) {
      setForm((prev) => ({ ...prev, specialization: preselectedProgram }));
    }
  }, [preselectedProgram]);

  useEffect(() => {
    const closeOutside = (e) => {
      if (progRef.current && !progRef.current.contains(e.target)) setProgOpen(false);
      if (examRef.current && !examRef.current.contains(e.target)) setExamOpen(false);
    };
    document.addEventListener('mousedown', closeOutside);
    return () => document.removeEventListener('mousedown', closeOutside);
  }, []);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) setSubmitError('');
  };

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (form.phone.replace(/\D/g, '').length < 10)
      next.phone = 'Enter a valid 10-digit mobile number.';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setStatus('submitting');
    try {
      await onSubmitLead({
        fullName: form.fullName.trim(),
        phone: form.phone.replace(/\D/g, '').slice(-10),
        email: form.email.trim(),
        location: form.location.trim(),
        score: form.exam,
        specialization: form.specialization,
        sourceForm
      });
      setStatus('success');
    } catch (err) {
      setSubmitError(err?.message || 'Unable to submit right now. Please try again.');
      setStatus('idle');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
      className="relative rounded-2xl bg-white text-[#32373C] border border-[#7CB56C]/55 shadow-[0_28px_70px_-20px_rgba(3,129,55,0.28)] overflow-hidden"
    >
      <div className="h-1.5 bg-gradient-to-r from-[#038137] via-[#7CB56C] to-[#17A43B]" />

      {/* Official uwsbkolkata.com Green Form Header */}
      <div className="bg-gradient-to-r from-[#038137] to-[#17A43B] text-white px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/18 border border-white/35 text-white text-[10px] font-bold uppercase tracking-[0.14em]">
            <Sparkles className="w-3 h-3" />
            MBA Admissions {admissionSession}
          </span>
          <span className="text-[11px] font-semibold text-white/90">
            Official Partner Desk
          </span>
        </div>
        <h3 className="iqcity-display text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug">
          Apply to IQ City UWSB Kolkata
        </h3>
        <p className="text-xs text-white/88 mt-0.5 leading-relaxed">
          Get official MBA brochure, fee structure &amp; WB Student Credit Card assistance.
        </p>
      </div>

      {/* Form Body */}
      <div className={compact ? 'p-4 sm:p-5 bg-[#F5FAF4]' : 'p-4 sm:p-6 bg-[#F5FAF4]'}>
        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="py-6 text-center flex flex-col items-center"
            >
              <svg className="w-16 h-16 sm:w-20 sm:h-20 mb-4" viewBox="0 0 80 80" fill="none">
                <motion.circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="#0D3B38"
                  stroke="#D99B38"
                  strokeWidth="3"
                  initial={{ scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.45, ease: EASE }}
                />
                <motion.path
                  d="M25 41 L35 51 L56 30"
                  stroke="#D99B38"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
                />
              </svg>
              <span className="px-3 py-1 rounded-full bg-[#E5F1EE] text-[#0D3B38] text-[10px] font-bold uppercase tracking-[0.14em] mb-2">
                Application Registered
              </span>
              <h4 className="iqcity-display text-xl sm:text-2xl font-extrabold text-[#0D3B38] mb-1.5">
                Thank You, {form.fullName.trim().split(/\s+/)[0]}!
              </h4>
              <p className="text-xs sm:text-sm text-[#112423]/75 max-w-sm leading-relaxed mb-5">
                Your enquiry for <strong>IQ City United World School of Business, Kolkata</strong>{' '}
                is confirmed. Our MBA Vidya advisor will reach out shortly with the brochure &amp;
                interview schedule.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm({
                    fullName: '',
                    phone: '',
                    email: '',
                    location: '',
                    exam: '',
                    specialization: SPECIALIZATION_OPTIONS[0].value
                  });
                  setStatus('idle');
                }}
                className="text-xs font-bold text-[#165B56] hover:text-[#0D3B38] underline underline-offset-4 cursor-pointer"
              >
                Submit another enquiry
              </button>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              {/* Full Name */}
              <div>
                <label
                  htmlFor={`${sourceForm}-name`}
                  className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#112423]/80 mb-1.5"
                >
                  Candidate Full Name <span className="text-[#165B56]">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#165B56]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id={`${sourceForm}-name`}
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Ritika Sen"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className={`w-full h-12 rounded-xl bg-white pl-10 pr-3.5 text-base sm:text-sm font-medium text-[#112423] placeholder:text-[#112423]/40 border transition-all outline-none ${
                      errors.fullName
                        ? 'border-red-400 ring-2 ring-red-100'
                        : 'border-[#0D3B38]/18 focus:border-[#165B56] focus:ring-4 focus:ring-[#165B56]/15'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-[11px] font-semibold text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Mobile + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor={`${sourceForm}-phone`}
                    className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#112423]/80 mb-1.5"
                  >
                    Mobile Number <span className="text-[#165B56]">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 inline-flex items-center gap-1 text-xs font-bold text-[#165B56] pr-2 border-r border-[#0D3B38]/15 select-none">
                      <Phone className="w-3.5 h-3.5" />
                      +91
                    </span>
                    <input
                      id={`${sourceForm}-phone`}
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      placeholder="10-digit number"
                      value={form.phone}
                      onChange={(e) =>
                        updateField('phone', e.target.value.replace(/[^\d]/g, '').slice(0, 10))
                      }
                      className={`w-full h-12 rounded-xl bg-white pl-[4.4rem] pr-3 text-base sm:text-sm font-medium text-[#112423] placeholder:text-[#112423]/40 border transition-all outline-none ${
                        errors.phone
                          ? 'border-red-400 ring-2 ring-red-100'
                          : 'border-[#0D3B38]/18 focus:border-[#165B56] focus:ring-4 focus:ring-[#165B56]/15'
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-[11px] font-semibold text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${sourceForm}-email`}
                    className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#112423]/80 mb-1.5"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#165B56]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id={`${sourceForm}-email`}
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={`w-full h-12 rounded-xl bg-white pl-10 pr-3 text-base sm:text-sm font-medium text-[#112423] placeholder:text-[#112423]/40 border transition-all outline-none ${
                        errors.email
                          ? 'border-red-400 ring-2 ring-red-100'
                          : 'border-[#0D3B38]/18 focus:border-[#165B56] focus:ring-4 focus:ring-[#165B56]/15'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-[11px] font-semibold text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* City + Entrance Exam */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor={`${sourceForm}-city`}
                    className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#112423]/80 mb-1.5"
                  >
                    Current City / State
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#165B56]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id={`${sourceForm}-city`}
                      type="text"
                      autoComplete="address-level2"
                      placeholder="e.g. Kolkata, Siliguri"
                      value={form.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      className="w-full h-12 rounded-xl bg-white pl-10 pr-3 text-base sm:text-sm font-medium text-[#112423] placeholder:text-[#112423]/40 border border-[#0D3B38]/18 focus:border-[#165B56] focus:ring-4 focus:ring-[#165B56]/15 transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="relative" ref={examRef}>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#112423]/80 mb-1.5">
                    Entrance Exam
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setExamOpen((o) => !o);
                      setProgOpen(false);
                    }}
                    className="relative w-full h-12 rounded-xl bg-white pl-10 pr-3 text-left border border-[#0D3B38]/18 hover:border-[#165B56]/50 flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <Award className="w-4 h-4 text-[#165B56]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <span
                      className={`text-base sm:text-sm font-medium truncate ${
                        form.exam ? 'text-[#112423]' : 'text-[#112423]/45'
                      }`}
                    >
                      {form.exam || 'Select exam (optional)'}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#165B56] shrink-0 transition-transform ${
                        examOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {examOpen && (
                      <motion.ul
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="absolute z-40 mt-1.5 w-full rounded-xl bg-white border border-[#E5F1EE] shadow-2xl p-1.5 space-y-0.5"
                      >
                        {EXAM_OPTIONS.map((exam) => (
                          <li key={exam}>
                            <button
                              type="button"
                              onClick={() => {
                                updateField('exam', exam);
                                setExamOpen(false);
                              }}
                              className={`w-full px-3 py-2 rounded-lg text-left text-xs sm:text-sm flex items-center justify-between cursor-pointer ${
                                form.exam === exam
                                  ? 'bg-[#E5F1EE] text-[#0D3B38] font-semibold'
                                  : 'text-[#112423]/80 hover:bg-[#F7F6F2]'
                              }`}
                            >
                              <span>{exam}</span>
                              {form.exam === exam && <Check className="w-3.5 h-3.5 text-[#165B56]" />}
                            </button>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Preferred MBA Specialization */}
              <div className="relative" ref={progRef}>
                <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#112423]/80 mb-1.5">
                  Preferred MBA Specialization <span className="text-[#165B56]">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setProgOpen((o) => !o);
                    setExamOpen(false);
                  }}
                  className="relative w-full min-h-[3rem] rounded-xl bg-white pl-10 pr-3.5 py-2.5 text-left border border-[#0D3B38]/18 hover:border-[#165B56]/50 flex items-center justify-between gap-2 cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4 text-[#165B56]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <span className="text-sm font-semibold text-[#112423] leading-snug line-clamp-2 sm:truncate">
                    {form.specialization}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#165B56] shrink-0 transition-transform ${
                      progOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {progOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="absolute z-40 mt-1.5 w-full max-h-60 overflow-y-auto rounded-xl bg-white border border-[#E5F1EE] shadow-2xl p-1.5 space-y-0.5"
                    >
                      {SPECIALIZATION_OPTIONS.map((opt) => (
                        <li key={opt.value}>
                          <button
                            type="button"
                            onClick={() => {
                              updateField('specialization', opt.value);
                              setProgOpen(false);
                            }}
                            className={`w-full px-3 py-2.5 rounded-lg text-left text-xs sm:text-sm flex items-center justify-between gap-2 cursor-pointer ${
                              form.specialization === opt.value
                                ? 'bg-[#E5F1EE] text-[#0D3B38] font-semibold'
                                : 'text-[#112423]/85 hover:bg-[#F7F6F2]'
                            }`}
                          >
                            <span className="leading-snug">{opt.value}</span>
                            <span className="flex items-center gap-1.5 shrink-0">
                              <span className="px-1.5 py-0.5 rounded bg-[#EAE4D8] text-[#0D3B38] text-[10px] font-bold">
                                {opt.tag}
                              </span>
                              {form.specialization === opt.value && (
                                <Check className="w-3.5 h-3.5 text-[#165B56]" />
                              )}
                            </span>
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {submitError && (
                <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{submitError}</span>
                </p>
              )}

              <motion.button
                type="submit"
                disabled={status === 'submitting'}
                whileHover={status === 'submitting' ? {} : { y: -1.5 }}
                whileTap={status === 'submitting' ? {} : { scale: 0.99 }}
                className="iq-sheen w-full h-12 sm:h-[3.25rem] rounded-xl bg-gradient-to-r from-[#038137] via-[#17A43B] to-[#038137] text-white font-bold text-sm px-5 shadow-[0_14px_30px_-10px_rgba(3,129,55,0.55)] flex items-center justify-center gap-2.5 disabled:opacity-75 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <motion.span
                      className="w-4 h-4 rounded-full border-2 border-white/35 border-t-white"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
                    />
                    <span>Registering Application...</span>
                  </>
                ) : (
                  <>
                    <span>Apply Now &amp; Download MBA Brochure</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </>
                )}
              </motion.button>

              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-1 text-[11px] text-[#112423]/65 text-center">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#165B56]" />
                  100% Free Official Counselling
                </span>
                <span className="hidden sm:inline text-[#112423]/25">•</span>
                <span>WB Student Credit Card Support</span>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
