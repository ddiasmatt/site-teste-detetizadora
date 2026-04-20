import { useState, type FormEvent } from 'react';
import { CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { WA_URL, TELEFONE_DISPLAY, EMAIL_CONTATO } from '../../lib/constants';

const SERVICES_LIST = [
  'Dedetizacao',
  'Desratizacao',
  'Descupinizacao',
  'Desinsetizacao geral',
  'Controle de escorpioes',
  'Sanitizacao hospitalar',
  'Controle de pombos',
  'Outro',
];

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export function CtaFinal() {
  const ref = useScrollReveal<HTMLElement>({ y: 20, stagger: 0 });

  const [formState, setFormState] = useState<FormState>('idle');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');

    const payload = {
      source: 'guardiao-landing',
      timestamp: new Date().toISOString(),
      page_url: typeof window !== 'undefined' ? window.location.href : '',
      ...formData,
    };

    try {
      const res = await fetch('https://ptsv3.com/wefawefawef', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setFormState('success');
    } catch (err) {
      console.error('[guardiao] webhook error:', err);
      setFormState('error');
    }
  };

  return (
    <section
      id="contato"
      ref={ref}
      aria-labelledby="cta-title"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#f8faf9]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Lado esquerdo: CTA WhatsApp */}
          <div>
            <p className="section-label mb-3">Fale com a gente</p>
            <h2
              id="cta-title"
              className="section-h2 mb-4"
            >
              Solicite seu orcamento{' '}
              <span className="text-gradient">gratis agora</span>
            </h2>
            <p className="subhead mb-8">
              Resposta em ate 2 horas. Sem compromisso. Atendemos Sao Paulo e
              toda a Grande SP.
            </p>

            {/* CTA WhatsApp */}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent text-base py-4 px-7 rounded-xl flex items-center gap-3 mb-6 w-full sm:w-auto justify-center sm:justify-start"
              aria-label="Abrir conversa no WhatsApp para solicitar orcamento"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 fill-current shrink-0"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Falar no WhatsApp agora
            </a>

            {/* Info de contato */}
            <div className="space-y-3 text-sm text-[#6b7280]">
              <p>
                <strong className="text-[#374151]">Telefone:</strong>{' '}
                <a
                  href={`tel:${TELEFONE_DISPLAY.replace(/\D/g, '')}`}
                  className="hover:text-[#1a4d3e] transition-colors"
                >
                  {TELEFONE_DISPLAY}
                </a>
              </p>
              <p>
                <strong className="text-[#374151]">E-mail:</strong>{' '}
                <a
                  href={`mailto:${EMAIL_CONTATO}`}
                  className="hover:text-[#1a4d3e] transition-colors"
                >
                  {EMAIL_CONTATO}
                </a>
              </p>
              <p>
                <strong className="text-[#374151]">Atendimento:</strong> Segunda a sabado,
                das 7h as 21h. Emergencias 24h.
              </p>
            </div>
          </div>

          {/* Lado direito: Formulario */}
          <div className="card p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-[#111827] mb-1">
              Formulario de contato
            </h3>
            <p className="text-sm text-[#6b7280] mb-6">
              Preencha e retornamos em ate 2 horas.
            </p>

            {formState === 'success' ? (
              <div
                className="flex flex-col items-center text-center py-10 gap-4"
                role="status"
                aria-live="polite"
              >
                <div className="w-16 h-16 rounded-full bg-[#e8f2ee] flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-[#1a4d3e]" />
                </div>
                <h4 className="text-lg font-semibold text-[#111827]">
                  Mensagem enviada!
                </h4>
                <p className="text-sm text-[#6b7280] max-w-xs">
                  Recebemos sua solicitacao. Nossa equipe entrara em contato em
                  breve, em ate 2 horas uteis.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Formulario de solicitacao de orcamento"
              >
                {formState === 'error' && (
                  <div
                    className="flex items-start gap-3 p-3 mb-4 rounded-lg bg-red-50 border border-red-200"
                    role="alert"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm text-red-700">
                      Nao foi possivel enviar agora. Tente novamente ou fale
                      direto no WhatsApp.
                    </p>
                  </div>
                )}
                <div className="flex flex-col gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#374151] mb-1.5"
                    >
                      Nome completo <span aria-hidden="true" className="text-red-500">*</span>
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#374151] mb-1.5"
                    >
                      Telefone / WhatsApp <span aria-hidden="true" className="text-red-500">*</span>
                    </label>
                    <Input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="(11) 99999-9999"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-[#374151] mb-1.5"
                    >
                      Servico desejado
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="input-field"
                      aria-label="Selecione o servico"
                    >
                      <option value="">Selecione um servico...</option>
                      {SERVICES_LIST.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#374151] mb-1.5"
                    >
                      Descricao (opcional)
                    </label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      placeholder="Descreva brevemente a situacao: tipo de praga, tamanho do ambiente, urgencia..."
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="btn-primary w-full py-3.5 rounded-xl text-base mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
                    aria-disabled={formState === 'submitting'}
                  >
                    {formState === 'submitting' ? (
                      <>
                        <Loader2
                          className="w-5 h-5 animate-spin"
                          aria-hidden="true"
                        />
                        Enviando...
                      </>
                    ) : (
                      'Enviar solicitacao'
                    )}
                  </button>

                  <p className="text-xs text-[#9ca3af] text-center">
                    Seus dados nao serao compartilhados com terceiros.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
