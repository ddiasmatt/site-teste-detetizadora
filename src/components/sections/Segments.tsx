import { Home, Building2, Building, Factory, UtensilsCrossed } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const SEGMENTS = [
  {
    icon: Home,
    title: 'Residencial',
    description:
      'Apartamentos, casas e chasas de temporada. Servico rapido e sem odor intenso para nao incomodar a familia.',
    highlights: ['Baratas e formigas', 'Cupins', 'Ratos', 'Escorpioes'],
  },
  {
    icon: Building2,
    title: 'Comercial',
    description:
      'Escritorios, lojas e estabelecimentos comerciais com horarios flexiveis para nao prejudicar o funcionamento.',
    highlights: ['Fora do horario comercial', 'Laudo tecnico', 'Contrato preventivo'],
  },
  {
    icon: Building,
    title: 'Condomínios',
    description:
      'Planos de manutencao preventiva para areas comuns, garagens, lixeiras e jardins de condomínios residenciais.',
    highlights: ['Plano mensal', 'Relatorio tecnico', 'Multiplas unidades'],
  },
  {
    icon: Factory,
    title: 'Indústria',
    description:
      'Controle rigoroso para fabricas, frigorifico e armazens com exigencias de auditoria e certificacao sanitaria.',
    highlights: ['Certificacao Mapa/Anvisa', 'Rastreabilidade', 'Auditoria'],
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurantes',
    description:
      'Servico adequado a vigilancia sanitaria para bares, restaurantes, hoteis e catering. Laudo para alvara.',
    highlights: ['Vigilancia sanitaria', 'Laudo para alvara', 'Urgencia disponivel'],
  },
];

export function Segments() {
  const ref = useScrollReveal<HTMLElement>({
    selector: '.segment-card',
    stagger: 0.1,
    y: 24,
  });

  return (
    <section
      id="segmentos"
      ref={ref}
      aria-labelledby="segments-title"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#f8faf9]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-label justify-center mb-3">Segmentos</p>
          <h2 id="segments-title" className="section-h2 mb-4">
            Atendemos todos os perfis
          </h2>
          <p className="subhead max-w-2xl mx-auto">
            Cada ambiente tem necessidades especificas. Nossa equipe esta treinada
            para atender do apartamento pequeno a grande industria alimenticia.
          </p>
        </div>

        <ul
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          role="list"
          aria-label="Segmentos atendidos"
        >
          {SEGMENTS.map((segment) => (
            <li
              key={segment.title}
              className="segment-card card p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-[#e8f2ee] flex items-center justify-center mb-4">
                <segment.icon
                  className="w-6 h-6 text-[#1a4d3e]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-lg font-semibold text-[#111827] mb-2">
                {segment.title}
              </h3>
              <p className="text-sm text-[#6b7280] leading-relaxed mb-4">
                {segment.description}
              </p>
              <ul className="flex flex-wrap gap-2" aria-label={`Destaques de ${segment.title}`}>
                {segment.highlights.map((h) => (
                  <li key={h}>
                    <span className="badge text-xs">{h}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
