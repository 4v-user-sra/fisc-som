import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DataTable } from './DataTable';

gsap.registerPlugin(ScrollTrigger);

interface ReportSectionProps {
  data: any;
  index: number;
  children?: React.ReactNode; 
}

export function ReportSection({ data, index, children }: ReportSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const { title, subtitle, tldr, content, table, accent, bgAccent } = data;

  const isEven = index % 2 === 0;

  useGSAP(() => {
    // Pin the title column while content scrolls
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 15%",
      end: "bottom 80%",
      pin: leftColRef.current,
      pinSpacing: false,
    });

    gsap.fromTo('.content-reveal',
      { opacity: 0, y: 50 },
      { 
        opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        }
      }
    );
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 md:py-48 w-full max-w-7xl mx-auto px-6 lg:px-12 relative">
      
      <div className={`relative z-10 w-full flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-32`}>
        
        {/* Pinned Title Column */}
        <div className="w-full lg:w-5/12 relative">
           <div ref={leftColRef} className="pt-2">
             <div className="content-reveal inline-flex items-center gap-2 mb-6 text-sm font-semibold uppercase tracking-widest text-black/40">
                0{index + 1} // {subtitle}
             </div>
             <h2 className="content-reveal text-4xl md:text-5xl font-bold tracking-tight text-[#111827] leading-[1.1] mb-8 font-sans">
               {title}
             </h2>
             <div className="content-reveal pt-6 border-t border-black/10">
               <p className="text-[19px] leading-relaxed text-black/60 font-medium">
                 {tldr}
               </p>
             </div>
           </div>
        </div>

        {/* Scrolling Content Column */}
        <div className="w-full lg:w-7/12 flex flex-col gap-12 pt-2">
           <div className="flex flex-col gap-8">
             {content.map((paragraph: string, idx: number) => {
               const parts = paragraph.split(/(\*\*.*?\*\*)/g);
               return (
                 <p key={idx} className="content-reveal text-[20px] text-black/70 leading-[1.7] font-normal">
                   {parts.map((part, i) => 
                     part.startsWith('**') && part.endsWith('**') 
                       ? <span key={i} className={`font-semibold ${accent}`}>{part.slice(2, -2)}</span> 
                       : part
                   )}
                 </p>
               )
             })}
           </div>

           {table && (
             <div className="content-reveal">
               <DataTable data={table} accentColor={accent} />
             </div>
           )}

           {children && (
             <div className="content-reveal w-full">
               {children}
             </div>
           )}
        </div>

      </div>
    </section>
  );
}

