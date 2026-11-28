import React, { useState, useEffect } from 'react';
import { SubatomicSection } from './sections/SubatomicSection';
import { AtomsSection } from './sections/AtomsSection';
import { MoleculesSection } from './sections/MoleculesSection';
import { OrganismsSection } from './sections/OrganismsSection';
import { TemplatesSection } from './sections/TemplatesSection';
import { PagesSection } from './sections/PagesSection';
import { Toast } from './components/Toast';
import { MenuIcon, CloseIcon } from './components/Icons';

type SectionKey = '01. Subatomic' | '02. Atoms' | '03. Molecules' | '04. Organisms' | '05. Templates' | '06. Pages';

const SECTIONS: { key: SectionKey; label: string; desc: string }[] = [
  { key: '01. Subatomic', label: '01. Subatomic', desc: 'Tokens, Palette & Typography' },
  { key: '02. Atoms', label: '02. Atoms', desc: 'Buttons, Inputs, Tags, Icons' },
  { key: '03. Molecules', label: '03. Molecules', desc: 'Forms, Search, Stats' },
  { key: '04. Organisms', label: '04. Organisms', desc: 'Navbar, Hero, Cards, Footer' },
  { key: '05. Templates', label: '05. Templates', desc: 'Desktop, Tablet & Mobile Wireframes' },
  { key: '06. Pages', label: '06. Pages', desc: 'Full Interactive Page Preview' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionKey>('01. Subatomic');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  // Toast state
  const [toastInfo, setToastInfo] = useState<{ message: string; sub?: string; visible: boolean }>({
    message: '',
    sub: '',
    visible: false
  });

  // Sync dark class on root html
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const showToast = (message: string, sub?: string) => {
    setToastInfo({ message, sub, visible: true });
  };

  const copyColor = (hex: string, name: string) => {
    navigator.clipboard.writeText(hex);
    showToast(`Color ${name} copiado`, `${hex} guardado en el portapapeles.`);
  };

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`${label} copiado`, `${text} en portapapeles.`);
  };

  return (
    <div className="min-h-screen bg-yartz-canvas-light dark:bg-yartz-canvas-dark text-yartz-main-30-1 dark:text-yartz-neutral-95 transition-colors duration-200 flex flex-col font-sans">
      {/* Top Header / Navigation Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-yartz-neutral-10/80 border-b border-yartz-neutral-90/80 dark:border-white/10 px-4 lg:px-8 py-3 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo & DS Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-yartz-accent-1 text-white flex items-center justify-center font-display font-bold text-xl shadow-sm emil-press">
              Y
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-lg text-yartz-main-30-1 dark:text-white tracking-tight">
                  YARTZ
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-yartz-accent-1/10 dark:bg-yartz-accent-3/20 text-yartz-accent-1 dark:text-yartz-accent-3 font-semibold uppercase tracking-wider">
                  Design System
                </span>
              </div>
              <div className="text-[11px] text-yartz-neutral-50 dark:text-yartz-neutral-70 hidden sm:block">
                Atomic Architecture & Rule 60-30-10
              </div>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center p-1 rounded-2xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90/60 dark:border-white/5">
            {SECTIONS.map((sec) => (
              <button
                key={sec.key}
                onClick={() => setActiveSection(sec.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 emil-press ${
                  activeSection === sec.key
                    ? 'bg-white dark:bg-yartz-neutral-10 text-yartz-accent-1 dark:text-yartz-accent-3 shadow-sm'
                    : 'text-yartz-neutral-50 dark:text-yartz-neutral-70 hover:text-yartz-main-30-1 dark:hover:text-white'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </nav>

          {/* Actions: Theme Toggle & Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDark(!isDark)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-yartz-neutral-95 dark:bg-yartz-neutral-20 hover:bg-yartz-neutral-90 dark:hover:bg-yartz-neutral-30 text-yartz-main-30-1 dark:text-white transition-all emil-press border border-yartz-neutral-90/60 dark:border-white/10"
              title="Cambiar Modo Claro / Oscuro"
            >
              {isDark ? '☀️ Claro' : '🌙 Oscuro'}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 flex items-center justify-center text-yartz-main-30-1 dark:text-white"
            >
              {mobileMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden pt-3 pb-2 border-t border-yartz-neutral-90/60 dark:border-white/10 mt-3 space-y-1">
            {SECTIONS.map((sec) => (
              <button
                key={sec.key}
                onClick={() => {
                  setActiveSection(sec.key);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                  activeSection === sec.key
                    ? 'bg-yartz-accent-1 text-white'
                    : 'text-yartz-main-30-1 dark:text-white hover:bg-yartz-neutral-95 dark:hover:bg-yartz-neutral-20'
                }`}
              >
                <span>{sec.label}</span>
                <span className="text-[10px] opacity-70 font-normal">{sec.desc}</span>
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        {activeSection === '01. Subatomic' && (
          <SubatomicSection onCopyColor={copyColor} isDark={isDark} />
        )}

        {activeSection === '02. Atoms' && (
          <AtomsSection onCopyText={copyText} />
        )}

        {activeSection === '03. Molecules' && (
          <MoleculesSection onNotify={showToast} />
        )}

        {activeSection === '04. Organisms' && (
          <OrganismsSection
            onNotify={showToast}
            isDark={isDark}
            onToggleTheme={() => setIsDark(!isDark)}
          />
        )}

        {activeSection === '05. Templates' && (
          <TemplatesSection />
        )}

        {activeSection === '06. Pages' && (
          <PagesSection
            onNotify={showToast}
            isDark={isDark}
            onToggleTheme={() => setIsDark(!isDark)}
          />
        )}
      </main>

      {/* Floating Bottom Quick Navigator */}
      <div className="sticky bottom-4 z-30 flex justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/90 dark:bg-yartz-neutral-10/90 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet backdrop-blur-md overflow-x-auto max-w-full">
          {SECTIONS.map((sec, idx) => (
            <button
              key={sec.key}
              onClick={() => setActiveSection(sec.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all emil-press ${
                activeSection === sec.key
                  ? 'bg-yartz-accent-1 text-white shadow-sm'
                  : 'text-yartz-neutral-50 dark:text-yartz-neutral-70 hover:text-yartz-main-30-1 dark:hover:text-white'
              }`}
            >
              0{idx + 1}
            </button>
          ))}
          <div className="h-4 w-px bg-yartz-neutral-90 dark:bg-white/10 mx-1" />
          <button
            onClick={() => setIsDark(!isDark)}
            className="px-2.5 py-1.5 rounded-xl text-xs font-medium text-yartz-main-30-1 dark:text-white hover:bg-yartz-neutral-95 dark:hover:bg-yartz-neutral-20 transition-all emil-press"
            title="Cambiar tema"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </div>

      {/* Global Toast Notification */}
      <Toast
        message={toastInfo.message}
        subMessage={toastInfo.sub}
        isVisible={toastInfo.visible}
        onClose={() => setToastInfo(prev => ({ ...prev, visible: false }))}
      />
    </div>
  );
}
