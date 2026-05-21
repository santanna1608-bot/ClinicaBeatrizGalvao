'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Como funciona a primeira consulta?",
    answer: "A primeira consulta é o momento da avaliação detalhada. Realizamos uma análise facial completa e capilar (se necessário), discutimos seus objetivos e elaboramos um plano de tratamento personalizado, priorizando resultados naturais e seguros."
  },
  {
    question: "Quais são as formas de pagamento disponíveis?",
    answer: "Aceitamos diversas formas de pagamento, incluindo cartões de crédito (com opção de parcelamento), débito, PIX e transferência bancária. Consulte nossas condições especiais durante o agendamento."
  },
  {
    question: "Os procedimentos são dolorosos?",
    answer: "A maioria dos procedimentos é muito bem tolerada. Utilizamos anestésicos tópicos de alta eficácia e técnicas minimamente invasivas para garantir o máximo conforto durante toda a sessão."
  },
  {
    question: "Quanto tempo dura o efeito da Harmonização Facial?",
    answer: "A durabilidade varia conforme o procedimento e o organismo de cada paciente. Em média, preenchedores de ácido hialurônico duram de 12 a 18 meses, enquanto a toxina botulínica dura cerca de 4 a 6 meses."
  },
  {
    question: "É necessário repouso após os tratamentos?",
    answer: "Na maioria dos casos, o retorno às atividades cotidianas é imediato. Recomenda-se apenas evitar atividades físicas intensas e exposição solar direta nas primeiras 24 a 48 horas após alguns procedimentos específicos."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-[#FDFBF9]">
      <div className="container mx-auto px-4 md:px-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif italic text-4xl md:text-5xl text-[#2D2D2D] mb-6 tracking-tight">Perguntas Frequentes</h2>
            <p className="text-[#666666] font-medium leading-relaxed">Tire suas principais dúvidas sobre nossos atendimentos e procedimentos.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="border-b border-[#D7AB96]/20 last:border-0"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full py-6 flex justify-between items-center text-left hover:text-[#D7AB96] transition-colors group"
                >
                  <span className="text-lg font-serif italic text-[#2D2D2D] group-hover:text-[#D7AB96] transition-colors">{faq.question}</span>
                  <span className="flex-shrink-0 ml-4">
                    {openIndex === index ? (
                      <Minus className="text-[#D7AB96]" size={20} />
                    ) : (
                      <Plus className="text-[#D7AB96]" size={20} />
                    )}
                  </span>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 text-[#666666] font-medium leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
