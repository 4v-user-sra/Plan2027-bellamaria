import { goals2027Data } from '../data';
import { FadeIn } from './FadeIn';
import { AnimatedCounter } from './AnimatedCounter';
import {
  Target,
  Lightbulb,
  Sparkles,
  ChefHat,
  UtensilsCrossed,
  Briefcase,
  CakeSlice,
  QrCode,
  CalendarClock
} from 'lucide-react';

const ideaIcons = {
  'noite-vip-quarta': Sparkles,
  'oficina-napoletana': ChefHat,
  'cannoli-bella-maria': UtensilsCrossed,
  'almoco-executivo-alphaville': Briefcase,
  'clube-aniversariantes': CakeSlice,
  'embalagem-conta-historia': QrCode
};

export function Objectives() {
  const { expansion, newIdeasSection } = goals2027Data;

  return (
    <section
      id="metas-2027"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {goals2027Data.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-12 text-balance">
            {goals2027Data.title}
          </h2>
        </FadeIn>

        {/* 1. Meta 2027: R$ 150.000 mensais */}
        <FadeIn delay={0.05} className="mb-8">
          <div className="bg-brand-black/92 border border-brand-gold/40 rounded-[16px] p-8 md:p-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">
              <Target className="w-4 h-4 text-brand-gold" />
              <span>Meta 2027 · Faturamento &amp; Eficiência de Mídia</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <span className="text-4xl sm:text-6xl font-heading font-bold text-brand-gold-light tracking-tight tabular-nums">
                    <AnimatedCounter value={expansion.targetRevenue} prefix="R$ " suffix=" mil/mês" />
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 lg:border-l lg:border-brand-gold/20 lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-brand-gold/15 space-y-3">
                <div className="flex justify-between items-baseline text-sm">
                  <span className="text-brand-ivory/70 uppercase text-[11px] font-bold tracking-wider">Investimento em Mídia</span>
                  <span className="font-heading font-bold text-brand-gold-light">{expansion.mediaBudget}</span>
                </div>
                <div className="flex justify-between items-baseline text-sm">
                  <span className="text-brand-ivory/70 uppercase text-[11px] font-bold tracking-wider">Custo por Aquisição (CPA)</span>
                  <span className="font-heading font-bold text-brand-gold-light">{expansion.cpaLabel}</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* 2. Quadrante Expandido: Inovações & Novas Frentes 2027 */}
        <FadeIn delay={0.18}>
          <div className="bg-brand-black/92 border border-brand-gold/35 rounded-[16px] p-8 md:p-10">
            <div className="pb-7 mb-8 border-b border-brand-gold/20">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-2.5">
                <Lightbulb className="w-4 h-4 text-brand-gold-light" />
                <span>{newIdeasSection.eyebrow}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-brand-ivory leading-snug text-balance">
                {newIdeasSection.title}
              </h3>
            </div>

            {/* 4 Frentes */}
            <div className="space-y-8">
              {newIdeasSection.fronts.map((front) => (
                <div
                  key={front.id}
                  className="bg-brand-surface/55 border border-brand-gold/20 rounded-[14px] p-6 md:p-7"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-brand-gold/15">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold block mb-1">
                        {front.frontLabel}
                      </span>
                      <h4 className="text-xl sm:text-2xl font-heading font-bold text-brand-gold-light">
                        {front.frontTitle}
                      </h4>
                    </div>
                  </div>

                  <div
                    className={`grid gap-6 ${
                      front.ideas.length > 1 ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    {front.ideas.map((idea) => {
                      const Icon = ideaIcons[idea.id as keyof typeof ideaIcons] ?? Lightbulb;
                      return (
                        <div
                          key={idea.id}
                          className="bg-brand-black/90 border border-brand-gold/20 rounded-[12px] p-5 md:p-6 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3 mb-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-[10px] bg-brand-surface border border-brand-gold/25 flex items-center justify-center shrink-0">
                                  <Icon className="w-5 h-5 text-brand-gold-light" />
                                </div>
                                <div>
                                  <h5 className="text-lg sm:text-xl font-heading font-bold text-brand-ivory">
                                    {idea.title}
                                  </h5>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-3 text-sm">
                              <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/85 block mb-0.5">
                                  O que é
                                </span>
                                <p className="text-brand-ivory/85 leading-relaxed">
                                  {idea.whatItIs}
                                </p>
                              </div>

                              {idea.copy && (
                                <div className="pt-3 border-t border-brand-gold/15">
                                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/85 block mb-1">
                                    Direcionamento
                                  </span>
                                  <blockquote className="text-brand-gold-light/95 italic leading-relaxed border-l-2 border-brand-gold/50 pl-3">
                                    “{idea.copy}”
                                  </blockquote>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Camada de Implementação */}
            <div className="mt-8 pt-7 border-t border-brand-gold/20">
              <div className="bg-brand-surface/80 border border-brand-gold/25 rounded-[12px] p-5">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gold mb-1.5">
                  <CalendarClock className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Começa em janeiro</span>
                </div>
                <p className="text-sm text-brand-ivory/90 leading-relaxed">
                  {newIdeasSection.roadmapLayers.startsJanuary}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
