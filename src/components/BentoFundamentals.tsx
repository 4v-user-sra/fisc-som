import { Brain, Heartbeat, HandHeart } from "@phosphor-icons/react";

export function BentoFundamentals() {
  return (
    <section id="fundamentos" className="py-32 md:py-48 px-4 w-full max-w-7xl mx-auto">
      
      <div className="mb-20">
        <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">Mecânica Auditiva</h2>
        <p className="text-white/50 max-w-xl text-lg">
          Muito além do lazer. Entenda as estruturas que convertem vibrações do ar 
          em descargas biológicas de prazer, instinto e afeto.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 grid-flow-dense gap-6">
        
        {/* Card 1: Predictive Coding (Large) */}
        <div className="md:col-span-8 md:row-span-2 p-1.5 ring-1 ring-white/10 bg-white/5 rounded-[2.5rem] group overflow-hidden">
          <div className="relative bg-[#0a0a0a] rounded-[calc(2.5rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] h-full p-8 md:p-12 flex flex-col justify-between overflow-hidden">
            {/* Background texture via image */}
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] mix-blend-screen"
              style={{ backgroundImage: 'url("https://picsum.photos/seed/predictive/800/800?grayscale")' }}
            />
            
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-16 relative z-10 group-hover:scale-110 transition-transform duration-700 ease-out">
              <Brain className="w-6 h-6 text-white/80" />
            </div>

            <div className="relative z-10 w-full md:w-3/4">
              <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-white mb-4">A Máquina de Previsão Bayeseana</h3>
              <p className="text-white/50 text-lg leading-relaxed">
                De acordo com a teoria neurobiológica do "Predictive Coding", o cérebro humano não 
                apenas escuta a música, ele prevê ativamente o futuro acústico. O prazer provém do "Groove":
                quando a música introduz uma síncope moderada violando a expectativa, gera um 
                <span className="text-white font-medium"> erro de predição reconciliável</span>, ativando intensamente a rede límbica de recompensa.
              </p>
            </div>
          </div>
        </div>

        {/* Card 2: Consonance/Dissonance */}
        <div className="md:col-span-4 p-1.5 ring-1 ring-white/10 bg-white/5 rounded-[2.5rem] group overflow-hidden">
          <div className="relative bg-[#0a0a0a] rounded-[calc(2.5rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] h-full p-8">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8">
              <Heartbeat className="w-5 h-5 text-white/80" />
            </div>
            <h3 className="text-xl font-medium tracking-tight mb-3">Consonância e Alerta</h3>
            <p className="text-white/50 leading-relaxed text-sm">
              Intervalos musicais dissonantes (sons "ásperos") são decodificados evolutivamente como perigo ambiental, 
              engajando a amígdala quase imediatamente em estado de hipervigilância, antes mesmo da percepção consciente.
            </p>
          </div>
        </div>

        {/* Card 3: Organic Timbre */}
        <div className="md:col-span-4 p-1.5 ring-1 ring-white/10 bg-white/5 rounded-[2.5rem] group overflow-hidden">
          <div className="relative bg-[#0a0a0a] rounded-[calc(2.5rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] h-full min-h-[300px] p-0 flex flex-col justify-end">
            <div className="absolute inset-0 z-0 overflow-hidden">
               <img 
                 src="https://picsum.photos/seed/organic/600/600" 
                 alt="" 
                 className="w-full h-full object-cover opacity-30 grayscale contrast-125 filter group-hover:scale-105 group-hover:opacity-50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
            </div>
            
            <div className="relative z-10 p-8">
              <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center mb-6">
                <HandHeart className="w-5 h-5 text-white/80" />
              </div>
              <h3 className="text-xl font-medium tracking-tight mb-3">O Toque Orgânico</h3>
              <p className="text-white/60 leading-relaxed text-sm">
                O córtex auditivo humano escaneia micro-imperfeições em instrumentos e vozes para detectar
                intenções ocultas e emoção empática em menos de 200 milissegundos.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
