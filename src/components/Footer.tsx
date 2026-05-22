import { ArrowRight } from "@phosphor-icons/react";

export function Footer() {
  return (
    <footer className="py-24 px-6 w-full flex justify-center text-center bg-[#FCFCFD] border-t border-black/5 mt-10">
      <div className="w-full max-w-4xl flex flex-col items-center">
        
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black mb-10 leading-tight">
          Entenda a biologia, <br />mude a resposta clínica.
        </h2>
        
        <button className="group relative flex items-center justify-center gap-4 px-8 py-4 bg-black text-white rounded-full font-bold text-lg transition-all active:scale-95 hover:bg-neutral-800 shadow-xl">
          <span>Acessar Metodologia (NMT)</span>
          <ArrowRight weight="bold" className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>
        
        <p className="mt-20 text-black/30 font-medium text-sm max-w-md mx-auto">
          Baseado no "Relatório Multidisciplinar sobre o Impacto Neurobiológico, Psicológico e Fisiológico".
        </p>
      </div>
    </footer>
  );
}

