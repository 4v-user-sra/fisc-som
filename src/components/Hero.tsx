import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function Hero() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(".hero-text", {
      y: 40,
      opacity: 0,
      duration: 1.4,
      stagger: 0.15,
      ease: "power4.out",
      delay: 0.5,
    });
    tl.from(".hero-image", {
      scale: 0.8,
      filter: "blur(10px)",
      opacity: 0,
      duration: 1.6,
      ease: "power3.out",
    }, "-=1.2");
  }, { scope: container });

  return (
    <section 
      ref={container} 
      className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-24 pb-16 px-4"
    >
      {/* Background ambient radial blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-4xl max-h-4xl bg-white/[0.02] blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto flex flex-col items-center text-center z-10">
        <h1 className="text-[clamp(3.5rem,7vw,7.5rem)] font-medium tracking-tighter leading-[1.05] text-white">
          <span className="hero-text block opacity-100 mix-blend-plus-lighter">A Engenharia</span>
          <span className="hero-text block opacity-100">
             do Som no{" "}
            <span 
              className="hero-image inline-block w-24 md:w-40 h-[0.8em] rounded-full bg-cover bg-center align-middle mx-2 border border-white/10 shadow-2xl"
              style={{ backgroundImage: 'url("https://picsum.photos/seed/synapse/800/400")' }}
            />
            Cérebro.
          </span>
        </h1>

        <p className="hero-text mt-8 max-w-2xl text-lg md:text-xl text-white/50 leading-relaxed font-light">
          Da sobrevivência primitiva à arte anestésica. Descubra a mecânica visceral 
          de como as frequências e o ritmo alteram a nossa biologia, emoções e regeneração física.
        </p>

        <div className="hero-text mt-12 flex flex-col sm:flex-row items-center gap-4">
          <button className="group relative flex items-center gap-4 pl-6 pr-2 py-2 bg-white text-black rounded-full font-medium text-base transition-transform active:scale-[0.98] hover:bg-neutral-100">
            <span>Iniciar Jornada</span>
            <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center transition-transform group-hover:translate-x-1 group-hover:-translate-y-[1px]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
