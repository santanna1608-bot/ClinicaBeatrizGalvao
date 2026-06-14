'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Sobre', href: '#sobre' },
  { name: 'Serviços', href: '#servicos' },
  { name: 'Depoimentos', href: '#depoimentos' },
  { name: 'Galeria', href: '#galeria' },
  { name: 'Contato', href: '#contato' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoUrl, setLogoUrl] = useState('https://lh3.googleusercontent.com/d/1ZTM3vPXqxo5lTO9GkgulBODKY93yslkh');
  const [showLogoInput, setShowLogoInput] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-20 flex items-center',
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-brand/10' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4 md:px-12 flex justify-between items-center relative">
        <div className="flex items-center gap-6">
          <a href="#" className="flex items-center gap-3">
            <div className="relative w-12 h-12 flex-shrink-0 group cursor-pointer">
              <div className="absolute inset-0 bg-[#D7AB96] rounded-full opacity-50" />
              <Image
                src={logoUrl}
                alt="Dra. Beatriz Galvão Icon"
                fill
                className="object-cover rounded-full border-2 border-[#D7AB96]/20"
                unoptimized
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={(e) => { e.preventDefault(); setShowLogoInput(!showLogoInput); }}
                className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-full transition-opacity text-white text-[8px] font-bold uppercase"
              >
                EDITAR
              </button>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-semibold text-xl tracking-tight text-[#1A1A1A] leading-none">
                Dra. Beatriz Galvão
              </span>
              <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-[#D7AB96] mt-1.5 opacity-80">
                ESTÉTICA & TRICOLOGIA
              </span>
            </div>
          </a>

          {showLogoInput && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute left-12 top-full mt-2 bg-white p-3 rounded-xl shadow-2xl border border-stone-100 z-[60] w-64"
            >
              <label className="block text-[9px] font-bold text-stone-400 uppercase tracking-widest mb-2">Cole o link da logo</label>
              <input 
                type="text" 
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                placeholder="Insira a URL da imagem..."
                className="w-full text-xs p-2 border border-stone-100 rounded-lg focus:ring-1 focus:ring-[#D7AB96] outline-none"
              />
              <button 
                onClick={() => setShowLogoInput(false)}
                className="mt-2 w-full bg-[#D7AB96] text-white text-[10px] font-bold py-1.5 rounded-lg hover:bg-[#c99881] transition-colors"
              >
                SALVAR
              </button>
            </motion.div>
          )}
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          <div className="flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] font-medium text-[#555555] hover:text-[#D7AB96] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a
            href="https://wa.me/5521999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#D7AB96] hover:bg-[#c99881] text-white px-8 py-3.5 rounded-full text-[13px] font-bold transition-all shadow-lg shadow-[#D7AB96]/20"
          >
            Agende sua Consulta
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-stone-900 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-stone-100 shadow-xl md:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-stone-600 hover:text-[#D7AB96] transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/5521999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D7AB96] text-white p-4 rounded-xl text-center font-bold shadow-lg shadow-[#D7AB96]/20 mt-2"
                onClick={() => setIsOpen(false)}
              >
                Agende sua Consulta
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
