import {
  ShieldCheck,
  Clock,
  FileCheck,
  Award,
  HeartHandshake,
  Microscope,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const DIFFERENTIALS = [
  {
    icon: ShieldCheck,
    title: 'Produtos registrados na Anvisa',
    description:
      'Utilizamos exclusivamente biocidas homologados pela Anvisa, seguros para humanos e animais domesticos quando aplicados corretamente.',
  },
  {
    icon: Award,
    title: 'Tecnicos certificados',
    description:
      'Nossa equipe possui certificacao tecnica e treinamento continuo nas melhores praticas do setor de controle de vetores.',
  },
  {
    icon: Clock,
    title: 'Atendimento de emergencia 24h',
    description:
      'Infestacoes nao esperam. Estamos disponiveis 24 horas por dia, 7 dias por semana para situacoes urgentes.',
  },
  {
    icon: FileCheck,
    title: 'Licenca sanitaria em dia',
    description:
      'Operamos com licenca sanitaria municipal vigente e emitimos laudos tecnicos para fins de auditoria e alvara.',
  },
  {
    icon: HeartHandshake,
    title: 'Garantia de 90 dias',
    description:
      'Se as pragas retornarem dentro do prazo de garantia, voltamos gratuitamente para nova aplicacao sem questionar.',
  },
  {
    icon: Microscope,
    title: 'Orcamento gratis em ate 2 horas',
    description:
      'Enviamos proposta detalhada em ate 2 horas apos o contato inicial, sem visita obrigatoria para a maioria dos casos.',
  },
];

export function Differentials() {
  const ref = useScrollReveal<HTMLElement>({
    selector: '.diff-item',
    stagger: 0.08,
    y: 20,
  });

  return (
    <section
      id="diferenciais"
      ref={ref}
      aria-labelledby="diff-title"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-label justify-center mb-3">Por que a Guardiao</p>
          <h2 id="diff-title" className="section-h2 mb-4">
            O que nos diferencia
          </h2>
          <p className="subhead max-w-2xl mx-auto">
            Nao vendemos so um servico. Entregamos tranquilidade, seguranca e
            resultado com responsabilidade tecnica.
          </p>
        </div>

        <ul
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Diferenciais da empresa"
        >
          {DIFFERENTIALS.map((diff) => (
            <li
              key={diff.title}
              className="diff-item flex gap-4"
            >
              <div
                className="w-11 h-11 rounded-xl bg-[#e8f2ee] flex items-center justify-center shrink-0 mt-0.5"
                aria-hidden="true"
              >
                <diff.icon className="w-5 h-5 text-[#1a4d3e]" />
              </div>
              <div>
                <h3 className="font-semibold text-base text-[#111827] mb-1.5">
                  {diff.title}
                </h3>
                <p className="text-sm text-[#6b7280] leading-relaxed">
                  {diff.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
