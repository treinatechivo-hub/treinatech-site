import React from 'react';
import {
  ArrowRight, CheckCircle2, FileUp, CalendarClock, LineChart, Smartphone,
  MessageCircleQuestion, Lock, Mail, Wallet, Users, History, GitCompare, HelpCircle, Download,
} from 'lucide-react';

const EMAIL = 'contato@treinatech.com.br';
const WA_URL =
  'https://wa.me/5541991832100?text=' +
  encodeURIComponent('Olá! Quero conhecer o TreinaContas.');
const MAIL_URL = `mailto:${EMAIL}?subject=${encodeURIComponent('Quero uma demonstração do TreinaContas')}`;

const APP_URL = 'https://contas.treinatech.com.br';
const INSTALL = [
  { title: 'Android', steps: ['Toque em “Entrar no TreinaContas”.', 'No cartão “TreinaContas na tela inicial”, toque em “Instalar”.', 'Confirme. Pronto, o ícone fica na tela inicial.'] },
  { title: 'iPhone', steps: ['Abra o link no Safari.', 'Toque em Compartilhar, o quadrado com a seta para cima.', 'Toque em “Adicionar à Tela de Início” e em “Adicionar”.'] },
];

const SUBJECT = encodeURIComponent('Quero uma demonstração do TreinaContas');
const MAIL_OPTIONS = [
  { label: 'Abrir no Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${SUBJECT}` },
  { label: 'Abrir no Outlook ou Hotmail', href: `https://outlook.live.com/mail/0/deeplink/compose?to=${EMAIL}&subject=${SUBJECT}` },
  { label: 'Abrir no programa de e-mail', href: MAIL_URL },
];

const MailButton: React.FC<{ solid?: string }> = ({ solid }) => {
  const [copied, setCopied] = React.useState(false);
  const item = 'block w-full text-left px-5 py-3 hover:bg-slate-100';
  return (
    <details className="relative">
      <summary className={`cursor-pointer list-none inline-flex w-full items-center justify-center gap-2 whitespace-nowrap px-8 py-4 font-bold rounded-2xl transition-all ${solid}`}>
        <Mail className="w-5 h-5" />
        Quero uma demonstração
      </summary>
      <div className="absolute left-0 top-full mt-2 z-20 w-72 max-w-[85vw] rounded-2xl bg-white text-slate-900 shadow-2xl overflow-hidden">
        {MAIL_OPTIONS.map((o) => (
          <a key={o.label} href={o.href} target={o.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={item}>
            {o.label}
          </a>
        ))}
        <button
          type="button"
          className={`${item} border-t border-slate-200`}
          onClick={() => navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true))}
        >
          {copied ? 'Endereço copiado' : 'Copiar o endereço'}
          <span className="block text-sm text-slate-500">{EMAIL}</span>
        </button>
      </div>
    </details>
  );
};

const PROBLEMS = [
  'Dinheiro da empresa misturado com o pessoal, sem saber o que é de quem.',
  'Extrato do banco parado, sem classificação, e o contador cobrando.',
  'Mês que fecha no escuro: sem saber para onde foi o dinheiro.',
];

const STEPS = [
  { title: 'Importe o extrato', text: 'Envie o extrato da conta ou a fatura do cartão (OFX ou CSV). Reimportar o mesmo arquivo é seguro: o sistema marca os repetidos.' },
  { title: 'Classifique com ajuda', text: 'O sistema sugere o grupo, mostra só os principais no começo e avisa se algo ficar fora do Painel.' },
  { title: 'Acompanhe no Painel', text: 'Receitas, despesas, resultado, para onde foi o dinheiro, DRE e comparação com o mês anterior.' },
];

