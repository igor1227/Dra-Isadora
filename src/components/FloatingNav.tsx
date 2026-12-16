import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { label: 'Quem sou eu', href: '#quem-sou-eu' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Por que confiar', href: '#diferenciais' },
  { label: 'Como funciona', href: '#como-funciona' },
];

export const FloatingNav: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="expert-quick-menu"
        aria-label={isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
        className="fixed top-4 right-4 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-white/95 backdrop-blur-md border border-[#2A211C]/12 text-[#241D19] shadow-sm hover:bg-[#F5F0E8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315C4D]"
      >
        {isOpen ? (
          <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#241D19]/25 backdrop-blur-[2px]"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <nav
        id="expert-quick-menu"
        aria-label="Navegação da página"
        className={`fixed top-17 right-4 z-50 w-64 rounded-2xl bg-white border border-[#2A211C]/10 shadow-xl p-3 transition-all duration-200 origin-top-right ${
          isOpen
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <ul className="flex flex-col divide-y divide-[#2A211C]/8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleLinkClick}
                className="min-h-[44px] flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#241D19] hover:text-[#315C4D] hover:bg-[#F5F0E8] rounded-lg transition-colors"
              >
                <span>{link.label}</span>
              </a>
            </li>
          ))}
          <li className="pt-2 mt-1">
            <a
              href={EXPERT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="min-h-[44px] flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#1B8744] hover:bg-[#156E37] text-white text-sm font-semibold transition-colors"
            >
              <span className="flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0 opacity-85" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
};
