'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Anna Ribeiro",
    text: "Beatriz já cuida do meu rostinho há mais de 5 anos e eu confio demais no trabalho dela! O resultado sempre fica delicado e natural e o atendimento dela é impecável, sem falar na clínica que é um ambiente acolhedor e tem uma vista linda!",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjV-zswviDSk4krfmO6m7OBDEMwAO9lbTNEgwynYQq_3ZYPXFhAa=w36-h36-p-rp-mo-br100",
  },
  {
    name: "Jéssica Dadalto",
    text: "Beatriz se mostra muito competente e atualizada em relação a tudo que se presta a fazer, transmitindo segurança em suas sugestões e na forma como realiza os procedimentos. A conheci pela internet e retornei após a primeira vez para novos procedimento por ter gostado do seu trabalho.",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjX4FC0D1Ug2ddoeD_p0_ugk4s55TvShokdfC-smr4TW9KvcJCMa=w36-h36-p-rp-mo-ba2-br100",
  },
  {
    name: "Fatima Oliveira",
    text: "Dra Beatriz estou muito feliz com os resultados. Quero parabeniza-lá pela sua delicadeza, competência, e esse dom de esculpir a beleza com essas mãos de fadas. Me sentir super confortável com zero de dor. Melhor profissional que fui até hoje.",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjXGkq41B_nE-peKG6K3hf7QLzmSfDgchVpGjeRHC5kLo3gFZBgQ=w36-h36-p-rp-mo-br100",
  },
  {
    name: "Adélia Márcia Jorge",
    text: "Minha experiência com a Dra Beatriz, foi a melhor possível. Encontrei ela pela internet, mas me senti segura em suas mãos! O procedimento com Ultraformer MPT, correu maravilhosamente bem, suas mãos, são incrivelmente precisas.",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjWyE0lyjWLdhQdjV89SB0Rt7lFPdoU5bRZHJv6SsH8_OS-GB1WW=w36-h36-p-rp-mo-br100",
  },
  {
    name: "Ellen Andrade",
    text: "Desde o primeiro momento, recebi um atendimento impecável. Doutora Beatriz tirou todas as minhas dúvidas e recebi toda a assistência necessária. No dia em que realizei o procedimento estético, não foi diferente. Indico de olhos fechados!",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjXqbjSRcA_rAagJawhHGrmNsOOkQIa7eaWgAogGMt1qcSFqd18N=w36-h36-p-rp-mo-br100",
  },
  {
    name: "Vinicius Saviano",
    text: "Estou muito satisfeito com o resultado obtido no tratamento capilar que realizei com dra Beatriz. Tudo muito organizado, atendimento impecável, consultório confortável, e o melhor de tudo, o resultado obtido. Super recomendo!",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjXenTX38CNPMG6rNm1YX4utt2tbwUf4MuOwAfCD77MCWp4uhhdX9w=w36-h36-p-rp-mo-ba3-br100",
  }
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-12 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-semibold text-stone-900 mb-8 tracking-tight">O Que Nossos Clientes Dizem</h2>
        <div className="flex flex-col items-center gap-2 mb-20">
          <div className="flex justify-center gap-1">
            {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="#D7AB96" className="text-[#D7AB96]" />)}
          </div>
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-300">AVALIAÇÕES REAIS DO GOOGLE</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-10 md:p-12 rounded-[24px] border border-stone-50 shadow-sm hover:shadow-xl transition-all flex flex-col text-left"
            >
              <div className="flex gap-1 mb-8">
                {[1, 2, 3, 4, 5].map(star => (
                   <Star key={star} size={9} fill="#D7AB96" className="text-[#D7AB96]" />
                ))}
              </div>
              <p className="text-stone-500 text-[13px] leading-relaxed mb-10 flex-grow font-medium">
                &quot;{item.text}&quot;
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="relative shrink-0">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      loading="lazy"
                      unoptimized
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-white rounded-full flex items-center justify-center border border-stone-50 shadow-sm overflow-hidden p-0.5">
                     <svg viewBox="0 0 24 24" className="w-full h-full text-[#ea4335]" fill="currentColor">
                        <path d="M12.48 10.92v3.28h4.74c-.2 1.06-.9 1.95-1.92 2.53v2.13h3.1c1.82-1.68 2.86-4.15 2.86-7.1 0-.44-.04-.88-.12-1.3H12.48z" />
                        <path d="M12.48 21c2.43 0 4.47-.8 5.96-2.18l-3.1-2.13c-.87.59-1.95.94-3.1.94-2.39 0-4.41-1.61-5.13-3.77H3.87v2.24A8.997 8.997 0 0012.48 21z" />
                        <path d="M7.35 13.86c-.18-.54-.28-1.12-.28-1.71s.1-1.17.28-1.71V8.2H3.87a9 9 0 000 7.9l3.48-2.24z" />
                        <path d="M12.48 6.4c1.32 0 2.5.45 3.44 1.34l2.58-2.58C16.94 3.66 14.9 3 12.48 3a8.997 8.997 0 00-8.61 5.2l3.48 2.24c.72-2.16 2.74-3.77 5.13-3.77z" />
                     </svg>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-xs tracking-tight">{item.name}</h4>
                  <p className="text-[8px] text-stone-300 font-bold uppercase tracking-[0.1em] mt-0.5">AVALIAÇÃO VERIFICADA</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