const RESOURCES = [
  { icon: Wallet, title: 'Duas carteiras separadas', text: 'Empresa e Pessoal na mesma conta, sem misturar. Cada pessoa vê só o que você liberar.' },
  { icon: Users, title: 'Contador fora da sua vida pessoal', text: 'Por padrão, ele consulta só a carteira Empresa. A Pessoal só aparece se você liberar.' },
  { icon: Download, title: 'Exportação para o contador', text: 'O mês em Excel, CSV ou PDF, com os lançamentos e o resumo por grupo.' },
  { icon: MessageCircleQuestion, title: 'IA dentro do sistema', text: 'Pergunte “em que gastei mais este mês?”. Para o dono e o administrador, com limite de perguntas por dia.' },
  { icon: Lock, title: 'Mês fechado com foto', text: 'Os totais ficam guardados e ninguém altera o mês. Só o dono reabre, informando o motivo.' },
  { icon: History, title: 'Histórico completo', text: 'Quem fez, quando, antes e depois. Ninguém edita nem apaga os registros.' },
  { icon: CalendarClock, title: 'Recorrentes e metas', text: 'Contas fixas com aviso de vencimento, limite por grupo e fluxo de caixa projetado.' },
  { icon: HelpCircle, title: 'Ajuda que ensina', text: 'Perguntas frequentes com busca, “o que cada caixa pede” e explicação menu por menu.' },
  { icon: Smartphone, title: 'No celular', text: 'Instale como aplicativo. Dá para lançar um gasto mesmo sem internet.' },
];

const SHOWCASE = [
  { icon: FileUp, title: 'Importar', text: 'Você confere tudo antes de gravar.', image: 'importar.webp', width: 1300, height: 1092, alt: 'Prévia da importação de um extrato, com o grupo sugerido para cada linha' },
  { icon: LineChart, title: 'DRE gerencial', text: 'Receita, impostos, custos, despesas e resultado, no mês e no ano.', image: 'dre.webp', width: 1300, height: 844, alt: 'DRE gerencial com receita, impostos, custos, despesas e resultado' },
  { icon: GitCompare, title: 'Comparativo', text: 'Veja quais gastos mais mudaram de um mês para o outro.', image: 'comparativo.webp', width: 1300, height: 1059, alt: 'Comparativo mês a mês, por grupo' },
  { icon: Lock, title: 'Fechar mês', text: 'Conferiu, fechou. A foto dos totais fica guardada.', image: 'fechar.webp', width: 1300, height: 433, alt: 'Mês fechado, com a conferência e a foto dos totais' },
  { icon: History, title: 'Histórico', text: 'Cada mudança fica registrada com o nome de quem fez.', image: 'historico.webp', width: 1300, height: 771, alt: 'Histórico com quem fez cada mudança e quando' },
  { icon: CalendarClock, title: 'Recorrentes', text: 'Saiba o que vence antes de vencer. Pagou? É só marcar.', image: 'recorrentes.webp', width: 1300, height: 667, alt: 'Lista de próximos vencimentos com o botão Paguei' },
  { icon: Wallet, title: 'Fluxo de caixa', text: 'Os próximos 3 meses, com a data em que o saldo pode ficar negativo.', image: 'fluxo.webp', width: 1300, height: 879, alt: 'Fluxo de caixa com o saldo previsto e um aviso de saldo negativo' },
  { icon: HelpCircle, title: 'Ajuda', text: 'Digite a dúvida e veja a resposta, com o atalho para a tela certa.', image: 'ajuda.webp', width: 1300, height: 675, alt: 'Perguntas frequentes com busca' },
];

const FAQ = [
  {
    q: 'O TreinaContas se conecta ao meu banco?',
    a: 'Não. Você baixa o extrato ou a fatura no site do banco e envia o arquivo. O sistema nunca pede a senha do banco.',
  },
  {
    q: 'Ele substitui o meu contador?',
    a: 'Não. A DRE é gerencial, para você decidir no dia a dia. O contador pode entrar para consultar a carteira Empresa.',
  },
  {
    q: 'O assistente de IA vê os meus lançamentos?',
    a: 'Não. Ele recebe a sua pergunta e os totais por grupo, sem os lançamentos. Como toda IA pode errar, confira os números no Painel.',
  },
  {
    q: 'Quantas pessoas podem usar a mesma conta?',
    a: 'A conta vem com 2 e-mails, contando o seu, e mais 1 para o contador. Dá para incluir e-mails extras, até 8 pessoas no total. Consulte o valor.',
  },
  {
    q: 'Como eu começo a usar?',
    a: 'No momento o acesso é só para convidados, em um período de testes com ajustes de 30 dias. Fale com a Treinatech e conte como você controla suas contas hoje.',
  },
];

