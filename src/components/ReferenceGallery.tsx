import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CornersOut, X } from '@phosphor-icons/react';

const REFERENCES = [
  {
    id: 1,
    title: "Estruturas Marciais e Impacto",
    subtitle: "Matriz de processamento neurofisiológico",
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop", 
  },
  {
    id: 2,
    title: "Mapeamento das Frequências",
    subtitle: "Eletroencefalograma e clínica",
    url: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=2000&auto=format&fit=crop", 
  }
];

export function ReferenceGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState<number | null>(null);

  useGSAP(() => {
    gsap.fromTo('.gallery-card', 
      { opacity: 0, y: 50, scale: 0.95 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        duration: 1, 
        stagger: 0.2, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        }
      }
    );
  }, { scope: containerRef });

  useEffect(() => {
    if (activeImage !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [activeImage]);

  return (
    <section ref={containerRef} className="py-32 w-full max-w-7xl mx-auto px-6 lg:px-12 relative">
      <div className="w-full h-px bg-black/5 mb-24" />

      <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-6">Gráficos & Anexos</h2>
      <p className="text-black/50 mb-16 max-w-2xl text-[19px] font-medium leading-relaxed">
        Acervo visual para consulta rápida das matrizes de processamento da resposta sistêmica da NMT abordada acima.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 w-full">
        {REFERENCES.map((item) => (
          <div 
            key={item.id}
            onClick={() => setActiveImage(item.id)}
            className="gallery-card group relative cursor-pointer rounded-[2.5rem] overflow-hidden border border-black/5 bg-white p-2 transition-all duration-500 hover:border-black/10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]"
          >
            <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden bg-black/[0.02]">
              <img 
                src={item.url} 
                alt={item.title}
                className="w-full h-full object-cover opacity-80 mix-blend-multiply transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <div className="text-black/50 text-[10px] uppercase font-bold tracking-widest mb-1 font-mono">{item.subtitle}</div>
                  <h3 className="text-black text-xl font-bold tracking-tight">{item.title}</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-black/5 backdrop-blur-md flex items-center justify-center translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 border border-black/10">
                  <CornersOut className="text-black w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal / Expanded View */}
      {activeImage !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <div 
            className="absolute inset-0 bg-white/95 backdrop-blur-xl" 
            onClick={() => setActiveImage(null)}
          />
          <div className="relative z-10 w-full max-w-6xl max-h-full flex flex-col items-center">
            <button 
              onClick={() => setActiveImage(null)}
              className="absolute -top-14 right-0 md:top-0 md:-right-16 w-12 h-12 rounded-full bg-black/5 border border-black/10 flex items-center justify-center text-black hover:bg-black/10 transition-colors"
            >
              <X weight="bold" className="w-5 h-5" />
            </button>
            <div className="p-2 border border-black/5 bg-white rounded-2xl shadow-2xl">
              <img 
                src={REFERENCES.find(r => r.id === activeImage)?.url} 
                alt="Referência expandida"
                className="w-full h-auto max-h-[85vh] object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

