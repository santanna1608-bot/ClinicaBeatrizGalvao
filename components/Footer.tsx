'use client';

import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import PrivacyPolicyModal from './PrivacyPolicyModal';
import TermsOfUseModal from './TermsOfUseModal';

export default function Footer() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#D7AB96] text-white py-24">
      <div className="container mx-auto px-4 md:px-12 grid lg:grid-cols-3 gap-16 lg:gap-24">
        <div>
          <h3 className="font-serif italic font-medium text-3xl mb-8 tracking-tight">Dra. Beatriz Galvão</h3>
          <p className="text-white/90 text-sm leading-relaxed mb-12 max-w-sm font-medium">
            Especialista em Harmonização e Terapia Capilar com foco em resultados naturais e excelência tecnológica. Transformando vidas com arte e ciência no Rio de Janeiro.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/drabeatrizgalvao"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-all shadow-sm"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://www.instagram.com/clinicabeatrizgalvao/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-all shadow-sm"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://wa.me/5521999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-all shadow-sm"
              aria-label="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        <div>
           <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-12 text-white">NAVEGAÇÃO</h4>
           <ul className="space-y-6 text-sm font-medium">
             <li><a href="#sobre" className="hover:opacity-70 transition-opacity">Sobre Nós</a></li>
             <li><a href="#servicos" className="hover:opacity-70 transition-opacity">Serviços</a></li>
             <li><a href="#galeria" className="hover:opacity-70 transition-opacity">A Clínica</a></li>
             <li><a href="#depoimentos" className="hover:opacity-70 transition-opacity">Depoimentos</a></li>
           </ul>
        </div>

        <div>
           <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-12 text-white">INFORMAÇÕES</h4>
           <ul className="space-y-6 text-sm font-medium">
             <li>
               <button 
                 onClick={() => setIsPrivacyOpen(true)}
                 className="hover:opacity-70 transition-opacity text-left"
               >
                 Política de Privacidade
               </button>
             </li>
             <li>
               <button 
                 onClick={() => setIsTermsOpen(true)}
                 className="hover:opacity-70 transition-opacity text-left"
               >
                 Termos de Uso
               </button>
             </li>
           </ul>
        </div>
      </div>

      <PrivacyPolicyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <TermsOfUseModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />

      <div className="container mx-auto px-4 md:px-12 mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
           <p className="text-[9px] font-bold text-white/50 uppercase tracking-[0.15em]">
              © {currentYear} DRA. BEATRIZ GALVÃO. TODOS OS DIREITOS RESERVADOS.
           </p>
           <p className="text-[8px] font-bold text-white/40 uppercase tracking-[0.15em]">
              DESENVOLVIDO POR LF7 MARKETING E AUTOMAÇÕES
           </p>
      </div>
    </footer>
  );
}
