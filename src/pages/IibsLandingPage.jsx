import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  Compass,
  Expand,
  Globe2,
  GraduationCap,
  Layers,
  MapPin,
  Phone,
  Sparkles,
  TrendingUp,
  Users,
  X,
  ArrowRight,
  ArrowUpRight
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  PREMIUM_EASE,
  CinematicTextReveal,
  AnimatedEditorialImage,
  AnimatedStatCounter,
  HeroAcademicComposition,
  OpeningBookIllustration,
  BusinessGrowthChart,
  SpecializationIcon,
  JourneyProgressBar
} from '../components/iibs/IibsAnimations';
import IibsLeadForm from '../components/iibs/IibsLeadForm';
import '../styles/iibs.css';

gsap.registerPlugin(ScrollTrigger);

const CURRENT_YEAR = new Date().getFullYear();

const KEY_HIGHLIGHTS = [
  {
    target: 58,
    prefix: '₹',
    suffix: ' LPA',
    decimals: 0,
    label: 'Highest Package',
    sub: 'MBA ₹58 LPA • PGDM up to ₹72 LPA'
  },
  {
    target: 11.9,
    prefix: '₹',
    suffix: ' LPA',
    decimals: 1,
    label: 'Average CTC Package',
    sub: 'Consistent Industry-Leading ROI'
  },
  {
    target: 3000,
    prefix: '',
    suffix: '+',
    decimals: 0,
    label: 'Placement Drives & Offers',
    sub: '430+ Corporate Recruiters'
  },
  {
    target: 100,
    prefix: '',
    suffix: '%',
    decimals: 0,
    label: 'Placement Assistance',
    sub: 'Day-One Corporate Readiness'
  }
];

const FLAGSHIP_PROGRAMS = [
  {
    badge: 'AICTE Approved • NBA Accredited • AIU MBA Equivalent',
    mobileBadge: 'AICTE • NBA • AIU MBA Eq.',
    shortCta: 'PGDM',
    title: 'PGDM (Global / Prime)',
    duration: '2 Years Full-Time • NBA Accredited • AIU Equivalent',
    image: '/assets/pgdm/flagship_fulltime_pgdm.jpg',
    programValue: 'PGDM — AICTE & NBA Accredited (Global Track)',
    summary:
      'AICTE-approved, NBA-accredited autonomous PGDM certified by AIU as equivalent to an MBA degree — featuring dual specializations, global immersion, and Day-One placement preparation.',
    highlights: [
      'NBA Accredited & AIU Equivalent to MBA',
      'Average CTC ₹11.9 LPA • Top Offers up to ₹72 LPA',
      'Dual Specialization + 430+ Recruiting Partners'
    ]
  },
  {
    badge: 'Bengaluru City University (BCU) • NAAC “A” (3.2 CGPA)',
    mobileBadge: 'BCU Affiliated • NAAC “A”',
    shortCta: 'MBA Prime',
    title: 'MBA Prime (Batch 2027-29)',
    duration: '2 Years Full-Time • Highest ₹58 LPA • Rated A+++',
    image: '/assets/banner/mba-course-lecture.jpg',
    programValue: 'MBA — Bangalore City University (Dual Specialization)',
    summary:
      'Flagship Bengaluru City University (BCU) affiliated MBA Prime degree rated A+++ (equivalent to Baby IIMs), combining NAAC “A” Grade (CGPA 3.2/4.0) rigor with corporate leadership mentoring.',
    highlights: [
      'Affiliated to Bengaluru City University (BCU) • UGC',
      'Highest Package ₹58 LPA • Average ₹11.9 LPA Tier',
      '100% Placement Assistance from Day One'
    ]
  }
];

const LEARNING_TIMELINE = [
  {
    phase: 'Semester I',
    stage: 'Discover',
    title: 'Core Management Foundations',
    desc: 'Master managerial economics, accounting, organizational behavior, and business statistics through structured case workshops.',
    highlights: ['Live Business Cases', 'Communication Lab', 'Faculty Mentorship']
  },
  {
    phase: 'Semester II',
    stage: 'Learn',
    title: 'Functional Mastery & Analytics',
    desc: 'Deep-dive into corporate finance, brand strategy, operations modeling, and Power BI / Business Analytics sprints.',
    highlights: ['Analytics Modules', 'CXO Guest Sessions', 'Certification Tracks']
  },
  {
    phase: 'Semester III',
    stage: 'Innovate',
    title: 'Dual Specialization & Corporate SIP',
    desc: 'Select major & minor tracks across high-growth domains alongside an 8–10 week Summer Internship Project (SIP).',
    highlights: ['Corporate SIP', 'Dual Electives', 'Global Exposure']
  },
  {
    phase: 'Semester IV',
    stage: 'Succeed',
    title: 'Capstone Project & Final Placements',
    desc: 'Defend your live industry thesis before corporate panels, complete intensive GD/PI drills, and launch your career.',
    highlights: ['Mock Boardrooms', '250+ Recruiters', 'Career Launch']
  }
];

