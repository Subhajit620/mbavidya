import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  HeartPulse,
  Lightbulb,
  MessageCircle,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Wrench,
  AlertCircle
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/careerGuidance.css';

const EASE = [0.22, 1, 0.36, 1];
const CURRENT_YEAR = new Date().getFullYear();

const STREAMS_AFTER_10TH = [
  {
    id: 'pcm',
    label: 'Science (PCM)',
    shortTag: 'Engineering • Tech • AI',
    icon: Cpu,
    accent: '#2B59C3',
    bgSoft: 'bg-[#EEF3FF]',
    subjects: 'Physics, Chemistry, Mathematics, Computer Science / IP',
    idealFor: 'Students who enjoy logical problem-solving, numbers, coding, machines, or building systems.',
    roadmap: [
      {
        stage: 'Stage 01 • Class 11–12',
        title: 'Build Quantitative & Analytical Depth',
        detail: 'Focus on conceptual clarity in Maths, Physics & problem-solving speed alongside coding fundamentals.'
      },
      {
        stage: 'Stage 02 • Key Entrances',
        title: 'JEE Main/Adv, BITSAT, NDA, NATA',
        detail: 'Target premier engineering (IITs/NITs), architecture, defence, or pure science (IISER) entrances.'
      },
      {
        stage: 'Stage 03 • Graduation',
        title: 'B.Tech / B.E., B.Sc Data Science, B.Arch',
        detail: '3–4 year undergraduate degree with hackathons, internships, and technical specialization.'
      },
      {
        stage: 'Stage 04 • Leadership & Peak',
        title: 'Tech Architect, Product Leader or MBA',
        detail: 'Combine engineering depth with an MBA (Tech/Finance/Analytics) for CXO & global roles.'
      }
    ],
    careers: ['Software & AI Engineer', 'Data Scientist', 'Aerospace / Civil Engineer', 'Product Manager', 'Commercial Pilot / NDA Officer']
  },
  {
    id: 'pcb',
    label: 'Science (PCB)',
    shortTag: 'Medicine • BioTech • Health',
    icon: HeartPulse,
    accent: '#1F7A6E',
    bgSoft: 'bg-[#EAF6F3]',
    subjects: 'Physics, Chemistry, Biology, Psychology / Biotechnology',
    idealFor: 'Students passionate about human biology, healthcare, life sciences, research, and serving people.',
    roadmap: [
      {
        stage: 'Stage 01 • Class 11–12',
        title: 'Master NCERT Biology & Core Sciences',
        detail: 'Build strong memory + conceptual application in Botany, Zoology, Organic Chemistry & Physics.'
      },
      {
        stage: 'Stage 02 • Key Entrances',
        title: 'NEET-UG, AIIMS Paramedical, CUET',
        detail: 'Qualify national medical, dental, AYUSH, pharmacy, or central university bioscience tests.'
      },
      {
        stage: 'Stage 03 • Graduation',
        title: 'MBBS, BDS, B.Pharm, B.Sc Biotech',
        detail: 'Clinical rotations, hospital training, or laboratory research in genetics and pharma.'
      },
      {
        stage: 'Stage 04 • Leadership & Peak',
        title: 'Specialist Doctor or Healthcare MBA',
        detail: 'Advance via MD/MS specialization or MBA in Hospital & Healthcare Management.'
      }
    ],
    careers: ['Doctor (MBBS / MD)', 'Biotechnologist', 'Clinical Pharmacist', 'Nutritionist & Genetics Researcher', 'Hospital & Healthcare Director']
  },
  {
    id: 'commerce',
    label: 'Commerce',
    shortTag: 'Finance • Business • CA',
    icon: Calculator,
    accent: '#C57B1C',
    bgSoft: 'bg-[#FFF5E6]',
    subjects: 'Accountancy, Business Studies, Economics, Applied/Core Maths',
    idealFor: 'Students drawn to business, money management, markets, startups, entrepreneurship, and corporate leadership.',
    roadmap: [
      {
        stage: 'Stage 01 • Class 11–12',
        title: 'Financial Literacy & Market Thinking',
        detail: 'Keep Mathematics/Applied Maths if targeting top Economics, Finance, or IIM IPMAT tracks.'
      },
      {
        stage: 'Stage 02 • Key Entrances',
        title: 'CUET, IPMAT (IIMs), CA Foundation, NPAT',
        detail: 'Unlock DU/SRCC, 5-year Integrated MBA at IIMs, or Chartered Accountancy.'
      },
      {
        stage: 'Stage 03 • Graduation',
        title: 'B.Com (Hons), BBA, BMS, BA Economics',
        detail: 'Pair graduation with CA/CS/CFA or corporate internships in banking, consulting, and startups.'
      },
      {
        stage: 'Stage 04 • Leadership & Peak',
        title: 'Investment Banker, CA or Top MBA',
        detail: 'Target CAT/XAT for premier MBA/PGDM programs leading to Finance, Strategy & CXO careers.'
      }
    ],
    careers: ['Chartered Accountant (CA)', 'Investment Banker', 'Business & Brand Strategist', 'Financial Analyst', 'Entrepreneur / Startup Founder']
  },
  {
    id: 'arts',
    label: 'Arts & Humanities',
    shortTag: 'Law • Design • Civil Services',
    icon: Palette,
    accent: '#7C3AED',
    bgSoft: 'bg-[#F3EEFF]',
    subjects: 'Political Science, Psychology, Economics, History, Media / Legal Studies',
    idealFor: 'Creative thinkers, communicators, debaters, writers, and future policy-makers or designers.',
    roadmap: [
      {
        stage: 'Stage 01 • Class 11–12',
        title: 'Critical Thinking & Communication',
        detail: 'Develop strong reading, writing, analytical reasoning, and portfolio/creative skills.'
      },
      {
        stage: 'Stage 02 • Key Entrances',
        title: 'CLAT, AILET, NID/NIFT, CUET, UCEED',
        detail: 'Enter National Law Universities (NLUs), premier design institutes, or top central universities.'
      },
      {
        stage: 'Stage 03 • Graduation',
        title: 'BA LLB (Hons), B.Des, BA Psychology / Journalism',
        detail: 'Gain moot-court, studio design, media production, or policy research internships.'
      },
      {
        stage: 'Stage 04 • Leadership & Peak',
        title: 'Corporate Lawyer, IAS/IPS or Brand/HR MBA',
        detail: 'Lead in corporate law, UPSC Civil Services, UX Design, or MBA in HR & Brand Strategy.'
      }
    ],
    careers: ['Corporate / Litigating Lawyer', 'UI/UX & Product Designer', 'Civil Services (IAS / IFS)', 'Clinical / Org Psychologist', 'Media & Brand Director']
  },
  {
    id: 'vocational',
    label: 'Diploma & Skill Track',
    shortTag: 'Polytechnic • Early Career',
    icon: Wrench,
    accent: '#0F766E',
    bgSoft: 'bg-[#E9F7F6]',
    subjects: 'Applied Engineering, CAD, Coding, Electrical/Mechanical Labs, ITI',
    idealFor: 'Practical learners who want hands-on technical skills, early job readiness, or lateral entry into B.Tech.',
    roadmap: [
      {
        stage: 'Stage 01 • Immediately After 10th',
        title: '3-Year Polytechnic / Skill Certification',
        detail: 'Enroll in AICTE-approved Polytechnic Diploma or industry-linked technical tracks.'
      },
      {
        stage: 'Stage 02 • Practical Labs',
        title: 'Hands-On Workshops & Apprenticeships',
        detail: 'Build real mechanical, IT, networking, or automation projects with industry mentors.'
      },
      {
        stage: 'Stage 03 • Lateral Entry / Job',
        title: 'Direct 2nd-Year B.Tech (JELET) or PSU Role',
        detail: 'Enter 2nd year of B.Tech via lateral entry OR join top manufacturing & tech firms early.'
      },
      {
        stage: 'Stage 04 • Growth & Management',
        title: 'Operations Lead or Executive MBA',
        detail: 'Scale from technical specialist to Operations Manager or business owner.'
      }
    ],
    careers: ['Junior Engineer (PSU / Private)', 'Full-Stack / Cloud Technician', 'Industrial Automation Specialist', 'CAD / Manufacturing Lead', 'Technical Entrepreneur']
  }
];

