import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const WAVE_DATA = [
  { id: 'delta', name: 'Delta', hz: '1-4Hz', color: 'bg-blue-400', txtColor: 'text-blue-600', count: 12, bars: 'bar-delta' },
  { id: 'theta', name: 'Theta', hz: '4-8Hz', color: 'bg-purple-400', txtColor: 'text-purple-600', count: 20, bars: 'bar-theta' },
  { id: 'alpha', name: 'Alpha', hz: '8-13Hz', color: 'bg-emerald-400', txtColor: 'text-emerald-600', count: 28, bars: 'bar-alpha' },
  { id: 'beta',  name: 'Beta',  hz: '13-30Hz', color: 'bg-orange-400', txtColor: 'text-orange-600', count: 36, bars: 'bar-beta' },
  { id: 'gamma', name: 'Gamma', hz: '30+ Hz', color: 'bg-rose-400', txtColor: 'text-rose-600', count: 50, bars: 'bar-gamma' },
];

export function VisualChart() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeWave, setActiveWave] = useState<string | null>(null);

  useGSAP(() => {
    gsap.to('.bar-delta', { height: '100%', duration: 2.5, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: { amount: 0.8, from: "center" } });
    gsap.to('.bar-theta', { height: '70%', duration: 1.5, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: { amount: 0.5, from: "start" } });
    gsap.to('.bar-alpha', { height: '50%', duration: 1.0, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: { amount: 0.3 } });
    gsap.to('.bar-beta',  { height: '35%', duration: 0.5, yoyo: true, repeat: -1, ease: 'power1.inOut', stagger: { amount: 0.2 } });
    gsap.to('.bar-gamma', { height: '20%', duration: 0.2, yoyo: true, repeat: -1, ease: 'linear', stagger: { amount: 0.1 } });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="mt-12 w-full rounded-[2.5rem] bg-white border border-black/5 p-6 md:p-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] overflow-hidden relative group">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4 relative z-10">
         <div>
           <h4 className="text-2xl font-bold tracking-tight text-black mb-2">Monitoramento Espectral</h4>
           <p className="text-sm md:text-base text-black/50 max-w-xl">
             Simulação HZ acelerada. Interaja com as faixas para isolar as arquiteturas visuais.
           </p>
         </div>
         
         <div className="flex items-center gap-3 px-4 py-2 bg-black/[0.03] rounded-full border border-black/5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] uppercase tracking-widest font-bold text-black/50">Ativo</span>
         </div>
       </div>

       {/* Chart Area */}
       <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6 h-[250px] relative w-full z-10">
         {WAVE_DATA.map((wave) => {
           const isHovered = activeWave === wave.id;
           const isDimmed = activeWave !== null && activeWave !== wave.id;
           
           return (
             <div 
               key={wave.id} 
               onMouseEnter={() => setActiveWave(wave.id)}
               onMouseLeave={() => setActiveWave(null)}
               className={`h-full flex flex-col gap-4 cursor-default transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isDimmed ? 'opacity-30 scale-[0.98]' : isHovered ? 'scale-105 opacity-100' : 'opacity-100'}`}
             >
               <div className="flex justify-between items-center bg-black/[0.02] rounded-xl px-3 py-2 border border-black/5">
                 <span className={`text-[11px] font-bold uppercase tracking-widest ${wave.txtColor}`}>{wave.name}</span>
                 <span className="text-[10px] text-black/40 font-bold">{wave.hz}</span>
               </div>
               
               <div className="flex items-end h-full w-full gap-[2px] bg-black/[0.01] rounded-b-xl px-1 pt-1 border-b border-black/5">
                 {Array.from({ length: wave.count }).map((_, i) => (
                   <div key={i} className="relative w-full h-[15%] bg-black/[0.04] rounded-t-sm overflow-hidden flex-1">
                     <div className={`${wave.bars} absolute bottom-0 left-0 w-full h-[10%] ${wave.color} rounded-t-sm origin-bottom ${isHovered ? 'brightness-110 shadow-sm' : 'opacity-80'}`} />
                   </div>
                 ))}
               </div>
             </div>
           )
         })}
       </div>
    </div>
  );
}