const SPECIALIZATIONS = [
  {
    id: 'finance',
    title: 'Finance Management',
    programValue: 'MBA / PGDM in Finance & Financial Analytics',
    tagline: 'Investment Banking • Valuation • FinTech',
    image: '/assets/banner/mba-course-boardroom.jpg',
    description:
      'Master capital markets, corporate valuation, risk modeling, and financial analytics through live market case simulations.',
    roles: ['Financial Analyst', 'Investment Associate', 'Finance Manager'],
    borderHover: 'hover:border-[#477BFF]/60'
  },
  {
    id: 'marketing',
    title: 'Marketing Management',
    programValue: 'MBA / PGDM in Marketing & Digital Strategy',
    tagline: 'Brand Strategy • Digital Growth • Insights',
    image: '/assets/banner/mba-course-presentation.jpg',
    description:
      'Design omnichannel brand strategies, B2B revenue pipelines, and digital performance campaigns backed by consumer research.',
    roles: ['Brand Manager', 'Growth Strategist', 'Product Marketing'],
    borderHover: 'hover:border-[#234B91]/60'
  },
  {
    id: 'analytics',
    title: 'Business Analytics, AI & ML',
    programValue: 'MBA / PGDM in Business Analytics & AI',
    tagline: 'Data Science • Predictive BI • AI Strategy',
    image: '/assets/pgdm/executive_working_pros.jpg',
    description:
      'Convert enterprise datasets into executive intelligence using Python, SQL, Tableau, Power BI, and applied Machine Learning.',
    roles: ['Business Analyst', 'Data Consultant', 'BI Product Lead'],
    borderHover: 'hover:border-[#477BFF]/60'
  },
  {
    id: 'hr',
    title: 'Human Resource Management',
    programValue: 'MBA / PGDM in Human Resource Leadership',
    tagline: 'People Analytics • Org Design • Talent',
    image: '/assets/pgdm/online_distance_pgdm.jpg',
    description:
      'Lead modern organizations with HR analytics, compensation architecture, talent strategy, and corporate culture transformation.',
    roles: ['HR Business Partner', 'Talent Lead', 'OD Consultant'],
    borderHover: 'hover:border-[#D6B779]'
  },
  {
    id: 'operations',
    title: 'Operations & Supply Chain',
    programValue: 'MBA / PGDM in Operations & Supply Chain',
    tagline: 'Logistics • Lean Six Sigma • Procurement',
    image: '/assets/banner/smart-classroom.jpg',
    description:
      'Streamline global logistics, inventory networks, and enterprise quality frameworks with practical Six Sigma exposure.',
    roles: ['Supply Chain Manager', 'Operations Consultant', 'Logistics Lead'],
    borderHover: 'hover:border-[#234B91]/60'
  },
  {
    id: 'global',
    title: 'International Business & Startups',
    programValue: 'PGDM — AICTE & NBA Accredited (Global Track)',
    tagline: 'Global Trade • Entrepreneurship • Strategy',
    image: '/assets/banner/mba-course-convocation.jpg',
    description:
      'Build cross-border business acumen, venture creation skills, and international trade strategy for global leadership tracks.',
    roles: ['Global Business Lead', 'Strategy Consultant', 'Venture Associate'],
    borderHover: 'hover:border-[#D6B779]'
  }
];

const OFFICIAL_ACCREDITATIONS = [
  { code: 'NAAC “A”', title: 'NAAC Accredited', sub: '3.2 / 4.0 CGPA' },
  { code: 'NBA', title: 'NBA Accredited', sub: 'National Board' },
  { code: 'AICTE', title: 'AICTE Approved', sub: 'Govt. of India' },
  { code: 'AIU', title: 'AIU Equivalent', sub: 'PGDM = MBA' },
  { code: 'BCU', title: 'Bengaluru City Univ.', sub: 'MBA Affiliation' },
  { code: 'AIMA', title: 'AIMA Member', sub: 'Management Assoc.' },
  { code: 'AACSB', title: 'AACSB Alliance', sub: 'Global Member' }
];

const CAMPUS_GALLERY = [
  {
    src: '/assets/iibs-official/onam.jpeg',
    title: 'Onam & Cultural Celebrations at IIBS Atrium',
    category: 'IIBS Campus Life'
  },
  {
    src: '/assets/iibs-official/campus-event.jpg',
    title: 'Student Activities & Management Fests',
    category: 'Nexus & Events'
  },
  {
    src: '/assets/iibs-official/iit-iim-alumni.png',
    title: 'Mentorship by IIT & IIM Alumni Faculty',
    category: 'Academic Mentors'
  },
  {
    src: '/assets/banner/banner-graduates.jpg',
    title: 'Convocation & Global Career Launches',
    category: 'Graduating Cohorts'
  }
];

const CAREER_PROGRESSION = [
  {
    step: '01',
    role: 'Management Trainee',
    timeline: 'Year 0–1 • Campus Placement',
    salary: '₹9.5 – ₹14 LPA',
    detail: 'Structured corporate onboarding across Consulting, BFSI, IT/SaaS, and FMCG leaders.'
  },
  {
    step: '02',
    role: 'Associate Business Consultant',
    timeline: 'Year 2–3 • Accelerated Track',
    salary: '₹15 – ₹24 LPA',
    detail: 'Lead client transformations, revenue portfolios, and analytics-driven business units.'
  },
  {
    step: '03',
    role: 'Senior Strategy & Functional Lead',
    timeline: 'Year 4–6 • Executive Tier',
    salary: '₹25 – ₹42 LPA',
    detail: 'Direct cross-functional teams across India, APAC, Middle East & European hubs.'
  },
  {
    step: '04',
    role: 'VP / Global Business Director',
    timeline: 'Year 7+ • C-Suite Pipeline',
    salary: '₹48+ LPA & Equity',
    detail: 'Shape enterprise strategy backed by IIBS’s global alumni and corporate network.'
  }
];

const RECRUITERS = [
  { name: 'Deloitte', logo: '/assets/recruiters/Deloitte.png' },
  { name: 'Amazon', logo: '/assets/recruiters/Amazon.jpg' },
  { name: 'EY', logo: '/assets/recruiters/Ey.png' },
  { name: 'KPMG', logo: '/assets/recruiters/kpmg.jpg' },
  { name: 'PwC', logo: '/assets/recruiters/pwc.png' },
  { name: 'Flipkart', logo: '/assets/recruiters/Flipkart-logo.png' },
  { name: 'ICICI Bank', logo: '/assets/recruiters/icici.png' },
  { name: 'Axis Bank', logo: '/assets/recruiters/axis.png' },
  { name: 'ITC', logo: '/assets/recruiters/ITC.png' },
  { name: 'TCS', logo: '/assets/recruiters/tcs.png' },
  { name: 'Infosys', logo: '/assets/recruiters/infosys.jpg' },
  { name: 'Cognizant', logo: '/assets/recruiters/cognizant.jpg' },
  { name: 'Nestle', logo: '/assets/recruiters/nestle.png' },
  { name: 'Tata', logo: '/assets/recruiters/tata.jpg' },
  { name: 'HCL', logo: '/assets/recruiters/hcl.jpg' }
];

const ALUMNI_STORIES = [
  {
    name: 'Ananya Deshmukh',
    role: 'Senior Financial Analyst, Deloitte',
    batch: 'IIBS PGDM Alumni',
    avatar: '/assets/banner/mba-student-1.jpeg',
    quote:
      'The case-study rigor, NBA-accredited PGDM framework, and continuous corporate mentorship at IIBS Bengaluru transformed how I approach financial modeling and executive presentations.'
  },
  {
    name: 'Rohan Kulkarni',
    role: 'Product & Growth Manager, Amazon',
    batch: 'IIBS MBA Alumni',
    avatar: '/assets/banner/mba-student-2.jpg',
    quote:
      'Studying in Bengaluru gave us direct exposure to industry leaders and high-growth tech companies. My dual specialization in Marketing and Business Analytics was decisive in placements.'
  },
  {
    name: 'Meera Nair',
    role: 'HR Business Partner, KPMG',
    batch: 'IIBS PGDM Alumni',
    avatar: '/assets/banner/mba-student-3.jpg',
    quote:
      'From mock boardrooms to analytics workshops, IIBS focuses on real employability. The faculty and placement team genuinely mentor every student through each interview round.'
  }
];

