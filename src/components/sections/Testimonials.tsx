import { Star, Quote } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const TESTIMONIALS = [
  {
    name: 'Ana Paula Ferreira',
    location: 'Perdizes, SP',
    service: 'Dedetizacao residencial',
    stars: 5,
    text: 'Excellent! Tinhamos uma infestacao grave de baratas no apartamento. O tecnico foi super profissional, explicou tudo antes de comecar e em menos de uma semana o problema foi resolvido. Ja se passaram 4 meses e nao vimos mais nenhuma.',
  },
  {
    name: 'Roberto Salles',
    location: 'Mooca, SP',
    service: 'Desratizacao comercial',
    stars: 5,
    text: 'Contratei para meu restaurante apos uma notificacao da vigilancia sanitaria. O atendimento foi rapido, o laudo chegou no mesmo dia e renovei meu alvara sem problemas. Vale cada centavo e o preco foi justo.',
  },
  {
    name: 'Claudia Mendes',
    location: 'Alphaville, Barueri',
    service: 'Descupinizacao',
    stars: 5,
    text: 'Meu armario de madeira estava todo destruido por cupins. A equipe da Guardiao identificou o tipo certo e fez o tratamento correto. Recebi o laudo com garantia e ate hoje, quase 1 ano depois, nenhum problema.',
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} estrelas`} role="img">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < count ? 'fill-[#f5a623] text-[#f5a623]' : 'text-[#d1d5db]'}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  const ref = useScrollReveal<HTMLElement>({
    selector: '.testimonial-card',
    stagger: 0.12,
    y: 24,
  });

  return (
    <section
      id="depoimentos"
      ref={ref}
      aria-labelledby="testimonials-title"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#f8faf9]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-label justify-center mb-3">Depoimentos</p>
          <h2 id="testimonials-title" className="section-h2 mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="subhead max-w-xl mx-auto">
            Mais de 8.000 clientes satisfeitos em toda a regiao de Sao Paulo.
            Veja o que eles falam sobre nosso trabalho.
          </p>
        </div>

        <ul
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Depoimentos de clientes"
        >
          {TESTIMONIALS.map((t) => (
            <li
              key={t.name}
              className="testimonial-card card p-6 flex flex-col gap-4"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <StarRating count={t.stars} />
                <Quote
                  className="w-6 h-6 text-[rgba(26,77,62,0.15)]"
                  aria-hidden="true"
                />
              </div>

              {/* Texto */}
              <blockquote className="text-sm text-[#4b5563] leading-relaxed flex-1">
                "{t.text}"
              </blockquote>

              {/* Autor */}
              <footer className="border-t border-[rgba(26,77,62,0.08)] pt-4">
                <cite className="not-italic">
                  <p className="font-semibold text-sm text-[#111827]">{t.name}</p>
                  <p className="text-xs text-[#9ca3af] mt-0.5">{t.location}</p>
                </cite>
                <span className="badge text-xs mt-2">{t.service}</span>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
