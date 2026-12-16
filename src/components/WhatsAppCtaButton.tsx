import React from 'react';
import { EXPERT_INFO } from '../data/expertData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WhatsAppCtaButtonProps {
  label?: string;
  className?: string;
}

export const WhatsAppCtaButton: React.FC<WhatsAppCtaButtonProps> = ({
  label = 'Agendar primeira consulta gratuita',
  className = '',
}) => {
  return (
    <a
      href={EXPERT_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-full sm:w-auto max-w-full min-h-[54px] box-border inline-flex items-center justify-center gap-2.5 sm:gap-3 px-4 sm:px-7 py-3.5 rounded-xl bg-[#1B8744] hover:bg-[#156E37] active:scale-[0.99] text-white font-bold text-[14.5px] sm:text-base leading-snug tracking-tight text-center shadow-md shadow-[#1B8744]/18 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A211C] ${className}`}
    >
      <WhatsAppIcon className="w-5 h-5" />
      <span>{label}</span>
    </a>
  );
};
