'use client';

import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface TermsOfUseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TermsOfUseModal({ isOpen, onClose }: TermsOfUseModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-hidden bg-[#FDFBF9] rounded-2xl shadow-2xl z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-stone-100 flex justify-between items-center bg-white">
              <h2 className="font-serif italic font-medium text-2xl text-[#2D2D2D] tracking-tight">Termos de Uso</h2>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-stone-50 transition-colors text-stone-400 hover:text-stone-600"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-8 md:p-10 overflow-y-auto text-stone-600 font-medium leading-relaxed prose prose-stone max-w-none">
              <h3 className="text-stone-800 font-serif text-xl mb-4">1. Aceitação dos Termos</h3>
              <p className="mb-4">
                Ao acessar o site da Dra. Beatriz Galvão, você concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis e concorda que é responsável pelo cumprimento de todas as leis locais aplicáveis.
              </p>

              <h3 className="text-stone-800 font-serif text-xl mt-8 mb-4">2. Uso de Licença</h3>
              <p className="mb-4">
                É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site Dra. Beatriz Galvão, apenas para visualização transitória pessoal e não comercial. Esta é a concessão de uma licença, não uma transferência de título.
              </p>

              <h3 className="text-stone-800 font-serif text-xl mt-8 mb-4">3. Isenção de Responsabilidade</h3>
              <p className="mb-4">
                Os materiais no site da Dra. Beatriz Galvão são fornecidos &apos;como estão&apos;. A Dra. Beatriz Galvão não oferece garantias, expressas ou implícitas, e, por este meio, isenta e nega todas as outras garantias, incluindo, sem limitação, garantias implícitas ou condições de comercialização, adequação a um fim específico ou não violação de propriedade intelectual ou outra violação de direitos.
              </p>

              <h3 className="text-stone-800 font-serif text-xl mt-8 mb-4">4. Limitações</h3>
              <p className="mb-4">
                Em nenhum caso a Dra. Beatriz Galvão ou seus fornecedores serão responsáveis por quaisquer danos (incluindo, sem limitação, danos por perda de dados ou lucro ou devido a interrupção dos negócios) decorrentes do uso ou da incapacidade de usar os materiais no site.
              </p>

              <h3 className="text-stone-800 font-serif text-xl mt-8 mb-4">5. Precisão dos Materiais</h3>
              <p className="mb-4">
                Os materiais exibidos no site podem incluir erros técnicos, tipográficos ou fotográficos. A Dra. Beatriz Galvão não garante que qualquer material em seu site seja preciso, completo ou atual. Podemos fazer alterações nos materiais contidos em nosso site a qualquer momento, sem aviso prévio.
              </p>

              <p className="text-stone-400 text-sm mt-10 italic">
                Última atualização: 21 de Maio de 2026.
              </p>
            </div>
            
            {/* Footer */}
            <div className="p-6 border-t border-stone-100 bg-stone-50/50 flex justify-end">
              <button
                onClick={onClose}
                className="bg-[#D7AB96] text-white px-8 py-3 rounded-full text-sm font-bold shadow-lg shadow-[#D7AB96]/20 hover:bg-[#c99881] transition-all"
              >
                Concordo
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
