'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="container mx-auto px-4 md:px-12 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-stretch">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl flex flex-col justify-end"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-white rounded-full border border-stone-100 shadow-sm text-stone-400 text-[9px] font-bold tracking-[0.15em] uppercase mb-10 self-start">
            <div className="flex items-center gap-1">
              <Sparkles size={8} className="text-[#D7AB96] fill-[#D7AB96]" />
            </div>
            O MELHOR DA HARMONIZAÇÃO EM BOTAFOGO
          </div>
          
          <h1 id="hero-title" className="text-[3.8rem] md:text-[5.5rem] leading-[0.95] font-serif font-bold text-[#1A1A1A] mb-10 tracking-tight">
            Clínica Dra.<br />
            Gizele Cabral:<br />
            <span className="italic font-medium text-[#D7AB96] block mt-2 relative">
              <span className="relative inline-block pb-0.5">
                Harmonização &
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D7AB96]/60" />
              </span>
              <br />
              <span className="relative inline-block mt-2 pb-0.5">
                Terapia Capilar
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D7AB96]/60" />
              </span>
            </span>
          </h1>
          
          <p className="text-[15px] md:text-lg text-stone-500/80 mb-12 max-w-sm md:max-w-lg leading-relaxed font-medium">
            Realce sua beleza natural com excelência, inovação e cuidado personalizado no coração de Botafogo. Especialistas em resultados sutis que transformam sua autoestima.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href="https://wa.me/5521967630388"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#D7AB96] hover:bg-[#c99881] text-white px-10 py-5 rounded-full text-[13px] font-bold transition-all flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              Agende sua Avaliação Gratuita
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
            <a
              href="#servicos"
              className="bg-white hover:bg-stone-50 text-stone-800 border border-stone-100 px-10 py-5 rounded-full text-[13px] font-bold transition-all w-full sm:w-auto text-center"
            >
              Nossos Serviços
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative h-full"
        >
          <div className="relative h-full rounded-[60px] overflow-hidden shadow-2xl border-[16px] border-white ring-1 ring-stone-100 min-h-[500px]">
            <Image
              src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAHdPiCYvZTZuROhl2chUxZZyeBuhIo8S2vwgiI5e9THKZVdWLZJALXpDI0NKeZgMGsbYhXVF1Gy0VmdC2Ghf-tLVgz25f_H2zT7NTBXRf7Z8THTwpEx_FVDy-ndjWbHN_yWjX0=w1366-h645-k-no"
              alt="Dra. Gizele Cabral"
              fill
              className="object-cover"
              priority
              unoptimized
              referrerPolicy="no-referrer"
            />
          </div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute -bottom-10 -left-10 bg-white/70 backdrop-blur-xl p-10 rounded-[32px] border border-white/50 shadow-2xl z-10 hidden md:block w-72"
          >
            <span className="text-4xl font-serif text-stone-900 leading-none mb-1 block">5+</span>
            <span className="text-[9px] font-bold text-stone-400 uppercase tracking-[0.3em] leading-relaxed">
              ANOS TRANSFORMANDO VIDAS
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
