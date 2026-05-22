/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReportHero } from './components/ReportHero';
import { ReportSection } from './components/ReportSection';
import { reportData } from './data/reportData';
import { VisualChart } from './components/VisualChart';
import { ReferenceGallery } from './components/ReferenceGallery';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <main className="relative overflow-x-hidden w-full max-w-full selection:bg-blue-500/20 selection:text-black">
      <div className="noise-overlay" />
      
      <ReportHero />

      <ReportSection data={reportData.intro} index={0} />
      <ReportSection data={reportData.endocrine} index={1} />
      
      <ReportSection data={reportData.brainwaves} index={2}>
         <VisualChart />
      </ReportSection>
      
      <ReportSection data={reportData.autonomic} index={3} />
      <ReportSection data={reportData.clinical} index={4} />

      {/* Galeria de Referências / Anexos Interativos */}
      <ReferenceGallery />

      {/* Standalone Conclusion Block */}
      <section className="py-32 w-full max-w-5xl mx-auto px-6 lg:px-12 text-center mt-10">
        <div className="bg-white p-10 md:p-16 rounded-[3rem] border border-black/[0.05] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.06)] relative overflow-hidden">
          
          <h3 className="text-xl font-bold tracking-tight text-black mb-8">Conclusões Clínicas</h3>
          <p className="text-black/60 leading-relaxed text-[19px] mb-12 text-center max-w-3xl mx-auto font-medium">
            Esqueça as batidas mágicas de internet. A acústica verdadeira funciona 
            em rede: ela age como marcapasso no Parkison, alivia a dor no sistema nervoso 
            central, e resgata blocos de memória no Alzheimer. O ritmo não é uma arte passageira, 
            é um utilitário de saúde visceral.
          </p>

          <div className="w-full h-px bg-black/5 max-w-md mx-auto mb-10" />

          <h3 className="text-sm font-bold text-black/30 uppercase tracking-widest mb-6">Ponto de Cautela</h3>
          <p className="text-black/50 leading-relaxed text-base text-center max-w-2xl mx-auto">
            "Entrainment" absoluto de ondas é um mito sem acompanhamento. Para modulações corretas, 
            a terapia deve ser guiada clinicamente (NMT), longe do puro marketing terapêutico de áudios soltos.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}


