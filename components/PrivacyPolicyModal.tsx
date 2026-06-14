'use client';

import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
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
              <h2 className="font-serif italic font-medium text-2xl text-[#2D2D2D] tracking-tight">Política de Privacidade</h2>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-stone-50 transition-colors text-stone-400 hover:text-stone-600"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-8 md:p-10 overflow-y-auto text-stone-600 font-medium leading-relaxed prose prose-stone max-w-none">
              <p className="mb-6">
                Sua privacidade é importante para nós. É política da Dra. Beatriz Galvão respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site Clínica Dra. Beatriz Galvão.
              </p>

              <h3 className="text-stone-800 font-serif text-xl mt-8 mb-4">1. Coleta de Dados</h3>
              <p className="mb-4">
                Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.
              </p>

              <h3 className="text-stone-800 font-serif text-xl mt-8 mb-4">2. Uso de Informações</h3>
              <p className="mb-4">
                Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei. Retemos apenas as informações coletadas pelo tempo necessário para fornecer o serviço solicitado.
              </p>

              <h3 className="text-stone-800 font-serif text-xl mt-8 mb-4">3. Cookies</h3>
              <p className="mb-4">
                Utilizamos cookies para entender como você usa nosso site e para melhorar sua experiência. Os cookies são pequenos arquivos de texto salvos em seu computador que nos ajudam a analisar o tráfego da web.
              </p>

              <h3 className="text-stone-800 font-serif text-xl mt-8 mb-4">4. Segurança</h3>
              <p className="mb-6">
                Protegemos os dados armazenados dentro de meios comercialmente aceitáveis ​​para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.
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
                Entendi
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
