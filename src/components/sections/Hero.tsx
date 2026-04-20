import { Shield, CheckCircle, Clock, Star } from 'lucide-react';
import { useGSAP } from '../../hooks/useGSAP';
import { WA_URL, TELEFONE_DISPLAY, ANOS_MERCADO } from '../../lib/constants';
import gsap from 'gsap';

export function Hero() {
  const ref = useGSAP<HTMLElement>((el) => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from(el.querySelector('.hero-badge'), { opacity: 0, y: -10, duration: 0.5 })
      .from(el.querySelector('.hero-h1'), { opacity: 0, y: 20, duration: 0.9 }, 0.2)
      .from(el.querySelector('.hero-sub'), { opacity: 0, y: 14, duration: 0.7 }, 0.55)
      .from(el.querySelectorAll('.hero-trust'), { opacity: 0, x: -12, duration: 0.4, stagger: 0.1 }, 0.75)
      .from(el.querySelectorAll('.hero-cta'), { opacity: 0, y: 10, duration: 0.5, stagger: 0.12 }, 0.9)
      .from(el.querySelector('.hero-visual'), { opacity: 0, scale: 0.95, duration: 1 }, 0.35);
  });

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #f0f8f4 0%, #f8faf9 60%, #ffffff 100%)' }}
    >
      {/* Fundo decorativo */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 10% 30%, rgba(26,77,62,0.08) 0%, transparent 50%), radial-gradient(circle at 90% 70%, rgba(245,166,35,0.06) 0%, transparent 50%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Coluna de texto */}
          <div>
            {/* Badge de confiança */}
            <div className="hero-badge flex flex-wrap gap-2 mb-6">
              <span className="badge pulse-badge">
                <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                Registro Anvisa vigente
              </span>
              <span className="badge">
                <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Licença sanitária ativa
              </span>
            </div>

            <h1
              id="hero-title"
              className="hero-h1 mb-5"
            >
              Livre-se das pragas{' '}
              <span className="text-gradient">de uma vez por todas.</span>
            </h1>

            <p className="hero-sub subhead mb-8 max-w-lg">
              Dedetização profissional em Sao Paulo e Grande SP com {ANOS_MERCADO} anos de experiencia,
              produtos registrados na Anvisa e garantia de 90 dias. Atendimento emergencial 24h.
            </p>

            {/* Selos de confianca */}
            <ul className="flex flex-col gap-2.5 mb-8" aria-label="Diferenciais de confianca">
              {[
                { icon: CheckCircle, text: 'Tecnicoss certificados e uniformizados' },
                { icon: Shield, text: 'Produtos 100% registrados na Anvisa' },
                { icon: Clock, text: 'Emergencias atendidas 24 horas por dia' },
              ].map((item) => (
                <li key={item.text} className="hero-trust flex items-center gap-2.5">
                  <item.icon
                    className="w-5 h-5 text-[#1a4d3e] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-[#374151]">{item.text}</span>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta btn-accent text-base py-4 px-6 rounded-xl flex items-center justify-center gap-2"
                aria-label="Solicitar orcamento gratis pelo WhatsApp"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Orcamento gratis em 2h
              </a>
              <a
                href="#contato"
                className="hero-cta btn-outline text-base py-4 px-6 rounded-xl flex items-center justify-center gap-2"
              >
                Falar com especialista
              </a>
            </div>

            {/* Micro social proof */}
            <div className="mt-6 flex items-center gap-2">
              <div className="flex" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#f5a623] text-[#f5a623]" />
                ))}
              </div>
              <p className="text-sm text-[#6b7280]">
                <strong className="text-[#111827]">4.9 estrelas</strong> no Google —
                mais de 8.000 clientes atendidos
              </p>
            </div>
          </div>

          {/* Coluna visual */}
          <div className="hero-visual hidden lg:flex justify-center items-center">
            <div
              className="relative w-full max-w-md"
              aria-hidden="true"
            >
              {/* Card central */}
              <div className="bg-white rounded-3xl p-8 shadow-[0_24px_80px_rgba(26,77,62,0.15)] border border-[rgba(26,77,62,0.08)]">
                <div className="w-20 h-20 rounded-2xl bg-[#e8f2ee] flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-10 h-10 text-[#1a4d3e]" />
                </div>
                <h2 className="text-center text-xl font-bold text-[#111827] mb-2">
                  Sua casa protegida
                </h2>
                <p className="text-center text-sm text-[#6b7280] mb-6">
                  Controle completo de pragas com garantia de resultado
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Anos de mercado', value: '15+' },
                    { label: 'Clientes atendidos', value: '8.000+' },
                    { label: 'Nota no Google', value: '4.9 ★' },
                    { label: 'Garantia', value: '90 dias' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-[#f0f8f4] rounded-xl p-3 text-center"
                    >
                      <p className="text-xl font-bold text-[#1a4d3e]">{stat.value}</p>
                      <p className="text-xs text-[#6b7280] mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Telefone flutuante */}
              <div className="absolute -bottom-4 -left-6 bg-[#1a4d3e] text-white rounded-2xl px-4 py-3 shadow-lg float">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#f5a623]" />
                  <span className="text-sm font-semibold">Atendimento 24h</span>
                </div>
                <p className="text-xs text-[#a3c9b8] mt-0.5">{TELEFONE_DISPLAY}</p>
              </div>

              {/* Badge emergencia */}
              <div className="absolute -top-4 -right-4 badge-accent shadow-md">
                Emergencia
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
