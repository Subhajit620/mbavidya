import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Cpu,
  CreditCard,
  Expand,
  GraduationCap,
  MapPin,
  Phone,
  Sparkles,
  TrendingUp,
  Users,
  X
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import IqCityLeadForm from '../components/iqcity/IqCityLeadForm';
import '../styles/iqcity.css';

const EASE = [0.22, 1, 0.36, 1];
const CURRENT_YEAR = new Date().getFullYear();

const FOUR_ES = [
  {
    num: '01',
    title: 'Expertise',
    desc: '350+ combined years of faculty leadership trained at IITs, IIMs, and top corporate houses.'
  },
  {
    num: '02',
    title: 'Example',
    desc: 'Real-world business case studies, executive guest masterclasses, and founder meetups.'
  },
  {
    num: '03',
    title: 'Experience',
    desc: 'Live projects, corporate simulations, internships, and quarterly individual mentoring trackers.'
  },
  {
    num: '04',
    title: 'Exposure',
    desc: 'Situated inside Salt Lake Sector V IT Hub — direct access to corporate corridors & Gen AI labs.'
  }
];

const SPECIALIZATIONS = [
  {
    title: 'Marketing & Digital Growth',
    value: 'MBA — Marketing & Digital Growth',
    tag: 'Brand • MarTech',
    image: '/assets/banner/mba-course-presentation.jpg',
    desc: 'Omnichannel brand architecture, B2B revenue pipelines, and live digital growth campaigns.',
    roles: ['Brand Manager', 'Growth Strategist', 'Sales Lead']
  },
  {
    title: 'Finance & Financial Markets',
    value: 'MBA — Finance & Financial Markets',
    tag: 'BFSI • Valuation',
    image: '/assets/banner/mba-course-boardroom.jpg',
    desc: 'Corporate valuation, investment banking fundamentals, financial modelling, and risk analytics.',
    roles: ['Financial Analyst', 'Wealth Advisor', 'Risk Associate']
  },
  {
    title: 'Business Analytics, AI & Systems',
    value: 'MBA — Business Analytics, AI & Systems',
    tag: 'Gen AI • BI',
    image: '/assets/pgdm/executive_working_pros.jpg',
    desc: 'AI-enabled curriculum combining Generative AI prompt engineering and enterprise analytics.',
    roles: ['Business Analyst', 'Data Consultant', 'Product Associate']
  },
  {
    title: 'Human Resource & Operations',
    value: 'MBA — Human Resource Management (HR)',
    tag: 'People • Supply Chain',
    image: '/assets/banner/smart-classroom.jpg',
    desc: 'Talent strategy, people analytics, organizational design, and lean operations management.',
    roles: ['HR Business Partner', 'Talent Lead', 'Operations Manager']
  }
];

const SECTOR_BREAKDOWN = [
  { sector: 'Consulting & Big-4 Advisory', share: 28, color: '#038137' },
  { sector: 'BFSI, Banking & FinTech', share: 26, color: '#17A43B' },
  { sector: 'IT / SaaS & Business Analytics', share: 24, color: '#7CB56C' },
  { sector: 'FMCG, Retail & Operations', share: 22, color: '#32373C' }
];

const CTC_LADDER = [
  { year: '2022', avg: '₹5.0L', pct: 72 },
  { year: '2023', avg: '₹5.4L', pct: 78 },
  { year: '2024', avg: '₹5.9L', pct: 85 },
  { year: '2025', avg: '₹6.4L', pct: 93 },
  { year: '2026', avg: '₹6.85L', pct: 100 }
];

const RECRUITERS_WALL = [
  { name: 'Deloitte', logo: '/assets/recruiters/Deloitte.png' },
  { name: 'PwC', logo: '/assets/recruiters/pwc.png' },
  { name: 'EY', logo: '/assets/recruiters/Ey.png' },
  { name: 'KPMG', logo: '/assets/recruiters/kpmg.jpg' },
  { name: 'Amazon', logo: '/assets/recruiters/Amazon.jpg' },
  { name: 'ITC', logo: '/assets/recruiters/ITC.png' },
  { name: 'ICICI Bank', logo: '/assets/recruiters/icici.png' },
  { name: 'HDFC Bank', logo: '/assets/recruiters/hdfc_logo.png' },
  { name: 'Axis Bank', logo: '/assets/recruiters/axis.png' },
  { name: 'TCS', logo: '/assets/recruiters/tcs.png' },
  { name: 'Infosys', logo: '/assets/recruiters/infosys.jpg' },
  { name: 'Flipkart', logo: '/assets/recruiters/Flipkart-logo.png' }
];

