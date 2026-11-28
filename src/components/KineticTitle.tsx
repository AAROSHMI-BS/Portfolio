import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useVelocity, useTransform, useSpring, useMotionValue } from 'motion/react';
import { PORTFOLIO_CONTENT } from '../data/content';
import { getPublicAssetPath } from '../utils/publicAsset';

interface KineticTitleProps {
  className?: string;
}

export function KineticTitle({ className = '' }: KineticTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Title text mode: default to 'AAROSHMI', switchable to 'PORTFOLIO'
  const [titleMode, setTitleMode] = useState<'PORTFOLIO' | 'AAROSHMI'>('AAROSHMI');
  const displayTitle = titleMode === 'AAROSHMI' ? 'Aaroshmi B S' : 'Portfolio';
  const photoRoll = [
    '/assets/aistudio/campus-arena-2026/karka2.jpeg',
    '/assets/aistudio/dream-kanniyakumari/dream1.jpeg',
    '/assets/aistudio/campus-arena-2026/karka4.jpeg',
    '/assets/aistudio/capextreme/cape1.jpeg',
    '/assets/aistudio/capextreme/cape2.jpeg',
  ];

  // Mouse tracking with smooth spring physics for 60fps silky reactivity
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);

  // Calibrated spring: smooth damping, no oscillation, perfectly fluid at 60fps
  const springConfig = { damping: 34, stiffness: 170, mass: 0.18 };
  const smoothMouseX = useSpring(rawMouseX, springConfig);
  const smoothMouseY = useSpring(rawMouseY, springConfig);

  // Scroll velocity physics for dynamic kinetic skew
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 350 });

  // Calibrated subtle scroll velocity skew and parallax
  const skewY = useTransform(smoothVelocity, [-1800, 0, 1800], [-0.45, 0, 0.45]);
  const cardParallax = useTransform(scrollY, [0, 600], [0, 10]);

  // Dynamic parallax tilts derived from spring-eased mouse
  const textShiftX = useTransform(smoothMouseX, [-0.5, 0.5], [-3.5, 3.5]);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Mouse move handler (normalizes coordinates to -0.5 ... +0.5)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || prefersReducedMotion) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    rawMouseX.set(relX);
    rawMouseY.set(relY);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ y: cardParallax, skewY }}
      className={`relative w-full max-w-5xl mx-auto rounded-[24px] sm:rounded-[36px] overflow-hidden bg-[#111113] dark:bg-[#0E0D11] [.palette-teal_&]:bg-[#062F3A] [.palette-teal.dark_&]:bg-[#031C23] border border-white/15 dark:border-white/10 shadow-[0_28px_80px_rgba(0,0,0,0.55)] select-none flex flex-col justify-between transition-colors duration-500 will-change-transform ${className}`}
    >
      {/* Layered atmospheric gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,255,255,0.16)_0%,transparent_58%),linear-gradient(135deg,#2DD4BF22_0%,#6C2BD918_45%,#E11D8F20_100%)] [.palette-teal_&]:bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,244,230,0.18)_0%,transparent_58%),linear-gradient(135deg,#5EEAD429_0%,#062F3A12_48%,#FFB4A229_100%)] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[560px] h-80 sm:h-[560px] rounded-full bg-gradient-to-tr from-[#6C2BD9]/25 via-[#E11D8F]/15 to-[#2DD4BF]/15 [.palette-teal_&]:from-[#5EEAD4]/28 [.palette-teal_&]:via-[#FFB4A2]/18 [.palette-teal_&]:to-[#FFF4E6]/12 blur-[90px] pointer-events-none" />
      <div className="hero-tech-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="hero-tech-scan absolute inset-x-0 top-0 h-px pointer-events-none" aria-hidden="true" />

      {/* 1. TOP MICRO ROW: Role on Left & Sleek Long Arrow on Right */}
      <div className="relative z-30 w-full flex items-center justify-between text-xs sm:text-sm font-body text-[#EAE0D0] px-6 sm:px-10 pt-5 sm:pt-7">
        <div className="flex items-center gap-3">
          <span className="font-normal tracking-wide text-xs sm:text-[13px] text-[#EAE0D0]/90">
            Software Developer / AI-ML
          </span>
          {/* Subtle mode switcher badge */}
          <button
            type="button"
            onClick={() => setTitleMode((prev) => (prev === 'PORTFOLIO' ? 'AAROSHMI' : 'PORTFOLIO'))}
            title="Click to toggle headline between PORTFOLIO and AAROSHMI"
            className="hidden sm:inline-flex items-center text-[10px] font-mono-tech px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-[#EAE0D0]/70 hover:text-[#EAE0D0] transition-colors border border-white/10 cursor-pointer"
          >
            {titleMode === 'AAROSHMI' ? 'PORTFOLIO mode' : 'AAROSHMI mode'}
          </button>
        </div>

        {/* Minimal Extended Sleek Arrow Motif matching the Canva reference */}
        <div className="flex items-center opacity-85 hover:opacity-100 transition-opacity">
          <svg
            className="w-12 sm:w-16 h-3.5 stroke-[#EAE0D0]"
            viewBox="0 0 64 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 6H60M60 6L52 1.5M60 6L52 10.5"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* 2. CENTERPIECE: Editorial photo roll with a clean personal introduction */}
      <div className="relative z-10 w-full flex items-end justify-center min-h-[300px] sm:min-h-[380px] md:min-h-[420px] lg:min-h-[460px] overflow-hidden my-auto px-2">

        {/* Editorial photo roll from stage and hackathon moments */}
        <motion.div
          style={{ x: textShiftX }}
          className="absolute inset-0 z-[8] flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <div className="hero-photo-roll absolute top-[32%]">
            {photoRoll.map((photo, index) => (
              <motion.div
                key={photo}
                initial={{ opacity: 0, y: 12, rotate: [-5, 4, -2, 3, -4, 2][index] }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 1, y: [0, index % 2 === 0 ? -5 : 5, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.2 }
                    : {
                        opacity: { duration: 0.5, delay: index * 0.08 },
                        y: { duration: 5.5 + index * 0.35, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className={`hero-photo-frame hero-photo-frame-${index + 1}`}
              >
                <img
                  src={getPublicAssetPath(photo)}
                  alt=""
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111113]/45 via-transparent to-white/[0.08]" />
                <span className="absolute bottom-1.5 left-2 text-[7px] font-mono-tech uppercase tracking-[0.18em] text-white/75">
                  0{index + 1}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Subtle AI/network-inspired linework behind the photo roll */}
        <motion.div
          style={{ x: textShiftX }}
          className="absolute z-[9] left-1/2 top-[58%] w-[76%] max-w-[620px] -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-60"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 620 300"
            fill="none"
            className="h-auto w-full opacity-[0.34]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g stroke="#EAE0D0" strokeWidth="0.8">
              <path d="M70 202L150 132L222 194L312 92L402 178L532 116" />
              <path d="M150 132L184 58L312 92L348 36" />
              <path d="M222 194L288 238L402 178L476 232L532 116L578 182" />
              <path d="M70 202L24 146M288 238L268 282M476 232L512 270" />
            </g>
            <g fill="#EAE0D0">
              {[
                [70, 202], [150, 132], [222, 194], [312, 92], [402, 178],
                [532, 116], [184, 58], [348, 36], [288, 238], [476, 232],
                [578, 182], [24, 146], [268, 282], [512, 270],
              ].map(([cx, cy], i) => (
                <circle
                  key={`${cx}-${cy}`}
                  cx={cx}
                  cy={cy}
                  r={i % 4 === 0 ? 3.2 : 2}
                  className="hero-tech-node"
                  style={{ animationDelay: `${i * 0.18}s` }}
                />
              ))}
            </g>
          </svg>
        </motion.div>

        <motion.div
          key={displayTitle}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="absolute inset-x-4 bottom-[9%] z-20 flex flex-col items-center text-center text-[#EAE0D0] pointer-events-none"
        >
          <h1 className="font-display text-[clamp(2rem,5vw,4.25rem)] font-semibold leading-none tracking-[-0.045em]">
            {displayTitle}
          </h1>
          <p className="mt-2 font-mono-tech text-[9px] sm:text-[11px] uppercase tracking-[0.16em] text-[#EAE0D0]/70">
            CSE Student <span className="px-1 text-[#2DD4BF]">·</span> Software Development <span className="px-1 text-[#2DD4BF]">·</span> AI/ML
          </p>
        </motion.div>

      </div>

      {/* 3. BOTTOM MICRO ROW */}
      <div className="relative z-30 w-full shrink-0 flex items-center justify-between text-xs sm:text-sm font-body text-[#EAE0D0] px-6 sm:px-10 pb-5 sm:pb-7 pt-4 border-t border-white/10 bg-[#111113] [.palette-teal_&]:bg-[#062F3A] transition-colors duration-500">
        <span className="font-normal tracking-wide text-xs sm:text-[13px] text-[#EAE0D0]/90">
          Aaroshmi B S
        </span>

        <a
          href={`mailto:${PORTFOLIO_CONTENT.contact.email}`}
          className="text-[11px] sm:text-xs text-[#EAE0D0]/80 hover:text-white transition-colors tracking-wide hover:underline font-body"
        >
          aaroshmibs.dev
        </a>
      </div>
    </motion.div>
  );
}
