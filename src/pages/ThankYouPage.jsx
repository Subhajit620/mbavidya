import React, { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  CalendarCheck2,
  FileText,
  GraduationCap,
  MessageCircle,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  UserCheck
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const EASE = [0.22, 1, 0.36, 1];
const INITIAL_SECONDS = 15;

export default function ThankYouPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { settings, whatsappClean } = useSiteData();
  const [countdown, setCountdown] = useState(INITIAL_SECONDS);
  const [paused, setPaused] = useState(false);

  const source = (searchParams.get('source') || '').toLowerCase();
  const chosenCountry = searchParams.get('country') || '';
  const urlName = searchParams.get('name') || '';

  let storedName = '';
  try {
    storedName = sessionStorage.getItem('leadName') || '';
  } catch {
    // ignore storage errors
  }

  const fullLeadName = (urlName || storedName).trim();
  const leadFirstName = fullLeadName.split(/\s+/)[0] || '';
  const admissionCycle = settings?.admissionCycle || '2027-29';

  const sourceConfig = {
    iibs: {
      returnPath: '/iibs',
      returnLabel: 'IIBS Page',
      programTitle: `IIBS Bengaluru MBA / PGDM (${admissionCycle})`,
      stats: [
        { value: '₹58 LPA', label: 'Highest MBA Package' },
        { value: '₹11.9 LPA', label: 'Average CTC Package' },
        { value: '100%', label: 'Placement Assistance' }
      ],
      whatsappNum: whatsappClean || '919051772900',
      phoneDisplay: settings?.primaryPhone || '+91 90517 72900'
    },
    'iqcity-united': {
      returnPath: '/iqcity-united',
      returnLabel: 'IQ City UWSB Page',
      programTitle: `IQ City UWSB Kolkata MBA (${admissionCycle})`,
      stats: [
        { value: '#3 WB', label: 'Times B-School 2026' },
        { value: '₹16.42 LPA', label: 'Highest Package' },
        { value: '₹6.85 LPA', label: 'Average CTC' }
      ],
      whatsappNum: whatsappClean || '919051772900',
      phoneDisplay: settings?.primaryPhone || '+91 90517 72900'
    },
    careerguidance: {
      returnPath: '/Careerguidance',
      returnLabel: 'Career Guidance',
      programTitle: `After 10th Stream & Career Guidance (${admissionCycle})`,
      stats: [
        { value: '5 Streams', label: 'Complete Roadmaps' },
        { value: '1-on-1', label: 'Expert Mentorship' },
        { value: '100% Free', label: 'Academic Advisory' }
      ],
      whatsappNum: whatsappClean || '919051772900',
      phoneDisplay: settings?.primaryPhone || '+91 90517 72900'
    },
    iem: {
      returnPath: '/iem',
      returnLabel: 'IEM Page',
      programTitle: `IEM Kolkata MBA (${admissionCycle})`,
      stats: [
        { value: '98%', label: 'Placement Rate' },
        { value: '₹18 LPA', label: 'Highest Package' },
        { value: '500+', label: 'Corporate Partners' }
      ],
      whatsappNum: '916292252486',
      phoneDisplay: '+91 6292 252 486'
    },
    bibs: {
      returnPath: '/bibs',
      returnLabel: 'BIBS Page',
      programTitle: `BIBS Kolkata MBA (${admissionCycle})`,
      stats: [
        { value: '98%', label: 'Placement Rate' },
        { value: '₹13.6 LPA', label: 'Highest Package' },
        { value: '500+', label: 'Corporate Partners' }
      ],
      whatsappNum: '916292252486',
      phoneDisplay: '+91 6292 252 486'
    },
    eiilm: {
      returnPath: '/eiilm',
      returnLabel: 'EIILM Page',
      programTitle: `EIILM Kolkata MBA (${admissionCycle})`,
      stats: [
        { value: '98%', label: 'Placement Rate' },
        { value: '₹25 LPA', label: 'Highest Package' },
        { value: '600+', label: 'Corporate Partners' }
      ],
      whatsappNum: '916292252486',
      phoneDisplay: '+91 6292 252 486'
    },
    'counsellor-application': {
      returnPath: '/counsellor-application',
      returnLabel: 'Counsellor Application',
      programTitle: `Global MBA Counselling${chosenCountry ? ` — ${chosenCountry}` : ''} (${admissionCycle})`,
      stats: [
        { value: '15+', label: 'Study Destinations' },
        { value: '1-on-1', label: 'Expert Advisory' },
        { value: '100%', label: 'Visa & SOP Support' }
      ],
      whatsappNum: '916292252486',
      phoneDisplay: '+91 6292 252 486'
    }
  };

  const active = sourceConfig[source] || {
    returnPath: '/',
    returnLabel: 'MBA Vidya Home',
    programTitle: `MBA Vidya Admissions (${admissionCycle})`,
    stats: [
      { value: '98%', label: 'Placement Support' },
      { value: '₹34 LPA', label: 'Highest Package' },
      { value: '750+', label: 'Corporate Partners' }
    ],
    whatsappNum: whatsappClean || '919051772900',
    phoneDisplay: settings?.primaryPhone || '+91 90517 72900'
  };

  const telHref = `tel:${active.phoneDisplay.replace(/[^+\d]/g, '')}`;
  const whatsappUrl = `https://wa.me/${active.whatsappNum}?text=${encodeURIComponent(
    `Hello MBA Vidya, I just submitted my application for ${active.programTitle}${fullLeadName ? ` (${fullLeadName})` : ''}. Please share the official brochure and next steps.`
  )}`;

  // Refined celebratory confetti burst on mount
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    try {
      confetti({
        particleCount: 75,
        spread: 68,
        origin: { y: 0.45 },
        colors: ['#D6B779', '#477BFF', '#234B91', '#F8F6F0']
      });
    } catch {
      // ignore confetti errors
    }
  }, []);

  // Auto-redirect timer with pause support
  useEffect(() => {
    if (paused) return;
    const iv = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(iv);
          navigate(active.returnPath);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [navigate, active.returnPath, paused]);

  const progressPct = Math.max(0, (countdown / INITIAL_SECONDS) * 100);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#101B35] text-[#101B35] relative overflow-x-clip flex flex-col">
        {/* Subtle Architectural Background & Soft Ambient Glows */}
        <div
          className="pointer-events-none fixed inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(rgba(214,183,121,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(214,183,121,0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px'
          }}
        />
        <div
          className="pointer-events-none fixed -top-32 -left-24 w-[32rem] h-[32rem] rounded-full blur-3xl opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(35,75,145,0.7) 0%, rgba(71,123,255,0.18) 55%, transparent 75%)'
          }}
        />
        <div
          className="pointer-events-none fixed -bottom-32 right-0 w-[34rem] h-[34rem] rounded-full blur-3xl opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(214,183,121,0.28) 0%, rgba(35,75,145,0.35) 55%, transparent 75%)'
          }}
        />

        {/* Top Institutional Utility Header */}
        <header className="relative z-10 border-b border-white/10 bg-[#101B35]/80 backdrop-blur-xl">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <Link
              to="/"
              className="flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#234B91] to-[#477BFF] border border-[#D6B779]/50 flex items-center justify-center text-[#F8F6F0] font-extrabold text-xs tracking-wider">
                MV
              </span>
              <div>
                <p className="text-xs sm:text-sm font-extrabold tracking-tight leading-none">
                  MBA Vidya
                </p>
                <p className="text-[10px] text-[#D6B779] uppercase tracking-[0.16em] mt-0.5">
                  Official Admissions Advisory
                </p>
              </div>
            </Link>

            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/8 border border-white/15 text-xs font-semibold text-[#DCE8FF] hover:border-[#D6B779]/50 hover:text-[#D6B779] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D6B779]" />
              <span className="hidden xs:inline">{active.phoneDisplay}</span>
              <span className="xs:hidden">Call Desk</span>
            </a>
          </div>
        </header>

        {/* Main Confirmation Experience */}
        <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="w-full max-w-3xl rounded-3xl overflow-hidden bg-[#F8F6F0] border border-[#D6B779]/45 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)]"
          >
            {/* Top Champagne Gold Accent */}
            <div className="h-1.5 bg-gradient-to-r from-[#234B91] via-[#D6B779] to-[#477BFF]" />

            {/* Upper Midnight Navy Confirmation Banner */}
            <div className="bg-gradient-to-br from-[#101B35] via-[#172952] to-[#234B91] text-white px-5 py-8 sm:px-10 sm:py-10 text-center relative overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 0%, rgba(214,183,121,0.2), transparent 60%)'
                }}
              />

              <div className="relative z-10 flex flex-col items-center">
                {/* Animated SVG Verified Emblem */}
                <div className="relative mb-5">
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1.35, opacity: 0 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full bg-[#D6B779]/45"
                  />
                  <svg className="w-18 h-18 sm:w-20 sm:h-20 relative z-10" viewBox="0 0 88 88" fill="none">
                    <motion.circle
                      cx="44"
                      cy="44"
                      r="38"
                      fill="#101B35"
                      stroke="#D6B779"
                      strokeWidth="3"
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                    <motion.path
                      d="M27 45 L39 57 L62 33"
                      stroke="#D6B779"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, delay: 0.25, ease: EASE }}
                    />
                  </svg>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D6B779]/15 border border-[#D6B779]/40 text-[#D6B779] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  Application Confirmed
                </span>

                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight !text-white">
                  Thank You{leadFirstName ? `, ${leadFirstName}` : ''}
                </h1>

                <p className="text-sm sm:text-base text-[#DCE8FF]/88 max-w-xl mt-3 leading-relaxed">
                  Your enquiry for{' '}
                  <strong className="text-[#D6B779] font-bold">{active.programTitle}</strong> has
                  been successfully registered with our senior admissions advisory desk.
                </p>
              </div>
            </div>

            {/* Lower Warm Ivory Structured Body */}
            <div className="p-5 sm:p-8 md:p-10 space-y-7">
              {/* Key Institutional Stats */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                {active.stats.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + idx * 0.08, ease: EASE }}
                    className="rounded-2xl bg-white border border-[#EDE5D8] p-3 sm:p-4 text-center shadow-xs"
                  >
                    <div className="text-base sm:text-2xl font-extrabold text-[#101B35] leading-tight">
                      {stat.value}
                    </div>
                    <div className="text-[10px] sm:text-xs font-medium text-[#234B91] mt-1 leading-snug">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* What Happens Next — Clear 3-Step Roadmap */}
              <div className="rounded-2xl bg-white border border-[#EDE5D8] p-4 sm:p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#234B91] mb-4">
                  What Happens Next
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    {
                      icon: UserCheck,
                      step: 'Step 01',
                      title: 'Profile Evaluation',
                      desc: 'A senior advisor reviews your academics & scholarship eligibility.'
                    },
                    {
                      icon: FileText,
                      step: 'Step 02',
                      title: 'Brochure & Fee Slab',
                      desc: 'Receive the official brochure, specialization syllabus & fee sheet.'
                    },
                    {
                      icon: CalendarCheck2,
                      step: 'Step 03',
                      title: 'Priority GD/PI Slot',
                      desc: 'Unlock complimentary GD/PI prep and fast-track interview scheduling.'
                    }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.step} className="flex sm:flex-col items-start gap-3 sm:gap-2">
                        <div className="w-9 h-9 rounded-xl bg-[#DCE8FF]/70 text-[#234B91] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#D6B779]">
                            {item.step}
                          </p>
                          <h2 className="text-sm font-extrabold text-[#101B35]">{item.title}</h2>
                          <p className="text-xs text-[#101B35]/70 mt-0.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link
                  to={active.returnPath}
                  className="h-12 px-4 rounded-xl bg-[#101B35] hover:bg-[#234B91] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <ArrowLeft className="w-4 h-4 text-[#D6B779]" />
                  <span className="truncate">Back to {active.returnLabel}</span>
                </Link>

                <Link
                  to="/colleges"
                  className="h-12 px-4 rounded-xl bg-white hover:bg-[#DCE8FF]/45 border border-[#101B35]/15 text-[#101B35] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <GraduationCap className="w-4 h-4 text-[#234B91]" />
                  <span>Explore 64+ Colleges</span>
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-4 rounded-xl bg-[#D6B779] hover:bg-[#e1c68e] text-[#101B35] font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Countdown Progress Bar + Pause Control */}
              <div className="pt-3 border-t border-[#EDE5D8] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#101B35]/70">
                  <div className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#234B91]" />
                    <span>
                      {paused ? (
                        'Auto-redirect paused'
                      ) : (
                        <>
                          Returning to <strong className="text-[#101B35]">{active.returnLabel}</strong> in{' '}
                          <strong className="text-[#234B91]">{countdown}s</strong>
                        </>
                      )}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#234B91] hover:text-[#101B35] cursor-pointer"
                  >
                    {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                    <span>{paused ? 'Resume Redirect' : 'Stay on Page'}</span>
                  </button>
                </div>

                <div className="w-full h-1.5 rounded-full bg-[#EDE5D8] overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#234B91] via-[#477BFF] to-[#D6B779]"
                    initial={{ width: '100%' }}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.4, ease: 'linear' }}
                  />
                </div>
              </div>
            </div>
          </motion.section>
        </main>
      </div>
    </MotionConfig>
  );
}
