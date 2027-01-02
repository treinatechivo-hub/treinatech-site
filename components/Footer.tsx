
import React, { useState } from 'react';
import { Logo } from './Logo';
import { Instagram, Linkedin, Facebook, Twitter } from 'lucide-react';
import { LegalModal } from './LegalModal';

const goToSection = (hash: string) => {
  // Fora da home (ex.: /treinacontas), volta para ela já na seção
  if (window.location.pathname !== '/') {
    window.location.href = '/' + hash;
    return;
  }
  // Se já está na home, só rola para a seção
  if (window.location.hash === '' || !['#blog', '#alunos', '#demo'].some(p => window.location.hash.startsWith(p))) {
    window.location.hash = hash;
  } else {
    // Se está em outra página (blog, alunos, etc.), navega para home + seção
    window.location.href = '/' + hash;
  }
};

export const Footer: React.FC = () => {
  const [legalModal, setLegalModal] = useState<'termos' | 'privacidade' | null>(null);

  return (
    <>
    <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <Logo textColor="text-white" className="h-12 mb-8" />
            <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
              Treinamento e consultoria em dados, BI, IA e automação — a consultoria constrói, o treinamento forma sua equipe para criar e decidir com dados.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://linkedin.com/in/iamarante" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://www.facebook.com/treinatechTI/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><button onClick={() => goToSection('#inicio')} className="text-slate-400 hover:text-green-500 transition-colors">Início</button></li>
              <li><button onClick={() => goToSection('#consultoria')} className="text-slate-400 hover:text-green-500 transition-colors">Consultoria</button></li>
              <li><button onClick={() => goToSection('#cursos')} className="text-slate-400 hover:text-green-500 transition-colors">Treinamentos</button></li>
              <li><a href="/treinacontas" className="text-slate-400 hover:text-green-500 transition-colors">TreinaContas</a></li>
              <li><button onClick={() => goToSection('#sobre')} className="text-slate-400 hover:text-green-500 transition-colors">Sobre Nós</button></li>
              <li><button onClick={() => goToSection('#contato')} className="text-slate-400 hover:text-green-500 transition-colors">Contato</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Consultoria e Treinamentos</h4>
            <ul className="space-y-4">
              <li><a href="/#consultoria" className="text-slate-400 hover:text-green-500 transition-colors">BI para cooperativas</a></li>
              <li><a href="/#consultoria" className="text-slate-400 hover:text-green-500 transition-colors">Gestão financeira (DRE + app)</a></li>
              <li><a href="/#consultoria" className="text-slate-400 hover:text-green-500 transition-colors">Automação de rotinas + IA</a></li>
              <li><a href="/#cursos" className="text-slate-400 hover:text-green-500 transition-colors">Excel (todos os níveis)</a></li>
              <li><a href="/#cursos" className="text-slate-400 hover:text-green-500 transition-colors">Power BI – Módulos 1 e 2</a></li>
              <li><a href="/#cursos" className="text-slate-400 hover:text-green-500 transition-colors">SQL para Dados</a></li>
              <li><a href="/#cursos" className="text-slate-400 hover:text-green-500 transition-colors font-semibold">→ Ver todos os treinamentos</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-slate-900 flex flex-col md:row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Treinatech Soluções em Tecnologia Ltda. Todos os direitos reservados.
          </p>
          <div className="flex gap-8 text-sm text-slate-500">
            <button onClick={() => setLegalModal('termos')} className="hover:text-white transition-colors">Termos de Uso</button>
            <button onClick={() => setLegalModal('privacidade')} className="hover:text-white transition-colors">Privacidade</button>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};
