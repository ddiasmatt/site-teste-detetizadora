import { MapPin, Phone, Mail, Share2, Tv2, Shield } from 'lucide-react';
import {
  EMPRESA_NOME,
  TELEFONE_DISPLAY,
  EMAIL_CONTATO,
  ENDERECO,
  CNPJ,
  WA_URL,
  INSTAGRAM_URL,
  FACEBOOK_URL,
} from '../../lib/constants';

const FOOTER_SERVICES = [
  'Dedetizacao',
  'Desratizacao',
  'Descupinizacao',
  'Desinsetizacao',
  'Controle de escorpioes',
  'Sanitizacao hospitalar',
];

const FOOTER_NAV = [
  { label: 'Inicio', href: '#top' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Segmentos', href: '#segmentos' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="bg-[#0f2d22] text-[#e5ede9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Coluna 1: Marca e contato */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <span
                className="w-10 h-10 rounded-xl bg-[#1a4d3e] border border-[rgba(163,201,184,0.2)] flex items-center justify-center text-white text-lg font-bold"
                aria-hidden="true"
              >
                G
              </span>
              <div>
                <p className="font-semibold text-base text-white leading-tight">
                  Guardiao
                </p>
                <p className="text-[0.65rem] text-[#a3c9b8] leading-none tracking-wide">
                  Controle de Pragas
                </p>
              </div>
            </div>

            <p className="text-sm text-[#a3c9b8] leading-relaxed mb-5">
              Controle profissional de pragas em Sao Paulo e Grande SP.
              Produtos registrados na Anvisa e garantia de 90 dias.
            </p>

            <address className="not-italic space-y-2.5 text-sm text-[#a3c9b8]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#f5a623]" aria-hidden="true" />
                <span>{ENDERECO}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0 text-[#f5a623]" aria-hidden="true" />
                <a
                  href={`tel:${TELEFONE_DISPLAY.replace(/\D/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {TELEFONE_DISPLAY}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0 text-[#f5a623]" aria-hidden="true" />
                <a
                  href={`mailto:${EMAIL_CONTATO}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {EMAIL_CONTATO}
                </a>
              </p>
            </address>

            <div className="flex gap-3 mt-5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#a3c9b8] hover:text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5a623]"
                aria-label="Instagram da Guardiao Controle de Pragas"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#a3c9b8] hover:text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5a623]"
                aria-label="Facebook da Guardiao Controle de Pragas"
              >
                <Tv2 className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Coluna 2: Servicos */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Servicos
            </h3>
            <ul className="space-y-2.5" role="list">
              {FOOTER_SERVICES.map((service) => (
                <li key={service}>
                  <a
                    href="#servicos"
                    className="text-sm text-[#a3c9b8] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Navegacao */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Navegacao
            </h3>
            <ul className="space-y-2.5" role="list">
              {FOOTER_NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#a3c9b8] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4: CTA */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Precisa de ajuda?
            </h3>
            <p className="text-sm text-[#a3c9b8] leading-relaxed mb-4">
              Atendimento 24h para emergencias. Orcamento gratuito em ate 2 horas.
            </p>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent w-full text-sm py-3 rounded-lg flex items-center justify-center gap-2"
              aria-label="Solicitar orcamento pelo WhatsApp"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current shrink-0"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp agora
            </a>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#6b7280]">
              <Shield className="w-4 h-4 text-[#a3c9b8]" aria-hidden="true" />
              <span>Registro Anvisa vigente</span>
            </div>
            <p className="mt-1 text-xs text-[#6b7280]">Licenca sanitaria ativa</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6b7280]">
          <p>
            &copy; {currentYear} {EMPRESA_NOME}. Todos os direitos reservados.
          </p>
          <p>CNPJ: {CNPJ}</p>
        </div>
      </div>
    </footer>
  );
}
