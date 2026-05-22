import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export function ReportHero() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.to('.line-accent', { scaleX: 1, duration: 1.2, ease: "power4.inOut" })
      .from('.hero-badge', { y: 20, opacity: 0, duration: 0.8, ease: "back.out(1.5)" }, "-=0.6")
      .from('.hero-word', { 
        y: 60, 
        opacity: 0, 
        duration: 1.2, 
        stagger: 0.1, 
        ease: "power4.out" 
      }, "-=0.6")
      .from('.hero-desc', { y: 20, opacity: 0, duration: 1, ease: "power2.out" }, "-=0.8");
  }, { scope: container });

  return (
    <header ref={container} className="relative w-full min-h-[90vh] flex flex-col justify-center px-6 lg:px-24 mb-10 overflow-hidden bg-[#FCFCFD]">

      <div className="w-full max-w-5xl relative z-10 pt-32">
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/[0.04] mb-8">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-widest text-black/60">Research & Design</span>
        </div>

        <h1 className="text-[clamp(3.5rem,7vw,7rem)] font-bold tracking-tight leading-[1] text-[#111827] flex flex-wrap gap-x-3 max-w-4xl">
          <span className="overflow-hidden inline-block"><span className="hero-word block">A</span></span>
          <span className="overflow-hidden inline-block"><span className="hero-word block text-blue-600">Física</span></span>
          <span className="overflow-hidden inline-block"><span className="hero-word block">do</span></span>
          <span className="overflow-hidden inline-block"><span className="hero-word block">Som</span></span>
          <span className="overflow-hidden inline-block"><span className="hero-word block">no</span></span>
          <span className="overflow-hidden inline-block"><span className="hero-word block text-[#111827]">Cérebro.</span></span>
        </h1>

        <p className="hero-desc mt-8 max-w-2xl text-xl md:text-2xl text-black/50 leading-relaxed font-medium">
          Esqueça o esoterismo. Descubra a mecânica real de como frequências ritmadas
          moldam nossa biologia, emoção e resposta à dor.
        </p>

        {/* Bottom Metrics/Authors block */}
        <div className="hero-desc mt-16 grid grid-cols-2 md:grid-cols-3 gap-8 py-8 max-w-3xl">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-black/30 mb-2">Tema Central</div>
            <div className="text-sm font-semibold text-black/80">Neurobiologia Acústica</div>
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-black/30 mb-2">Prática</div>
            <div className="text-sm font-semibold text-black/80">NMT & Reabilitação</div>
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-black/30 mb-2">Design</div>
            <div className="text-sm font-semibold text-black/80">Awwwards / Minimal</div>
          </div>
        </div>

      </div>
    </header>
  );
}