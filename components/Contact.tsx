'use client';

import { motion } from 'motion/react';
import { MapPin, Phone, Instagram, Clock, CreditCard, ParkingCircle, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contato" className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-20 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-stone-900 mb-16 tracking-tight leading-[1.1]">
              Estamos Prontos<br />Para Te Atender
            </h2>

            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-12 mb-16">
              <div className="flex items-start gap-5">
                <div className="shrink-0 w-10 h-10 bg-[#FEF9F6] rounded-full flex items-center justify-center">
                  <MapPin className="text-[#D7AB96]" size={18} />
                </div>
                <div>
                   <h4 className="font-bold text-[#D7AB96] text-[10px] uppercase tracking-[0.25em] mb-4">LOCALIZAÇÃO</h4>
                   <p className="text-stone-400 text-[13px] leading-relaxed font-medium">
                     R. Voluntários da Pátria, 45 - sala 1308<br />
                     Botafogo, Rio de Janeiro - RJ, 22270-000
                   </p>
                   <div className="mt-4 inline-flex items-center gap-2 bg-stone-50 px-3 py-1.5 rounded-lg border border-stone-100">
                      <span className="text-[8px] font-bold text-stone-300 uppercase tracking-widest">PLUS CODE: 2RX8+FQ BOTAFOGO</span>
                   </div>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="shrink-0 w-10 h-10 bg-[#FEF9F6] rounded-full flex items-center justify-center">
                  <Clock className="text-[#D7AB96]" size={18} />
                </div>
                <div>
                   <h4 className="font-bold text-[#D7AB96] text-[10px] uppercase tracking-[0.25em] mb-4">HORÁRIO</h4>
                   <p className="text-stone-400 text-[13px] leading-relaxed font-medium">
                     Segunda a Sexta: 10h às 19h<br />
                     Sábado: 10h às 14h
                   </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="shrink-0 w-10 h-10 bg-[#FEF9F6] rounded-full flex items-center justify-center">
                  <Phone className="text-[#D7AB96]" size={18} />
                </div>
                <div>
                   <h4 className="font-bold text-[#D7AB96] text-[10px] uppercase tracking-[0.25em] mb-4">CANAIS</h4>
                   <p className="text-stone-400 text-[13px] leading-relaxed font-medium">
                     WhatsApp: (21) 96763-0388<br />
                     Instagram: @clinicagizelecabral
                   </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="shrink-0 w-10 h-10 bg-[#FEF9F6] rounded-full flex items-center justify-center">
                  <CreditCard className="text-[#D7AB96]" size={18} />
                </div>
                <div>
                   <h4 className="font-bold text-[#D7AB96] text-[10px] uppercase tracking-[0.25em] mb-4">FACILIDADES</h4>
                   <div className="space-y-2">
                     <div className="text-stone-400 text-[11px] font-medium flex items-center gap-2">
                        <div className="w-1 h-1 bg-stone-300 rounded-full" /> Pagamento via NFC / Cartão
                     </div>
                     <div className="text-stone-400 text-[11px] font-medium flex items-center gap-2">
                        <div className="w-1 h-1 bg-stone-300 rounded-full" /> Estacionamento Coberto Gratuito
                     </div>
                   </div>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/5521967630388"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#D7AB96] to-[#c99881] hover:to-[#bc8b74] text-white flex items-center justify-center gap-3 w-full sm:w-[380px] py-6 rounded-2xl text-[13px] font-bold transition-all shadow-xl shadow-[#D7AB96]/20"
            >
              Solicitar Orçamento via WhatsApp
              <MessageCircle size={18} fill="currentColor" />
            </a>
            <p className="text-[9px] font-bold text-stone-300 uppercase tracking-[0.1em] mt-8">
              * AGENDAMENTO PRÉVIO NECESSÁRIO
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full h-full rounded-[48px] overflow-hidden shadow-2xl border-[12px] border-white relative ring-1 ring-stone-100/50 min-h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.8052952562207!2d-43.1930263!3d-22.9515568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997ff987a02c89%3A0xc023e1c667e69950!2sR.%20Volunt%C3%A1rios%20da%20P%C3%A1tria%2C%2045%20-%20Botafogo%2C%20Rio%20de%20Janeiro%20-%20RJ%2C%2022270-000!5e0!3m2!1spt-BR!2sbr!4v1716264456000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Clínica Dra. Gizele Cabral"
              className="grayscale-[0.2] contrast-[1.1]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
