import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const NEURO_ITEMS = [
  {
    title: "Dopamina",
    subtitle: "O Combustível da Recompensa",
    desc: "Atinge picos não apenas no clímax de uma música, mas na antecipação imediata estruturada pelo 'groove'. Otimiza a plasticidade neuromotora e promove foco profundo.",
    icon: "DP",
  },
  {
    title: "Cortisol",
    subtitle: "Inibidor de Estresse",
    desc: "Músicas acústicas lentas inibem aferentemente as respostas de luta e fuga límbicas, promovendo um declínio dramático no eixo HPA. Auxilia na proteção da imunidade e combate à exaustão crônica.",
    icon: "CR",
  },
  {
    title: "Endorfinas",
    subtitle: "O Analgésico Interno",
    desc: "Clímaxes orquestrais se ligam aos receptores mu-opioides e ativam o sistema endógeno, resultando nos famosos 'arrepios' (chills) e oferecendo uma analgesia real contra a dor.",
    icon: "ED",
  },
  {
    title: "Ocitocina",
    subtitle: "O Hormônio do Afeto",
    desc: "Liberações massivas induzidas por corais, improvisação jazzística em grupo ou estímulos texturais íntimos como o ASMR. Amplia drasticamente o fluxo social e bloqueia as redes de hipervigilância atencional frontal.",
    icon: "OX",
  }
];

export function NeuroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Pinning the left heading
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 20%",
      end: "bottom 80%",
      pin: leftContentRef.current,
      pinSpacing: false,
    });

    // Interpolating entry for cards
    const cards = gsap.utils.toArray<HTMLElement>('.neuro-card');
    cards.forEach((card) => {
      gsap.fromTo(card,
        { scale: 0.9, opacity: 0.1, y: 50 },
        {
          scale: 1, 
          opacity: 1, 
          y: 0,
          duration: 1,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "top 30%",
            scrub: 1,
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 md:py-48 px-4 w-full max-w-7xl mx-auto relative flex flex-col md:flex-row gap-16 lg:gap-32">
      
      {/* Left side (Pinned) */}
      <div className="w-full md:w-5/12 relative">
        <div ref={leftContentRef} className="pt-20">
           <div className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium border border-white/20 inline-block mb-6 text-white/60">
             A Farmácia Interna
           </div>
           <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-[1.1] mb-6">
             Como a acústica altera a química do corpo.
           </h2>
           <p className="text-white/50 text-lg leading-relaxed max-w-md">
             A música atua no cérebro como um potente farmacógeno sistêmico e natural, 
             modificando substâncias cerebrais instintivas ligadas à nossa camada mais brutal de sobrevivência e repouso.
           </p>
        </div>
      </div>

      {/* Right side (Cards scrolling) */}
      <div ref={cardsRef} className="w-full md:w-7/12 flex flex-col gap-8 md:gap-12 mt-20 md:mt-40">
        {NEURO_ITEMS.map((item, idx) => (
          <div key={idx} className="neuro-card p-1.5 ring-1 ring-white/10 bg-white/5 rounded-[2rem] overflow-hidden group">
            <div className="relative bg-[#0a0a0a] rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] p-8 md:p-10 flex flex-col sm:flex-row gap-8 items-start">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-mono text-xl text-white/50 group-hover:text-white transition-colors duration-500">
                {item.icon}
              </div>
              <div>
                <h3 className="text-2xl font-medium tracking-tight mb-1 text-white">{item.title}</h3>
                <div className="text-white/40 text-sm font-medium uppercase tracking-widest mb-4">
                  {item.subtitle}
                </div>
                <p className="text-white/60 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
