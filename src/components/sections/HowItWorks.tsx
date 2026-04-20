import { Search, FileText, FlaskConical, ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const STEPS = [
  {
    number: '01',
    icon: Search,
    title: 'Diagnostico',
    description:
      'Nossa equipe realiza uma vistoria completa para identificar o tipo de infestacao, nivel de risco e pontos criticos do ambiente.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Orcamento',
    description:
      'Enviamos o orcamento detalhado em ate 2 horas, sem compromisso. O preco e fechado antes de qualquer servico comecar.',
  },
  {
    number: '03',
    icon: FlaskConical,
    title: 'Aplicacao',
    description:
      'Tecnicos certificados aplicam os produtos registrados na Anvisa com equipamentos profissionais e sem transtorno para o ambiente.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Garantia',
    description:
      'Emitimos laudo tecnico com garantia de 90 dias. Caso as pragas voltem, retornamos gratuitamente para nova aplicacao.',
  },
];

export function HowItWorks() {
  const ref = useScrollReveal<HTMLElement>({
    selector: '.step-item',
    stagger: 0.12,
    y: 20,
  });

  return (
    <section
      id="como-funciona"
      ref={ref}
      aria-labelledby="how-it-works-title"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-label justify-center mb-3">Processo</p>
          <h2 id="how-it-works-title" className="section-h2 mb-4">
            Como funciona
          </h2>
          <p className="subhead max-w-xl mx-auto">
            Do primeiro contato a garantia final, tudo de forma simples, rapida e documentada.
          </p>
        </div>

        <ol
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          aria-label="Passos do processo"
        >
          {STEPS.map((step, index) => (
            <li key={step.number} className="step-item relative">
              {/* Linha conectora (desktop) */}
              {index < STEPS.length - 1 && (
                <div
                  className="hidden lg:block absolute top-8 left-[calc(100%_-_1rem)] w-[calc(100%_-_2rem)] h-0.5 bg-gradient-to-r from-[#1a4d3e] to-[rgba(26,77,62,0.15)] z-0"
                  aria-hidden="true"
                />
              )}

              <div className="relative z-10 flex flex-col">
                {/* Icone e numero */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#1a4d3e] flex items-center justify-center shrink-0 shadow-[0_8px_24px_rgba(26,77,62,0.25)]">
                    <step.icon
                      className="w-7 h-7 text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-4xl font-bold text-[rgba(26,77,62,0.12)] font-['Space_Grotesk',sans-serif] select-none">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#111827] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#6b7280] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
