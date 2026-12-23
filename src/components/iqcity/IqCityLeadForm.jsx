import React, { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  AlertCircle
} from 'lucide-react';

export default function IqCityLeadForm({
  admissionSession = '2027-29',
  preselectedProgram = '',
  onSubmitLead,
  sourceForm = 'iqcityHeroLeadForm',
  compact = false
}) {
  const [form, setForm] = useState({
    fullName: '',
    emailAddress: '',
    phoneNumber: '',
    currentLocation: '',
    specialization: preselectedProgram || ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (preselectedProgram) {
      setForm((prev) => ({ ...prev, specialization: preselectedProgram }));
    }
  }, [preselectedProgram]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (
      !form.fullName.trim() ||
      !form.emailAddress.trim() ||
      !form.phoneNumber.trim() ||
      !form.currentLocation.trim()
    ) {
      setFormError('Please fill all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitLead({
        fullName: form.fullName.trim(),
        email: form.emailAddress.trim(),
        phone: form.phoneNumber.trim(),
        location: form.currentLocation.trim(),
        specialization: form.specialization.trim(),
        sourceForm
      });
    } catch (err) {
      setFormError(err?.message || 'Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl bg-white text-[#32373C] border border-[#7CB56C]/55 shadow-[0_28px_70px_-20px_rgba(3,129,55,0.28)] overflow-hidden">
      {/* Top UWSB Green Accent */}
      <div className="h-1.5 bg-gradient-to-r from-[#038137] via-[#7CB56C] to-[#17A43B]" />

      {/* Responsive UWSB Forest-to-Bright Green Header */}
      <div
        className={`bg-gradient-to-r from-[#038137] to-[#17A43B] text-white ${
          compact ? 'px-4 py-4 sm:px-6' : 'px-5 py-5 sm:px-7 sm:py-6'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/18 border border-white/35 text-white text-[10px] font-bold uppercase tracking-[0.14em]">
            <Sparkles className="w-3 h-3" />
            Admissions {admissionSession}
          </span>
          <span className="text-[11px] font-semibold text-white/90">
            Salt Lake Sector V
          </span>
        </div>
        <h3 className="iqcity-display text-lg sm:text-2xl font-extrabold text-white leading-snug">
          Apply for IQ City MBA {admissionSession}
        </h3>
        <p className="text-white/90 text-xs sm:text-sm mt-1">
          Limited seats available • WB Student Credit Card &amp; Loan Support
        </p>
      </div>

      {/* Form Body */}
      <div className={compact ? 'p-4 sm:p-6 bg-[#F5FAF4]' : 'p-4 sm:p-7 bg-[#F5FAF4]'}>
        {formError && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <form className="space-y-3.5" onSubmit={handleSubmit}>
          <div className="relative">
            <User className="w-4 h-4 text-[#038137]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              name="fullName"
              autoComplete="name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full h-12 rounded-xl bg-white pl-10 pr-4 text-base sm:text-sm font-medium text-[#32373C] placeholder:text-[#32373C]/45 border border-[#038137]/18 focus:border-[#038137] focus:ring-4 focus:ring-[#7CB56C]/25 focus:outline-none transition-all"
              placeholder="Full Name *"
              required
            />
          </div>

          <div className="relative">
            <Mail className="w-4 h-4 text-[#038137]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              name="emailAddress"
              type="email"
              autoComplete="email"
              value={form.emailAddress}
              onChange={(e) => setForm({ ...form, emailAddress: e.target.value })}
              className="w-full h-12 rounded-xl bg-white pl-10 pr-4 text-base sm:text-sm font-medium text-[#32373C] placeholder:text-[#32373C]/45 border border-[#038137]/18 focus:border-[#038137] focus:ring-4 focus:ring-[#7CB56C]/25 focus:outline-none transition-all"
              placeholder="Email Address *"
              required
            />
          </div>

          <div className="relative">
            <Phone className="w-4 h-4 text-[#038137]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              name="phoneNumber"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={form.phoneNumber}
              onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
              className="w-full h-12 rounded-xl bg-white pl-10 pr-4 text-base sm:text-sm font-medium text-[#32373C] placeholder:text-[#32373C]/45 border border-[#038137]/18 focus:border-[#038137] focus:ring-4 focus:ring-[#7CB56C]/25 focus:outline-none transition-all"
              placeholder="Phone Number *"
              required
            />
          </div>

          <div className="relative">
            <MapPin className="w-4 h-4 text-[#038137]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              name="currentLocation"
              type="text"
              autoComplete="address-level2"
              value={form.currentLocation}
              onChange={(e) => setForm({ ...form, currentLocation: e.target.value })}
              className="w-full h-12 rounded-xl bg-white pl-10 pr-4 text-base sm:text-sm font-medium text-[#32373C] placeholder:text-[#32373C]/45 border border-[#038137]/18 focus:border-[#038137] focus:ring-4 focus:ring-[#7CB56C]/25 focus:outline-none transition-all"
              placeholder="Current Location *"
              required
            />
          </div>

          <div className="relative">
            <GraduationCap className="w-4 h-4 text-[#038137]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              name="specialization"
              type="text"
              value={form.specialization}
              onChange={(e) => setForm({ ...form, specialization: e.target.value })}
              className="w-full h-12 rounded-xl bg-white pl-10 pr-4 text-base sm:text-sm font-medium text-[#32373C] placeholder:text-[#32373C]/45 border border-[#038137]/18 focus:border-[#038137] focus:ring-4 focus:ring-[#7CB56C]/25 focus:outline-none transition-all"
              placeholder="Choose Specialization *"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="iq-sheen w-full h-12 sm:h-[3.25rem] rounded-xl bg-gradient-to-r from-[#038137] via-[#17A43B] to-[#038137] text-white font-bold text-sm px-5 shadow-[0_14px_30px_-10px_rgba(3,129,55,0.55)] hover:brightness-105 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-65"
          >
            <span>{submitting ? 'Processing...' : 'Get Admission Details'}</span>
            {!submitting && <ArrowRight className="w-4 h-4 text-white" />}
          </button>
        </form>

        <p className="text-[11px] text-[#32373C]/65 mt-4 text-center flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#038137] shrink-0" />
          <span>
            By submitting, you agree to receive IQ City UWSB MBA {admissionSession} details.
          </span>
        </p>
      </div>
    </div>
  );
}
