import { learningsSectionData } from '../data';
import { FadeIn } from './FadeIn';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

export function LearningsSection() {
  const { workedWell, didNotWork } = learningsSectionData;

  return (
    <section
      id="aprendizados-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {learningsSectionData.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {learningsSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-14">
            {learningsSectionData.subtitle}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <FadeIn
            delay={0.05}
            className="bg-brand-black/92 border border-brand-gold/30 rounded-[14px] p-7 md:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
                <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                <span>{workedWell.tag}</span>
              </div>
              <h3 className="text-2xl font-heading font-bold text-brand-gold-light mb-6">
                {workedWell.title}
              </h3>

              <div className="space-y-5">
                {workedWell.points.map((point) => (
                  <div key={point.title} className="pt-4 border-t border-brand-gold/15 first:pt-0 first:border-t-0">
                    <div className="text-sm font-bold text-brand-ivory mb-1">
                      {point.title}
                    </div>
                    <p className="text-sm text-brand-ivory/80 leading-relaxed">
                      {point.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.11}
            className="bg-brand-black/92 border border-brand-gold/30 rounded-[14px] p-7 md:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
                <AlertTriangle className="w-4 h-4 text-brand-gold" />
                <span>{didNotWork.tag}</span>
              </div>
              <h3 className="text-2xl font-heading font-bold text-brand-ivory mb-6">
                {didNotWork.title}
              </h3>

              <div className="space-y-5">
                {didNotWork.points.map((point) => (
                  <div key={point.title} className="pt-4 border-t border-brand-gold/15 first:pt-0 first:border-t-0">
                    <div className="text-sm font-bold text-brand-ivory mb-1">
                      {point.title}
                    </div>
                    <p className="text-sm text-brand-ivory/75 leading-relaxed">
                      {point.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
