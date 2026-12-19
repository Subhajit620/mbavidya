import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

export const PREMIUM_EASE = [0.22, 1, 0.36, 1];

/**
 * Cinematic line-by-line masked text reveal
 */
export function CinematicTextReveal({ lines, className = '', delay = 0 }) {
  return (
    <span className="block">
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-1">
          <motion.span
            className={`block ${className}`}
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.85,
              delay: delay + i * 0.13,
              ease: PREMIUM_EASE
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Reusable Cinematic Image Wrapper with Curtain Clip-Path Reveal, Hover Zoom & Gold Sheen
 */
export function AnimatedEditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  kenBurns = false,
  delay = 0,
  children
}) {
  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(10% 0% 0% 0% round 16px)', y: 18 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: PREMIUM_EASE }}
      className={`iibs-img-sheen group relative overflow-hidden rounded-2xl bg-[#101B35] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
          kenBurns ? 'iibs-ken-burns' : ''
        } ${imgClassName}`}
      />
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered smooth counter for achievements & placements
 */
export function AnimatedStatCounter({
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = ''
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setDisplay(target));
      return () => cancelAnimationFrame(id);
    }

    let rafId;
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.max(0, Math.min((now - start) / duration, 1));
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.max(0, eased * target);
      setDisplay(decimals > 0 ? Number(val.toFixed(decimals)) : Math.floor(val));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, decimals]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {decimals > 0 ? display.toFixed(decimals) : display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

/**
 * Multi-Layered Hero Photographic & Academic Composition
 * Combines real IIBS Bengaluru Campus photo (Ken Burns zoom), floating Corporate Mentorship inset photo,
 * 3D-style SVG books/cap badge, and animated Career Growth Index.
 */
export function HeroAcademicComposition() {
  return (
    <div className="relative w-full">
      {/* Main Layered Campus Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, delay: 0.35, ease: PREMIUM_EASE }}
        className="iibs-img-sheen relative rounded-2xl overflow-hidden border border-[#D6B779]/40 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.7)] bg-[#101B35]"
      >
        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
          <img
            src="/assets/banner/iibs-banner.png"
            alt="IIBS Bengaluru Airport Campus, Muthugadahalli"
            className="iibs-ken-burns w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/90 via-[#101B35]/15 to-transparent" />
        </div>

        {/* Bottom Architectural Caption Strip */}
        <div className="absolute bottom-0 inset-x-0 px-3.5 py-2.5 sm:px-4 sm:py-3 sm:pr-52 flex items-center justify-between gap-2 bg-gradient-to-t from-[#101B35] via-[#101B35]/85 to-transparent">
          <div>
            <p className="text-[9px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#D6B779] font-semibold">
              Near Kempegowda Int’l Airport, Bengaluru
            </p>
            <p className="text-[11px] sm:text-sm text-white/95 font-medium leading-snug">
              NAAC “A” Grade • NBA Accredited • AIU MBA Equivalent
            </p>
          </div>
        </div>
      </motion.div>

      {/* Mobile-Only Compact Visual Highlights Strip (replaces floating overlays on <640px) */}
      <div className="grid grid-cols-2 gap-2.5 mt-3 sm:hidden">
        <div className="flex items-center gap-2.5 rounded-xl bg-white/8 border border-[#D6B779]/35 px-3 py-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#234B91] text-[#D6B779] flex items-center justify-center font-black text-[10px] shrink-0">
            NBA
          </div>
          <div className="min-w-0">
            <p className="text-[9px] uppercase tracking-wider text-[#D6B779] font-bold truncate">
              AICTE &amp; NBA
            </p>
            <p className="text-[11px] font-bold text-white truncate">MBA &amp; PGDM</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/95 border border-[#DCE8FF] px-3 py-2.5 text-[#101B35]">
          <div className="min-w-0">
            <p className="text-[9px] uppercase tracking-wider text-[#234B91] font-bold truncate">
              Avg. CTC
            </p>
            <p className="text-xs font-extrabold text-[#101B35] truncate">₹9.5–11.2L</p>
          </div>
          <span className="px-1.5 py-0.5 rounded-full bg-[#DCE8FF] text-[#234B91] text-[9px] font-bold shrink-0">
            ROI ↑
          </span>
        </div>
      </div>

      {/* Floating Editorial Mentorship Inset Photo (Top-Right) */}
      <motion.div
        initial={{ opacity: 0, x: 26, y: -12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.95, delay: 0.55, ease: PREMIUM_EASE }}
        className="iibs-float-slow hidden md:block absolute -top-7 -right-4 w-44 rounded-xl overflow-hidden border-2 border-[#D6B779]/65 shadow-2xl bg-[#101B35]"
      >
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src="/assets/banner/career-mentorship.jpg"
            alt="Executive Corporate Mentorship at IIBS Bengaluru"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="px-2.5 py-1.5 bg-[#101B35]/95 text-[10px] font-semibold text-[#D6B779] tracking-wide flex items-center justify-between">
          <span>CXO Boardrooms</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#477BFF]" />
        </div>
      </motion.div>

      {/* Floating 3D-Style Academic Books & Graduation Cap Badge (Top-Left) */}
      <motion.div
        initial={{ opacity: 0, x: -24, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, delay: 0.65, ease: PREMIUM_EASE }}
        className="iibs-float-reverse hidden sm:flex items-center gap-3 absolute -top-5 -left-4 bg-[#101B35]/95 backdrop-blur-md border border-[#D6B779]/45 rounded-xl px-3.5 py-2.5 shadow-xl"
      >
        <svg className="w-10 h-10 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M8 31L24 37L40 31V35L24 41L8 35V31Z" fill="#234B91" stroke="#D6B779" strokeWidth="1.2" />
          <path d="M8 25L24 31L40 25V29L24 35L8 29V25Z" fill="#477BFF" stroke="#DCE8FF" strokeWidth="1.2" />
          <motion.g
            animate={{ y: [0, -2.5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M24 7L42 15L24 23L6 15L24 7Z" fill="#D6B779" />
            <path d="M14 19V24.5C14 26.8 18.5 29 24 29C29.5 29 34 26.8 34 24.5V19" stroke="#F8F6F0" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M39 16.5V24" stroke="#D6B779" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="39" cy="25" r="1.8" fill="#F8F6F0" />
          </motion.g>
        </svg>
        <div>
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#D6B779] font-semibold">
            AICTE &amp; NBA Approved
          </p>
          <p className="text-xs font-bold text-white">MBA &amp; PGDM Dual Track</p>
        </div>
      </motion.div>

      {/* Floating Mini Business Growth Indicator (Bottom-Right) */}
      <motion.div
        initial={{ opacity: 0, x: 24, y: 16 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, delay: 0.8, ease: PREMIUM_EASE }}
        className="iibs-float-slow hidden sm:block absolute -bottom-5 -right-3 bg-white/95 backdrop-blur-md border border-[#DCE8FF] rounded-xl px-4 py-3 shadow-xl text-[#101B35]"
      >
        <div className="flex items-center justify-between gap-4 mb-1.5">
          <span className="text-[10px] uppercase tracking-[0.14em] text-[#234B91] font-bold">
            Avg. CTC Growth
          </span>
          <span className="text-[11px] font-bold text-[#234B91] bg-[#DCE8FF] px-2 py-0.5 rounded-full">
            ₹9.5–11.2L
          </span>
        </div>
        <svg className="w-40 h-9" viewBox="0 0 160 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="heroMiniGrad" x1="0" y1="0" x2="0" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#477BFF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#477BFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M4 32 L34 25 L66 27 L98 16 L128 11 L156 4 L156 36 L4 36 Z"
            fill="url(#heroMiniGrad)"
          />
          <motion.path
            d="M4 32 L34 25 L66 27 L98 16 L128 11 L156 4"
            stroke="#234B91"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.95, ease: PREMIUM_EASE }}
          />
          <motion.circle
            cx="156"
            cy="4"
            r="3.2"
            fill="#D6B779"
            stroke="#101B35"
            strokeWidth="1.5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 2.2 }}
          />
        </svg>
      </motion.div>
    </div>
  );
}

/**
 * Scroll-Parallax 3-Photo Editorial Collage for Academic Section
 */
export function ParallaxCampusCollage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const ySlow = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const yFast = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  return (
    <div ref={containerRef} className="relative py-2 sm:py-4">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-3.5 items-center">
        {/* Main Editorial Photo */}
        <motion.div style={{ y: ySlow }} className="sm:col-span-8">
          <AnimatedEditorialImage
            src="/assets/pgdm/executive_working_pros.jpg"
            alt="IIBS Bengaluru Business Analytics and FinTech Lab"
            className="aspect-[16/10] sm:aspect-[4/3] border border-[#EDE5D8] shadow-xl"
            kenBurns
          >
            <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-[#101B35]/85 backdrop-blur-md text-white">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#D6B779] font-semibold">
                Enterprise Lab
              </p>
              <p className="text-xs font-bold">FinTech &amp; Business Analytics Suite</p>
            </div>
          </AnimatedEditorialImage>
        </motion.div>

        {/* Secondary Stacked Parallax Photos (2-col side-by-side on mobile, stacked on sm+) */}
        <motion.div style={{ y: yFast }} className="sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-3.5">
          <AnimatedEditorialImage
            src="/assets/banner/mba-course-lecture.jpg"
            alt="IIBS Case Study Classroom"
            className="aspect-[4/3] sm:aspect-square border border-[#EDE5D8] shadow-lg"
            delay={0.12}
          />
          <AnimatedEditorialImage
            src="/assets/banner/mba-course-convocation.jpg"
            alt="IIBS Graduation & Convocation"
            className="aspect-[4/3] sm:aspect-square border border-[#D6B779]/50 shadow-lg"
            delay={0.22}
          />
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Scroll-triggered Opening Book SVG for Learning & Academic Section
 */
export function OpeningBookIllustration() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <div ref={ref} className="relative flex items-center justify-center py-2">
      <svg className="w-44 h-28 sm:w-52 sm:h-32" viewBox="0 0 260 150" fill="none" aria-hidden="true">
        <ellipse cx="130" cy="128" rx="95" ry="12" fill="#234B91" fillOpacity="0.09" />
        <motion.g
          style={{ originX: '130px', originY: '115px' }}
          initial={{ rotate: 14, opacity: 0.4 }}
          animate={inView ? { rotate: 0, opacity: 1 } : {}}
          transition={{ duration: 1.05, ease: PREMIUM_EASE }}
        >
          <path d="M130 115 C100 105, 58 106, 26 116 L34 42 C66 32, 102 34, 130 48 Z" fill="#101B35" />
          <path d="M128 110 C100 100, 62 101, 34 110 L40 46 C68 37, 102 39, 128 52 Z" fill="#FFFFFF" stroke="#EDE5D8" strokeWidth="1.5" />
          <motion.path
            d="M52 62 H112 M50 74 H110 M48 86 H104 M46 98 H94"
            stroke="#234B91"
            strokeOpacity="0.35"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : {}}
            transition={{ duration: 1.1, delay: 0.45, ease: PREMIUM_EASE }}
          />
        </motion.g>
        <motion.g
          style={{ originX: '130px', originY: '115px' }}
          initial={{ rotate: -14, opacity: 0.4 }}
          animate={inView ? { rotate: 0, opacity: 1 } : {}}
          transition={{ duration: 1.05, ease: PREMIUM_EASE }}
        >
          <path d="M130 115 C160 105, 202 106, 234 116 L226 42 C194 32, 158 34, 130 48 Z" fill="#101B35" />
          <path d="M132 110 C160 100, 198 101, 226 110 L220 46 C192 37, 158 39, 132 52 Z" fill="#F8F6F0" stroke="#EDE5D8" strokeWidth="1.5" />
          <motion.path
            d="M148 92 L168 78 L184 84 L208 60"
            stroke="#477BFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : {}}
            transition={{ duration: 1.1, delay: 0.55, ease: PREMIUM_EASE }}
          />
          <motion.circle
            cx="208"
            cy="60"
            r="4"
            fill="#D6B779"
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 0.35, delay: 1.45 }}
          />
        </motion.g>
        <path d="M130 48 V115" stroke="#D6B779" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Animated & Interactive Business Growth Bar Chart for Placements Section
 */
export function BusinessGrowthChart() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const [activeIdx, setActiveIdx] = useState(4);
  const [replayKey, setReplayKey] = useState(0);

  const bars = [
    { year: '2022', avg: '₹8.4L', growth: 'Baseline', peak: '₹48 LPA', height: 64, x: 36, dotY: 104 },
    { year: '2023', avg: '₹9.2L', growth: '+9.5% YoY', peak: '₹54 LPA', height: 82, x: 108, dotY: 86 },
    { year: '2024', avg: '₹10.1L', growth: '+9.8% YoY', peak: '₹58 LPA', height: 100, x: 180, dotY: 68 },
    { year: '2025', avg: '₹11.0L', growth: '+8.9% YoY', peak: '₹62 LPA', height: 118, x: 252, dotY: 50 },
    { year: '2026', avg: '₹11.9L', growth: '+8.2% YoY', peak: '₹72 LPA', height: 136, x: 324, dotY: 32 }
  ];

  const activeBar = bars[activeIdx] || bars[4];

  return (
    <div
      ref={ref}
      className="relative rounded-2xl bg-[#162547]/95 border border-[#D6B779]/30 p-4 sm:p-6 shadow-2xl overflow-hidden"
    >
      {/* Header + Interactive Active Year Readout */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 mb-4">
        <div>
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#D6B779] font-semibold">
            Verified Placement Trajectory
          </p>
          <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
            Average CTC Growth <span className="text-[#DCE8FF]/80 font-semibold text-xs sm:text-sm">(Up to ₹11.9 LPA)</span>
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-[#477BFF]/20 border border-[#477BFF]/45 text-[#DCE8FF] text-[11px] font-bold">
            {activeBar.year}: {activeBar.avg} ({activeBar.growth})
          </span>
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            title="Replay chart animation"
            className="px-2.5 py-1 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 text-[11px] font-semibold text-[#D6B779] transition-colors cursor-pointer"
          >
            ↺ Replay
          </button>
        </div>
      </div>

      {/* Animated Bar Graph SVG */}
      <svg
        key={replayKey}
        className="w-full h-auto aspect-[400/212] select-none"
        viewBox="0 0 400 212"
        fill="none"
        aria-label="IIBS Placement Growth Bar Chart"
      >
        <defs>
          <linearGradient id="iibsBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#477BFF" />
            <stop offset="100%" stopColor="#234B91" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="iibsBarActiveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7EA5FF" />
            <stop offset="100%" stopColor="#234B91" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="iibsGoldBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F0D497" />
            <stop offset="55%" stopColor="#D6B779" />
            <stop offset="100%" stopColor="#234B91" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="iibsAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D6B779" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#D6B779" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="iibsBarSheen" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal Reference Grid Lines */}
        {[40, 80, 120, 160].map((y) => (
          <line
            key={y}
            x1="20"
            y1={y}
            x2="384"
            y2={y}
            stroke="#DCE8FF"
            strokeOpacity="0.12"
            strokeDasharray="4 4"
          />
        ))}

        {/* Baseline Axis */}
        <line x1="20" y1="176" x2="384" y2="176" stroke="#D6B779" strokeOpacity="0.35" strokeWidth="1.2" />

        {/* Subtle Shaded Area Under Trendline */}
        <motion.path
          d="M55 104 L127 86 L199 68 L271 50 L343 32 L343 176 L55 176 Z"
          fill="url(#iibsAreaFill)"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: PREMIUM_EASE }}
        />

        {/* Animated Interactive Bars */}
        {bars.map((bar, idx) => {
          const isLatest = idx === bars.length - 1;
          const isSelected = idx === activeIdx;
          const yPos = 176 - bar.height;

          return (
            <g
              key={bar.year}
              className="cursor-pointer"
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
            >
              {/* Soft Hover Column Highlight */}
              <rect
                x={bar.x - 6}
                y="20"
                width="50"
                height="156"
                rx="8"
                fill="#FFFFFF"
                fillOpacity={isSelected ? 0.06 : 0}
                className="transition-all duration-300"
              />

              {/* Animated Rising Bar */}
              <motion.rect
                x={bar.x}
                y={yPos}
                width="38"
                height={bar.height}
                rx="7"
                fill={
                  isLatest
                    ? 'url(#iibsGoldBar)'
                    : isSelected
                      ? 'url(#iibsBarActiveGrad)'
                      : 'url(#iibsBarGrad)'
                }
                stroke={isSelected ? '#D6B779' : 'transparent'}
                strokeWidth={isSelected ? '1.5' : '0'}
                style={{ originX: `${bar.x + 19}px`, originY: '176px' }}
                initial={{ scaleY: 0, opacity: 0.4 }}
                animate={
                  inView
                    ? {
                        scaleY: isSelected ? 1.03 : 1,
                        opacity: 1
                      }
                    : { scaleY: 0, opacity: 0.4 }
                }
                transition={{
                  duration: 0.9,
                  delay: 0.1 + idx * 0.12,
                  ease: PREMIUM_EASE
                }}
              />

              {/* Continuous Subtle Upward Light Sheen on Selected / Peak Bar */}
              {(isLatest || isSelected) && inView && (
                <motion.rect
                  x={bar.x}
                  width="38"
                  height="34"
                  rx="7"
                  fill="url(#iibsBarSheen)"
                  initial={{ y: 176, opacity: 0 }}
                  animate={{ y: [165, yPos], opacity: [0, 0.85, 0] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    repeatDelay: 1.1,
                    ease: 'easeInOut'
                  }}
                />
              )}

              {/* Value Label Above Bar */}
              <motion.text
                x={bar.x + 19}
                y={yPos - 15}
                textAnchor="middle"
                fill={isLatest || isSelected ? '#D6B779' : '#DCE8FF'}
                fontSize={isSelected ? '13' : '12'}
                fontWeight="800"
                initial={{ opacity: 0, y: 8 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.45, delay: 0.55 + idx * 0.1, ease: PREMIUM_EASE }}
              >
                {bar.avg}
              </motion.text>

              {/* Year Label */}
              <text
                x={bar.x + 19}
                y="198"
                textAnchor="middle"
                fill={isSelected ? '#FFFFFF' : '#94A3B8'}
                fontSize="12"
                fontWeight={isSelected ? '800' : '600'}
              >
                {bar.year}
              </text>
            </g>
          );
        })}

        {/* Animated Gold Trendline Drawing Across Peaks */}
        <motion.path
          d="M55 104 L127 86 L199 68 L271 50 L343 32"
          stroke="#D6B779"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1.35, delay: 0.45, ease: PREMIUM_EASE }}
        />

        {/* Milestone Nodes with Pulsing Halo on Active Year */}
        {bars.map((bar, i) => {
          const isSelected = i === activeIdx;
          return (
            <g key={`node-${bar.year}`} className="pointer-events-none">
              {isSelected && inView && (
                <motion.circle
                  cx={bar.x + 19}
                  cy={bar.dotY}
                  r="9"
                  fill="#D6B779"
                  initial={{ scale: 0.5, opacity: 0.5 }}
                  animate={{ scale: [0.8, 1.45, 0.8], opacity: [0.45, 0.08, 0.45] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ originX: `${bar.x + 19}px`, originY: `${bar.dotY}px` }}
                />
              )}
              <motion.circle
                cx={bar.x + 19}
                cy={bar.dotY}
                r={isSelected ? '5' : '4'}
                fill="#101B35"
                stroke="#D6B779"
                strokeWidth="2.4"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.35, delay: 0.7 + i * 0.11 }}
              />
            </g>
          );
        })}
      </svg>

      {/* Bottom Interactive Summary Strip */}
      <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#DCE8FF]/85">
        <span>
          {activeBar.year} Peak Offer: <strong className="text-[#D6B779]">{activeBar.peak}</strong>
        </span>
        <span>
          Average CTC Range: <strong className="text-white">₹9.5 – ₹11.2 LPA</strong>
        </span>
      </div>
    </div>
  );
}

