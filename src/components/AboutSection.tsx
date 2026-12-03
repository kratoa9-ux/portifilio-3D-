import React from 'react';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { ResilientImage } from './ResilientImage';
import { ABOUT_DECOR_IMAGES, CREATOR_PROFILE } from '../data/portfolioData';

export interface AboutSectionProps {
  onOpenContact: () => void;
}

const ABOUT_COPY =
  "Full-Stack Developer & Software Engineering graduate (Mention Très Bien, FSTSBZ 2026) crafting resilient web platforms and multi-tenant SaaS architectures across React, Next.js, Laravel, Node.js, and Spring Boot—combining JWT/Keycloak/RLS security, LLM workflows, and Docker.";

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-24 sm:py-28 md:py-32 bg-[#0C0C0C] overflow-hidden"
    >
      {/* 4 Decorative 3D Images in Corners */}
      <div className="pointer-events-none absolute top-[3%] left-[1%] sm:left-[2%] md:left-[3%] z-0">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECOR_IMAGES.moon.src}
            alt={ABOUT_DECOR_IMAGES.moon.alt}
            transparentFallback
            className="w-[100px] sm:w-[140px] md:w-[190px] h-auto object-contain opacity-65 sm:opacity-85"
          />
        </FadeIn>
      </div>

      <div className="pointer-events-none absolute bottom-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECOR_IMAGES.objectLeft.src}
            alt={ABOUT_DECOR_IMAGES.objectLeft.alt}
            transparentFallback
            className="w-[90px] sm:w-[130px] md:w-[170px] h-auto object-contain opacity-55 sm:opacity-80"
          />
        </FadeIn>
      </div>

      <div className="pointer-events-none absolute top-[3%] right-[1%] sm:right-[2%] md:right-[3%] z-0">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECOR_IMAGES.lego.src}
            alt={ABOUT_DECOR_IMAGES.lego.alt}
            transparentFallback
            className="w-[100px] sm:w-[140px] md:w-[190px] h-auto object-contain opacity-65 sm:opacity-85"
          />
        </FadeIn>
      </div>

      <div className="pointer-events-none absolute bottom-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECOR_IMAGES.groupRight.src}
            alt={ABOUT_DECOR_IMAGES.groupRight.alt}
            transparentFallback
            className="w-[110px] sm:w-[150px] md:w-[195px] h-auto object-contain opacity-55 sm:opacity-80"
          />
        </FadeIn>
      </div>

      {/* Centered Content */}
      <div className="relative z-10 w-full max-w-[760px] flex flex-col items-center gap-12 sm:gap-14 md:gap-16">
        <div className="flex flex-col items-center gap-8 sm:gap-10">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_COPY}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[640px]"
            style={{ fontSize: 'clamp(1rem, 1.8vw, 1.25rem)' }}
          />
        </div>

        {/* Structured CV Credentials Grid */}
        <FadeIn delay={0.15} y={24} className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 text-left">
            {/* Experience Card */}
            <div className="rounded-3xl border border-white/15 bg-[#121212]/90 backdrop-blur-sm p-5 sm:p-6 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#BBCCD7]/70">
                Experience
              </p>
              <div className="space-y-4">
                {CREATOR_PROFILE.experiences.map((exp) => (
                  <div key={exp.company} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-semibold uppercase tracking-wide text-white">
                        {exp.role} · {exp.company}
                      </h3>
                      <span className="text-[11px] uppercase tracking-wider text-[#BBCCD7]/65">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-light leading-relaxed text-[#D7E2EA]/75">
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education, Cybersecurity Certs & Languages Card */}
            <div className="rounded-3xl border border-white/15 bg-[#121212]/90 backdrop-blur-sm p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#BBCCD7]/70">
                  Education
                </p>
                <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                  {CREATOR_PROFILE.education.degree}
                </h3>
                <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/80">
                  {CREATOR_PROFILE.education.institution}
                </p>
                <p className="text-xs uppercase tracking-wider text-[#BBCCD7]">
                  {CREATOR_PROFILE.education.year} · {CREATOR_PROFILE.education.honors}
                </p>
              </div>

              <div className="space-y-1.5 border-t border-white/10 pt-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#BBCCD7]/70">
                  Cybersecurity Training
                </p>
                <ul className="space-y-1 text-xs font-light text-[#D7E2EA]/80">
                  {CREATOR_PROFILE.certifications.map((cert) => (
                    <li key={cert}>{cert}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1 border-t border-white/10 pt-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#BBCCD7]/70">
                  Languages
                </p>
                <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/85">
                  {CREATOR_PROFILE.languages
                    .map((lang) => `${lang.name} (${lang.level})`)
                    .join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        <ContactButton onClick={onOpenContact} />
      </div>
    </section>
  );
}
