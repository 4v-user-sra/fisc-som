import { useState } from "react";
import { Plus, Minus } from "@phosphor-icons/react";
import { cn } from "../lib/utils";

const THERAPIES = [
  {
    title: "Parkinson & Estímulos Rítmicos (RAS)",
    image: "https://picsum.photos/seed/parkinson/800/400",
    content: "O ritmo auditivo atua como um 'marca-passo exógeno'. Como a substância negra falha em regular a marcha autonômica por falta de dopamina, caminhos acessórios são utilizados onde o ritmo via som comanda os córtices sensoriais permitindo a restauração do movimento (quebrando o estado de congelamento)."
  },
  {
    title: "Demência Crônica & Alzheimer",
    image: "https://picsum.photos/seed/alzheimer/800/400",
    content: "Mesmo com intenso declínio cognitivo e afasias frontais, a memória episódica alocada pelo afeto se mantém intrincada na via límbica-amigdaliana que a música acessa duramente, devolvendo à superfície lapsos vívidos de memórias com a capacidade de estancar episódios paranóicos."
  },
  {
    title: "O Falso Mito: Binaural Beats",
    image: "https://picsum.photos/seed/waves/800/400",
    content: "Apesar do marketing pesado, rigorosas meta-análises mostram que não existe \"arrasto cerebral estrito\" em fase (entrainment mecânico absoluto) ao ouvir binaural beats. O seu benefício analgésico e redutor de ansiedade ocorre pela distração espacial acústica calma e redução autônoma, atuando de maneira similar ao 'ruído rosa' relaxante."
  },
  {
    title: "Exames PET & Sons Hipersônicos",
    image: "https://picsum.photos/seed/medical/800/400",
    content: "Componentes de alta frequência inaudíveis ao ouvido humano (>20kHz), provenientes de instrumentais rústicos (Gamelão Balinês), são captados por fluidos/pele ativando diretamente caminhos do tálamo atípicos via PET scans, estabilizando incrivelmente a hiperatividade neural e ritmos Alpha no eletroencefalograma."
  }
];

export function Therapies() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section id="terapias" className="py-32 md:py-48 px-4 w-full max-w-5xl mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">
          Aplicações Clínicas NMT
        </h2>
        <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
          O protocolo da Neurologic Music Therapy (NMT) superou o status ocupacional 
          estabelecendo métodos estruturados para mitigar déficits neurológicos irrecuperáveis.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {THERAPIES.map((item, idx) => {
          const isOpen = openIdx === idx;
          
          return (
            <div 
              key={idx} 
              className={cn(
                "p-1.5 ring-1 bg-white/5 rounded-[2rem] transition-all duration-[800ms] ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer group",
                isOpen ? "ring-white/20" : "ring-white/5 hover:ring-white/10"
              )}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
            >
              <div className="bg-[#0a0a0a] rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] overflow-hidden flex flex-col">
                
                {/* Header Row */}
                <div className="p-6 md:p-8 flex items-center justify-between">
                  <h3 className={cn(
                    "text-xl md:text-2xl font-medium tracking-tight transition-colors duration-500",
                    isOpen ? "text-white" : "text-white/60 group-hover:text-white/90"
                  )}>
                    {item.title}
                  </h3>
                  <div className={cn(
                    "w-10 h-10 rounded-full border flex flex-shrink-0 items-center justify-center transition-all duration-500",
                    isOpen ? "border-white/20 bg-white/10" : "border-white/10 bg-transparent group-hover:border-white/20"
                  )}>
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-white shadow-2xl" />
                    ) : (
                      <Plus className="w-5 h-5 text-white/50 group-hover:text-white" />
                    )}
                  </div>
                </div>

                {/* Collapsible Content */}
                <div 
                  className={cn(
                    "grid transition-all duration-[800ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-8" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 md:px-8 mt-2 flex flex-col md:flex-row gap-8">
                       <div className="w-full md:w-1/3">
                         <img 
                           src={item.image} 
                           alt="Therapy Context" 
                           className="w-full h-32 md:h-full object-cover rounded-2xl opacity-60 grayscale ring-1 ring-white/10"
                         />
                       </div>
                       <p className="w-full md:w-2/3 text-white/60 leading-relaxed text-base md:text-lg">
                         {item.content}
                       </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )
        })}
      </div>
    </section>
  );
}
