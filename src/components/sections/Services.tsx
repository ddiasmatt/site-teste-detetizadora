import {
  Bug,
  MousePointer,
  Zap,
  Shield,
  Feather,
  Hospital,
  AlertTriangle,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const SERVICES = [
  {
    icon: Bug,
    name: 'Dedetizacao',
    description:
      'Eliminacao de baratas, formigas, pulgas, traças e outros insetos rasteiros com produtos de baixa toxicidade.',
    tag: 'Mais solicitado',
    tagVariant: 'accent' as const,
  },
  {
    icon: MousePointer,
    name: 'Desratizacao',
    description:
      'Controle e eliminacao de ratos com iscas seguras, armadilhas e monitoramento continuo do ambiente.',
    tag: null,
    tagVariant: 'default' as const,
  },
  {
    icon: Zap,
    name: 'Descupinizacao',
    description:
      'Tratamento especializado contra cupins de solo e de madeira, com injecao de produto e barreira quimica.',
    tag: null,
    tagVariant: 'default' as const,
  },
  {
    icon: Shield,
    name: 'Desinsetizacao geral',
    description:
      'Combate completo a vetores e pragas urbanas, incluindo mosquitos, percevejos, carrapatos e piolhos.',
    tag: null,
    tagVariant: 'default' as const,
  },
  {
    icon: AlertTriangle,
    name: 'Controle de escorpioes',
    description:
      'Servico especializado de risco alto: vistoria e aplicacao dirigida em areas de infiltracao e entulho.',
    tag: 'Emergencia 24h',
    tagVariant: 'accent' as const,
  },
  {
    icon: Hospital,
    name: 'Sanitizacao hospitalar',
    description:
      'Desinfeccao e sanitizacao de ambientes hospitalares, clinicas, laboratorios e industria farmaceutica.',
    tag: null,
    tagVariant: 'default' as const,
  },
  {
    icon: Feather,
    name: 'Controle de pombos',
    description:
      'Instalacao de telas, espigoes e repelentes fisicos para afastar pombos de predios, calhas e variaveis.',
    tag: null,
    tagVariant: 'default' as const,
  },
];

export function Services() {
  const ref = useScrollReveal<HTMLElement>({
    selector: '.service-card',
    stagger: 0.08,
    y: 28,
  });

  return (
    <section
      id="servicos"
      ref={ref}
      aria-labelledby="services-title"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#f8faf9]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-label justify-center mb-3">O que fazemos</p>
          <h2 id="services-title" className="section-h2 mb-4">
            Servicos completos de{' '}
            <span className="text-gradient">controle de pragas</span>
          </h2>
          <p className="subhead max-w-2xl mx-auto">
            Solucoes especializadas para residencias, empresas e industrias.
            Cada servico com laudo tecnico e garantia documentada.
          </p>
        </div>

        <ul
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          role="list"
          aria-label="Lista de servicos"
        >
          {SERVICES.map((service) => (
            <li
              key={service.name}
              className="service-card card p-5 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#e8f2ee] flex items-center justify-center shrink-0">
                  <service.icon
                    className="w-5 h-5 text-[#1a4d3e]"
                    aria-hidden="true"
                  />
                </div>
                {service.tag && (
                  <span
                    className={
                      service.tagVariant === 'accent'
                        ? 'badge-accent text-xs'
                        : 'badge text-xs'
                    }
                  >
                    {service.tag}
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-semibold text-base text-[#111827] mb-1">
                  {service.name}
                </h3>
                <p className="text-sm text-[#6b7280] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