const Frame: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`rounded-2xl overflow-hidden border border-slate-700 bg-[#f4f6f5] shadow-2xl ${className}`}>
    {children}
  </div>
);

const ContactButtons: React.FC<{ light?: boolean }> = ({ light = false }) => (
  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
    <MailButton solid={light ? 'bg-white text-green-800 hover:bg-slate-50' : 'bg-green-700 text-white hover:bg-green-800'} />
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-8 py-4 font-bold rounded-2xl border-2 border-white/40 text-white hover:border-white transition-all active:scale-95"
    >
      Falar no WhatsApp
      <ArrowRight className="w-5 h-5" />
    </a>
  </div>
);

export const TreinaContas: React.FC = () => (
  <main className="text-white">
    {/* Abertura */}
    <section className="pt-32 pb-20 lg:pt-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-6">
            <img src="/treinacontas/icone.png" width={48} height={48} alt="" className="w-12 h-12" />
            <span className="text-2xl font-extrabold">TreinaContas</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-6">
            Seus ganhos e gastos sob controle, sem misturar empresa e vida pessoal
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed mb-8">
            O sistema da Treinatech para o gestor que tem dificuldade de acompanhar os detalhes do dinheiro:
            importe o extrato, classifique com ajuda e veja receitas, despesas e resultado num painel claro,
            com DRE, comparativo mês a mês e IA dentro do sistema.
          </p>
          <ContactButtons />
          <p className="mt-5 text-slate-400">
            Já foi convidado?{' '}
            <a href="#acesso" className="text-green-400 font-bold hover:underline">Acesse e instale no celular</a>
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="relative pb-10 pr-6 sm:pr-12">
          <Frame>
            <img
              src="/treinacontas/painel.webp"
              width={1500}
              height={1028}
              alt="Painel do TreinaContas com receitas, despesas, resultado e gráfico de 12 meses"
              className="w-full h-auto block"
            />
          </Frame>
          <div className="absolute bottom-0 right-0 w-[24%] rounded-2xl overflow-hidden border-4 border-slate-950 shadow-2xl">
            <img
              src="/treinacontas/celular.webp"
              width={600}
              height={1262}
              alt="O mesmo painel aberto no celular"
              className="w-full h-auto block"
            />
          </div>
          </div>
          <p className="mt-4 text-sm text-slate-400">Telas reais do sistema, com dados fictícios.</p>
        </div>
      </div>
    </section>

    {/* Problema */}
    <section className="pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">O problema que ele resolve</h2>
        <ul className="grid md:grid-cols-3 gap-6">
          {PROBLEMS.map((p) => (
            <li key={p} className="rounded-[2rem] bg-slate-800 border border-slate-700 p-8 text-lg text-slate-200 leading-relaxed">{p}</li>
          ))}
        </ul>
      </div>
    </section>

    {/* Como funciona */}
    <section id="como-funciona" className="pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Como funciona em 3 passos</h2>
        <ol className="grid md:grid-cols-3 gap-10">
          {STEPS.map((p, i) => (
            <li key={p.title}>
              <span className="w-12 h-12 rounded-2xl bg-green-700 flex items-center justify-center text-xl font-extrabold mb-4">{i + 1}</span>
              <h3 className="text-xl font-extrabold mb-2">{p.title}</h3>
              <p className="text-slate-400 leading-relaxed">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* Duas carteiras */}
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Duas carteiras, um só lugar</h2>
        <p className="text-lg text-slate-400 max-w-2xl mb-12">
          Pense em duas gavetas da mesma mesa. Cada gasto vai para a gaveta certa, e você abre a que precisar.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-[2rem] bg-green-800 p-8 md:p-10">
            <h3 className="text-2xl font-extrabold mb-3">Empresa</h3>
            <p className="text-green-50 leading-relaxed">
              Vendas, impostos, fornecedores e despesas, com DRE gerencial e fechamento do mês.
              Você decide quem da equipe entra e o que cada um pode fazer.
            </p>
          </div>
          <div className="rounded-[2rem] bg-slate-800 border border-slate-700 p-8 md:p-10">
            <h3 className="text-2xl font-extrabold mb-3">Pessoal</h3>
            <p className="text-slate-300 leading-relaxed">
              Casa, mercado, cartão e assinaturas. O contador só vê esta carteira se você liberar.
            </p>
          </div>
        </div>
        <p className="mt-8 text-lg text-slate-300 max-w-3xl">
          Quer ver tudo junto? Na visão Todas, a retirada marcada como transferência não conta duas vezes como receita.
        </p>
      </div>
    </section>

    {/* Recursos */}
    <section id="recursos" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">Recursos</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {RESOURCES.map((r) => (
            <div key={r.title}>
              <r.icon className="w-8 h-8 text-green-400 mb-4" />
              <h3 className="text-xl font-extrabold mb-2">{r.title}</h3>
              <p className="text-slate-400 leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Telas */}
    <section id="telas" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Veja por dentro</h2>
        <p className="text-lg text-slate-400 mb-12">Telas reais do sistema, com dados fictícios.</p>
        <div className="space-y-20">
          {SHOWCASE.map((s, i) => (
            <article key={s.title} className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className={`lg:col-span-4 ${i % 2 ? 'lg:order-2' : ''}`}>
                <div className="w-14 h-14 bg-green-700/20 rounded-2xl flex items-center justify-center text-green-400 mb-5">
                  <s.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                <p className="text-lg text-slate-400 leading-relaxed">{s.text}</p>
              </div>
              <Frame className={`lg:col-span-8 ${i % 2 ? 'lg:order-1' : ''}`}>
                <img src={`/treinacontas/${s.image}`} width={s.width} height={s.height} alt={s.alt} loading="lazy" className="w-full h-auto block" />
              </Frame>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* IA */}
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="w-14 h-14 bg-green-700/20 rounded-2xl flex items-center justify-center text-green-400 mb-6">
            <MessageCircleQuestion className="w-7 h-7" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pergunte em português</h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            “Em que gastei mais este mês?” “Como importo o extrato?” O assistente de IA responde
            com os totais da carteira que você escolher e com o passo a passo do sistema.
            É para o dono e o administrador da conta, com limite de perguntas por dia.
          </p>
        </div>
        <Frame className="max-w-lg w-full lg:justify-self-end">
          <img
            src="/treinacontas/duvidas.webp"
            width={765}
            height={763}
            alt="Conversa com o assistente sobre os gastos do mês"
            loading="lazy"
            className="w-full h-auto block"
          />
        </Frame>
      </div>
    </section>

    {/* Para quem é */}
    <section className="pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Para quem é</h2>
        <p className="text-xl text-slate-300 leading-relaxed">
          Donos e gestores de MEI, micro e pequenas empresas que querem enxergar ganhos e gastos com clareza,
          separar empresa e pessoal e entregar ao contador um mês fechado e exportado, sem planilha confusa.
        </p>
      </div>
    </section>

    {/* O que está incluído */}
    <section id="o-que-inclui" className="pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">O que vem na sua conta</h2>
        <p className="text-lg text-slate-400 mb-10">Cada pessoa entra com o próprio e-mail.</p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-[2rem] bg-slate-800 border border-green-700 p-8">
            <h3 className="text-xl font-extrabold mb-5">Já incluído na mensalidade</h3>
            <ul className="space-y-3">
              {['2 e-mails, contando o seu', '1 acesso grátis para o contador, só para consulta', 'Lançamentos do ano atual e dos 2 anteriores'].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-slate-800 border border-slate-700 p-8">
            <h3 className="text-xl font-extrabold mb-5">Precisa de mais gente?</h3>
            <p className="text-2xl font-extrabold text-green-400 mb-4">E-mails extras</p>
            <p className="text-slate-300 leading-relaxed mb-4">
              É como na academia: cada pessoa tem a própria matrícula, em vez de emprestar a carteirinha.
            </p>
            <ul className="space-y-3 mb-5">
              {['Sem dividir senha', 'O Histórico mostra quem fez o quê e quando', 'Você escolhe o que cada um acessa e remove quando quiser'].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-slate-400">Até 8 pessoas na conta, contando o contador.</p>
          </div>
        </div>
        <div className="rounded-[2rem] bg-slate-800 border border-slate-700 p-8 mt-6">
          <h3 className="text-xl font-extrabold mb-5">Outros extras opcionais</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="font-bold mb-2">Mais anos de lançamentos</p>
              <p className="text-slate-400">Veja até 5 anos anteriores ao atual, em vez de 2.</p>
            </div>
            <div>
              <p className="font-bold mb-2">Relatório avançado</p>
              <p className="text-slate-400">Resultado, gastos e o caixa dos próximos 90 dias com simulador, em um só relatório.</p>
            </div>
          </div>
        </div>
        <p className="text-slate-400 mt-6">
          Valor da mensalidade e dos extras:{' '}
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="text-green-400 font-bold hover:underline">
            consulte
          </a>
          .
        </p>
      </div>
    </section>

    {/* Acesso e instalação */}
    <section id="acesso" className="pb-24 scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Acesse no computador e no celular</h2>
        <p className="text-lg text-slate-300 mb-6 max-w-3xl">
          No momento o acesso é só para convidados, em um período de testes com ajustes de 30 dias.
        </p>
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 font-bold rounded-2xl bg-green-700 hover:bg-green-800 transition-all"
        >
          Entrar no TreinaContas
          <ArrowRight className="w-5 h-5" />
        </a>
        <p className="mt-3 text-slate-400">contas.treinatech.com.br</p>
        <p className="mt-10 mb-6 text-slate-400 max-w-3xl">
          Para ter o app no celular não precisa de loja. É como criar um atalho: ao abrir o sistema no celular, ele mesmo oferece a instalação.
        </p>
        <img
          src="/treinacontas/instalar.webp"
          width={1035}
          height={381}
          alt="Cartão TreinaContas na tela inicial, com o botão Instalar"
          loading="lazy"
          className="w-full max-w-md h-auto mb-8 rounded-2xl"
        />
        <div className="grid md:grid-cols-2 gap-6">
          {INSTALL.map((p) => (
            <div key={p.title} className="rounded-[2rem] bg-slate-800 border border-slate-700 p-8">
              <h3 className="text-xl font-extrabold mb-4">{p.title}</h3>
              <ol className="list-decimal pl-5 space-y-3 text-slate-200">
                {p.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
          ))}
        </div>
        <p className="mt-6 text-slate-400">
          O cartão não apareceu? No Android, toque nos três riscos ou pontinhos do navegador e em “Instalar app” ou “Adicionar à tela inicial”.
        </p>
      </div>
    </section>

    {/* Perguntas */}
    <section className="pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-8">Perguntas comuns</h2>
        <div className="divide-y divide-slate-700 border-y border-slate-700">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="cursor-pointer font-bold text-lg flex justify-between gap-4 list-none">
                {f.q}
                <span aria-hidden="true" className="text-green-400 text-2xl leading-none group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-slate-400 leading-relaxed mt-3 pr-8">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    {/* Contato */}
    <section className="pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-green-700 rounded-[2rem] p-8 md:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Veja o TreinaContas funcionando</h2>
            <p className="text-green-50 text-lg">
              Com dados de demonstração. Escreva para <a href={MAIL_URL} className="font-bold underline whitespace-nowrap">{EMAIL}</a> e
              peça uma demonstração. Resposta em até 2 dias úteis.
            </p>
          </div>
          <ContactButtons light />
        </div>
      </div>
    </section>
  </main>
);
