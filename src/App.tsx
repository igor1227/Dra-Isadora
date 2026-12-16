import React, { useState } from 'react';
import {
  Compass,
  Eye,
  HeartHandshake,
  Instagram,
  MapPin,
  ShieldCheck,
  Sparkles,
  UserCheck,
  ZoomIn,
} from 'lucide-react';
import {
  ABOUT_DIFFERENTIALS,
  ABOUT_GLASSES_PHOTO,
  CLOSING_CARE_PHOTO,
  CONSULTATION_STEPS,
  EXPERT_INFO,
  HERO_PHOTO,
  RESULTS_GALLERY,
  TRUST_CARDS,
  TrustCardItem,
} from './data/expertData';
import { FloatingNav } from './components/FloatingNav';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ResilientImage } from './components/ResilientImage';
import { ResultsLightbox } from './components/ResultsLightbox';
import { WhatsAppCtaButton } from './components/WhatsAppCtaButton';
import { WhatsAppIcon } from './components/WhatsAppIcon';

const TrustIcon: React.FC<{ icon: TrustCardItem['icon'] }> = ({ icon }) => {
  const props = {
    className: 'w-5 h-5 text-[#B08D57]',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };

  switch (icon) {
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'user':
      return <UserCheck {...props} />;
    case 'eye':
      return <Eye {...props} />;
    case 'heart':
      return <HeartHandshake {...props} />;
  }
};

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handlePrevImage = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + RESULTS_GALLERY.length) % RESULTS_GALLERY.length;
    });
  };

  const handleNextImage = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % RESULTS_GALLERY.length;
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#241D19] overflow-x-hidden">
      <FloatingNav />

      <main>
        {/* 1. HERO (fundo branco puro, alto luxo editorial) */}
        <section className="relative bg-white pt-6 pb-16 sm:pt-10 sm:pb-24 lg:pt-14 lg:pb-28 px-5 sm:px-8 lg:px-12 border-b border-[#2A211C]/8">
          <div className="max-w-6xl mx-auto">
            {/* Identificação nominal sem barra de menu e sem truncamento */}
            <div className="pr-14 lg:pr-0 mb-6 sm:mb-8 lg:mb-10 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="font-display text-xl sm:text-2xl font-medium text-[#2A211C] tracking-tight">
                {EXPERT_INFO.name}
              </p>
              <span className="text-[#B08D57]" aria-hidden="true">
                ·
              </span>
              <p className="text-sm font-semibold text-[#315C4D]">
                Dentista · {EXPERT_INFO.cities}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
              {/* Foto principal do expert */}
              <div className="lg:col-span-5 lg:order-2 flex flex-col">
                <div className="relative w-full h-[370px] sm:h-[470px] lg:h-full lg:min-h-[550px] rounded-2xl overflow-hidden bg-[#F5F0E8] border border-[#2A211C]/8 shadow-[0_18px_48px_rgba(42,33,28,0.08)]">
                  <ResilientImage
                    src={HERO_PHOTO.src}
                    alt={HERO_PHOTO.alt}
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Copy principal em 1ª pessoa + CTA */}
              <div className="lg:col-span-7 lg:order-1 flex flex-col justify-center">
                <h1 className="font-display text-[2rem] leading-[1.15] sm:text-5xl lg:text-[3.4rem] font-medium text-[#2A211C] tracking-tight [text-wrap:balance]">
                  Eu realço a beleza que já existe no seu rosto, com naturalidade e segurança.
                </h1>

                <p className="mt-5 sm:mt-6 text-base sm:text-lg leading-relaxed text-[#241D19]/78 max-w-[54ch]">
                  Harmonização facial planejada nos mínimos detalhes para você se reconhecer no espelho com leveza, sem exageros e sem aspecto artificial — com atendimento presencial em{' '}
                  <strong className="font-semibold text-[#2A211C]">
                    Natal/RN e Fortaleza/CE
                  </strong>
                  .
                </p>

                <div className="mt-8 sm:mt-10 flex flex-col items-start gap-3">
                  <WhatsAppCtaButton />

                  <p className="text-xs sm:text-sm font-medium text-[#241D19]/65 pl-0.5">
                    Resposta rápida • Sem compromisso
                  </p>
                </div>

                {/* Linha editorial sutil de ancoragem */}
                <div className="mt-10 pt-6 border-t border-[#2A211C]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#241D19]/70">
                  <span>Avaliação facial individualizada</span>
                  <span className="text-[#B08D57]" aria-hidden="true">
                    ·
                  </span>
                  <span>Foco em proporção e leveza</span>
                  <span className="text-[#B08D57]" aria-hidden="true">
                    ·
                  </span>
                  <span>Atendimento direto com a Dra.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. BLOCO “QUEM SOU EU” (bege claro + apenas 1 foto: a de óculos) */}
        <section
          id="quem-sou-eu"
          className="bg-[#F5F0E8] text-[#241D19] py-16 sm:py-24 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Foto única da expert de óculos */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden bg-white border border-[#2A211C]/10 shadow-[0_16px_42px_rgba(42,33,28,0.07)]">
                <div className="aspect-[4/5] w-full">
                  <ResilientImage
                    src={ABOUT_GLASSES_PHOTO.src}
                    alt={ABOUT_GLASSES_PHOTO.alt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Texto curto em 1ª pessoa + bullets com diferenciais */}
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#B08D57] mb-3">
                Quem cuida do seu rosto
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#2A211C] leading-tight [text-wrap:balance]">
                Prazer, eu sou a Isadora Padilha.
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#241D19]/82 max-w-[56ch]">
                <p>
                  Sou dentista e dedico o meu trabalho à harmonização facial com um único propósito: entregar resultados que respeitam a sua identidade.
                </p>
                <p>
                  Eu acredito que um bom procedimento não é aquele que muda o seu rosto para parecer outra pessoa — é aquele que faz você se olhar com mais confiança, enquanto quem convive com você apenas nota que você está com o semblante mais leve e descansado.
                </p>
              </div>

              <ul className="mt-8 divide-y divide-[#2A211C]/10 border-y border-[#2A211C]/10">
                {ABOUT_DIFFERENTIALS.map((item) => (
                  <li
                    key={item}
                    className="py-3.5 flex items-start gap-3.5 text-sm sm:text-base text-[#241D19]/88"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B08D57] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. BLOCO “RESULTADOS REAIS” (fundo branco, fotos limpas SEM textos embaixo) */}
        <section
          id="resultados"
          className="bg-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#B08D57] mb-2">
                Resultados reais
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#2A211C] leading-tight [text-wrap:balance]">
                Mudanças sutis que preservam quem você é.
              </h2>
              <p className="mt-3 text-base text-[#241D19]/75">
                Toque em qualquer imagem para ampliar e observar os detalhes de proporção, contorno e suavidade.
              </p>
            </div>

            {/* Grid de imagens puro sem textos abaixo de cada prova */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {RESULTS_GALLERY.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Ampliar resultado ${index + 1}`}
                  className={`group relative text-left rounded-2xl overflow-hidden bg-[#F5F0E8] border border-[#2A211C]/8 hover:border-[#B08D57]/70 shadow-[0_8px_24px_rgba(42,33,28,0.04)] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315C4D] ${
                    index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#F5F0E8] ${
                      index === 0
                        ? 'aspect-[4/3] lg:aspect-[16/10]'
                        : 'aspect-square'
                    }`}
                  >
                    <ResilientImage
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm text-[#2A211C] border border-[#2A211C]/10 flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:bg-[#315C4D] group-hover:text-white transition-colors">
                      <ZoomIn className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <p className="mt-6 text-xs text-[#241D19]/60">
              Resultados podem variar de pessoa para pessoa.
            </p>
          </div>
        </section>

        {/* 4. BLOCO “POR QUE CONFIAR EM MIM?” (fundo bege claro + cards brancos de luxo) */}
        <section
          id="diferenciais"
          className="bg-[#F5F0E8] py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-y border-[#2A211C]/8"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#B08D57] mb-2">
                Por que confiar no meu trabalho
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#2A211C] leading-tight [text-wrap:balance]">
                Menos exagero. Mais critério, escuta e respeito à sua anatomia.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {TRUST_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="rounded-2xl bg-white border border-[#2A211C]/8 shadow-[0_8px_28px_rgba(42,33,28,0.03)] p-6 sm:p-7 flex flex-col items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F5F0E8] border border-[#B08D57]/25 flex items-center justify-center">
                    <TrustIcon icon={card.icon} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-medium text-[#2A211C]">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#241D19]/78">
                      {card.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CTA INTERMEDIÁRIO (fundo branco com destaque bege elegante) */}
        <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto rounded-3xl bg-[#EFE9E1] border border-[#B08D57]/30 px-5 py-9 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-medium text-[#2A211C] leading-tight [text-wrap:balance]">
                Tem receio de perder sua expressão natural ou ainda não sabe o que realmente precisa?
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#241D19]/80 leading-relaxed">
                Na primeira consulta gratuita eu avalio o seu rosto sem pressa, respondo todas as suas dúvidas e só indico o que realmente faz sentido para você.
              </p>
            </div>

            <div className="w-full lg:w-auto shrink-0 flex flex-col items-start gap-2.5">
              <WhatsAppCtaButton />
              <span className="text-xs text-[#241D19]/70">
                Atendimento em Natal/RN e Fortaleza/CE
              </span>
            </div>
          </div>
        </section>

        {/* 6. BLOCO “COMO FUNCIONA A PRIMEIRA CONSULTA” (bege claro com passos em branco) */}
        <section
          id="como-funciona"
          className="bg-[#F5F0E8] py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-y border-[#2A211C]/8"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#B08D57] mb-2">
                Passo a passo
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#2A211C] leading-tight [text-wrap:balance]">
                Como funciona a sua primeira consulta gratuita.
              </h2>
              <p className="mt-3 text-base text-[#241D19]/78">
                Um processo simples, acolhedor e sem compromisso em Natal/RN e Fortaleza/CE.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {CONSULTATION_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl bg-white border border-[#2A211C]/8 p-6 sm:p-8 flex flex-col gap-3 shadow-[0_8px_28px_rgba(42,33,28,0.03)]"
                >
                  <span className="font-display text-2xl sm:text-3xl font-medium text-[#B08D57] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#2A211C]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#241D19]/78">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. CTA FINAL (foto clínica da Dra. Isadora integrada junto aos textos de precisão e convite) */}
        <section className="bg-white text-[#241D19] py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Foto de precisão clínica posicionada primeiro no mobile e à esquerda no desktop, integrada aos textos */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden bg-[#F5F0E8] border border-[#2A211C]/10 shadow-[0_18px_48px_rgba(42,33,28,0.08)]">
                <div className="aspect-[4/5] w-full">
                  <ResilientImage
                    src={CLOSING_CARE_PHOTO.src}
                    alt={CLOSING_CARE_PHOTO.alt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#B08D57] mb-3">
                Sua primeira consulta é gratuita
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-tight text-[#2A211C] [text-wrap:balance]">
                Mão leve, olhar clínico preciso e um plano desenhado para o seu rosto.
              </h2>
              <div className="mt-5 space-y-4 text-base sm:text-lg text-[#241D19]/80 max-w-[54ch] leading-relaxed">
                <p>
                  Cada etapa — da avaliação anatômica à execução minuciosa — é realizada diretamente por mim, com calma e atenção absoluta aos detalhes que preservam a sua naturalidade.
                </p>
                <p>
                  Se você deseja conversar sobre o que gostaria de realçar em{' '}
                  <strong className="font-semibold text-[#2A211C]">
                    Natal/RN ou Fortaleza/CE
                  </strong>
                  , me chame no WhatsApp para agendar sua primeira consulta gratuita e sem compromisso.
                </p>
              </div>

              <div className="mt-8 flex flex-col items-start gap-3">
                <WhatsAppCtaButton />
                <p className="text-xs sm:text-sm text-[#241D19]/65">
                  Resposta rápida • Sem compromisso
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. RODAPÉ SIMPLES (bege claro premium) */}
      <footer className="bg-[#EFE9E1] text-[#241D19] py-12 px-5 sm:px-8 lg:px-12 border-t border-[#2A211C]/10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-display text-lg font-medium text-[#2A211C]">
              {EXPERT_INFO.name}
            </p>
            <p className="text-sm text-[#241D19]/75">{EXPERT_INFO.profession}</p>
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#315C4D]">
              <MapPin className="w-4 h-4 shrink-0 text-[#B08D57]" strokeWidth={1.75} aria-hidden="true" />
              <span>{EXPERT_INFO.cities}</span>
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={EXPERT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#2A211C] hover:text-[#315C4D] transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0 text-[#B08D57]" strokeWidth={1.75} aria-hidden="true" />
                <span>Instagram ({EXPERT_INFO.instagramHandle})</span>
              </a>
              <a
                href={EXPERT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#1B8744] hover:text-[#156E37] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
            <p className="text-xs text-[#241D19]/60">
              © {EXPERT_INFO.copyrightName}
            </p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />

      <ResultsLightbox
        items={RESULTS_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrevImage}
        onNext={handleNextImage}
      />
    </div>
  );
}
