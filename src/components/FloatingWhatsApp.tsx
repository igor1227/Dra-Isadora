import React from 'react';
import { EXPERT_INFO } from '../data/expertData';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={EXPERT_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar primeira consulta gratuita pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 min-w-[56px] min-h-[56px] rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white flex items-center justify-center whatsapp-fab-pulse transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#241D19]"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
};