const IIBS_FAQS = [
  {
    q: 'What is the difference between MBA and PGDM at IIBS Bengaluru?',
    a: 'IIBS offers a 2-year full-time MBA affiliated to Bengaluru City University (UGC recognized) and an autonomous 2-year full-time PGDM approved by AICTE, accredited by NBA, and certified by AIU as equivalent to an MBA degree.'
  },
  {
    q: 'Which entrance exams are accepted for IIBS MBA / PGDM admission?',
    a: 'Candidates can apply with valid scores from CAT, XAT, MAT, CMAT, ATMA, GMAT, KMAT, or Karnataka PGCET, followed by Group Discussion and Personal Interview rounds.'
  },
  {
    q: 'What merit scholarships are available at IIBS Bengaluru?',
    a: 'IIBS offers academic and entrance-exam merit scholarships scaling up to ₹1.95 Lakhs for male candidates and up to ₹2.20 Lakhs for female candidates based on Class X, XII, Graduation percentages and CAT/XAT/MAT/CMAT/PGCET scores.'
  },
  {
    q: 'Where is the IIBS Bengaluru campus located?',
    a: 'The flagship Airport Campus is located at #75, Muthugadahalli, Bangalore North, Jala Hobli, Near Kempegowda International Airport, Bengaluru – 562157, Karnataka.'
  }
];

