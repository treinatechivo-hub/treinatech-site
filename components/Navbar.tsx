import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { NAV_ITEMS } from '../constants';

interface NavbarProps {
  darkBg?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ darkBg = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Links para outra página, ou de volta para a home a partir de /treinacontas
    if (!href.startsWith('#')) return;
    if (window.location.pathname !== '/') {
      e.preventDefault();
      window.location.href = '/' + href;
      return;
    }
    e.preventDefault();
    if (href === '#blog' || href === '#alunos') {
      window.location.hash = href;
      window.scrollTo(0, 0);
      setIsOpen(false);
      return;
    }
    const currentHash = window.location.hash;
    if (
      currentHash === '#blog' ||
      currentHash === '#alunos' ||
      currentHash.startsWith('#artigo-') ||
      currentHash === '#demo'
    ) {
      const targetId = href.replace('#', '');
      window.location.hash = '';
      window.scrollTo(0, 0);
      const tryScroll = (attempts = 0) => {
        const el = document.getElementById(targetId);
        if (el) {
          window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
        } else if (attempts < 20) {
          setTimeout(() => tryScroll(attempts + 1), 50);
        }
      };
      setTimeout(tryScroll, 80);
      setIsOpen(false);
      return;
    }
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const linkColor = darkBg && !scrolled ? 'text-white hover:text-green-300' : 'text-slate-800 hover:text-green-700';

  const navBg = darkBg
    ? scrolled
      ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
      : 'bg-transparent py-5'
    : 'bg-white/95 backdrop-blur-md shadow-sm py-3';

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <a
              href="#inicio"
              onClick={(e) => handleLinkClick(e, '#inicio')}
              className="flex items-center transition-opacity hover:opacity-90"
            >
              <Logo
                className="h-10"
                textColor={darkBg && !scrolled ? 'text-white' : 'text-[#16a34a]'}
              />
            </a>

            {/* Desktop Nav */}
            <div className="hidden xl:flex items-center space-x-3 whitespace-nowrap">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`text-xs font-bold transition-colors uppercase ${linkColor}`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#alunos"
                onClick={(e) => handleLinkClick(e, '#alunos')}
                className={`px-4 py-3 rounded-full text-xs font-black transition-all border-2 uppercase tracking-wide ${
                  darkBg && !scrolled
                    ? 'border-white text-white hover:bg-white/10'
                    : 'border-slate-300 text-slate-700 hover:border-green-600 hover:text-green-700'
                }`}
              >
                Área do Aluno
              </a>
              <a
                href="#contato"
                onClick={(e) => handleLinkClick(e, '#contato')}
                className="bg-green-700 text-white px-4 py-3 rounded-full text-xs font-black hover:bg-green-800 transition-all shadow-lg hover:shadow-green-900/20 active:scale-95 uppercase tracking-wide"
              >
                Fale Conosco
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="xl:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-lg ${darkBg && !scrolled ? 'text-white bg-white/20' : 'text-slate-800 bg-slate-100'}`}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay — fora do <nav> para evitar z-index stacking context */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900 z-[99999] xl:hidden">
          <div className="flex flex-col items-center justify-center h-full space-y-6 px-6">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-4 text-white"
            >
              <X size={32} />
            </button>

            <Logo className="h-12 mb-2" textColor="text-white" />

            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="text-xl font-black text-white hover:text-green-400 uppercase tracking-tighter"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#alunos"
              onClick={(e) => handleLinkClick(e, '#alunos')}
              className="w-full border-2 border-white text-white text-center py-4 rounded-2xl text-base font-black uppercase tracking-widest hover:border-green-400 hover:text-green-400 transition-all"
            >
              Área do Aluno
            </a>
            <a
              href="#contato"
              onClick={(e) => handleLinkClick(e, '#contato')}
              className="w-full bg-green-700 text-white text-center py-4 rounded-2xl text-base font-black shadow-2xl uppercase tracking-widest hover:bg-green-800 transition-all"
            >
              Fale Conosco
            </a>
          </div>
        </div>
      )}
    </>
  );
};