const QUIZ_QUESTIONS = [
  {
    q: '1. Which school activity do you genuinely enjoy the most?',
    options: [
      { label: 'Solving math puzzles, coding, or understanding how gadgets work', stream: 'pcm' },
      { label: 'Learning about the human body, nature, or doing lab experiments', stream: 'pcb' },
      { label: 'Understanding money, business ideas, or organizing school events', stream: 'commerce' },
      { label: 'Writing, debating, sketching designs, or understanding society', stream: 'arts' }
    ]
  },
  {
    q: '2. How do you prefer to learn?',
    options: [
      { label: 'Step-by-step logic, formulas, and technical building', stream: 'pcm' },
      { label: 'Deep observation, research, and helping others heal or grow', stream: 'pcb' },
      { label: 'Case studies, numbers, negotiation, and real-world strategy', stream: 'commerce' },
      { label: 'Hands-on workshops, tools, and practical early career skills', stream: 'vocational' }
    ]
  },
  {
    q: '3. Which future role sounds most exciting to you?',
    options: [
      { label: 'AI Engineer, Architect, or Tech Founder', stream: 'pcm' },
      { label: 'Doctor, Biotech Scientist, or Healthcare Leader', stream: 'pcb' },
      { label: 'Chartered Accountant, Banker, or MBA Corporate Leader', stream: 'commerce' },
      { label: 'Lawyer, Designer, IAS Officer, or Media Strategist', stream: 'arts' }
    ]
  }
];