const FACULTY_LIST = [
  { name: 'Dr. Himanshu Sharma', dept: 'Founding Director, IQ City UWSB • Associate Professor' },
  { name: 'Dr. Meenakshi Khemka', dept: 'Senior Faculty — Academic Leadership & Strategy' },
  { name: 'Dr. Amitava Ghosh', dept: 'Professor — Finance & Corporate Valuation' },
  { name: 'Dr. Kumar Saurav', dept: 'Faculty — Analytics & Operations' },
  { name: 'Prof. Sahana Ghosh', dept: 'Faculty — Human Resource & Communication' },
  { name: 'Prof. Parvinder Singh Narang', dept: 'Industry Mentor & Corporate Strategy' }
];

const INDUSTRY_TESTIMONIALS = [
  {
    name: 'Dipankar Mukherjee',
    role: 'Zonal Manager – HR',
    quote:
      'IQ City United World School of Business consistently grooms management graduates with strong business fundamentals, corporate etiquette, and readiness to contribute from Day One.'
  },
  {
    name: 'Rhythm Kaushal',
    role: 'Senior VP – Business Head, Jana Small Finance Bank',
    quote:
      'The experiential learning approach and industry-aligned MBA curriculum at IQ City UWSB create sharp, analytical managers who adapt seamlessly to fast-paced BFSI and corporate roles.'
  },
  {
    name: 'Naveen Kejriwal',
    role: 'HR Head East, G4S Secure Solutions • Ex-Berger Paints India Ltd.',
    quote:
      'With strong industry interface and continuous mentoring, IQ City UWSB students demonstrate impressive communication, problem-solving clarity, and leadership maturity.'
  }
];

const IQ_FAQS = [
  {
    q: 'Is the IQ City UWSB Kolkata MBA AICTE approved and university-affiliated?',
    a: 'Yes. The 2-year full-time MBA is approved by AICTE and affiliated to Vidyasagar University — a State Government, NAAC-accredited, UGC-recognised university.'
  },
  {
    q: 'What is IQ City UWSB’s latest ranking in West Bengal?',
    a: 'IQ City United World School of Business is Ranked #3 in West Bengal overall and Top 3 in B-School Placements in the Times B-School Survey 2026.'
  },
  {
    q: 'Is West Bengal Student Credit Card & Education Loan support available?',
    a: 'Yes. Students can apply through the Government of West Bengal Student Credit Card Scheme as well as nationalized and private bank education loans.'
  },
  {
    q: 'Which entrance exams are accepted for MBA admission?',
    a: 'Valid CAT, XAT, MAT, CMAT, ATMA, or WBJEMAT / JEMAT scores are accepted, followed by Group Discussion and Personal Interview.'
  }
];

