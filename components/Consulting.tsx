import React from 'react';
import { BarChart3, Building2, Bot, ArrowRight, CheckCircle2 } from 'lucide-react';

const OFFERS = [
  {
    icon: BarChart3,
    title: 'BI para cooperativas e empresas multiunidade',
    audience: 'Cooperativas agroindustriais e empresas com várias unidades',
    pain: 'Dados de safra, vendas e operação dispersos; dashboards sem padrão e sem segurança por unidade.',
    delivery: [
      'Modelo em estrela com DAX profissional e inteligência temporal',
      'Segurança por unidade (RLS dinâmico): cada unidade vê só os próprios dados',
      'Publicação governada no Power BI Service ou Report Server on-premises',
      'Camada SQL confiável e capacitação da equipe sobre o modelo entregue',
    ],
    proof:
      'Treinamento Power BI avançado em cooperativa agroindustrial, com projeto de Recebimento de Safra em modelo estrela e RLS por unidade; trilhas avaliadas de Excel, Power BI e SQL em cooperativas.',
    entry: 'Porta de entrada: auditoria dos relatórios atuais',
  },
  {
    icon: Building2,
    title: 'Gestão financeira para construtoras e PMEs',
    audience: 'Construtoras, incorporadoras e PMEs sem ERP adequado',
    pain: 'Controles em planilhas frágeis, DRE montado na mão e cada área com a sua versão dos números.',
    delivery: [
      'Planilhas vinculadas por perfil: despesas, folha, financeiro e ISS',
      'DRE mensal e resumo trimestral automáticos, sem copiar e colar',
      'Aplicativo web de análise por períodos, com detalhe por obra e assistente de IA',
      'Permissões por perfil e por rubrica, manual e transferência para a equipe',
    ],
    proof:
      'Sistema entregue a uma construtora em 2026: gestão em planilhas vinculadas por perfil, DRE automática e aplicativo web publicado com acesso protegido e comparativos por período.',
    entry: 'Porta de entrada: diagnóstico do fechamento mensal',
  },
  {
    icon: Bot,
    title: 'Automação de rotinas + capacitação com IA',
    audience: 'Áreas financeiras e operacionais, trainees e estagiários',
    pain: 'Rotinas manuais em Excel consumindo horas da equipe e IA usada sem método.',
    delivery: [
      'Automação de rotinas em Excel, Power Query e VBA (fechamento, medições, dashboards)',
      'Migração de controles em planilha para banco relacional',
      'Trilhas de capacitação por nível, com IA aplicada e avaliação',
      'Equipe formada sobre a base entregue, sem depender de quem construiu',
    ],
    proof:
      'Trilhas completas e avaliadas de Excel (básico ao avançado com VBA), Excel com IA para engenharia e BD/SQL Server em cooperativas.',
    entry: 'Porta de entrada: treinamento Excel + IA para decisões',
  },
];

export const Consulting: React.FC = () => {
  return (
    <section id="consultoria" className="py-24 bg-slate-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-green-400 font-bold text-xs uppercase tracking-[0.3em] mb-3">
            Consultoria em dados, IA e automação
          </p>
          <h2 className="text-4xl font-bold text-white mb-4">
            Construímos o artefato. Sua equipe aprende a operar.
          </h2>
          <p className="text-lg text-slate-400">
            Dois pilares, um só parceiro: consultoria que entrega dashboards, automações e sistemas
            de gestão — e capacitação corporativa sobre o que foi entregue, com
            1.800+ profissionais capacitados.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {OFFERS.map((offer) => (
            <article
              key={offer.title}
              className="bg-slate-800 rounded-[2rem] border border-slate-700 p-8 flex flex-col shadow-xl hover:border-green-700 transition-colors"
            >
              <div className="w-14 h-14 bg-green-700/20 rounded-2xl flex items-center justify-center text-green-400 mb-6">
                <offer.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-white mb-2">{offer.title}</h3>
              <p className="text-green-400 text-sm font-bold mb-4">{offer.audience}</p>
              <p className="text-slate-400 leading-relaxed mb-6">{offer.pain}</p>
              <ul className="space-y-3 mb-6">
                {offer.delivery.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-slate-300 text-sm leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-400 italic leading-relaxed mb-6">{offer.proof}</p>
              <div className="mt-auto">
                <p className="text-sm font-bold text-white mb-4">{offer.entry}</p>
                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition-all"
                >
                  Falar com a Treinatech
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="text-center text-slate-400 mt-12">
          Prefere começar pela capacitação?{' '}
          <a href="#cursos" className="text-green-400 font-bold hover:text-green-300">
            Conheça os treinamentos de Excel, Power BI, SQL e Claude
          </a>{' '}
          — ou chame no{' '}
          <a
            href="https://wa.me/5541991832100"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400 font-bold hover:text-green-300"
          >
            WhatsApp 41 99183-2100
          </a>
          .
        </p>
      </div>
    </section>
  );
};