const COMMON_MISTAKES = [
  {
    title: 'Choosing a Stream Only Because Friends Did',
    fix: 'Your aptitude and daily curiosity matter far more than peer pressure. Two friends with different strengths thrive in different streams.'
  },
  {
    title: 'Believing “Commerce or Arts Has Less Scope”',
    fix: 'Top Corporate Lawyers, CAs, Economists, Designers, IIM MBA Leaders, and IAS officers come from Commerce and Humanities.'
  },
  {
    title: 'Ignoring Maths Without Checking Future Eligibility',
    fix: 'Keeping Maths/Applied Maths in Class 11–12 keeps doors open for Economics (Hons), Finance, Data Science, and IIM IPMAT.'
  },
  {
    title: 'Waiting Until Class 12th to Think About Careers',
    fix: 'Starting right after Class 10th gives you a full 2-year head start on entrance exams, portfolios, and scholarships.'
  }
];

const GUIDANCE_FAQS = [
  {
    q: 'Who should attend this After-10th Career Guidance session?',
    a: 'Students who have just completed or are appearing for Class 10th (CBSE, ICSE, or State Boards), along with their parents, who want crystal-clear direction on choosing Science, Commerce, Humanities, or Diploma tracks.'
  },
  {
    q: 'Is the 1-on-1 career counselling session free?',
    a: 'Yes. MBA Vidya provides complimentary 1-on-1 guidance sessions to help Class 10th students map their stream, subjects, entrance exams, and long-term graduation + MBA/professional pathways.'
  },
  {
    q: 'Can a student switch streams later if they choose Science or Commerce?',
    a: 'Science students can move into Commerce, Law, Management (BBA/MBA), or Humanities after 12th; Commerce students can pursue CA, BBA, Law, Design, or MBA. However, choosing the right fit right after 10th saves 2 crucial years of effort.'
  },
  {
    q: 'How does choosing the right stream after 10th help in future MBA or top careers?',
    a: 'Consistent Class 10th and 12th scores plus the right undergraduate degree (B.Tech, BBA, B.Com, BA) carry heavy weightage in IIM/top B-School admissions, global universities, and merit scholarships.'
  }
];