function SpecializationCard({ item, index, onEnquire }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: PREMIUM_EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`iibs-card-3d group relative rounded-2xl bg-white border border-[#101B35]/10 ${item.borderHover} flex flex-col justify-between overflow-hidden`}
    >
      {/* Unique Animated Photograph Header */}
      <div className="iibs-img-sheen relative h-44 sm:h-48 w-full overflow-hidden bg-[#101B35]">
        <motion.img
          src={item.image}
          alt={item.title}
          loading="lazy"
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.65, ease: PREMIUM_EASE }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/88 via-[#101B35]/25 to-transparent" />

        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 rounded-full bg-[#101B35]/85 backdrop-blur-md border border-[#D6B779]/40 text-[10px] font-bold uppercase tracking-[0.14em] text-[#D6B779]">
            Dual Track
          </span>
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-3">
          <div className="rounded-xl shadow-lg ring-2 ring-[#D6B779]/50 overflow-hidden shrink-0">
            <SpecializationIcon type={item.id} hovered={hovered} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#D6B779]">
              Specialization
            </p>
            <h3 className="iibs-display text-sm sm:text-lg font-extrabold text-white leading-snug">
              {item.title}
            </h3>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#234B91] mb-2">
            {item.tagline}
          </p>
          <p className="text-sm text-[#101B35]/75 leading-relaxed mb-4">
            {item.description}
          </p>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {item.roles.map((role) => (
              <span
                key={role}
                className="px-2.5 py-1 rounded-md bg-[#F8F6F0] border border-[#EDE5D8] text-[11px] font-medium text-[#101B35]/80"
              >
                {role}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onEnquire(item.programValue)}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#234B91] group-hover:text-[#101B35] transition-colors cursor-pointer"
          >
            <span>Explore Syllabus &amp; Apply</span>
            <motion.span
              animate={{ x: hovered ? 4 : 0 }}
              transition={{ duration: 0.25, ease: PREMIUM_EASE }}
            >
              <ArrowRight className="w-3.5 h-3.5 text-[#D6B779]" />
            </motion.span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function IibsLandingPage() {
  const navigate = useNavigate();
  const { settings, submitLead } = useSiteData();
  const admissionSession = settings?.admissionCycle || '2027-29';

  const [activeStage, setActiveStage] = useState('hero');
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedProgram, setSelectedProgram] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);

  const pageRef = useRef(null);
  const timelineLineRef = useRef(null);

  const phoneDisplay = settings?.primaryPhone || '+91 90517 72900';
  const telHref = `tel:${phoneDisplay.replace(/[^+\d]/g, '')}`;
  const whatsappClean = (settings?.whatsappNumber || '919051772900').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(
    `Hello MBA Vidya, I want to enquire about IIBS Bengaluru MBA / PGDM Admissions (${admissionSession}).`
  )}`;

  // SEO Meta Management (aligned with official iibs.edu.in)
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `IIBS Bengaluru — Rated A+++ B-School | MBA Prime & PGDM Admissions ${admissionSession}`;
    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      `IIBS Bangalore — Rated A+++ B-School Equivalent to Baby IIMs. NAAC "A" Grade (3.2 CGPA), NBA Accredited, AICTE Approved & AIU Equivalent. ₹58 LPA Highest, ₹11.9 LPA Average CTC, 100% Placement Assistance.`
    );
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, [admissionSession]);

  // GSAP ScrollTrigger Stage Tracker + Timeline Connector
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const stageIds = ['hero', 'academics', 'specializations', 'leadership', 'succeed'];
      stageIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 42%',
          end: 'bottom 42%',
          onEnter: () => setActiveStage(id),
          onEnterBack: () => setActiveStage(id)
        });
      });

      if (!prefersReduced && timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left center',
            ease: 'none',
            scrollTrigger: {
              trigger: '#iibs-roadmap',
              start: 'top 78%',
              end: 'bottom 70%',
              scrub: 0.6
            }
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleEnquireSpecialization = (programValue) => {
    setSelectedProgram(programValue);
    scrollToSection('hero');
  };

  const handleLeadSubmission = async (payload) => {
    await submitLead({
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      location: payload.location,
      score: payload.score || '',
      specialization: payload.specialization,
      program: `IIBS Bengaluru MBA / PGDM (${admissionSession})`,
      collegeInterest: 'IIBS (International Institute of Business Studies), Bengaluru',
      sourcePage: '/iibs',
      sourceForm: payload.sourceForm
    });
    try {
      sessionStorage.setItem('leadName', payload.fullName);
    } catch {
      // ignore storage errors
    }
    setModalOpen(false);
    navigate(`/thank-you?name=${encodeURIComponent(payload.fullName.trim())}&source=iibs`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div ref={pageRef} className="iibs-page min-h-screen pt-16 selection:bg-[#101B35] selection:text-[#D6B779]">
        {/* ==================== FIXED UPPER NAVIGATION BAR ==================== */}
        <nav className="fixed top-0 inset-x-0 z-50 bg-[#101B35]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_28px_-10px_rgba(0,0,0,0.45)]">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 hover:text-[#D6B779] transition-colors shrink-0"
              >
                <span>←</span>
                <span className="hidden sm:inline">MBA Vidya</span>
              </Link>
              <span className="text-white/20">|</span>
              <button
                type="button"
                onClick={() => scrollToSection('hero')}
                className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
              >
                <span className="w-10 h-10 rounded-lg bg-white p-0.5 border border-[#D6B779]/60 flex items-center justify-center shadow-sm shrink-0 overflow-hidden">
                  <img
                    src="/assets/banner/iibs-logo.png"
                    alt="IIBS Official Logo"
                    className="w-full h-full object-contain"
                  />
                </span>
                <div className="truncate">
                  <p className="iibs-display text-xs sm:text-sm font-extrabold text-white tracking-tight truncate">
                    IIBS Bengaluru
                  </p>
                  <p className="text-[10px] text-[#D6B779] font-medium tracking-wider uppercase truncate">
                    <span className="sm:hidden">NAAC “A” (3.2) • NBA</span>
                    <span className="hidden sm:inline">NAAC “A” Grade (3.2 CGPA) • NBA Accredited</span>
                  </p>
                </div>
              </button>
            </div>

            <JourneyProgressBar activeStage={activeStage} onSelectStage={scrollToSection} />

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={telHref}
                className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-[#DCE8FF] hover:text-[#D6B779] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D6B779]" />
                <span>{phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="iibs-btn-shimmer px-3.5 sm:px-4 py-2 rounded-full bg-[#D6B779] hover:bg-[#e1c68e] text-[#101B35] font-bold text-xs tracking-wide transition-colors cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          </div>
        </nav>

        {/* ==================== 1. HERO SECTION (DISCOVER) ==================== */}
        <header
          id="hero"
          className="relative bg-[#101B35] text-white overflow-hidden pt-6 pb-10 sm:pt-14 sm:pb-20"
        >
          <div className="iibs-grid-pattern absolute inset-0 opacity-70 pointer-events-none" />
          <div
            className="iibs-hero-orb-1 pointer-events-none absolute -top-28 -left-24 w-[34rem] h-[34rem] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(35,75,145,0.65) 0%, rgba(71,123,255,0.18) 50%, transparent 72%)'
            }}
          />
          <div
            className="iibs-hero-orb-2 pointer-events-none absolute -bottom-32 right-0 w-[38rem] h-[38rem] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(214,183,121,0.22) 0%, rgba(35,75,145,0.35) 55%, transparent 75%)'
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: PREMIUM_EASE }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/8 border border-[#D6B779]/35 text-[10px] sm:text-[11px] font-semibold text-[#DCE8FF] mb-5 sm:mb-6 max-w-full"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D6B779] shrink-0" />
              <span className="text-[#D6B779] uppercase tracking-[0.14em] shrink-0">
                Rated A+++ B-School
              </span>
              <span className="text-white/30">•</span>
              <span className="sm:hidden truncate">NAAC “A” (3.2) • NBA • AICTE</span>
              <span className="hidden sm:inline">
                Equivalent to Baby IIMs • NAAC “A” Grade (3.2 CGPA) • NBA Accredited • AIU MBA Equivalent
              </span>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
              {/* Left 7 Columns: Headline + Campus Showcase */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                <h1 className="iibs-display text-[1.68rem] sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.14] sm:leading-[1.08] tracking-tight !text-white">
                  <CinematicTextReveal
                    lines={[
                      'More Than a Degree.',
                      <span key="gold" className="iibs-serif italic font-semibold text-[#D6B779]">
                        A Launchpad for Leadership.
                      </span>,
                      'IIBS Bengaluru • MBA & PGDM'
                    ]}
                  />
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.35, ease: PREMIUM_EASE }}
                  className="text-sm sm:text-base text-[#DCE8FF]/88 max-w-2xl leading-relaxed"
                >
                  <span className="text-[#D6B779] font-semibold">Redefining Leading Talents</span>{' '}
                  — Admissions Open for{' '}
                  <strong className="text-white">MBA Prime (BCU) &amp; AICTE/NBA PGDM</strong> at
                  IIBS Bengaluru Airport Campus. Our students start preparing for top global
                  companies from <strong className="text-[#D6B779]">Day One</strong>.
                </motion.p>

                {/* Hero Campus Showcase (Unique Images: iibs-banner.png + career-mentorship.jpg) */}
                <div className="pt-2 sm:pt-4 pb-2 sm:px-3">
                  <HeroAcademicComposition />
                </div>
              </div>

              {/* Right 5 Columns: Lead Generation Form */}
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <IibsLeadForm
                  admissionSession={admissionSession}
                  preselectedProgram={selectedProgram}
                  onSubmitLead={handleLeadSubmission}
                  sourceForm="iibsHeroLeadForm"
                />
              </div>
            </div>
          </div>
        </header>

        {/* ==================== 2. KEY PLACEMENT & IMPACT METRICS (IMMEDIATELY AFTER HERO) ==================== */}
        <section
          aria-label="IIBS Key Placement Highlights"
          className="relative bg-[#152445] border-y border-[#D6B779]/25 py-8 sm:py-10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {KEY_HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: PREMIUM_EASE }}
                  className="rounded-2xl bg-[#101B35]/85 border border-[#D6B779]/25 hover:border-[#D6B779]/60 p-4 sm:p-6 transition-colors text-center sm:text-left"
                >
                  <div className="iibs-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#D6B779] leading-none">
                    <AnimatedStatCounter
                      target={item.target}
                      prefix={item.prefix}
                      suffix={item.suffix}
                      decimals={item.decimals}
                    />
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-white mt-2">{item.label}</p>
                  <p className="text-[11px] text-[#DCE8FF]/70 mt-0.5">{item.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 3. PROGRAMS & ACADEMIC EXCELLENCE (LEARN) ==================== */}
        <section id="academics" className="scroll-mt-20 relative bg-[#F8F6F0] py-16 sm:py-24 overflow-hidden">
          <div className="iibs-grid-pattern-light absolute inset-0 opacity-60 pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Clear Structured Overview Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: PREMIUM_EASE }}
                className="lg:col-span-8 space-y-3"
              >
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#234B91]">
                  <BookOpen className="w-4 h-4 text-[#D6B779]" />
                  01 • Choose Your Path to Success
                </span>
                <h2 className="iibs-display text-3xl sm:text-4xl font-extrabold text-[#101B35] leading-tight">
                  Choose Your Path to{' '}
                  <span className="iibs-serif italic font-semibold text-[#234B91]">
                    Success
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#101B35]/75 max-w-2xl leading-relaxed">
                  Rated <strong>A+++ B-School (Equivalent to Baby IIMs)</strong> with{' '}
                  <strong>20+ years</strong> of academic excellence, IIBS Bengaluru offers
                  globally benchmarked PGDM and MBA Prime programs built for corporate leadership.
                </p>
              </motion.div>

              <div className="lg:col-span-4 flex flex-col items-start lg:items-end">
                <OpeningBookIllustration />
              </div>
            </div>

            {/* Flagship Programs Side-by-Side (Unique Images: flagship_fulltime_pgdm.jpg & mba-course-lecture.jpg) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7 mb-16">
              {FLAGSHIP_PROGRAMS.map((prog, idx) => (
                <motion.div
                  key={prog.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.1, ease: PREMIUM_EASE }}
                  className="iibs-card-3d rounded-3xl bg-white border border-[#EDE5D8] overflow-hidden flex flex-col"
                >
                  <AnimatedEditorialImage
                    src={prog.image}
                    alt={prog.title}
                    className="h-48 sm:h-56 rounded-none rounded-t-3xl"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/90 via-[#101B35]/25 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-4 sm:left-5 sm:right-5">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-[#D6B779] text-[#101B35] text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.1em] mb-1.5 leading-snug">
                        <span className="sm:hidden">{prog.mobileBadge}</span>
                        <span className="hidden sm:inline">{prog.badge}</span>
                      </span>
                      <h3 className="iibs-display text-xl sm:text-2xl font-extrabold text-white">
                        {prog.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#DCE8FF] font-medium">
                        {prog.duration}
                      </p>
                    </div>
                  </AnimatedEditorialImage>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-sm text-[#101B35]/75 leading-relaxed mb-4">
                        {prog.summary}
                      </p>
                      <ul className="space-y-2 mb-6">
                        {prog.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#101B35]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#234B91] shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleEnquireSpecialization(prog.programValue)}
                      className="iibs-btn-shimmer w-full py-3 px-4 rounded-xl bg-[#101B35] hover:bg-[#234B91] text-white font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Get {prog.shortCta} Fee &amp; Brochure</span>
                      <ArrowRight className="w-4 h-4 text-[#D6B779] shrink-0" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Official 7-Badge Accreditations & Memberships Strip (from iibs.edu.in) */}
            <div className="mb-12 sm:mb-14">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#234B91] text-center mb-4">
                Official Accreditations, Approvals &amp; Global Memberships
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
                {OFFICIAL_ACCREDITATIONS.map((acc, idx) => (
                  <motion.div
                    key={acc.code}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.04, ease: PREMIUM_EASE }}
                    className="rounded-xl bg-white border border-[#EDE5D8] hover:border-[#D6B779] px-3 py-3 text-center shadow-xs transition-colors"
                  >
                    <p className="iibs-display text-sm sm:text-base font-extrabold text-[#101B35]">
                      {acc.code}
                    </p>
                    <p className="text-[10px] font-bold text-[#234B91] mt-0.5 leading-tight">
                      {acc.title}
                    </p>
                    <p className="text-[9px] text-[#101B35]/60 mt-0.5">{acc.sub}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 4 Core Pillars (Official iibs.edu.in Learning Experience) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-14 sm:mb-16">
              {[
                {
                  icon: Award,
                  badge: 'Hands-On Pedagogy',
                  title: 'Industry-Integrated Learning',
                  text: 'Live projects, case studies and real corporate tasks from Bengaluru’s top enterprises.'
                },
                {
                  icon: Globe2,
                  badge: 'Global Exposure',
                  title: 'International Immersion',
                  text: 'International tour, immersion and exchange programs across Europe, Dubai & Asia.'
                },
                {
                  icon: GraduationCap,
                  badge: 'Mentorship',
                  title: 'Workshops & Internships',
                  text: 'Workshops, corporate internships and 1-on-1 mentorship by IIT/IIM alumni & CXOs.'
                },
                {
                  icon: Layers,
                  badge: 'Career Outcomes',
                  title: 'Day-One Placement Prep',
                  text: 'Strong career outcomes powered by training, mentoring and 430+ recruiter connections.'
                }
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.5, delay: i * 0.06, ease: PREMIUM_EASE }}
                    className="iibs-card-3d rounded-2xl bg-white border border-[#EDE5D8] p-3.5 sm:p-5 flex items-start gap-3.5 sm:block shadow-xs"
                  >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#DCE8FF]/70 text-[#234B91] flex items-center justify-center shrink-0 sm:mb-3.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#D6B779] mb-0.5 sm:mb-1 leading-tight">
                        {card.badge}
                      </p>
                      <h3 className="iibs-display text-sm sm:text-base font-extrabold text-[#101B35] mb-1 sm:mb-1.5 leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#101B35]/72 leading-relaxed">
                        {card.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Official International Tour & Exchange Program Showcase (from iibs.edu.in) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: PREMIUM_EASE }}
              className="mb-14 sm:mb-16 rounded-3xl overflow-hidden bg-[#101B35] border border-[#D6B779]/35 shadow-xl"
            >
              <div className="px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10">
                <div>
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#D6B779]">
                    Global Business Insights
                  </p>
                  <h3 className="iibs-display text-lg sm:text-xl font-extrabold !text-white">
                    International Tour &amp; Exchange Program
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#DCE8FF]/85">
                  Italy • Switzerland • Dubai • Singapore • Malaysia • UK
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setLightboxImg({
                    src: '/assets/iibs-official/international-tour.jpeg',
                    title: 'IIBS International Tour & Exchange Program (Italy, Switzerland, Dubai, Singapore, Malaysia, UK)',
                    category: 'Global Immersion'
                  })
                }
                className="iibs-img-sheen block w-full overflow-hidden cursor-pointer"
              >
                <img
                  src="/assets/iibs-official/international-tour.jpeg"
                  alt="IIBS International Tour and Exchange Program"
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </button>
            </motion.div>

            {/* Structured 4-Semester Academic Roadmap */}
            <div id="iibs-roadmap" className="rounded-3xl bg-white border border-[#EDE5D8] p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#234B91] mb-1.5">
                    2-Year Curriculum Structure
                  </p>
                  <h3 className="iibs-display text-2xl sm:text-3xl font-extrabold text-[#101B35]">
                    Your Four-Semester MBA Roadmap
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#101B35]/65">
                  Discover → Learn → Innovate → Succeed
                </p>
              </div>

              {/* GSAP Scroll-Animated Progress Line (Desktop) */}
              <div className="hidden lg:block relative h-1 bg-[#EDE5D8] rounded-full mb-7 overflow-hidden">
                <div
                  ref={timelineLineRef}
                  className="absolute inset-0 bg-gradient-to-r from-[#234B91] via-[#477BFF] to-[#D6B779]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {LEARNING_TIMELINE.map((step, idx) => (
                  <motion.div
                    key={step.phase}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: PREMIUM_EASE }}
                    className="rounded-2xl bg-[#F8F6F0] border border-[#EDE5D8] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#101B35] text-[#D6B779] text-[10px] font-bold uppercase tracking-wider">
                          {step.phase}
                        </span>
                        <span className="text-[11px] font-bold text-[#234B91] uppercase tracking-wider">
                          {step.stage}
                        </span>
                      </div>
                      <h4 className="iibs-display text-base font-extrabold text-[#101B35] mb-2">
                        {step.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#101B35]/72 leading-relaxed mb-4">
                        {step.desc}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#EDE5D8]">
                      {step.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#101B35]/80 bg-white px-2 py-1 rounded-md"
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#234B91]" />
                          {h}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 4. SPECIALIZATIONS (INNOVATE — 6 UNIQUE REAL IMAGES) ==================== */}
        <section id="specializations" className="scroll-mt-20 relative bg-white py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: PREMIUM_EASE }}
              className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-12"
            >
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#234B91] mb-2.5">
                  <Compass className="w-4 h-4 text-[#D6B779]" />
                  02 • Specializations
                </span>
                <h2 className="iibs-display text-3xl sm:text-4xl font-extrabold text-[#101B35] leading-tight">
                  Industry-Aligned MBA &amp; PGDM{' '}
                  <span className="iibs-serif italic font-semibold text-[#234B91]">
                    Specializations
                  </span>
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#101B35]/70 max-w-md">
                Choose a dual-specialization track across Finance, Marketing, Business Analytics
                &amp; AI, HR, Operations, or International Business.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {SPECIALIZATIONS.map((spec, idx) => (
                <SpecializationCard
                  key={spec.id}
                  item={spec}
                  index={idx}
                  onEnquire={handleEnquireSpecialization}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 5. PLACEMENTS, GROWTH CHART & RECRUITERS (LEAD) ==================== */}
        <section
          id="leadership"
          className="scroll-mt-20 relative bg-[#101B35] text-white py-16 sm:py-24 overflow-hidden"
        >
          <svg
            className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
            viewBox="0 0 1200 700"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              d="M80 120 L310 210 L580 140 L890 250 L1140 160"
              stroke="#D6B779"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
            <path
              d="M140 520 L420 430 L740 510 L1060 390"
              stroke="#477BFF"
              strokeWidth="1"
              strokeDasharray="5 5"
            />
          </svg>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: PREMIUM_EASE }}
              className="max-w-3xl mb-12"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D6B779] mb-2.5">
                <TrendingUp className="w-4 h-4" />
                03 • Batch 2024-26 Placed Students &amp; Career Growth
              </span>
              <h2 className="iibs-display text-3xl sm:text-4xl font-extrabold leading-tight !text-white">
                Our Students Start Preparing for Top Companies{' '}
                <span className="iibs-serif italic font-semibold text-[#D6B779]">
                  From Day One
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#DCE8FF]/82 mt-3 leading-relaxed">
                With 100% placement assistance, 3,000+ placement opportunities, and 430+ recruiting
                partners across 125+ sectors, IIBS Bengaluru transforms graduates into boardroom-ready
                leaders.
              </p>
            </motion.div>

            {/* Chart + Career Progression Side-by-Side */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start mb-12">
              <div className="lg:col-span-6">
                <BusinessGrowthChart />
              </div>

              <div className="lg:col-span-6 space-y-3">
                <div className="mb-1">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#D6B779] font-semibold">
                    Executive Trajectory
                  </p>
                  <h3 className="iibs-display text-xl sm:text-2xl font-extrabold !text-white">
                    Leadership &amp; Career Progression
                  </h3>
                </div>

                {CAREER_PROGRESSION.map((tier, idx) => (
                  <motion.div
                    key={tier.step}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.08, ease: PREMIUM_EASE }}
                    className="rounded-xl bg-white/6 hover:bg-white/10 border border-white/10 hover:border-[#D6B779]/45 p-4 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2 mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-[#234B91] text-[#D6B779] font-extrabold text-xs flex items-center justify-center shrink-0">
                          {tier.step}
                        </span>
                        <h4 className="font-bold text-sm sm:text-base text-white">{tier.role}</h4>
                      </div>
                      <span className="text-xs font-bold text-[#D6B779] pl-9 sm:pl-0">
                        {tier.salary}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#DCE8FF]/65 font-medium mb-1 pl-0 sm:pl-9">
                      {tier.timeline}
                    </p>
                    <p className="text-xs text-[#DCE8FF]/82 leading-relaxed pl-0 sm:pl-9">
                      {tier.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Official Batch 2025-27 Placement & Top Recruiter Showcase Banner (from iibs.edu.in) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: PREMIUM_EASE }}
              className="mb-10 rounded-2xl overflow-hidden border border-[#D6B779]/35 shadow-2xl bg-[#0D1730]"
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxImg({
                    src: '/assets/iibs-official/placement-2025-27.png',
                    title: 'IIBS Bengaluru Official Top Recruiter Companies & Placement Highlights (₹72 LPA Highest • ₹14.7 LPA Batch Avg)',
                    category: 'Official Placements'
                  })
                }
                className="iibs-img-sheen block w-full overflow-hidden cursor-pointer"
              >
                <img
                  src="/assets/iibs-official/placement-2025-27.png"
                  alt="IIBS Top Recruiter Companies — Highest Package ₹72 LPA, Average Package ₹14.7 LPA"
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </button>
            </motion.div>

            {/* Global Recruiters Marquee */}
            <div className="rounded-2xl bg-white/5 border border-white/10 py-6 overflow-hidden">
              <p className="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#D6B779] mb-5">
                Our Top Recruiters • 430+ Corporate Partners
              </p>
              <div className="overflow-hidden">
                <div className="iibs-marquee-track gap-3.5 sm:gap-4 px-4">
                  {[...RECRUITERS, ...RECRUITERS].map((rec, idx) => (
                    <div
                      key={`${rec.name}-${idx}`}
                      className="w-28 h-14 sm:w-36 sm:h-16 rounded-xl bg-white px-3 sm:px-4 py-2 flex items-center justify-center shrink-0 shadow-sm"
                    >
                      <img
                        src={rec.logo}
                        alt={rec.name}
                        loading="lazy"
                        className="max-h-8 sm:max-h-10 max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 6. CAMPUS LIFE, ALUMNI, ADMISSIONS & CTA (SUCCEED) ==================== */}
        <section id="succeed" className="scroll-mt-20 bg-[#F8F6F0] py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Campus Photo Gallery (4 Unique Real Images) */}
            <div className="mb-16 sm:mb-20">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#234B91] mb-2">
                    <Sparkles className="w-4 h-4 text-[#D6B779]" />
                    04 • Where Learning Meets Experience
                  </span>
                  <h2 className="iibs-display text-3xl sm:text-4xl font-extrabold text-[#101B35]">
                    Discover What’s Happening at{' '}
                    <span className="iibs-serif italic font-semibold text-[#234B91]">
                      IIBS Bengaluru Campus
                    </span>
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#101B35]/65">
                  Tap any photograph to enlarge
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {CAMPUS_GALLERY.map((photo, idx) => (
                  <motion.button
                    key={photo.title}
                    type="button"
                    onClick={() => setLightboxImg(photo)}
                    initial={{ opacity: 0, clipPath: 'inset(8% 0% 0% 0% round 16px)', y: 14 }}
                    whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.6, delay: idx * 0.06, ease: PREMIUM_EASE }}
                    className="iibs-img-sheen group relative overflow-hidden rounded-2xl border border-[#EDE5D8] bg-[#101B35] text-left cursor-pointer aspect-[16/10] sm:aspect-[4/3]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/95 via-[#101B35]/35 to-transparent" />
                    <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3.5 h-3.5" />
                    </div>
                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#D6B779]">
                        {photo.category}
                      </p>
                      <p className="text-sm font-bold text-white leading-snug">
                        {photo.title}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Official Iconic Leaders & Speakers on the IIBS Stage (from iibs.edu.in) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: PREMIUM_EASE }}
              className="mb-16 sm:mb-20 rounded-3xl overflow-hidden bg-[#101B35] border border-[#D6B779]/35 shadow-xl"
            >
              <div className="px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10">
                <div>
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#D6B779]">
                    Leadership Conclaves &amp; Guest Speakers
                  </p>
                  <h3 className="iibs-display text-lg sm:text-xl font-extrabold !text-white">
                    Leaders, Legends &amp; Lasting Inspiration Take the IIBS Stage
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#DCE8FF]/80">
                  Dr. Kiran Bedi &amp; Distinguished Icons
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setLightboxImg({
                    src: '/assets/iibs-official/iconic-leaders.jpeg',
                    title: 'Leaders, Legends and Lasting Inspiration Take the IIBS Stage',
                    category: 'IIBS Leadership Stage'
                  })
                }
                className="iibs-img-sheen block w-full overflow-hidden cursor-pointer"
              >
                <img
                  src="/assets/iibs-official/iconic-leaders.jpeg"
                  alt="Leaders, Legends and Lasting Inspiration Take the IIBS Stage"
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </button>
            </motion.div>

            {/* Alumni Stories (3 Unique Real Student Portraits) */}
            <div className="mb-16 sm:mb-20">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#234B91] mb-2">
                  <Users className="w-4 h-4 text-[#D6B779]" />
                  05 • Alumni &amp; Student Voices
                </span>
                <h2 className="iibs-display text-3xl sm:text-4xl font-extrabold text-[#101B35]">
                  Real Stories.{' '}
                  <span className="iibs-serif italic font-semibold text-[#234B91]">
                    Real Impact.
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                {ALUMNI_STORIES.map((story, idx) => (
                  <motion.blockquote
                    key={story.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: PREMIUM_EASE }}
                    className="iibs-card-3d rounded-2xl bg-white border border-[#EDE5D8] p-5 sm:p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-3xl iibs-serif text-[#D6B779] leading-none mb-2.5">“</div>
                      <p className="text-sm text-[#101B35]/80 leading-relaxed mb-5">{story.quote}</p>
                    </div>
                    <footer className="pt-4 border-t border-[#EDE5D8] flex items-center gap-3.5">
                      <img
                        src={story.avatar}
                        alt={story.name}
                        loading="lazy"
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-[#D6B779]/60 shrink-0"
                      />
                      <div>
                        <p className="font-bold text-sm text-[#101B35]">{story.name}</p>
                        <p className="text-xs text-[#234B91] font-semibold">{story.role}</p>
                        <p className="text-[10px] text-[#101B35]/55 uppercase tracking-wider">
                          {story.batch}
                        </p>
                      </div>
                    </footer>
                  </motion.blockquote>
                ))}
              </div>
            </div>

            {/* Admissions Process + FAQ */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 mb-16 sm:mb-20 items-start">
              <div className="lg:col-span-5 rounded-3xl bg-white border border-[#EDE5D8] p-5 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#234B91] mb-2">
                  06 • Admissions {admissionSession}
                </p>
                <h3 className="iibs-display text-2xl font-extrabold text-[#101B35] mb-6">
                  4-Step Selection &amp; Scholarships
                </h3>

                <div className="space-y-4 mb-6">
                  {[
                    {
                      step: '1',
                      title: 'Online Enquiry & Profile Review',
                      desc: 'Submit your details via MBA Vidya to receive the official brochure & fee structure.'
                    },
                    {
                      step: '2',
                      title: 'Accepted National Entrance Scores',
                      desc: 'Apply with CAT / XAT / MAT / CMAT / ATMA / GMAT / KMAT or Karnataka PGCET.'
                    },
                    {
                      step: '3',
                      title: 'GD & Personal Interview Panel',
                      desc: 'Get complimentary MBA Vidya GD/PI prep before your official selection interview.'
                    },
                    {
                      step: '4',
                      title: 'Admission Offer & Merit Scholarship',
                      desc: 'Merit scholarships up to ₹1.95L (Male) and up to ₹2.20L (Female) for eligible profiles.'
                    }
                  ].map((s) => (
                    <div key={s.step} className="flex gap-3.5">
                      <span className="w-7 h-7 rounded-full bg-[#101B35] text-[#D6B779] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                        {s.step}
                      </span>
                      <div>
                        <h4 className="font-bold text-sm text-[#101B35]">{s.title}</h4>
                        <p className="text-xs text-[#101B35]/70 mt-0.5 leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#F8F6F0] border border-[#EDE5D8] p-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#234B91] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#101B35]/80 leading-relaxed">
                    <strong>Campus Address:</strong> #75, Bangalore North, Jala Hobli, Begur,
                    Muthugadahalli, Bengaluru, Karnataka – 562110.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#234B91] mb-2">
                  Quick Answers
                </p>
                <h3 className="iibs-display text-2xl font-extrabold text-[#101B35] mb-6">
                  Frequently Asked Questions
                </h3>

                <div className="space-y-3">
                  {IIBS_FAQS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.q}
                        className="rounded-2xl bg-white border border-[#EDE5D8] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <span className="font-bold text-sm sm:text-base text-[#101B35]">
                            {faq.q}
                          </span>
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.25, ease: PREMIUM_EASE }}
                            className="text-[#234B91] shrink-0"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                            >
                              <p className="px-5 pb-4 text-sm text-[#101B35]/75 leading-relaxed border-t border-[#F8F6F0] pt-3">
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
            </div>

            {/* Final Cinematic CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: PREMIUM_EASE }}
              className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#101B35] via-[#1B3368] to-[#234B91] text-white p-7 sm:p-12 lg:p-16 text-center shadow-[0_32px_90px_-24px_rgba(16,27,53,0.6)]"
            >
              <div className="iibs-pulse-ring pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full border border-[#D6B779]/30" />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 0%, rgba(214,183,121,0.22), transparent 58%)'
                }}
              />

              <div className="relative z-10 max-w-3xl mx-auto">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#D6B779]/40 text-[#D6B779] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] whitespace-nowrap mb-5">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  Admissions Open • MBA Prime &amp; PGDM
                </span>

                <h2 className="iibs-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4 !text-white">
                  Ready to Become{' '}
                  <span className="iibs-serif italic font-semibold text-[#D6B779]">
                    Future-Ready?
                  </span>
                </h2>

                <p className="text-sm sm:text-base text-[#DCE8FF]/88 max-w-2xl mx-auto leading-relaxed mb-8">
                  Admissions Open for MBA Prime &amp; PGDM at IIBS Bengaluru. Reserve your priority
                  counselling slot with MBA Vidya for official fee structure, scholarship slabs up
                  to ₹2.20 Lakh, and complimentary GD/PI coaching.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setModalOpen(true)}
                    className="iibs-btn-shimmer w-full sm:w-auto px-8 py-4 rounded-xl bg-[#D6B779] hover:bg-[#e1c68e] text-[#101B35] font-extrabold text-sm tracking-wide shadow-xl inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Apply for {admissionSession} Admissions</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/10 hover:bg-white/18 border border-white/20 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Chat with Admissions Advisor</span>
                    <ArrowUpRight className="w-4 h-4 text-[#D6B779]" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ==================== INSTITUTIONAL FOOTER ==================== */}
        <footer className="bg-[#101B35] text-white/75 border-t border-white/10 pt-10 pb-20 sm:pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pr-28 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3.5">
              <span className="w-12 h-12 rounded-xl bg-white p-1 border border-[#D6B779]/50 flex items-center justify-center shrink-0">
                <img
                  src="/assets/banner/iibs-logo.png"
                  alt="IIBS Bengaluru Official Logo"
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </span>
              <div>
                <p className="iibs-display text-sm font-bold text-white">
                  IIBS Bengaluru — International Institute of Business Studies
                </p>
                <p className="text-xs text-white/60 mt-1">
                  #75, Bangalore North, Jala Hobli, Begur, Muthugadahalli, Bengaluru, Karnataka –
                  562110
                </p>
                <p className="text-[11px] text-white/45 mt-1">
                  © {CURRENT_YEAR} Redefining Leading Talents • Official Admission Partner: MBA
                  Vidya (mbavidya.app/iibs)
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold">
              <Link to="/" className="hover:text-[#D6B779] transition-colors">
                MBA Vidya Home
              </Link>
              <a href={telHref} className="hover:text-[#D6B779] transition-colors">
                {phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="text-[#D6B779] hover:underline cursor-pointer"
              >
                Request Brochure
              </button>
            </div>
          </div>
        </footer>

        {/* ==================== GALLERY LIGHTBOX MODAL ==================== */}
        <AnimatePresence>
          {lightboxImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImg(null)}
              className="fixed inset-0 z-[110] bg-[#101B35]/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-[#D6B779]/40 bg-[#101B35] shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setLightboxImg(null)}
                  aria-label="Close image preview"
                  className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#101B35]/85 border border-white/20 text-white hover:text-[#D6B779] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <img
                  src={lightboxImg.src}
                  alt={lightboxImg.title}
                  className="w-full max-h-[75vh] object-contain bg-[#101B35]"
                />
                <div className="px-5 py-3.5 bg-[#101B35] border-t border-white/10">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#D6B779] font-bold">
                    {lightboxImg.category}
                  </p>
                  <p className="text-sm font-bold text-white">{lightboxImg.title}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================== PREMIUM APPLICATION MODAL ==================== */}
        <AnimatePresence>
          {modalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-[#101B35]/80 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setModalOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 14 }}
                transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-[#101B35] border border-[#D6B779]/50 text-white hover:text-[#D6B779] flex items-center justify-center shadow-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <IibsLeadForm
                  admissionSession={admissionSession}
                  preselectedProgram={selectedProgram}
                  onSubmitLead={handleLeadSubmission}
                  sourceForm="iibsModalLeadForm"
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
