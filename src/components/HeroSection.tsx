import React from 'react';
import { motion } from 'motion/react';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ContactButton } from './ContactButton';
import { ResilientImage } from './ResilientImage';
import { CREATOR_PROFILE } from '../data/portfolioData';

export interface HeroSectionProps {
  onOpenContact: () => void;
  revealed?: boolean;
}

export function HeroSection({ onOpenContact, revealed = true }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[640px] flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Navbar */}
      <FadeIn
        animateWhen={revealed}
        delay={0.1}
        duration={0.65}
        y={-20}
        as="header"
        className="relative z-30"
      >
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 focus-visible:outline-none focus-visible:underline"
          >
            About
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('services');
            }}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 focus-visible:outline-none focus-visible:underline"
          >
            Services
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('projects');
            }}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 focus-visible:outline-none focus-visible:underline"
          >
            Projects
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="cursor-pointer text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 focus-visible:outline-none focus-visible:underline"
          >
            Contact
          </button>
        </nav>
      </FadeIn>

      {/* Massive Hero Heading */}
      <div className="relative z-20 overflow-hidden px-2 sm:px-4 pb-2 shrink-0">
        <FadeIn animateWhen={revealed} delay={0.22} duration={0.75} y={48}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-4 sm:mt-2 md:-mt-4 select-none">
            Hi, i&apos;m aziz
          </h1>
        </FadeIn>
      </div>

      {/* Atmospheric 3D Studio Rim Lighting & Orbital Halo Behind Portrait */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.85, delay: revealed ? 0.28 : 0, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[48%] -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 z-[5] w-[360px] sm:w-[520px] md:w-[620px] lg:w-[720px] h-[60vh] sm:h-[72vh] md:h-[76vh] lg:h-[79vh] max-h-[725px] flex items-center justify-center"
      >
        {/* Crimson Key Light (Left Rim Match) */}
        <motion.div
          animate={{ opacity: [0.65, 0.95, 0.65], scale: [0.98, 1.04, 0.98] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-6 sm:left-2 top-[12%] w-[78%] h-[78%] rounded-full blur-[72px]"
          style={{
            background:
              'radial-gradient(circle, rgba(220, 38, 38, 0.28) 0%, rgba(185, 28, 28, 0.12) 45%, transparent 74%)',
          }}
        />
        {/* Cool Violet-Slate Fill Light (Palette Harmony) */}
        <motion.div
          animate={{ opacity: [0.55, 0.85, 0.55], scale: [1.02, 0.97, 1.02] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-6 sm:right-2 top-[18%] w-[74%] h-[74%] rounded-full blur-[80px]"
          style={{
            background:
              'radial-gradient(circle, rgba(168, 85, 247, 0.18) 0%, rgba(187, 204, 215, 0.08) 48%, transparent 74%)',
          }}
        />
        {/* Subtle 3D Studio Orbital Rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[84%] aspect-square rounded-full border border-[#BBCCD7]/[0.09] -rotate-12"
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-red-500/70 blur-[1px]" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#BBCCD7]/60" />
        </motion.div>
        <div className="absolute w-[68%] aspect-square rounded-full border border-red-500/[0.12] rotate-[18deg] scale-y-[0.76]" />
      </motion.div>

      {/* Centered Magnetic Floating Head Portrait */}
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[48%] -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 z-10 w-[92vw] max-w-[390px] sm:max-w-none sm:w-[490px] md:w-[570px] lg:w-[660px] flex justify-center">
        <FadeIn
          animateWhen={revealed}
          delay={0.44}
          duration={0.8}
          y={36}
          scale={0.96}
          className="w-full flex justify-center"
        >
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="pointer-events-auto w-full flex justify-center"
          >
            <div className="relative w-full h-[61vh] sm:h-[71vh] md:h-[75vh] lg:h-[78vh] max-h-[720px] flex items-center sm:items-end justify-center">
              <ResilientImage
                src={CREATOR_PROFILE.portraitUrl}
                alt={`${CREATOR_PROFILE.fullName} — 3D Creator portrait`}
                loading="eager"
                fallbackLabel={CREATOR_PROFILE.fullName}
                className="h-full w-auto max-w-full object-contain object-center sm:object-bottom contrast-[1.03] saturate-[1.06] drop-shadow-[0_0_48px_rgba(220,38,38,0.22)] drop-shadow-[0_28px_56px_rgba(0,0,0,0.95)]"
              />
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 mt-auto flex justify-between items-end gap-4 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 shrink-0">
        <FadeIn animateWhen={revealed} delay={0.38} duration={0.65} y={24}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[240px] md:max-w-[290px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            full-stack developer &amp; 3d creator building striking, secure web products
          </p>
        </FadeIn>

        <FadeIn animateWhen={revealed} delay={0.56} duration={0.65} y={24}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
}