export default function CareerGuidancePage() {
  const navigate = useNavigate();
  const { settings, submitLead } = useSiteData();

  const [activeStreamId, setActiveStreamId] = useState('pcm');
  const [quizAnswers, setQuizAnswers] = useState({});
  const [openFaq, setOpenFaq] = useState(0);

  // Form State
  const [form, setForm] = useState({
    studentName: '',
    phone: '',
    email: '',
    city: '',
    board: 'CBSE',
    interestedStream: 'Undecided — Need Expert Guidance'
  });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const phoneDisplay = settings?.primaryPhone || '+91 90517 72900';
  const telHref = `tel:${phoneDisplay.replace(/[^+\d]/g, '')}`;
  const whatsappClean = (settings?.whatsappNumber || '919051772900').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(
    'Hello MBA Vidya, I need After-10th Career Guidance to choose the right stream and career path.'
  )}`;

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'After 10th Career Guidance | Stream Selection & Future Roadmap — MBA Vidya';
    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Confused after Class 10th? Explore Science (PCM/PCB), Commerce, Arts & Humanities, and Diploma career paths with interactive roadmaps and free 1-on-1 expert career guidance.'
    );
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, []);

  const activeStream =
    STREAMS_AFTER_10TH.find((s) => s.id === activeStreamId) || STREAMS_AFTER_10TH[0];
  const ActiveIcon = activeStream.icon;

  // Compute Quiz Recommendation
  const answeredCount = Object.keys(quizAnswers).length;
  const recommendedStream = (() => {
    if (answeredCount < 3) return null;
    const counts = {};
    Object.values(quizAnswers).forEach((s) => {
      counts[s] = (counts[s] || 0) + 1;
    });
    const bestId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'commerce';
    return STREAMS_AFTER_10TH.find((s) => s.id === bestId) || STREAMS_AFTER_10TH[2];
  })();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectRecommendation = (streamLabel) => {
    setForm((p) => ({ ...p, interestedStream: streamLabel }));
    scrollTo('guidance-form');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    const cleanName = form.studentName.trim();
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (cleanName.length < 2 || cleanPhone.length < 10) {
      setFormError('Please enter student name and a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      await submitLead({
        fullName: cleanName,
        email: form.email.trim(),
        phone: cleanPhone.slice(-10),
        location: form.city.trim(),
        program: `After 10th Career Guidance (${form.board})`,
        specialization: form.interestedStream,
        collegeInterest: 'After 10th Stream & Career Guidance',
        sourcePage: '/carrerguidance',
        sourceForm: 'after10thCareerGuidanceForm'
      });
      try {
        sessionStorage.setItem('leadName', cleanName);
      } catch {
        // ignore storage errors
      }
      navigate(`/thank-you?name=${encodeURIComponent(cleanName)}&source=carrerguidance`);
    } catch (err) {
      setFormError(err?.message || 'Unable to submit right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="career-guidance-page min-h-screen pt-16 selection:bg-[#16213E] selection:text-[#E09F3E]">
        {/* ==================== FIXED TOP NAVIGATION ==================== */}
        <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#E8E2D5] shadow-xs">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <Link
                to="/"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#16213E]/70 hover:text-[#2B59C3] transition-colors shrink-0"
              >
                <span>←</span>
                <span className="hidden sm:inline">MBA Vidya</span>
              </Link>
              <span className="text-[#E8E2D5]">|</span>
              <button
                type="button"
                onClick={() => scrollTo('cg-hero')}
                className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
              >
                <span className="w-9 h-9 rounded-xl bg-[#16213E] text-[#E09F3E] flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5" />
                </span>
                <div className="truncate">
                  <p className="cg-display text-xs sm:text-sm font-extrabold text-[#16213E] truncate">
                    Career Compass
                  </p>
                  <p className="text-[10px] font-bold text-[#2B59C3] uppercase tracking-wider truncate">
                    <span className="sm:hidden">Class 10 Guidance</span>
                    <span className="hidden sm:inline">After 10th Stream &amp; Career Guide</span>
                  </p>
                </div>
              </button>
            </div>

            <div className="hidden lg:flex items-center gap-5 text-xs font-bold text-[#16213E]/75">
              {[
                { id: 'career-path', label: 'Career Path' },
                { id: 'stream-quiz', label: 'Stream Finder' },
                { id: 'mistakes', label: 'Common Myths' },
                { id: 'guidance-form', label: 'Free Counselling' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="hover:text-[#2B59C3] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={telHref}
                className="hidden md:inline-flex items-center gap-1.5 text-xs font-bold text-[#16213E] hover:text-[#2B59C3]"
              >
                <Phone className="w-3.5 h-3.5 text-[#2B59C3]" />
                <span>{phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => scrollTo('guidance-form')}
                className="cg-sheen px-3.5 sm:px-4 py-2 rounded-full bg-[#2B59C3] hover:bg-[#1e449c] text-white font-bold text-xs tracking-wide transition-colors cursor-pointer"
              >
                Free Guidance
              </button>
            </div>
          </div>
        </nav>

        {/* ==================== 1. HERO SECTION ==================== */}
        <header
          id="cg-hero"
          className="relative bg-[#16213E] text-white pt-8 pb-14 sm:pt-14 sm:pb-20 overflow-hidden"
        >
          <div className="cg-grid-dark absolute inset-0 opacity-70 pointer-events-none" />
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-[32rem] h-[32rem] rounded-full blur-3xl opacity-45"
            style={{
              background:
                'radial-gradient(circle, rgba(43,89,195,0.65) 0%, rgba(224,159,62,0.2) 55%, transparent 75%)'
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left 7 Cols */}
              <div className="lg:col-span-7 space-y-5">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#E09F3E]/40 text-[10px] sm:text-xs font-bold text-[#F5CB86]"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span className="uppercase tracking-[0.14em]">
                    For Class 10th Students &amp; Parents
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
                  className="cg-display text-[1.72rem] sm:text-5xl font-extrabold leading-[1.14] sm:leading-[1.12] tracking-tight !text-white"
                >
                  Class 10th Career Guidance:{' '}
                  <span className="cg-serif italic font-semibold text-[#E09F3E]">
                    Choose the Right Direction
                  </span>{' '}
                  With Us
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.2, ease: EASE }}
                  className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed"
                >
                  Choosing your stream after Class 10th shapes your next 10 years. Whether you are
                  considering <strong className="text-white">Science, Commerce, Humanities, or Skill Diplomas</strong>,{' '}
                  <strong className="text-[#E09F3E]">connect with us</strong> — our mentors give
                  you clear, unbiased, step-by-step guidance so you and your parents make the right
                  decision with confidence.
                </motion.p>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollTo('guidance-form')}
                    className="cg-sheen h-12 px-6 rounded-xl bg-[#E09F3E] hover:bg-[#ebb156] text-[#16213E] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-xl cursor-pointer"
                  >
                    <span>Connect With Us (Free Guidance)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('career-path')}
                    className="h-12 px-6 rounded-xl bg-white/10 hover:bg-white/16 border border-white/20 text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <TrendingUp className="w-4 h-4 text-[#E09F3E]" />
                    <span>Explore Class 10 Career Paths</span>
                  </button>
                </div>

                {/* 3 Quick Clarity Stats */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 max-w-xl">
                  {[
                    { val: '5 Streams', lbl: 'Clear Roadmaps' },
                    { val: '50+ Roles', lbl: 'Mapped Step-by-Step' },
                    { val: '100% Free', lbl: '1-on-1 Guidance' }
                  ].map((s) => (
                    <div
                      key={s.lbl}
                      className="rounded-xl bg-white/8 border border-white/12 px-2.5 py-2.5 sm:px-3 sm:py-3 text-center sm:text-left"
                    >
                      <p className="cg-display text-xs sm:text-lg font-extrabold text-[#E09F3E]">
                        {s.val}
                      </p>
                      <p className="text-[10px] sm:text-xs text-white/78 mt-0.5 leading-tight">
                        {s.lbl}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: Visual "4-Milestone Journey" Card */}
              <div className="lg:col-span-5">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
                  className="rounded-3xl bg-white text-[#16213E] p-5 sm:p-7 border border-[#E09F3E]/50 shadow-2xl"
                >
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E8E2D5]">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2B59C3]">
                        The Clarity Blueprint
                      </p>
                      <h2 className="cg-display text-lg sm:text-xl font-extrabold text-[#16213E]">
                        How Your Career Builds After 10th
                      </h2>
                    </div>
                    <Target className="w-6 h-6 text-[#E09F3E] shrink-0" />
                  </div>

                  <div className="space-y-4 py-5">
                    {[
                      {
                        step: '01',
                        title: 'Right Stream (Class 11–12)',
                        sub: 'Match your natural strengths — not peer pressure.'
                      },
                      {
                        step: '02',
                        title: 'Smart Entrance Prep',
                        sub: 'JEE, NEET, CLAT, IPMAT, CUET, CA or Polytechnic.'
                      },
                      {
                        step: '03',
                        title: 'High-Impact Graduation',
                        sub: 'B.Tech, MBBS, BBA, B.Com (Hons), BA LLB or B.Des.'
                      },
                      {
                        step: '04',
                        title: 'Career Launch & MBA Leadership',
                        sub: 'Specialize with MBA/PGDM or master your profession.'
                      }
                    ].map((m, idx) => (
                      <div key={m.step} className="flex items-start gap-3.5">
                        <span
                          className={`w-8 h-8 rounded-lg font-extrabold text-xs flex items-center justify-center shrink-0 ${
                            idx === 3
                              ? 'bg-[#E09F3E] text-[#16213E]'
                              : 'bg-[#EEF3FF] text-[#2B59C3]'
                          }`}
                        >
                          {m.step}
                        </span>
                        <div>
                          <h3 className="text-sm font-extrabold text-[#16213E]">{m.title}</h3>
                          <p className="text-xs text-[#16213E]/70 mt-0.5">{m.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollTo('guidance-form')}
                    className="cg-sheen w-full h-11 rounded-xl bg-[#16213E] hover:bg-[#2B59C3] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Book Free 1-on-1 Stream Counselling</span>
                    <ArrowRight className="w-4 h-4 text-[#E09F3E]" />
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </header>

        {/* ==================== CONNECT WITH US — HOW WE GUIDE CLASS 10 STUDENTS ==================== */}
        <section className="bg-white border-b border-[#E8E2D5] py-10 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2B59C3]">
                  How We Help Class 10 Students
                </p>
                <h2 className="cg-display text-xl sm:text-2xl font-extrabold text-[#16213E]">
                  Connect With Us — We Give You the Proper Guidance
                </h2>
              </div>
              <button
                type="button"
                onClick={() => scrollTo('guidance-form')}
                className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-[#EEF3FF] hover:bg-[#2B59C3] text-[#2B59C3] hover:text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Talk to a Mentor Free →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  step: 'Step 01',
                  title: 'Share Your Interests & Class 10 Goals',
                  desc: 'Tell us which subjects you enjoy, your board, and any confusion you or your parents have.'
                },
                {
                  step: 'Step 02',
                  title: '1-on-1 Stream & Subject Counselling',
                  desc: 'Our career mentor compares Science, Commerce, Humanities & Diploma options matched to your strengths.'
                },
                {
                  step: 'Step 03',
                  title: 'Get a Clear 5-Year Career Roadmap',
                  desc: 'Walk away with exact Class 11–12 subjects, entrance exams, top colleges & future career paths.'
                }
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-[#FAF8F3] border border-[#E8E2D5] p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <span className="px-2.5 py-1 rounded-lg bg-[#16213E] text-[#E09F3E] text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="cg-display text-sm sm:text-base font-extrabold text-[#16213E]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#16213E]/72 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 2. INTERACTIVE AFTER-10TH CAREER PATH EXPLORER ==================== */}
        <section id="career-path" className="scroll-mt-20 relative py-16 sm:py-24">
          <div className="cg-dot-bg absolute inset-0 opacity-60 pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2B59C3] mb-2">
                <TrendingUp className="w-4 h-4 text-[#E09F3E]" />
                Interactive Career Path Explorer
              </span>
              <h2 className="cg-display text-3xl sm:text-4xl font-extrabold text-[#16213E]">
                Choose a Stream to See Your{' '}
                <span className="cg-serif italic font-semibold text-[#2B59C3]">
                  Complete Future Roadmap
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#16213E]/72 mt-3">
                Tap any stream below to see core Class 11–12 subjects, entrance exams, graduation
                degrees, and top career outcomes.
              </p>
            </div>

            {/* Stream Selector Pills (2-Col Balanced Grid on Phone, Centered Flex on Tablet/Desktop) */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-10">
              {STREAMS_AFTER_10TH.map((stream, idx) => {
                const Icon = stream.icon;
                const active = stream.id === activeStreamId;
                return (
                  <button
                    key={stream.id}
                    type="button"
                    onClick={() => setActiveStreamId(stream.id)}
                    className={`relative px-3 py-2.5 sm:px-4 rounded-2xl text-xs sm:text-sm font-bold inline-flex items-center justify-center sm:justify-start gap-2 border transition-all cursor-pointer ${
                      idx === STREAMS_AFTER_10TH.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                    } ${
                      active
                        ? 'bg-[#16213E] text-white border-[#16213E] shadow-lg'
                        : 'bg-white text-[#16213E]/80 border-[#E8E2D5] hover:border-[#2B59C3]/50'
                    }`}
                  >
                    <Icon
                      className="w-4 h-4 shrink-0"
                      style={{ color: active ? '#E09F3E' : stream.accent }}
                    />
                    <span className="truncate">{stream.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Stream Detailed Roadmap Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStream.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="rounded-3xl bg-white border border-[#E8E2D5] p-5 sm:p-8 lg:p-10 shadow-xl"
              >
                {/* Stream Summary Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-7 border-b border-[#E8E2D5] items-center">
                  <div className="lg:col-span-7 space-y-2.5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-12 h-12 rounded-2xl ${activeStream.bgSoft} flex items-center justify-center shrink-0`}
                      >
                        <ActiveIcon className="w-6 h-6" style={{ color: activeStream.accent }} />
                      </span>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2B59C3]">
                          {activeStream.shortTag}
                        </p>
                        <h3 className="cg-display text-2xl sm:text-3xl font-extrabold text-[#16213E]">
                          {activeStream.label} Career Path
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-[#16213E]/78 leading-relaxed">
                      <strong>Best Suited For:</strong> {activeStream.idealFor}
                    </p>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl bg-[#FAF8F3] border border-[#E8E2D5] p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E09F3E] mb-1">
                      Core Class 11–12 Subjects
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#16213E] leading-relaxed">
                      {activeStream.subjects}
                    </p>
                  </div>
                </div>

                {/* 4-Stage Visual Connected Roadmap */}
                <div className="py-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    {activeStream.roadmap.map((node, idx) => (
                      <motion.div
                        key={node.stage}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: idx * 0.08, ease: EASE }}
                        className="relative rounded-2xl bg-[#FAF8F3] border border-[#E8E2D5] p-5 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span
                              className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-white"
                              style={{ backgroundColor: activeStream.accent }}
                            >
                              {node.stage}
                            </span>
                            {idx < 3 && (
                              <ArrowRight className="hidden lg:block w-4 h-4 text-[#16213E]/30" />
                            )}
                          </div>
                          <h4 className="cg-display text-base font-extrabold text-[#16213E] mb-1.5">
                            {node.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#16213E]/72 leading-relaxed">
                            {node.detail}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Top Career Outcomes + Direct Counselling Button */}
                <div className="pt-6 border-t border-[#E8E2D5] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2B59C3] mb-2">
                      Top Career Destinations
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeStream.careers.map((c) => (
                        <span
                          key={c}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF3FF] text-[#16213E] text-xs font-semibold"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2B59C3]" />
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectRecommendation(activeStream.label)}
                    className="cg-sheen shrink-0 h-11 px-5 rounded-xl bg-[#16213E] hover:bg-[#2B59C3] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Discuss {activeStream.label} With Mentor</span>
                    <ArrowRight className="w-4 h-4 text-[#E09F3E]" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ==================== 3. 30-SECOND STREAM FINDER QUIZ ==================== */}
        <section id="stream-quiz" className="scroll-mt-20 bg-white py-16 sm:py-24 border-y border-[#E8E2D5]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2B59C3] mb-2">
                <Lightbulb className="w-4 h-4 text-[#E09F3E]" />
                Quick Self-Discovery
              </span>
              <h2 className="cg-display text-3xl sm:text-4xl font-extrabold text-[#16213E]">
                Not Sure Yet? Find Your{' '}
                <span className="cg-serif italic font-semibold text-[#2B59C3]">Best-Fit Stream</span>
              </h2>
              <p className="text-sm text-[#16213E]/72 mt-2">
                Answer 3 simple questions below to get an instant stream suggestion after 10th.
              </p>
            </div>

            <div className="space-y-6">
              {QUIZ_QUESTIONS.map((item, qIdx) => (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[#FAF8F3] border border-[#E8E2D5] p-5 sm:p-6"
                >
                  <h3 className="cg-display text-base sm:text-lg font-extrabold text-[#16213E] mb-4">
                    {item.q}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {item.options.map((opt) => {
                      const selected = quizAnswers[qIdx] === opt.stream;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [qIdx]: opt.stream }))
                          }
                          className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-semibold border transition-all flex items-start gap-2.5 cursor-pointer ${
                            selected
                              ? 'bg-[#16213E] text-white border-[#16213E] shadow-md'
                              : 'bg-white text-[#16213E]/85 border-[#E8E2D5] hover:border-[#2B59C3]/50'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              selected ? 'text-[#E09F3E]' : 'text-[#16213E]/25'
                            }`}
                          />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Instant Quiz Result Card */}
            <AnimatePresence>
              {recommendedStream && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-8 rounded-3xl bg-gradient-to-r from-[#16213E] to-[#233B73] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E09F3E]">
                      Your Suggested Direction
                    </span>
                    <h3 className="cg-display text-2xl sm:text-3xl font-extrabold !text-white mt-1">
                      {recommendedStream.label} ({recommendedStream.shortTag})
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 mt-2 max-w-xl">
                      {recommendedStream.idealFor}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveStreamId(recommendedStream.id);
                        scrollTo('career-path');
                      }}
                      className="px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-white font-bold text-xs cursor-pointer"
                    >
                      View Full Roadmap
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectRecommendation(recommendedStream.label)}
                      className="px-5 py-3 rounded-xl bg-[#E09F3E] hover:bg-[#ebb156] text-[#16213E] font-extrabold text-xs cursor-pointer"
                    >
                      Book Free Mentor Call →
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ==================== 4. COMMON MISTAKES + COUNSELLING FORM ==================== */}
        <section id="mistakes" className="scroll-mt-20 bg-[#FAF8F3] py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2B59C3] mb-2">
                <BookOpen className="w-4 h-4 text-[#E09F3E]" />
                Smart Decision Guide
              </span>
              <h2 className="cg-display text-3xl sm:text-4xl font-extrabold text-[#16213E]">
                4 Mistakes Students Make After 10th —{' '}
                <span className="cg-serif italic font-semibold text-[#2B59C3]">
                  And How to Avoid Them
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
              {COMMON_MISTAKES.map((m, idx) => (
                <div
                  key={m.title}
                  className="cg-card rounded-2xl bg-white border border-[#E8E2D5] p-6 flex items-start gap-4"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#FFF5E6] text-[#C57B1C] font-extrabold text-xs flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="cg-display text-base sm:text-lg font-extrabold text-[#16213E]">
                      {m.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#16213E]/75 mt-1.5 leading-relaxed">
                      {m.fix}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Free 1-on-1 Career Guidance Form + FAQ */}
            <div id="guidance-form" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 6 Cols: Lead Form */}
              <div className="lg:col-span-6 rounded-3xl bg-white border border-[#E8E2D5] shadow-xl overflow-hidden">
                <div className="bg-[#16213E] text-white px-4 py-5 sm:px-7">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E09F3E]/20 border border-[#E09F3E]/40 text-[#E09F3E] text-[10px] font-bold uppercase tracking-[0.14em] mb-2">
                    Free Class 10 Career Counselling
                  </span>
                  <h3 className="cg-display text-lg sm:text-2xl font-extrabold !text-white leading-snug">
                    Connect With Us — Get Proper Guidance
                  </h3>
                  <p className="text-xs text-white/82 mt-1 leading-relaxed">
                    Speak with an experienced mentor to choose the right stream, subjects &amp;
                    career path after Class 10th.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="p-4 sm:p-7 space-y-4" noValidate>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#16213E]/80 mb-1.5">
                      Student Full Name <span className="text-[#2B59C3]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rohan Das"
                      value={form.studentName}
                      onChange={(e) => setForm((p) => ({ ...p, studentName: e.target.value }))}
                      className="w-full h-12 rounded-xl bg-[#FAF8F3] px-4 text-base sm:text-sm font-medium text-[#16213E] border border-[#E8E2D5] focus:border-[#2B59C3] focus:bg-white outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#16213E]/80 mb-1.5">
                        Mobile Number (Student / Parent) <span className="text-[#2B59C3]">*</span>
                      </label>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="10-digit number"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            phone: e.target.value.replace(/[^\d]/g, '').slice(0, 10)
                          }))
                        }
                        className="w-full h-12 rounded-xl bg-[#FAF8F3] px-4 text-base sm:text-sm font-medium text-[#16213E] border border-[#E8E2D5] focus:border-[#2B59C3] focus:bg-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#16213E]/80 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        className="w-full h-12 rounded-xl bg-[#FAF8F3] px-4 text-base sm:text-sm font-medium text-[#16213E] border border-[#E8E2D5] focus:border-[#2B59C3] focus:bg-white outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#16213E]/80 mb-1.5">
                        City / State
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Kolkata, Bengaluru"
                        value={form.city}
                        onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                        className="w-full h-12 rounded-xl bg-[#FAF8F3] px-4 text-base sm:text-sm font-medium text-[#16213E] border border-[#E8E2D5] focus:border-[#2B59C3] focus:bg-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#16213E]/80 mb-1.5">
                        Class 10th Board
                      </label>
                      <select
                        value={form.board}
                        onChange={(e) => setForm((p) => ({ ...p, board: e.target.value }))}
                        className="w-full h-12 rounded-xl bg-[#FAF8F3] px-3.5 text-base sm:text-sm font-semibold text-[#16213E] border border-[#E8E2D5] focus:border-[#2B59C3] focus:bg-white outline-none"
                      >
                        <option value="CBSE">CBSE</option>
                        <option value="ICSE">ICSE</option>
                        <option value="West Bengal / State Board">West Bengal / State Board</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#16213E]/80 mb-1.5">
                      Interested Stream / Confusion Area
                    </label>
                    <select
                      value={form.interestedStream}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, interestedStream: e.target.value }))
                      }
                      className="w-full h-12 rounded-xl bg-[#FAF8F3] px-3.5 text-base sm:text-sm font-semibold text-[#16213E] border border-[#E8E2D5] focus:border-[#2B59C3] focus:bg-white outline-none"
                    >
                      <option value="Undecided — Need Expert Guidance">
                        Undecided — Need Expert Guidance
                      </option>
                      <option value="Science (PCM)">Science (PCM) — Engineering &amp; Tech</option>
                      <option value="Science (PCB)">Science (PCB) — Medicine &amp; BioTech</option>
                      <option value="Commerce">Commerce — CA, Finance &amp; Business</option>
                      <option value="Arts & Humanities">Arts &amp; Humanities — Law, Design &amp; Civil Services</option>
                      <option value="Diploma & Skill Track">Diploma &amp; Skill Track — Early Career</option>
                    </select>
                  </div>

                  {formError && (
                    <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{formError}</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="cg-sheen w-full h-12 rounded-xl bg-[#2B59C3] hover:bg-[#1e449c] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg transition-colors disabled:opacity-70 cursor-pointer"
                  >
                    <span>
                      {submitting
                        ? 'Connecting You...'
                        : 'Connect With Us — Get Free Guidance'}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#E09F3E]" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-[#16213E]/65">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2B59C3]" />
                    <span>100% Free Academic Advisory • Parents Welcome</span>
                  </div>
                </form>
              </div>

              {/* Right 6 Cols: FAQs & WhatsApp Direct */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2B59C3] mb-1.5">
                    Parents &amp; Students Ask
                  </p>
                  <h3 className="cg-display text-2xl font-extrabold text-[#16213E] mb-4">
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-3">
                    {GUIDANCE_FAQS.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div
                          key={faq.q}
                          className="rounded-2xl bg-white border border-[#E8E2D5] overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                          >
                            <span className="font-bold text-sm sm:text-base text-[#16213E]">
                              {faq.q}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#2B59C3] shrink-0 transition-transform ${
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
                                <p className="px-5 pb-4 text-sm text-[#16213E]/75 leading-relaxed border-t border-[#FAF8F3] pt-3">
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

                <div className="rounded-2xl bg-[#16213E] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E09F3E]">
                      Instant Mentor Chat
                    </p>
                    <h4 className="cg-display text-lg font-extrabold !text-white mt-0.5">
                      Want Quick Stream Advice on WhatsApp?
                    </h4>
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 h-11 px-5 rounded-xl bg-[#E09F3E] hover:bg-[#ebb156] text-[#16213E] font-extrabold text-xs inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat Now</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FOOTER ==================== */}
        <footer className="bg-[#16213E] text-white/75 border-t border-white/10 pt-8 pb-20 sm:pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pr-28 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div>
              <p className="cg-display text-sm font-bold text-white">
                MBA Vidya — After 10th Career Guidance &amp; Stream Compass
              </p>
              <p className="text-[11px] text-white/50 mt-1">
                © {CURRENT_YEAR} MBA Vidya Academic Advisory (mbavidya.app/carrerguidance) • All
                Rights Reserved.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold">
              <Link to="/" className="hover:text-[#E09F3E]">
                MBA Vidya Home
              </Link>
              <Link to="/colleges" className="hover:text-[#E09F3E]">
                Explore Colleges
              </Link>
              <a href={telHref} className="hover:text-[#E09F3E]">
                {phoneDisplay}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