export default function IqCityUnitedLandingPage() {
  const navigate = useNavigate();
  const { settings, submitLead } = useSiteData();
  const admissionSession = settings?.admissionCycle || '2027-29';

  const [activeTab, setActiveTab] = useState('pedagogy'); // pedagogy | specializations | campus
  const [selectedProgram, setSelectedProgram] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [chartReplay, setChartReplay] = useState(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const phoneDisplay = settings?.primaryPhone || '+91 90517 72900';
  const telHref = `tel:${phoneDisplay.replace(/[^+\d]/g, '')}`;
  const whatsappClean = (settings?.whatsappNumber || '919051772900').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(
    `Hello MBA Vidya, I want to enquire about MBA Admissions at IQ City United World School of Business (IQ City UWSB), Kolkata (${admissionSession}).`
  )}`;

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `IQ City United World School of Business (UWSB) Kolkata — Ranked #3 WB | MBA ${admissionSession}`;
    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      `IQ City United World School of Business, Salt Lake Sector V, Kolkata. Ranked #3 in West Bengal (Times B-School Survey 2026), AICTE Approved MBA affiliated to Vidyasagar University, Google Cloud Certified Digital Campus.`
    );
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, [admissionSession]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectTrack = (val) => {
    setSelectedProgram(val);
    scrollTo('hero');
  };

  const handleLeadSubmission = async (payload) => {
    await submitLead({
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      location: payload.location,
      score: payload.score || '',
      specialization: payload.specialization,
      program: `IQ City UWSB Kolkata MBA (${admissionSession})`,
      collegeInterest: 'IQ City United World School of Business (IQ City UWSB), Kolkata',
      sourcePage: '/iqcity-united',
      sourceForm: payload.sourceForm
    });
    try {
      sessionStorage.setItem('leadName', payload.fullName);
    } catch {
      // ignore storage errors
    }
    setModalOpen(false);
    navigate(`/thank-you?name=${encodeURIComponent(payload.fullName.trim())}&source=iqcity-united`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="iqcity-page min-h-screen pt-16 selection:bg-[#038137] selection:text-white">
        {/* ==================== SLEEK WHITE EDITORIAL FIXED HEADER ==================== */}
        <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#DCEAD8] shadow-[0_6px_24px_-12px_rgba(3,129,55,0.14)]">
          {/* Animated Scroll Progress Hairline */}
          <motion.div
            style={{ scaleX }}
            className="origin-left h-[3px] bg-gradient-to-r from-[#038137] via-[#7CB56C] to-[#17A43B] absolute bottom-0 inset-x-0"
          />
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <Link
                to="/"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#14191F]/65 hover:text-[#0E5A4C] transition-colors shrink-0"
              >
                <span>←</span>
                <span className="hidden sm:inline">MBA Vidya</span>
              </Link>
              <span className="text-[#E6E3DA]">|</span>
              <button
                type="button"
                onClick={() => scrollTo('hero')}
                className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
              >
                <img
                  src="/assets/iqcity-united/logo.png"
                  alt="IQ City UWSB Official Logo"
                  className="w-10 h-10 object-contain shrink-0"
                />
                <div className="truncate">
                  <p className="iqcity-display text-xs sm:text-sm font-extrabold text-[#14191F] tracking-tight truncate">
                    IQ City UWSB Kolkata
                  </p>
                  <p className="text-[10px] font-bold text-[#0E5A4C] tracking-wider uppercase truncate">
                    <span className="sm:hidden">#3 WB • AICTE MBA</span>
                    <span className="hidden sm:inline">Times B-School #3 WB • Salt Lake Sec V</span>
                  </p>
                </div>
              </button>
            </div>

            <div className="hidden lg:flex items-center gap-5 text-xs font-semibold text-[#14191F]/75">
              {[
                { id: 'apply-band', label: 'Admissions' },
                { id: 'prospectus-tabs', label: 'MBA Prospectus' },
                { id: 'placements-bento', label: 'Placements' },
                { id: 'faculty-faq', label: 'Faculty & FAQ' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="hover:text-[#0E5A4C] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={telHref}
                className="hidden md:inline-flex items-center gap-1.5 text-xs font-bold text-[#14191F] hover:text-[#0E5A4C]"
              >
                <Phone className="w-3.5 h-3.5 text-[#0E5A4C]" />
                <span>{phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => scrollTo('hero')}
                className="iq-sheen px-3.5 sm:px-4 py-2 rounded-full bg-[#038137] hover:bg-[#17A43B] text-white font-bold text-xs tracking-wide transition-colors cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          </div>
        </nav>

        {/* ==================== 1. EDITORIAL HERO WITH CAMPUS PHOTO BACKGROUND ==================== */}
        <header id="hero" className="relative bg-[#038137] pt-6 pb-12 sm:pt-12 sm:pb-16 overflow-hidden">
          {/* Full-Bleed Real Campus Background Photo with Slow Ken Burns Motion */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src="/assets/banner/banner-campus.jpg"
              alt=""
              aria-hidden="true"
              className="iq-ken-burns w-full h-full object-cover object-center opacity-50"
            />
            {/* Official uwsbkolkata.com Soft Mint-to-White Editorial Scrim */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-[#F5FAF4]/88 to-[#E6F4E2]/78" />
            <div
              className="iq-ambient-orb absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(124,181,108,0.28) 0%, rgba(3,129,55,0.14) 55%, transparent 75%)'
              }}
            />
          </div>
          <div className="iq-dot-grid absolute inset-0 opacity-45 pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Editorial Ranking Ribbon */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF4F1] border border-[#0E5A4C]/20 text-[10px] sm:text-xs font-bold text-[#0E5A4C] mb-6 max-w-full"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C97A2B] shrink-0" />
              <span className="uppercase tracking-[0.12em] truncate">
                Times B-School Survey 2026: Ranked #3 in West Bengal • AICTE Approved MBA
              </span>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left 6 Cols: Clean Magazine Typography + Action Row + Seal Strip */}
              <div className="lg:col-span-6 space-y-5">
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: EASE }}
                  className="iqcity-display text-[1.85rem] sm:text-5xl font-extrabold text-[#14191F] leading-[1.12] tracking-tight"
                >
                  Where Kolkata’s Future Leaders Master{' '}
                  <span className="iqcity-serif italic font-semibold text-[#0E5A4C]">
                    AI-Driven Business
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
                  className="text-sm sm:text-base text-[#14191F]/75 leading-relaxed"
                >
                  Pursue a 2-year full-time <strong>AICTE-Approved MBA</strong> affiliated to{' '}
                  <strong>Vidyasagar University</strong> at{' '}
                  <strong>IQ City United World School of Business</strong>, right inside Salt Lake
                  Sector V, Kolkata’s corporate &amp; IT hub.
                </motion.p>

                {/* Primary Hero Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollTo('apply-band')}
                    className="iq-sheen h-12 px-6 rounded-xl bg-[#0E5A4C] hover:bg-[#093D33] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
                  >
                    <span>Apply for MBA {admissionSession}</span>
                    <ArrowRight className="w-4 h-4 text-[#F4CA78]" />
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-12 px-6 rounded-xl bg-white hover:bg-[#EDF4F1] border border-[#14191F]/15 text-[#14191F] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Download Brochure on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 text-[#0E5A4C]" />
                  </a>
                </div>

                {/* Inline Key Numbers Strip (Staggered Entrance + Emerald Top Accent) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3">
                  {[
                    { val: '#3 WB', lbl: 'Times Ranking 2026' },
                    { val: '₹16.42L', lbl: 'Highest Package' },
                    { val: '₹6.85L', lbl: 'Average CTC' },
                    { val: '350+ Yrs', lbl: 'Faculty Experience' }
                  ].map((m, i) => (
                    <motion.div
                      key={m.lbl}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.28 + i * 0.08, ease: EASE }}
                      whileHover={{ y: -3 }}
                      className="rounded-xl bg-white/95 backdrop-blur-sm border border-[#E6E3DA] border-t-2 border-t-[#0E5A4C] px-3 py-2.5 shadow-sm"
                    >
                      <p className="iqcity-display text-base sm:text-lg font-extrabold text-[#0E5A4C]">
                        {m.val}
                      </p>
                      <p className="text-[10px] font-semibold text-[#14191F]/65 mt-0.5 leading-tight">
                        {m.lbl}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Inline Official Seal Badges */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {[
                    { src: '/assets/iqcity-united/badge-aicte.webp', alt: 'AICTE Approved' },
                    { src: '/assets/iqcity-united/badge-google-cloud.webp', alt: 'Google Cloud Certified Campus' },
                    { src: '/assets/iqcity-united/badge-iic.png', alt: 'IIC Certified' }
                  ].map((badge) => (
                    <div
                      key={badge.alt}
                      className="h-12 px-3 rounded-xl bg-white border border-[#E6E3DA] flex items-center justify-center shadow-2xs"
                    >
                      <img
                        src={badge.src}
                        alt={badge.alt}
                        className="h-8 w-auto object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 6 Cols: Mobile-First Lead Form (Moved to Hero) */}
              <div className="lg:col-span-6">
                <IqCityLeadForm
                  admissionSession={admissionSession}
                  preselectedProgram={selectedProgram}
                  onSubmitLead={handleLeadSubmission}
                  sourceForm="iqcityHeroLeadForm"
                />
              </div>
            </div>
          </div>
        </header>

        {/* ==================== 2. DEDICATED FULL-WIDTH RANKINGS & BANNERS SHOWCASE BAND ==================== */}
        <section
          id="apply-band"
          className="scroll-mt-20 relative bg-gradient-to-br from-[#038137] via-[#0F6E35] to-[#17A43B] text-white py-12 sm:py-16 border-y border-[#038137] overflow-hidden"
        >
          <div className="iq-grid-emerald absolute inset-0 opacity-65 pointer-events-none" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left 6 Cols: Quick Admission Brief */}
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 border border-white/20 text-[#F4CA78] text-[10px] font-bold uppercase tracking-[0.16em]">
                  MBA Admissions {admissionSession} • Salt Lake Sector V
                </span>
                <h2 className="iqcity-display text-2xl sm:text-4xl font-extrabold leading-tight !text-white">
                  Fast-Track Your MBA Admission with{' '}
                  <span className="iqcity-serif italic font-semibold text-[#F4CA78]">
                    Zero Counselling Fee
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#EDF4F1]/85 leading-relaxed">
                  Explore IQ City UWSB Kolkata’s official Times B-School Survey 2026 #3 ranking,
                  AICTE approval, and West Bengal Student Credit Card support — tap any showcase
                  card to enlarge.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {[
                    { title: 'University Degree', desc: 'Vidyasagar University (NAAC & UGC) + AICTE' },
                    { title: 'Accepted Exams', desc: 'CAT, XAT, MAT, CMAT, ATMA, WBJEMAT / JEMAT' },
                    { title: 'Loan & Credit Card', desc: 'WB Student Credit Card & Bank Loan Desk' },
                    { title: 'Prime IT Location', desc: 'Infinity Benchmark, Salt Lake Sector V, Kolkata' }
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl bg-white/8 border border-white/15 p-3.5"
                    >
                      <p className="text-xs font-extrabold text-[#F4CA78] uppercase tracking-wider">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#EDF4F1]/90 mt-1 leading-snug">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 6 Cols: Asymmetric Editorial Bento Visual Collage (Moved from Hero) */}
              <div className="lg:col-span-6 space-y-3.5">
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  onClick={() =>
                    setLightboxImg({
                      src: '/assets/iqcity-united/times-ranking-2026.webp',
                      title: 'Ranked #3 in West Bengal — Times B-School Survey 2026',
                      category: 'Official Ranking'
                    })
                  }
                  className="iq-sheen group relative block w-full rounded-2xl overflow-hidden border border-white/20 bg-white shadow-2xl cursor-pointer text-left"
                >
                  <img
                    src="/assets/iqcity-united/times-ranking-2026.webp"
                    alt="IQ City UWSB Ranked 3rd in West Bengal — Times B-School Survey 2026"
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#14191F]/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </motion.button>

                <div className="grid grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImg({
                        src: '/assets/iqcity-united/aicte-approved-banner.webp',
                        title: 'IQ City UWSB Kolkata — AICTE Approved MBA Programme',
                        category: 'Official Approval'
                      })
                    }
                    className="iq-sheen rounded-2xl overflow-hidden border border-white/20 bg-white shadow-lg cursor-pointer"
                  >
                    <img
                      src="/assets/iqcity-united/aicte-approved-banner.webp"
                      alt="AICTE Approved MBA Programme"
                      loading="lazy"
                      className="w-full h-28 sm:h-36 object-cover"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImg({
                        src: '/assets/iqcity-united/student-credit-card.webp',
                        title: 'West Bengal Student Credit Card & Loan Facility',
                        category: 'Financial Support'
                      })
                    }
                    className="iq-sheen rounded-2xl overflow-hidden border border-white/20 bg-white shadow-lg cursor-pointer"
                  >
                    <img
                      src="/assets/iqcity-united/student-credit-card.webp"
                      alt="West Bengal Student Credit Card Facility"
                      loading="lazy"
                      className="w-full h-28 sm:h-36 object-cover"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 3. INTERACTIVE TABBED MBA PROSPECTUS ==================== */}
        <section id="prospectus-tabs" className="scroll-mt-20 bg-[#FAF9F5] py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C97A2B] mb-2">
                  Interactive MBA Prospectus
                </p>
                <h2 className="iqcity-display text-3xl sm:text-4xl font-extrabold text-[#14191F]">
                  Explore IQ City UWSB{' '}
                  <span className="iqcity-serif italic font-semibold text-[#0E5A4C]">
                    Inside Out
                  </span>
                </h2>
              </div>

              {/* Clean Responsive Pill Tabs with Gliding Spring Pill */}
              <div className="flex flex-wrap gap-1.5 bg-white border border-[#E6E3DA] p-1.5 rounded-2xl w-full md:w-auto shadow-xs">
                {[
                  { id: 'pedagogy', label: 'The 4 E’s Pedagogy', icon: BookOpen },
                  { id: 'specializations', label: 'MBA Specializations', icon: Cpu },
                  { id: 'campus', label: 'Campus & Loan Aid', icon: CreditCard }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex-1 md:flex-none px-3.5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        active
                          ? 'text-white'
                          : 'text-[#14191F]/70 hover:text-[#0E5A4C]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="iqProspectusTab"
                          className="absolute inset-0 rounded-xl bg-[#0E5A4C] shadow-sm"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <Icon className="w-3.5 h-3.5 shrink-0 relative z-10" />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'pedagogy' && (
                <motion.div
                  key="pedagogy"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
                >
                  <div className="lg:col-span-6 space-y-3.5">
                    {FOUR_ES.map((e) => (
                      <div
                        key={e.num}
                        className="iq-editorial-card rounded-2xl bg-white border border-[#E6E3DA] p-4 sm:p-5 flex items-start gap-4"
                      >
                        <span className="w-11 h-11 rounded-xl bg-[#EDF4F1] text-[#0E5A4C] font-extrabold text-sm flex items-center justify-center shrink-0">
                          {e.num}
                        </span>
                        <div>
                          <h3 className="iqcity-display text-base sm:text-lg font-extrabold text-[#14191F]">
                            {e.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#14191F]/72 mt-1 leading-relaxed">
                            {e.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="lg:col-span-6 rounded-3xl bg-white border border-[#E6E3DA] p-5 sm:p-6 shadow-sm space-y-4">
                    <img
                      src="/assets/iqcity-united/aicte-approved-banner.webp"
                      alt="IQ City UWSB AICTE Approved"
                      loading="lazy"
                      className="w-full h-auto rounded-2xl border border-[#E6E3DA]"
                    />
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="rounded-xl bg-[#FAF9F5] border border-[#E6E3DA] p-3">
                        <p className="font-extrabold text-[#0E5A4C]">Google Cloud Campus</p>
                        <p className="text-[#14191F]/70 mt-0.5">
                          Gen AI &amp; Prompt Engineering embedded into every semester.
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#FAF9F5] border border-[#E6E3DA] p-3">
                        <p className="font-extrabold text-[#C97A2B]">Quarterly Tracker</p>
                        <p className="text-[#14191F]/70 mt-0.5">
                          Individual mentoring on communication, grooming &amp; aptitude.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'specializations' && (
                <motion.div
                  key="specializations"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                  {SPECIALIZATIONS.map((spec) => (
                    <article
                      key={spec.title}
                      className="iq-editorial-card rounded-2xl bg-white border border-[#E6E3DA] overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-5 h-44 sm:h-auto overflow-hidden bg-[#14191F]">
                        <img
                          src={spec.image}
                          alt={spec.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-between">
                        <div>
                          <span className="inline-block px-2 py-0.5 rounded bg-[#EDF4F1] text-[#0E5A4C] text-[10px] font-bold uppercase tracking-wider mb-1.5">
                            {spec.tag}
                          </span>
                          <h3 className="iqcity-display text-base sm:text-lg font-extrabold text-[#14191F]">
                            {spec.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#14191F]/72 mt-1.5 leading-relaxed">
                            {spec.desc}
                          </p>
                        </div>
                        <div className="pt-3 mt-3 border-t border-[#FAF9F5]">
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {spec.roles.map((r) => (
                              <span
                                key={r}
                                className="px-2 py-0.5 rounded bg-[#FAF9F5] border border-[#E6E3DA] text-[10px] font-semibold text-[#14191F]/80"
                              >
                                {r}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSelectTrack(spec.value)}
                            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0E5A4C] hover:text-[#C97A2B] cursor-pointer"
                          >
                            <span>Select &amp; Apply</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </motion.div>
              )}

              {activeTab === 'campus' && (
                <motion.div
                  key="campus"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center rounded-3xl bg-white border border-[#E6E3DA] p-5 sm:p-8"
                >
                  <div className="lg:col-span-6 space-y-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C97A2B]">
                      <MapPin className="w-4 h-4" />
                      Salt Lake Sector V IT Corridor
                    </span>
                    <h3 className="iqcity-display text-2xl sm:text-3xl font-extrabold text-[#14191F]">
                      Corporate Campus + WB Student Credit Card Facility
                    </h3>
                    <p className="text-sm text-[#14191F]/75 leading-relaxed">
                      Located at <strong>Infinity Benchmark, 9th &amp; 10th Floor, Sector V</strong>,
                      students study steps away from Kolkata’s biggest IT and consulting towers —
                      with full support for the{' '}
                      <strong>West Bengal Student Credit Card Scheme</strong> and bank education
                      loans.
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm font-semibold text-[#14191F]">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0E5A4C] shrink-0" />
                        West Bengal Student Credit Card assistance desk
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0E5A4C] shrink-0" />
                        Smart classrooms, digital library &amp; seminar auditoriums
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0E5A4C] shrink-0" />
                        Diverse cohorts from 10+ Indian states
                      </li>
                    </ul>
                  </div>
                  <div className="lg:col-span-6">
                    <img
                      src="/assets/iqcity-united/student-credit-card.webp"
                      alt="West Bengal Student Credit Card Scheme"
                      loading="lazy"
                      className="w-full h-auto rounded-2xl border border-[#E6E3DA] shadow-md"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ==================== 4. BENTO PLACEMENTS & RECRUITERS WALL ==================== */}
        <section id="placements-bento" className="scroll-mt-20 bg-white py-16 sm:py-24 border-y border-[#E6E3DA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C97A2B] mb-2">
                <TrendingUp className="w-4 h-4" />
                Top 3 Placement Ranking • West Bengal
              </span>
              <h2 className="iqcity-display text-3xl sm:text-4xl font-extrabold text-[#14191F]">
                Placement Outcomes &amp;{' '}
                <span className="iqcity-serif italic font-semibold text-[#0E5A4C]">
                  Recruiter Network
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              {/* Left 6 Cols: Sector Hiring Bars + CTC Progression Ladder */}
              <div className="lg:col-span-6 space-y-5">
                {/* Sector Distribution Card */}
                <div className="rounded-2xl bg-[#FAF9F5] border border-[#E6E3DA] p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="iqcity-display text-base sm:text-lg font-extrabold text-[#14191F]">
                      Sector-Wise Hiring Distribution
                    </h3>
                    <Briefcase className="w-4 h-4 text-[#0E5A4C]" />
                  </div>
                  <div className="space-y-3.5">
                    {SECTOR_BREAKDOWN.map((item, idx) => (
                      <div key={item.sector}>
                        <div className="flex justify-between text-xs font-bold text-[#14191F] mb-1">
                          <span>{item.sector}</span>
                          <span className="text-[#0E5A4C]">{item.share}%</span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-[#E6E3DA] overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: item.color }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.share * 3}%` }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.8, delay: idx * 0.1, ease: EASE }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5-Year Average CTC Horizontal Ladder (Animated + Replay) */}
                <div className="rounded-2xl bg-[#14191F] text-white p-5 sm:p-6 shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#F4CA78] font-bold">
                        5-Year Average CTC Ladder
                      </p>
                      <h3 className="iqcity-display text-base sm:text-lg font-extrabold !text-white">
                        Consistent Upward Package Growth
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-[#0E5A4C] text-[#F4CA78] text-xs font-bold">
                        Peak: ₹16.42 LPA
                      </span>
                      <button
                        type="button"
                        onClick={() => setChartReplay((k) => k + 1)}
                        className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[#F4CA78] text-[11px] font-bold cursor-pointer transition-colors"
                      >
                        ↺ Replay
                      </button>
                    </div>
                  </div>
                  <div key={chartReplay} className="space-y-2.5">
                    {CTC_LADDER.map((row, idx) => (
                      <div key={row.year} className="flex items-center gap-3">
                        <span className="w-10 text-xs font-bold text-white/70 shrink-0">
                          {row.year}
                        </span>
                        <div className="flex-1 h-6 rounded-lg bg-white/10 overflow-hidden p-0.5">
                          <motion.div
                            className={`h-full rounded-md flex items-center justify-end pr-2 text-[11px] font-extrabold ${
                              idx === CTC_LADDER.length - 1
                                ? 'bg-gradient-to-r from-[#C97A2B] to-[#E8A54B] text-white'
                                : 'bg-gradient-to-r from-[#0E5A4C] to-[#1B7A68] text-[#EDF4F1]'
                            }`}
                            initial={{ width: '16%' }}
                            whileInView={{ width: `${row.pct}%` }}
                            viewport={{ once: false, amount: 0.25 }}
                            transition={{ duration: 0.9, delay: idx * 0.09, ease: EASE }}
                          >
                            {row.avg}
                          </motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 6 Cols: Crisp Static 3x4 Recruiter Logo Wall */}
              <div className="lg:col-span-6 rounded-2xl bg-[#FAF9F5] border border-[#E6E3DA] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C97A2B]">
                      200+ Hiring Partners
                    </p>
                    <h3 className="iqcity-display text-lg font-extrabold text-[#14191F]">
                      Top Corporate Recruiters
                    </h3>
                  </div>
                  <Award className="w-5 h-5 text-[#0E5A4C]" />
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {RECRUITERS_WALL.map((rec, idx) => (
                    <motion.div
                      key={rec.name}
                      initial={{ opacity: 0, scale: 0.94 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.45, delay: idx * 0.03, ease: EASE }}
                      whileHover={{ y: -3 }}
                      className="h-16 sm:h-20 rounded-xl bg-white border border-[#E6E3DA] p-3 flex items-center justify-center hover:border-[#0E5A4C]/50 hover:shadow-md transition-all"
                    >
                      <img
                        src={rec.logo}
                        alt={rec.name}
                        loading="lazy"
                        className="max-h-9 sm:max-h-10 max-w-full object-contain"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 5. FACULTY DIRECTORY + FAQ + CAMPUS FOOTER ==================== */}
        <section id="faculty-faq" className="scroll-mt-20 bg-[#FAF9F5] py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Faculty Grid */}
            <div className="mb-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C97A2B] mb-1.5">
                    Meet the Mentors
                  </p>
                  <h2 className="iqcity-display text-2xl sm:text-3xl font-extrabold text-[#14191F]">
                    Distinguished IIT, IIM &amp; Industry Faculty
                  </h2>
                </div>
                <span className="text-xs font-bold text-[#0E5A4C] inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4" /> 350+ Years Combined Experience
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {FACULTY_LIST.map((f) => (
                  <div
                    key={f.name}
                    className="rounded-2xl bg-white border border-[#E6E3DA] p-4 sm:p-5 flex items-center gap-3.5"
                  >
                    <span className="w-11 h-11 rounded-xl bg-[#EDF4F1] text-[#0E5A4C] font-extrabold text-xs flex items-center justify-center shrink-0">
                      {f.name
                        .replace(/^(Dr\.|Prof\.)\s*/i, '')
                        .split(' ')
                        .map((p) => p[0])
                        .slice(0, 2)
                        .join('')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="iqcity-display text-sm sm:text-base font-extrabold text-[#14191F] truncate">
                        {f.name}
                      </h3>
                      <p className="text-xs text-[#14191F]/65 mt-0.5 truncate">{f.dept}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Industry Testimonials (Official uwsbkolkata.com Corporate Voices) */}
            <div className="mb-16">
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#038137] mb-1.5">
                  Corporate Endorsements
                </p>
                <h2 className="iqcity-display text-2xl sm:text-3xl font-extrabold text-[#32373C]">
                  Industry Testimonials —{' '}
                  <span className="iqcity-serif italic font-semibold text-[#038137]">
                    IQ City United World School of Business
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {INDUSTRY_TESTIMONIALS.map((t, idx) => (
                  <motion.blockquote
                    key={t.name}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                    className="iq-editorial-card rounded-2xl bg-white border border-[#DCEAD8] p-5 sm:p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-3xl iqcity-serif text-[#7CB56C] leading-none mb-2">“</div>
                      <p className="text-sm text-[#32373C]/85 leading-relaxed mb-5">{t.quote}</p>
                    </div>
                    <footer className="pt-4 border-t border-[#F5FAF4]">
                      <p className="iqcity-display font-extrabold text-sm text-[#32373C]">
                        {t.name}
                      </p>
                      <p className="text-xs font-semibold text-[#038137] mt-0.5 leading-snug">
                        {t.role}
                      </p>
                    </footer>
                  </motion.blockquote>
                ))}
              </div>
            </div>

            {/* FAQ + Salt Lake Campus Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <h3 className="iqcity-display text-2xl font-extrabold text-[#14191F] mb-5">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-3">
                  {IQ_FAQS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.q}
                        className="rounded-2xl bg-white border border-[#E6E3DA] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <span className="font-bold text-sm sm:text-base text-[#14191F]">
                            {faq.q}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#0E5A4C] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: EASE }}
                            >
                              <p className="px-5 pb-4 text-sm text-[#14191F]/75 leading-relaxed border-t border-[#FAF9F5] pt-3">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-[#14191F] text-white p-6 sm:p-8 space-y-5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4CA78]">
                  <GraduationCap className="w-4 h-4" />
                  Admissions Desk • Batch {admissionSession}
                </span>
                <h3 className="iqcity-display text-2xl font-extrabold !text-white leading-snug">
                  Ready to Apply to IQ City UWSB Kolkata?
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  <strong>Campus Address:</strong> Infinity Benchmark, 9th &amp; 10th Floor, Plot -
                  G1, Block EP &amp; GP, Sector V, Salt Lake, Kolkata, West Bengal – 700091.
                </p>
                <div className="flex flex-col gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="iq-sheen w-full h-12 rounded-xl bg-[#038137] hover:bg-[#17A43B] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <span>Book Free Counselling Slot</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F4CA78]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== MINIMAL EDITORIAL FOOTER ==================== */}
        <footer className="bg-white border-t border-[#E6E3DA] pt-8 pb-20 sm:pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pr-28 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <img
                src="/assets/iqcity-united/logo.png"
                alt="IQ City UWSB Official Logo"
                loading="lazy"
                className="w-11 h-11 object-contain shrink-0"
              />
              <div>
                <p className="iqcity-display text-sm font-extrabold text-[#14191F]">
                  IQ City United World School of Business (IQ City UWSB), Kolkata
                </p>
                <p className="text-xs text-[#14191F]/60 mt-0.5">
                  © {CURRENT_YEAR} Official Admission Partner: MBA Vidya (mbavidya.app/iqcity-united)
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-[#14191F]/75">
              <Link to="/" className="hover:text-[#0E5A4C]">
                MBA Vidya Home
              </Link>
              <a href={telHref} className="hover:text-[#0E5A4C]">
                {phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="text-[#0E5A4C] hover:underline cursor-pointer"
              >
                Request Brochure
              </button>
            </div>
          </div>
        </footer>

        {/* ==================== LIGHTBOX MODAL ==================== */}
        <AnimatePresence>
          {lightboxImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImg(null)}
              className="fixed inset-0 z-[110] bg-[#14191F]/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-white/15 bg-[#14191F] shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setLightboxImg(null)}
                  aria-label="Close image preview"
                  className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#14191F]/85 border border-white/20 text-white hover:text-[#F4CA78] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <img
                  src={lightboxImg.src}
                  alt={lightboxImg.title}
                  className="w-full max-h-[75vh] object-contain bg-[#14191F]"
                />
                <div className="px-5 py-3.5 border-t border-white/10">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#F4CA78] font-bold">
                    {lightboxImg.category}
                  </p>
                  <p className="text-sm font-bold text-white">{lightboxImg.title}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================== APPLICATION MODAL ==================== */}
        <AnimatePresence>
          {modalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-[#14191F]/80 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setModalOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-[#0E5A4C] border border-white/30 text-white hover:text-[#F4CA78] flex items-center justify-center shadow-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <IqCityLeadForm
                  admissionSession={admissionSession}
                  preselectedProgram={selectedProgram}
                  onSubmitLead={handleLeadSubmission}
                  sourceForm="iqcityModalLeadForm"
                  compact
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
