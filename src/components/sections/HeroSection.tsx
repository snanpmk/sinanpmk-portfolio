"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PORTFOLIO_DATA } from "@/constants/data";
import { FaDownload, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const { name, title, location, microProof, image } = PORTFOLIO_DATA.hero;
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax: larger travel distance makes the layered depth effect clearly visible on desktop
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const scale2 = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-start pt-32 pb-32 md:pt-40 md:pb-40 px-6 md:px-12 lg:px-24 overflow-hidden noise-overlay"
    >
      {/* Decorative editorial background text — pushed even further right */}
      <div className="hidden lg:block absolute bottom-[10%] right-[10%] text-[12vw] font-black text-white/2 select-none pointer-events-none tracking-tighter italic">
        REACT
      </div>

      <div className="w-full max-w-[1800px] relative z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-12 lg:gap-32">

          {/* Main Text Content - Kinetic Editorial Design */}
          <motion.div
            className="flex-1 z-20 w-full"
            style={{ y: y1 }}
          >
            {/* Staggered Vertical Reveal for Subtitle */}
            <div className="flex items-start gap-6 mb-8 justify-center lg:justify-start overflow-hidden">
               <motion.div 
                 initial={{ height: 0 }}
                 animate={{ height: "4rem" }}
                 transition={{ duration: 1, delay: 0.5 }}
                 className="w-px bg-linear-to-b from-primary to-transparent hidden lg:block" 
               />
               <motion.div
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ duration: 0.8, delay: 0.2 }}
                 className="flex flex-col items-center lg:items-start"
               >
                 <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-primary mb-1">
                   {title}
                 </span>
                 <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-neutral-400">
                    Based in {location}
                 </span>
               </motion.div>
            </div>

            {/* Split Headline with Character Stagger */}
            <h1 className="editorial-heading text-5xl md:text-8xl lg:text-[7.5rem] xl:text-[7rem] mb-10 text-center lg:text-left leading-[0.85] tracking-tight">
              <motion.span 
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="block text-white"
              >
                Building
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="block italic font-serif text-white/90 relative"
              >
                Scalable
                <motion.span
                  className="absolute -right-4 -top-4 text-[2vw] not-italic font-mono text-primary/40 hidden xl:block"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  *
                </motion.span>
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="block text-white relative inline-block shrink-0"
              >
                Web Applications.
                <motion.svg
                  width="100%" height="20" viewBox="0 0 300 20" fill="none"
                  className="absolute -bottom-4 left-0 w-full"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2, delay: 1.5, ease: "easeInOut" }}
                >
                  <path d="M5 15C80 5 220 5 295 15" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
                </motion.svg>
              </motion.span>
            </h1>

            <div className="max-w-xl mx-auto lg:mx-0">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="text-base md:text-xl text-neutral-300 leading-relaxed mb-12 text-center lg:text-left"
              >
                I’m <span className="text-white font-medium">{name}</span>, a frontend engineer with <span className="text-primary font-bold">3 years of professional experience</span> building large-scale healthcare and fintech products in React, Next.js and TypeScript. I ship <span className="text-primary italic">AI features that run in production</span>, not demos.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-10 mt-4"
              >
                {/* Primary CTA - High Impact */}
                <div className="relative group">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                    className="group relative overflow-hidden px-14"
                  >
                    <span className="relative z-10">View Work</span>
                    <div className="absolute inset-0 bg-(--primary-strong) translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  </Button>
                  <div className="absolute -inset-3 border border-white/5 rounded-3xl scale-110 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none" />
                </div>

                {/* Resume Action - Refined Glass Pill */}
                <div className="flex items-center gap-8">
                  <a href="/resume.pdf" target="_blank">
                    <Button variant="secondary" size="md" className="rounded-full gap-3 group px-8">
                      <FaDownload className="group-hover:translate-y-[2px] transition-transform text-primary" />
                      <span>Resume</span>
                    </Button>
                  </a>
                  
                  <div className="h-4 w-px bg-white/10" />

                  <div className="flex items-center gap-3">
                    {PORTFOLIO_DATA.socialLinks?.map((social) => {
                      const Icon = social.icon === 'FaLinkedin' ? FaLinkedin :
                        social.icon === 'FaGithub' ? FaGithub :
                          social.icon === 'FaWhatsapp' ? FaWhatsapp : FaLinkedin;
                      return (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "w-11 h-11 flex items-center justify-center rounded-full border border-white/10 bg-white/5",
                            "text-neutral-300 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl",
                            social.hoverText,
                            social.hoverBg,
                            social.hoverBorder
                          )}
                          title={social.name}
                        >
                          <Icon size={20} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Visual Piece — Modern Spatial Glass Design */}
          <div className="relative flex justify-center lg:justify-end w-full lg:w-auto mt-12 lg:mt-0">
            <motion.div
              style={{ y: y2, scale: scale2 }}
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-40"
            >
              {/* Soft Background Glow */}
              {/* <div className="absolute -inset-10 md:-inset-20 bg-primary/15 blur-[120px] rounded-full opacity-60 animate-pulse pointer-events-none" /> */}

              {/* Main Image Container */}
              <div className="relative group perspective-1000">
                <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-[320px] md:h-[440px] lg:w-[350px] lg:h-[480px] overflow-hidden rounded-3xl border border-white/10 glass-panel p-2 transition-transform duration-700 group-hover:rotate-1">
                  <div className="relative w-full h-full overflow-hidden rounded-2xl">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      priority
                      sizes="(max-width: 640px) 16rem, (max-width: 768px) 18rem, 24rem"
                      className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
                    />
                    
                    {/* Subtle Overlay on Hover */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent md:opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-6">
                       <span className="text-primary text-xs font-mono uppercase tracking-widest mb-1">{title}</span>
                       <span className="text-white text-lg font-medium">{name}</span>
                    </div>
                  </div>
                </div>

                {/* Floating Badge 1: Experience */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="absolute -right-8 top-16 glass px-5 py-3 rounded-2xl shadow-2xl backdrop-blur-2xl border-white/10 z-50 hidden md:block"
                >
                  <div className="flex flex-col items-start">
                    <span className="text-[10px] font-mono text-primary/80 uppercase tracking-widest">Experience</span>
                    <span className="text-xl font-bold text-white">3 Years</span>
                  </div>
                </motion.div>

                {/* Floating Badge 2: Status */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                  className="absolute -left-12 bottom-30 glass px-5 py-3 rounded-2xl shadow-2xl backdrop-blur-2xl border-white/10 z-50 hidden lg:block"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
                      <div className="absolute inset-0 w-8 h-8 rounded-full border border-primary/40 animate-ping opacity-20" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider">Availability</span>
                      <span className="text-[11px] font-bold text-white whitespace-nowrap">Open to Roles</span>
                    </div>
                  </div>
                </motion.div>

                {/* Abstract Geometric Accents */}
                <div className="absolute -top-6 -left-6 w-24 h-24 border-t border-l border-primary/20 rounded-tl-[40px] -z-10 group-hover:-top-8 group-hover:-left-8 transition-all duration-700" />
                <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b border-r border-primary/20 rounded-br-[40px] -z-10 group-hover:-bottom-8 group-hover:-right-8 transition-all duration-700" />
                
                {/* Micro Dots Pattern */}
                <div className="absolute -right-4 -bottom-4 w-20 h-20 opacity-20 -z-10 bg-[radial-gradient(var(--primary)_1px,transparent_1px)] [background-size:8px_8px]" />
              </div>
            </motion.div>

            {/* microProof sidebar — only on xl screens where there's room */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="hidden xl:block absolute -right-36 top-1/2 -rotate-90 origin-center"
            >
              <span className="text-[10px] uppercase font-mono tracking-[0.5em] text-white/20 whitespace-nowrap">
                {microProof}
              </span>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] font-mono text-neutral-600 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-linear-to-b from-primary/50 to-transparent" />
      </motion.div>
    </section>
  );
}
