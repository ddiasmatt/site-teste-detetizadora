import { Users, Award, Star, ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import {
  CLIENTES_ATENDIDOS,
  ANOS_MERCADO,
  AVALIACAO_GOOGLE,
  GARANTIA_DIAS,
} from '../../lib/constants';

const STATS = [
  {
    icon: Users,
    value: CLIENTES_ATENDIDOS,
    label: 'Clientes atendidos',
    detail: 'em SP e Grande SP',
  },
  {
    icon: Award,
    value: `${ANOS_MERCADO} anos`,
    label: 'No mercado',
    detail: 'de experiencia comprovada',
  },
  {
    icon: Star,
    value: `${AVALIACAO_GOOGLE} ★`,
    label: 'No Google',
    detail: 'avaliacao media dos clientes',
  },
  {
    icon: ShieldCheck,
    value: `${GARANTIA_DIAS} dias`,
    label: 'De garantia',
    detail: 'em todos os servicos',
  },
];

export function SocialProof() {
  const ref = useScrollReveal<HTMLElement>({
    selector: '.stat-item',
    stagger: 0.1,
    y: 20,
  });

  return (
    <section
      ref={ref}
      aria-label="Numeros que comprovam nossa experiencia"
      className="py-12 sm:py-16 px-4 sm:px-6 bg-[#1a4d3e]"
    >
      <div className="max-w-7xl mx-auto">
        <ul
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          role="list"
          aria-label="Estatisticas da empresa"
        >
          {STATS.map((stat) => (
            <li
              key={stat.label}
              className="stat-item flex flex-col items-center text-center"
            >
              <div
                className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-3"
                aria-hidden="true"
              >
                <stat.icon className="w-6 h-6 text-[#f5a623]" />
              </div>
              <p className="text-3xl sm:text-4xl font-bold text-white font-['Space_Grotesk',sans-serif] leading-none mb-1">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-[#a3c9b8] mb-0.5">{stat.label}</p>
              <p className="text-xs text-white/50">{stat.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
