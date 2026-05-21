'use client';

import { motion } from 'motion/react';
import { Sparkles, Zap, Scissors, Heart, Star, UserRound } from 'lucide-react';

const services = [
  {
    title: "Harmonização Facial",
    description: "Protocolos artísticos com preenchedores e bioestimuladores para equilibrar volumes e realçar contornos com extrema naturalidade.",
    icon: <Sparkles size={20} strokeWidth={1.5} />,
  },
  {
    title: "Terapia Capilar",
    description: "Tratamento avançado para queda capilar e saúde do couro cabeludo, unindo diagnósticos precisos e tecnologias exclusivas.",
    icon: <Scissors size={20} strokeWidth={1.5} />,
  },
  {
    title: "Ultraformer MPT",
    description: "O ultrassom mais moderno do mundo para lifting facial sem cortes, firmeza da pele e redução de gordura localizada.",
    icon: <Zap size={20} strokeWidth={1.5} />,
  },
  {
    title: "Lavieen (BB Laser)",
    description: "Laser de Thulium que uniformiza o tom da pele, trata poros e proporciona brilho imediato com efeito \"pele de porcelana\".",
    icon: <Star size={20} strokeWidth={1.5} />,
  },
  {
    title: "Estética Corporal",
    description: "Programas personalizados para gordura localizada, flacidez e celulite, integrando tecnologias e cuidados manuais.",
    icon: <Heart size={20} strokeWidth={1.5} />,
  },
  {
    title: "Bioestimuladores",
    description: "Tratamentos que estimulam a produção endógena de colágeno, devolvendo firmeza e luminosidade à pele de forma duradoura.",
    icon: <UserRound size={20} strokeWidth={1.5} />,
  }
];

export default function Services() {
  return (
    <section id="servicos" className="py-32 bg-[#FDFBF9]">
      <div className="container mx-auto px-4 md:px-12 text-center">
        <h2 className="text-4xl md:text-6xl font-serif font-semibold text-stone-900 mb-8 tracking-tight">
          Nossos Serviços: Tecnologia<br />
          <span className="font-serif italic text-stone-900">&</span> Cuidado de Ponta
        </h2>
        <p className="text-stone-400 text-sm md:text-base max-w-xl mx-auto mb-20 leading-relaxed tracking-wide">
          Combinamos ciência médica e tecnologia state-of-the-art para entregar resultados que respeitam sua identidade e beleza individual.
        </p>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } }
              }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white p-10 md:p-12 rounded-[24px] border border-stone-50 shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col text-left"
            >
              <div className="w-12 h-12 bg-[#FEF9F6] text-[#D7AB96] group-hover:bg-[#D7AB96] group-hover:text-white rounded-xl flex items-center justify-center mb-8 transition-all duration-300 shadow-sm">
                {service.icon}
              </div>
              
              <h4 className="text-xl font-sans font-bold text-stone-900 mb-4 tracking-tight leading-tight">
                {service.title}
              </h4>
              
              <p className="text-stone-400 text-[13px] leading-relaxed mb-10 flex-grow font-medium">
                {service.description}
              </p>
              
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D7AB96] hover:opacity-80 transition-opacity inline-flex items-center gap-2">
                SABER MAIS
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
