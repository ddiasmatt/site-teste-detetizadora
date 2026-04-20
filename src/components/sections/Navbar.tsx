import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { WA_URL, TELEFONE_DISPLAY, EMPRESA_NOME } from '../../lib/constants';

const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = () => setIsOpen(false);

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_12px_rgba(17,24,39,0.08)] border-b border-[rgba(26,77,62,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Navegacao principal"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a4d3e] focus-visible:ring-offset-2 rounded-md"
            aria-label={`${EMPRESA_NOME} — ir para o inicio`}
          >
            <span
              className="w-9 h-9 rounded-lg bg-[#1a4d3e] flex items-center justify-center text-white text-lg font-bold"
              aria-hidden="true"
            >
              G
            </span>
            <div className="hidden sm:block">
              <span className="font-['Space_Grotesk',sans-serif] font-700 text-base text-[#111827] leading-tight block">
                Guardião
              </span>
              <span className="text-[0.65rem] text-[#6b7280] leading-none tracking-wide font-medium">
                Controle de Pragas
              </span>
            </div>
          </a>

          {/* Links desktop */}
          <ul className="hidden lg:flex items-center gap-1" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#374151] hover:text-[#1a4d3e] hover:bg-[#e8f2ee] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a4d3e] focus-visible:ring-offset-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${TELEFONE_DISPLAY.replace(/\D/g, '')}`}
              className="flex items-center gap-1.5 text-sm font-medium text-[#1a4d3e] hover:text-[#2d6b56] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a4d3e] focus-visible:ring-offset-2 rounded-md px-2 py-1"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {TELEFONE_DISPLAY}
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent text-sm px-4 py-2.5 rounded-lg h-auto"
              aria-label="Solicitar orcamento pelo WhatsApp"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Orçamento grátis
            </a>
          </div>

          {/* Hamburguer mobile */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-[#374151] hover:text-[#1a4d3e] hover:bg-[#e8f2ee] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a4d3e]"
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Menu mobile */}
        {isOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden pb-4 border-t border-[rgba(26,77,62,0.08)] bg-white/98 backdrop-blur-sm"
          >
            <ul className="flex flex-col pt-2 gap-1" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block px-4 py-3 text-base font-medium text-[#374151] hover:text-[#1a4d3e] hover:bg-[#e8f2ee] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a4d3e]"
                    onClick={handleNav}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 px-4 flex flex-col gap-3">
              <a
                href={`tel:${TELEFONE_DISPLAY.replace(/\D/g, '')}`}
                className="flex items-center justify-center gap-2 py-3 text-base font-semibold text-[#1a4d3e] border-2 border-[#1a4d3e] rounded-xl hover:bg-[#e8f2ee] transition-colors"
                onClick={handleNav}
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                {TELEFONE_DISPLAY}
              </a>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent text-base py-3 rounded-xl text-center flex items-center justify-center gap-2"
                aria-label="Solicitar orcamento pelo WhatsApp"
                onClick={handleNav}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Solicitar orçamento
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
