import { ArrowRight, Sparkle } from "@phosphor-icons/react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function Navbar() {
  const navRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(navRef.current, {
      y: -50,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      delay: 0.2,
    });
  }, []);

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <div 
        ref={navRef}
        className="pointer-events-auto flex items-center gap-6 px-4 py-2 bg-white/70 backdrop-blur-2xl border border-black/[0.04] rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
      >
        <div className="flex items-center gap-2 text-black font-semibold tracking-tight px-2">
          <Sparkle weight="fill" className="w-4 h-4 text-blue-600" />
          <span>NeuroSônica.</span>
        </div>
        <div className="w-px h-4 bg-black/10" />
        <a href="#fundamentos" className="text-sm font-medium text-black/50 hover:text-black/90 transition-colors">
          Fundamentos
        </a>
        <a href="#terapias" className="text-sm font-medium text-black/50 hover:text-black/90 transition-colors">
          Clínica
        </a>
        <button className="group relative flex items-center gap-2 pl-4 pr-2 py-1.5 bg-black text-white rounded-full font-medium text-sm transition-transform active:scale-95 ml-2 hover:bg-neutral-800">
          <span>Relatório</span>
          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
            <ArrowRight weight="bold" className="w-3 h-3 text-white" />
          </div>
        </button>
      </div>
    </nav>
  );
}

