import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  ChevronDown,
  Check,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Award,
  AlertCircle
} from 'lucide-react';
import { PREMIUM_EASE } from './IibsAnimations';

const PROGRAM_OPTIONS = [
  { value: 'PGDM — AICTE & NBA Accredited (Global Track)', tag: 'AIU MBA Eq.' },
  { value: 'MBA — Bangalore City University (Dual Specialization)', tag: 'BCU Degree' },
  { value: 'MBA / PGDM in Finance & Financial Analytics', tag: 'Finance' },
  { value: 'MBA / PGDM in Marketing & Digital Strategy', tag: 'Marketing' },
  { value: 'MBA / PGDM in Business Analytics & AI', tag: 'Analytics' },
  { value: 'MBA / PGDM in Human Resource Leadership', tag: 'HR' },
  { value: 'MBA / PGDM in Operations & Supply Chain', tag: 'Operations' }
];

const EXAM_OPTIONS = [
  'CAT / XAT',
  'MAT / CMAT / ATMA',
  'Karnataka PGCET / KMAT',
  'GMAT',
  'Yet to Appear / Not Taken'
];

export default function IibsLeadForm({
  admissionSession = '2027-28',
  preselectedProgram = '',
  onSubmitLead,
  sourceForm = 'iibsHeroLeadForm',
  compact = false
}) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    location: '',
    exam: '',
    specialization: preselectedProgram || PROGRAM_OPTIONS[0].value
  });

  const [errors, setErrors] = useState({});
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [examDropdownOpen, setExamDropdownOpen] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [submitError, setSubmitError] = useState('');

  const programRef = useRef(null);
  const examRef = useRef(null);

  useEffect(() => {
    if (preselectedProgram) {
      setForm((prev) => ({ ...prev, specialization: preselectedProgram }));
    }
  }, [preselectedProgram]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (programRef.current && !programRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (examRef.current && !examRef.current.contains(e.target)) {
        setExamDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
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
    const nextErrors = {};
    const cleanName = form.fullName.trim();
    const digits = form.phone.replace(/\D/g, '');
    const cleanEmail = form.email.trim();

    if (cleanName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validate()) return;

    const cleanName = form.fullName.trim();
    const cleanPhone = form.phone.replace(/\D/g, '').slice(-10);

    setStatus('submitting');
    try {
      await onSubmitLead({
        fullName: cleanName,
        email: form.email.trim(),
        phone: cleanPhone,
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

  const fieldVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, delay: 0.08 + i * 0.05, ease: PREMIUM_EASE }
    })
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2, ease: PREMIUM_EASE }}
      className="relative rounded-2xl bg-white text-[#101B35] border border-[#D6B779]/55 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.55)] overflow-hidden"
    >
      {/* Top Champagne Gold Bar */}
      <div className="h-1.5 bg-gradient-to-r from-[#234B91] via-[#D6B779] to-[#477BFF]" />

      {/* Professional Institutional Form Header */}
      <div className={`bg-[#101B35] text-white ${compact ? 'px-4 py-4 sm:px-6' : 'px-4 py-4 sm:px-6 sm:py-5'}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D6B779]/18 border border-[#D6B779]/45 text-[#D6B779] text-[10px] font-bold uppercase tracking-[0.14em]">
            <Sparkles className="w-3 h-3" />
            Admissions Open {admissionSession}
          </span>
          <span className="text-[11px] font-semibold text-[#DCE8FF]/85">
            Official Partner Desk
          </span>
        </div>
        <h3 className="iibs-display text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug">
          Apply for IIBS Bengaluru MBA / PGDM
        </h3>
        <p className="text-xs text-[#DCE8FF]/80 mt-0.5 leading-relaxed">
          Get official brochure, fee structure &amp; scholarship check up to ₹2.20 Lakhs.
        </p>
      </div>

      {/* Form Body */}
      <div className={compact ? 'p-4 sm:p-5 bg-[#F8F6F0]' : 'p-4 sm:p-6 bg-[#F8F6F0]'}>
        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45, ease: PREMIUM_EASE }}
              className="py-6 text-center flex flex-col items-center"
            >
              <div className="relative mb-4">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1.25, opacity: 0 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full bg-[#D6B779]/45"
                />
                <svg className="w-16 h-16 sm:w-20 sm:h-20 relative z-10" viewBox="0 0 80 80" fill="none">
                  <motion.circle
                    cx="40"
                    cy="40"
                    r="34"
                    fill="#101B35"
                    stroke="#D6B779"
                    strokeWidth="3"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: PREMIUM_EASE }}
                  />
                  <motion.path
                    d="M25 41 L35 51 L56 30"
                    stroke="#D6B779"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, delay: 0.2, ease: PREMIUM_EASE }}
                  />
                </svg>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCE8FF] text-[#234B91] text-[10px] font-bold uppercase tracking-[0.14em] mb-2.5">
                Application Registered
              </span>

              <h4 className="iibs-display text-xl sm:text-2xl font-extrabold text-[#101B35] mb-1.5">
                Thank You, {form.fullName.trim().split(/\s+/)[0]}!
              </h4>
              <p className="text-xs sm:text-sm text-[#101B35]/75 max-w-sm leading-relaxed mb-5">
                Your enquiry for <strong>IIBS Bengaluru ({admissionSession})</strong> is confirmed.
                Our senior MBA Vidya advisor will reach out shortly with the brochure, scholarship
                slab &amp; GD/PI schedule.
              </p>

              <div className="w-full rounded-xl bg-white border border-[#EDE5D8] p-3.5 text-left text-xs space-y-2 mb-5">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-2">
                  <span className="text-[#101B35]/55 font-medium">Selected Track</span>
                  <span className="font-bold text-[#101B35] sm:text-right">
                    {form.specialization}
                  </span>
                </div>
                <div className="flex justify-between gap-2 pt-1.5 border-t border-[#F8F6F0]">
                  <span className="text-[#101B35]/55 font-medium">Admission Batch</span>
                  <span className="font-bold text-[#234B91]">{admissionSession}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setForm({
                    fullName: '',
                    phone: '',
                    email: '',
                    location: '',
                    exam: '',
                    specialization: PROGRAM_OPTIONS[0].value
                  });
                  setErrors({});
                  setStatus('idle');
                }}
                className="text-xs font-bold text-[#234B91] hover:text-[#101B35] underline underline-offset-4 cursor-pointer"
              >
                Submit another enquiry
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial="hidden"
              animate="visible"
              className="space-y-3.5"
              noValidate
            >
              {/* Row 1: Full Name */}
              <motion.div custom={0} variants={fieldVariants}>
                <label
                  htmlFor={`${sourceForm}-name`}
                  className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#101B35]/80 mb-1.5"
                >
                  Candidate Full Name <span className="text-[#234B91]">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#234B91]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id={`${sourceForm}-name`}
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Aarav Sharma"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className={`w-full h-12 rounded-xl bg-white pl-10 pr-3.5 text-base sm:text-sm font-medium text-[#101B35] placeholder:text-[#101B35]/40 border transition-all outline-none ${
                      errors.fullName
                        ? 'border-red-400 ring-2 ring-red-100'
                        : 'border-[#101B35]/15 focus:border-[#477BFF] focus:ring-4 focus:ring-[#477BFF]/15'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-[11px] font-semibold text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.fullName}
                  </p>
                )}
              </motion.div>

              {/* Row 2: Mobile (+91) & Email (Stacked on Phone, 2-col on Tablet/Desktop) */}
              <motion.div
                custom={1}
                variants={fieldVariants}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                <div>
                  <label
                    htmlFor={`${sourceForm}-phone`}
                    className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#101B35]/80 mb-1.5"
                  >
                    Mobile Number <span className="text-[#234B91]">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 inline-flex items-center gap-1 text-xs font-bold text-[#234B91] pr-2 border-r border-[#101B35]/15 select-none">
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
                      className={`w-full h-12 rounded-xl bg-white pl-[4.4rem] pr-3 text-base sm:text-sm font-medium text-[#101B35] placeholder:text-[#101B35]/40 border transition-all outline-none ${
                        errors.phone
                          ? 'border-red-400 ring-2 ring-red-100'
                          : 'border-[#101B35]/15 focus:border-[#477BFF] focus:ring-4 focus:ring-[#477BFF]/15'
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
                    className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#101B35]/80 mb-1.5"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#234B91]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id={`${sourceForm}-email`}
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={`w-full h-12 rounded-xl bg-white pl-10 pr-3 text-base sm:text-sm font-medium text-[#101B35] placeholder:text-[#101B35]/40 border transition-all outline-none ${
                        errors.email
                          ? 'border-red-400 ring-2 ring-red-100'
                          : 'border-[#101B35]/15 focus:border-[#477BFF] focus:ring-4 focus:ring-[#477BFF]/15'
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
              </motion.div>

              {/* Row 3: City & Entrance Exam */}
              <motion.div
                custom={2}
                variants={fieldVariants}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                <div>
                  <label
                    htmlFor={`${sourceForm}-location`}
                    className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#101B35]/80 mb-1.5"
                  >
                    Current City / State
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#234B91]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id={`${sourceForm}-location`}
                      type="text"
                      autoComplete="address-level2"
                      placeholder="e.g. Bengaluru, Kolkata"
                      value={form.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      className="w-full h-12 rounded-xl bg-white pl-10 pr-3 text-base sm:text-sm font-medium text-[#101B35] placeholder:text-[#101B35]/40 border border-[#101B35]/15 focus:border-[#477BFF] focus:ring-4 focus:ring-[#477BFF]/15 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Entrance Exam Selector */}
                <div className="relative" ref={examRef}>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#101B35]/80 mb-1.5">
                    Entrance Exam
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setExamDropdownOpen((o) => !o);
                      setDropdownOpen(false);
                    }}
                    aria-expanded={examDropdownOpen}
                    className={`w-full h-12 rounded-xl bg-white pl-10 pr-3 text-left border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                      examDropdownOpen
                        ? 'border-[#477BFF] ring-4 ring-[#477BFF]/15'
                        : 'border-[#101B35]/15 hover:border-[#234B91]/40'
                    }`}
                  >
                    <Award className="w-4 h-4 text-[#234B91]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <span
                      className={`text-base sm:text-sm font-medium truncate ${
                        form.exam ? 'text-[#101B35]' : 'text-[#101B35]/45'
                      }`}
                    >
                      {form.exam || 'Select exam (optional)'}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#234B91] shrink-0 transition-transform duration-200 ${
                        examDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {examDropdownOpen && (
                      <motion.ul
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                        className="absolute z-40 mt-1.5 w-full rounded-xl bg-white border border-[#DCE8FF] shadow-2xl p-1.5 space-y-0.5"
                      >
                        {EXAM_OPTIONS.map((exam) => {
                          const active = form.exam === exam;
                          return (
                            <li key={exam}>
                              <button
                                type="button"
                                onClick={() => {
                                  updateField('exam', exam);
                                  setExamDropdownOpen(false);
                                }}
                                className={`w-full px-3 py-2.5 rounded-lg text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#DCE8FF]/65 text-[#101B35] font-semibold'
                                    : 'text-[#101B35]/80 hover:bg-[#F8F6F0]'
                                }`}
                              >
                                <span>{exam}</span>
                                {active && <Check className="w-3.5 h-3.5 text-[#234B91] shrink-0" />}
                              </button>
                            </li>
                          );
                        })}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Row 4: Preferred Program & Specialization Dropdown */}
              <motion.div custom={3} variants={fieldVariants} className="relative" ref={programRef}>
                <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#101B35]/80 mb-1.5">
                  Preferred Program &amp; Track <span className="text-[#234B91]">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setDropdownOpen((o) => !o);
                    setExamDropdownOpen(false);
                  }}
                  aria-expanded={dropdownOpen}
                  className={`relative w-full min-h-[3rem] rounded-xl bg-white pl-10 pr-3.5 py-2.5 text-left border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                    dropdownOpen
                      ? 'border-[#477BFF] ring-4 ring-[#477BFF]/15'
                      : 'border-[#101B35]/15 hover:border-[#234B91]/40'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 text-[#234B91]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <span className="text-sm font-semibold text-[#101B35] leading-snug line-clamp-2 sm:truncate">
                    {form.specialization}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#234B91] shrink-0 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                      className="absolute z-40 mt-1.5 w-full max-h-60 overflow-y-auto rounded-xl bg-white border border-[#DCE8FF] shadow-2xl p-1.5 space-y-0.5"
                    >
                      {PROGRAM_OPTIONS.map((opt) => {
                        const active = form.specialization === opt.value;
                        return (
                          <li key={opt.value}>
                            <button
                              type="button"
                              onClick={() => {
                                updateField('specialization', opt.value);
                                setDropdownOpen(false);
                              }}
                              className={`w-full px-3 py-2.5 rounded-lg text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#DCE8FF]/70 text-[#101B35] font-semibold'
                                  : 'text-[#101B35]/85 hover:bg-[#F8F6F0]'
                              }`}
                            >
                              <span className="leading-snug">{opt.value}</span>
                              <span className="flex items-center gap-1.5 shrink-0">
                                <span className="px-1.5 py-0.5 rounded bg-[#EDE5D8] text-[#101B35] text-[10px] font-bold">
                                  {opt.tag}
                                </span>
                                {active && <Check className="w-3.5 h-3.5 text-[#234B91]" />}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Submission Error Banner */}
              <AnimatePresence>
                {submitError && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Primary Submit CTA */}
              <motion.div custom={4} variants={fieldVariants} className="pt-1">
                <motion.button
                  type="submit"
                  disabled={status === 'submitting'}
                  whileHover={status === 'submitting' ? {} : { y: -1.5 }}
                  whileTap={status === 'submitting' ? {} : { scale: 0.99 }}
                  className="iibs-btn-shimmer w-full h-12 sm:h-[3.25rem] rounded-xl bg-gradient-to-r from-[#101B35] via-[#234B91] to-[#101B35] text-white font-bold text-sm px-5 shadow-[0_14px_30px_-10px_rgba(35,75,145,0.65)] hover:shadow-[0_18px_36px_-10px_rgba(71,123,255,0.6)] transition-shadow flex items-center justify-center gap-2.5 disabled:opacity-75 cursor-pointer"
                >
                  {status === 'submitting' ? (
                    <>
                      <motion.span
                        className="w-4 h-4 rounded-full border-2 border-[#D6B779]/35 border-t-[#D6B779]"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
                      />
                      <span>Submitting Application...</span>
                    </>
                  ) : (
                    <>
                      <span>Apply Now &amp; Get Official Brochure</span>
                      <ArrowRight className="w-4 h-4 text-[#D6B779]" />
                    </>
                  )}
                </motion.button>
              </motion.div>

              {/* Trust & Privacy Strip */}
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-1 text-[11px] text-[#101B35]/65 text-center">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#234B91]" />
                  100% Free Official Counselling
                </span>
                <span className="hidden sm:inline text-[#101B35]/25">•</span>
                <span>Instant Fee &amp; Scholarship Details</span>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