/**
 * Unique Animated SVG Icons for Every MBA Specialization Card
 */
export function SpecializationIcon({ type, hovered }) {
  if (type === 'finance') {
    return (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="10" fill="#FFFFFF" />
        <motion.rect
          x="13"
          y="26"
          width="4.5"
          height="10"
          rx="1.5"
          fill="#234B91"
          animate={hovered ? { scaleY: 1.25, y: -2 } : { scaleY: 1, y: 0 }}
          style={{ originY: '36px' }}
          transition={{ duration: 0.4, ease: PREMIUM_EASE }}
        />
        <motion.rect
          x="21.5"
          y="20"
          width="4.5"
          height="16"
          rx="1.5"
          fill="#477BFF"
          animate={hovered ? { scaleY: 1.2, y: -2 } : { scaleY: 1, y: 0 }}
          style={{ originY: '36px' }}
          transition={{ duration: 0.45, delay: 0.05, ease: PREMIUM_EASE }}
        />
        <motion.rect
          x="30"
          y="14"
          width="4.5"
          height="22"
          rx="1.5"
          fill="#101B35"
          animate={hovered ? { scaleY: 1.15, y: -2 } : { scaleY: 1, y: 0 }}
          style={{ originY: '36px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: PREMIUM_EASE }}
        />
        <motion.path
          d="M12 21 L22 15 L34 11"
          stroke="#D6B779"
          strokeWidth="2.4"
          strokeLinecap="round"
          animate={hovered ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
          transition={{ duration: 0.6, ease: PREMIUM_EASE }}
        />
      </svg>
    );
  }

  if (type === 'marketing') {
    return (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="10" fill="#FFFFFF" />
        <motion.circle
          cx="24"
          cy="24"
          r="12"
          stroke="#234B91"
          strokeWidth="2"
          strokeDasharray="4 3"
          animate={hovered ? { scale: 1.08, rotate: 45 } : { scale: 1, rotate: 0 }}
          style={{ originX: '24px', originY: '24px' }}
          transition={{ duration: 0.65, ease: PREMIUM_EASE }}
        />
        <motion.circle
          cx="24"
          cy="24"
          r="6.5"
          stroke="#477BFF"
          strokeWidth="2.2"
          animate={hovered ? { scale: 1.12 } : { scale: 1 }}
          style={{ originX: '24px', originY: '24px' }}
          transition={{ duration: 0.45, ease: PREMIUM_EASE }}
        />
        <circle cx="24" cy="24" r="2.8" fill="#D6B779" />
        <motion.path
          d="M24 24 L35 13"
          stroke="#101B35"
          strokeWidth="2.2"
          strokeLinecap="round"
          animate={hovered ? { x: 2, y: -2 } : { x: 0, y: 0 }}
          transition={{ duration: 0.4, ease: PREMIUM_EASE }}
        />
      </svg>
    );
  }

  if (type === 'hr') {
    return (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="10" fill="#FFFFFF" />
        <motion.path
          d="M16 30 L24 20 L32 30"
          stroke="#234B91"
          strokeWidth="2"
          strokeLinecap="round"
          animate={hovered ? { strokeOpacity: 1 } : { strokeOpacity: 0.55 }}
        />
        <motion.circle cx="24" cy="17" r="4.2" fill="#101B35" animate={hovered ? { y: -2 } : { y: 0 }} transition={{ duration: 0.4, ease: PREMIUM_EASE }} />
        <motion.circle cx="15" cy="30" r="3.5" fill="#477BFF" animate={hovered ? { x: -1.5 } : { x: 0 }} transition={{ duration: 0.4, ease: PREMIUM_EASE }} />
        <motion.circle cx="33" cy="30" r="3.5" fill="#D6B779" animate={hovered ? { x: 1.5 } : { x: 0 }} transition={{ duration: 0.4, ease: PREMIUM_EASE }} />
      </svg>
    );
  }

  if (type === 'analytics') {
    return (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="10" fill="#FFFFFF" />
        <motion.path
          d="M13 31 C18 29, 19 19, 24 21 C29 23, 30 14, 35 15"
          stroke="#477BFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          animate={hovered ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={{ duration: 0.7, ease: PREMIUM_EASE }}
        />
        <motion.circle cx="13" cy="31" r="2.6" fill="#101B35" animate={hovered ? { scale: 1.25 } : { scale: 1 }} />
        <motion.circle cx="24" cy="21" r="2.8" fill="#D6B779" animate={hovered ? { scale: 1.3 } : { scale: 1 }} />
        <motion.circle cx="35" cy="15" r="2.8" fill="#234B91" animate={hovered ? { scale: 1.25 } : { scale: 1 }} />
        <path d="M12 36 H36" stroke="#101B35" strokeOpacity="0.25" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'operations') {
    return (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="10" fill="#FFFFFF" />
        <motion.g
          style={{ originX: '20px', originY: '24px' }}
          animate={hovered ? { rotate: 60 } : { rotate: 0 }}
          transition={{ duration: 0.75, ease: PREMIUM_EASE }}
        >
          <circle cx="20" cy="24" r="6" stroke="#101B35" strokeWidth="2.4" strokeDasharray="3 2" />
          <circle cx="20" cy="24" r="2.2" fill="#D6B779" />
        </motion.g>
        <motion.g
          style={{ originX: '31px', originY: '20px' }}
          animate={hovered ? { rotate: -60 } : { rotate: 0 }}
          transition={{ duration: 0.75, ease: PREMIUM_EASE }}
        >
          <circle cx="31" cy="20" r="4.5" stroke="#477BFF" strokeWidth="2.2" strokeDasharray="2.5 2" />
          <circle cx="31" cy="20" r="1.6" fill="#234B91" />
        </motion.g>
        <path d="M14 34 H34" stroke="#234B91" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="40" height="40" rx="10" fill="#FFFFFF" />
      <circle cx="24" cy="24" r="10.5" stroke="#101B35" strokeWidth="2" />
      <motion.ellipse
        cx="24"
        cy="24"
        rx="5"
        ry="10.5"
        stroke="#234B91"
        strokeWidth="1.8"
        animate={hovered ? { scaleX: 1.2 } : { scaleX: 1 }}
        style={{ originX: '24px', originY: '24px' }}
        transition={{ duration: 0.5, ease: PREMIUM_EASE }}
      />
      <path d="M13.5 24 H34.5" stroke="#477BFF" strokeWidth="1.8" />
      <motion.circle cx="33" cy="15" r="2.6" fill="#D6B779" animate={hovered ? { scale: 1.35 } : { scale: 1 }} />
    </svg>
  );
}

/**
 * Interactive Sticky MBA Journey Indicator: Discover -> Learn -> Innovate -> Lead -> Succeed
 */
export function JourneyProgressBar({ activeStage, onSelectStage }) {
  const stages = [
    { id: 'hero', label: 'Discover' },
    { id: 'academics', label: 'Learn' },
    { id: 'specializations', label: 'Innovate' },
    { id: 'leadership', label: 'Lead' },
    { id: 'succeed', label: 'Succeed' }
  ];

  const activeIdx = Math.max(
    0,
    stages.findIndex((s) => s.id === activeStage)
  );

  return (
    <div className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2 py-1">
      {stages.map((stage, idx) => {
        const isActive = idx === activeIdx;
        const isPast = idx < activeIdx;
        return (
          <React.Fragment key={stage.id}>
            <button
              type="button"
              onClick={() => onSelectStage(stage.id)}
              className={`relative px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#101B35]'
                  : isPast
                    ? 'text-[#D6B779] hover:text-white'
                    : 'text-white/65 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="iibsJourneyPill"
                  className="absolute inset-0 rounded-full bg-[#D6B779]"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <span className="relative z-10">{stage.label}</span>
            </button>
            {idx < stages.length - 1 && (
              <span className="text-white/25 text-[10px] select-none">→</span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
