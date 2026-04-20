import { useScrollReveal } from '../../hooks/useScrollReveal';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '../ui/Accordion';
import { GARANTIA_DIAS } from '../../lib/constants';

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'O servico e seguro para criancas e animais de estimacao?',
    answer:
      'Sim. Utilizamos produtos registrados na Anvisa com formula de baixa toxicidade para mamiferos. Pedimos que criancas e animais fiquem fora do ambiente por 2 a 4 horas apos a aplicacao, conforme orientacao do tecnico responsavel. Apos esse periodo, o ambiente e totalmente seguro.',
  },
  {
    id: 'faq-2',
    question: 'Preciso sair de casa durante o servico?',
    answer:
      'Para a maioria dos servicos de dedetizacao interna, recomendamos que os moradores saiam durante a aplicacao e retornem apos 2 a 4 horas com o ambiente arejado. Para tratamentos externos ou preventivos, nao e necessario ausentar-se. O tecnico orientara conforme o caso especifico.',
  },
  {
    id: 'faq-3',
    question: 'Quanto tempo dura o efeito do tratamento?',
    answer:
      `O efeito residual varia de acordo com o tipo de praga e o produto utilizado. Em geral, os tratamentos duram entre 3 e 6 meses. Todos os nossos servicos incluem garantia de ${GARANTIA_DIAS} dias: se as pragas retornarem nesse periodo, fazemos nova aplicacao gratuitamente.`,
  },
  {
    id: 'faq-4',
    question: 'Qual o prazo de garantia dos servicos?',
    answer:
      `Todos os servicos possuem garantia de ${GARANTIA_DIAS} dias a partir da data de aplicacao. Caso as pragas retornem dentro desse prazo, nossa equipe retorna para nova aplicacao sem nenhum custo adicional. A garantia e documentada no laudo tecnico.`,
  },
  {
    id: 'faq-5',
    question: 'Atendem emergencias? Como solicitar?',
    answer:
      'Sim, temos atendimento de emergencia 24 horas por dia, 7 dias por semana. Para situacoes urgentes como infestacao de escorpioes, ratos ou situacoes de risco a saude, entre em contato via WhatsApp ou ligue diretamente. Nossa central priorizara seu atendimento.',
  },
  {
    id: 'faq-6',
    question: 'A empresa emite nota fiscal e laudo tecnico?',
    answer:
      'Sim. Emitimos nota fiscal para todos os servicos e laudo tecnico assinado pelo responsavel. O laudo inclui: descricao do servico, produtos utilizados, concentracao, data de aplicacao e prazo de garantia. Documentos essenciais para auditorias, renovacao de alvara e vigilancia sanitaria.',
  },
  {
    id: 'faq-7',
    question: 'Os produtos utilizados sao registrados?',
    answer:
      'Sim, todos os produtos que utilizamos possuem registro ativo na Anvisa (Agencia Nacional de Vigilancia Sanitaria) e sao utilizados nas doses e formas de aplicacao aprovadas. Nao utilizamos produtos de procedencia duvidosa ou importados sem registro.',
  },
  {
    id: 'faq-8',
    question: 'Como funciona o orcamento e qual e o prazo?',
    answer:
      'O orcamento e gratuito e enviado em ate 2 horas apos o contato inicial, via WhatsApp ou e-mail. Para casos complexos ou espacos grandes, podemos agendar uma vistoria presencial sem compromisso. Nao ha nenhuma taxa para emissao do orcamento.',
  },
];

export function Faq() {
  const ref = useScrollReveal<HTMLElement>({ y: 20, stagger: 0 });

  return (
    <section
      id="faq"
      ref={ref}
      aria-labelledby="faq-title"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-white"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="section-label justify-center mb-3">FAQ</p>
          <h2 id="faq-title" className="section-h2 mb-4">
            Perguntas frequentes
          </h2>
          <p className="subhead">
            Tire suas duvidas sobre nossos servicos, produtos e processo de atendimento.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {FAQ_ITEMS.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
