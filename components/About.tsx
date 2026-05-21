'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function About() {
  const highlights = [
    "Excelência técnica e inovação",
    "Cuidado humanizado e acolhedor",
    "Resultados sutis e naturais",
    "Ética e transparência total"
  ];

  return (
    <section id="sobre" className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-stretch">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative flex flex-col h-full"
          >
            <div className="relative rounded-[40px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] flex-grow border-8 border-white ring-1 ring-stone-100 min-h-[500px]">
              <Image
                src="https://lh3.googleusercontent.com/p/AF1QipMOvDCOVyhGCGQKFpBwqyXU88Id0b_Yss9utEvA=w1366-h645-k-no"
                alt="Experiência Clínica Dra. Gizele Cabral"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
                unoptimized
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="absolute top-10 -right-8 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 border border-white/50 z-20">
              <div className="w-1.5 h-1.5 bg-[#4ADE80] rounded-full shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
              <span className="text-[9px] font-bold tracking-[0.15em] text-stone-900 uppercase whitespace-nowrap">BOTAFOGO PREMIUM</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#D7AB96] text-[11px] font-bold uppercase tracking-[0.3em] mb-6 block">EQUIPES DE ESPECIALISTAS</span>
            <h2 className="text-[2.75rem] leading-[1.1] font-serif font-light text-stone-900 mb-10 tracking-tight">
              Beleza Natural &<br />Excelência Médica
            </h2>
            
            <div className="space-y-10 text-stone-500 leading-relaxed max-w-xl">
              <p className="text-base font-medium text-stone-500/80">
                Nossa missão é realçar sua beleza natural através de tratamentos estéticos avançados e personalizados. Na clínica da Dra. Gizele Cabral, entendemos que o autocuidado é o primeiro passo para o bem-estar e a elevação da autoestima.
              </p>
              
              <div className="p-10 md:p-12 bg-[#FEF9F6] rounded-[32px] border-l-[4px] border-[#D7AB96] relative shadow-sm">
                <p className="text-stone-800 text-xl font-serif italic leading-relaxed mb-6 block">
                  &quot;Trabalhamos com o que há de mais moderno na estética, mas nosso maior diferencial é o olhar humano e cuidadoso para cada detalhe.&quot;
                </p>
                <cite className="not-italic text-[10px] font-bold uppercase tracking-[0.25em] text-stone-400 block">— DRA. GIZELE CABRAL</cite>
              </div>

              <p className="text-base font-medium text-stone-500/80">
                Localizada no coração de Botafogo, oferecemos um ambiente exclusivo e seguro para procedimentos de Harmonização Facial, Terapia Capilar e tecnologias de ponta como <strong>Ultraformer MPT e Lavieen</strong>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 pt-2">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-4">
                    <div className="w-7 h-7 rounded-full bg-[#FEF9F6] flex items-center justify-center shrink-0 border border-[#D7AB96]/10">
                      <Check className="text-[#D7AB96]" size={12} strokeWidth={3} />
                    </div>
                    <span className="text-xs font-bold text-stone-700 tracking-tight leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
