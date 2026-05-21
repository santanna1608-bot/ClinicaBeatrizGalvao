'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

const galleryImages = [
  {
    url: "https://lh3.googleusercontent.com/p/AF1QipPjTL5lpNtwjpCypEKP0tF3jzlUq05hJ-2eLY7a=s680-w680-h510-rw",
    alt: "Clínica Dra. Gizele Cabral - Ambiente 1",
    large: true
  },
  {
    url: "https://lh3.googleusercontent.com/p/AF1QipOL4lyOGNGpXpxMEHDXUMZSfJSTmIXpeYextiM4=w1366-h645-k-no",
    alt: "Ambiente 2"
  },
  {
    url: "https://lh3.googleusercontent.com/p/AF1QipM6tYgcI703wivLdfKO3UbHKbi-yDpSfKQpe2EB=w1366-h645-k-no",
    alt: "Ambiente 3"
  },
  {
    url: "https://lh3.googleusercontent.com/p/AF1QipMOvDCOVyhGCGQKFpBwqyXU88Id0b_Yss9utEvA=w1366-h645-k-no",
    alt: "Ambiente 4"
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEOqej5PGu317wz4lZFQ1ukz0_aVsQilXMK4kyDtvDdM4LJZIOpcPEL1Gx-tCVcxQPhug-pCJNrDwgz64BCg1XJFv-QZD4OlK40YvgmFqjdAA7KPmoICTNAl5Qtffqmct8klc5vEA=w1366-h645-k-no",
    alt: "Ambiente 5"
  }
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-12 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-semibold text-stone-900 mb-8 tracking-tight">
          Um Refúgio de Bem-estar<br />em Botafogo
        </h2>
        <p className="text-stone-400 text-sm md:text-base max-w-xl mx-auto mb-20 leading-relaxed tracking-wide font-medium">
          Nossa clínica foi projetada para oferecer o máximo conforto e exclusividade. Um ambiente acolhedor com vista privilegiada para tornar seu momento de cuidado inspirador.
        </p>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 select-none items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/3] lg:aspect-[1/1.1] rounded-[24px] md:rounded-[40px] overflow-hidden shadow-2xl border-4 border-white ring-1 ring-stone-100 group"
          >
             <Image
                src={galleryImages[0].url}
                alt={galleryImages[0].alt}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
                unoptimized
                referrerPolicy="no-referrer"
              />
          </motion.div>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {galleryImages.slice(1, 5).map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative aspect-square rounded-[16px] md:rounded-[32px] overflow-hidden shadow-xl border-4 border-white ring-1 ring-stone-100 group"
              >
                 <Image 
                    src={img.url} 
                    alt={img.alt} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-105" 
                    unoptimized 
                    referrerPolicy="no-referrer" 
                  />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-[9px] font-bold uppercase tracking-[0.35em] text-stone-300">
          AMBIENTE ACOLHEDOR • EXCLUSIVIDADE • SEGURANÇA
        </div>
      </div>
    </section>
  );
}
