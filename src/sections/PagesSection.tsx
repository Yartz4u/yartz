import React, { useState } from 'react';
import {
  ArrowForwardIcon,
  CheckIcon,
  CloseIcon,
  DownloadDoneIcon,
  HomeIcon,
  DashboardIcon,
  CommentIcon,
  SearchIcon,
  PersonIcon
} from '../components/Icons';

interface PagesProps {
  onNotify: (msg: string, sub?: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const PagesSection: React.FC<PagesProps> = ({ onNotify, isDark, onToggleTheme }) => {
  // Page version state: V1 (Notary Services) vs V2 (Dashboards & Insights)
  const [version, setVersion] = useState<'v1' | 'v2'>('v2');

  // V1 States
  const [step, setStep] = useState(1);
  const [name, setName] = useState('Mariana Rodríguez');
  const [selectedTime, setSelectedTime] = useState('14:30');

  // V2 States (Figma Desktop - 3, 4, 5)
  const [activeDockTab, setActiveDockTab] = useState<'home' | 'dashboard' | 'comments' | 'search' | 'profile'>('home');
  const [activeStation, setActiveStation] = useState<'Station-1' | 'Station2' | 'Station-3'>('Station-1');

  return (
    <div className="space-y-12">
      {/* Section Header with Version Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-yartz-accent-1/10 text-yartz-accent-1 dark:bg-yartz-accent-3/20 dark:text-yartz-accent-3 w-fit">
            06 · Page Level Preview
          </div>
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-yartz-main-30-1 dark:text-white tracking-tight">
            {version === 'v2' ? 'V2 · Dashboards & Insights Platform' : 'V1 · Notary Services & Legal Tech'}
          </h2>
          <p className="text-sm text-yartz-neutral-50 dark:text-yartz-neutral-80 max-w-2xl leading-relaxed">
            {version === 'v2'
              ? 'Especificación de Figma Desktop - 3, 4 y 5: Plataforma editorial de analítica con Dock Flotante interactivo, barra lateral docking (96px) y navegación por estaciones.'
              : 'Especificación de Figma Desktop - 1 y 2: Servicio Notarial para cambio de nombre legal con agendador virtual en 3 pasos.'}
          </p>
        </div>

        {/* V1 / V2 Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sm shrink-0">
          <button
            onClick={() => {
              setVersion('v1');
              onNotify('Modo V1 Activado', 'Servicio Notarial & Trámite Legal');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all emil-press ${
              version === 'v1'
                ? 'bg-yartz-accent-1 text-white shadow-sm'
                : 'text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white'
            }`}
          >
            V1 · Notary Tech
          </button>
          <button
            onClick={() => {
              setVersion('v2');
              onNotify('Modo V2 Activado', 'Dashboards, Dock Flotante & Navigation');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all emil-press ${
              version === 'v2'
                ? 'bg-yartz-accent-1 text-white shadow-sm'
                : 'text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white'
            }`}
          >
            V2 · Dashboards Platform
          </button>
        </div>
      </div>

      {/* Embedded Live Page Presentation Frame */}
      <div className="rounded-sheet-lg bg-yartz-canvas-light dark:bg-yartz-canvas-dark border border-yartz-neutral-90/80 dark:border-white/10 shadow-2xl overflow-hidden transition-colors duration-300">
        {/* Mock Browser Topbar */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-yartz-neutral-90/50 dark:bg-yartz-neutral-10 border-b border-yartz-neutral-90/80 dark:border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-4 font-mono text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              {version === 'v2' ? 'https://yartz.design/platform/v2/dashboards' : 'https://yartz.design/preview/legal-notary'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleTheme}
              className="px-3 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-yartz-neutral-20 text-yartz-main-30-1 dark:text-white shadow-sm emil-press"
            >
              {isDark ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* V2: INSIGHTS & DASHBOARDS PLATFORM (Desktop - 3, 4, 5)     */}
        {/* ========================================================= */}
        {version === 'v2' && (
          <div className="relative min-h-[820px] p-6 lg:p-10 flex flex-col justify-between gap-10">
            {/* Top Navigation Bar with Breadcrumbs (Header-Desktop 310:3577) */}
            <header className="flex items-center justify-between px-6 py-4 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-yartz-accent-1 text-white flex items-center justify-center font-display font-bold text-lg shadow-sm">
                    Y
                  </div>
                  <span className="font-display font-bold text-base text-yartz-main-30-1 dark:text-white tracking-tight">
                    YARTZ Analytics
                  </span>
                </div>

                {/* Breadcrumb Navigation: Station-1 > Station2 > Station-3 */}
                <div className="hidden md:flex items-center gap-2 text-xs font-medium text-yartz-neutral-50 dark:text-yartz-neutral-70 pl-4 border-l border-yartz-neutral-90/80 dark:border-white/10">
                  {(['Station-1', 'Station2', 'Station-3'] as const).map((st, i) => (
                    <React.Fragment key={st}>
                      {i > 0 && <span className="opacity-40">›</span>}
                      <button
                        onClick={() => {
                          setActiveStation(st);
                          onNotify(`Estación Cambiada`, `Navegando a ${st}`);
                        }}
                        className={`hover:text-yartz-main-30-1 dark:hover:text-white transition-colors ${
                          activeStation === st ? 'text-yartz-accent-1 dark:text-yartz-accent-3 font-bold' : ''
                        }`}
                      >
                        {st}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Profile & Action Button */}
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-xs font-bold bg-yartz-success/15 text-yartz-success">
                  ● Sistema Operativo
                </span>
                <button
                  onClick={() => onNotify('Configuración', 'Perfil de Administrador')}
                  className="w-10 h-10 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 flex items-center justify-center text-yartz-main-30-1 dark:text-white hover:bg-yartz-neutral-90 emil-press"
                  title="Perfil"
                >
                  <PersonIcon size={18} />
                </button>
              </div>
            </header>

            {/* Main Stage Grid with Right/Lateral Dock (Frame 404 / 96px Menu) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Center & Left Content (10 Columns) */}
              <div className="lg:col-span-11 space-y-8">
                {/* Hero Editorial Card */}
                <div className="p-8 lg:p-12 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet text-center max-w-4xl mx-auto space-y-6">
                  {/* Label Secondary Figma Pill */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90/80 dark:border-white/10 text-yartz-neutral-30 dark:text-yartz-neutral-90 shadow-pill mx-auto">
                    <span>Label Secondary · Product Insights</span>
                  </div>

                  {/* Heading 1 (48px Figma) */}
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold text-yartz-main-30-1 dark:text-white tracking-tight leading-[1.12]">
                    Get powerful insights with Dashboards
                  </h1>

                  {/* Paragraph 1 (28px Figma) */}
                  <p className="text-lg sm:text-xl text-yartz-neutral-50 dark:text-yartz-neutral-70 max-w-2xl mx-auto font-normal leading-relaxed">
                    Create fully customizable Dashboards to prioritize your work, improve project performance, manage sprints and teams, and so much more.
                  </p>

                  {/* Dual Action Buttons (Primary 24px B1 + Secondary) */}
                  <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                    <button
                      onClick={() => onNotify('Dashboard Desplegado', 'Inicializando métricas en tiempo real.')}
                      className="h-14 px-8 rounded-3xl bg-yartz-accent-1 hover:bg-yartz-accent-2 text-white font-sans font-bold text-base flex items-center gap-3 transition-all emil-press shadow-md"
                    >
                      <CheckIcon size={18} />
                      <span>Start Building Now</span>
                      <ArrowForwardIcon size={18} />
                    </button>
                    <button
                      onClick={() => onNotify('Documentación V2', 'Abriendo guía de configuración.')}
                      className="h-14 px-6 rounded-2xl bg-white dark:bg-yartz-neutral-20 hover:bg-yartz-neutral-95 border border-yartz-neutral-90 dark:border-white/10 text-yartz-main-30-1 dark:text-white font-sans font-semibold text-sm transition-all emil-press"
                    >
                      Learn more
                    </button>
                  </div>

                  {/* Social Proof (25,000+ reviews from) */}
                  <div className="pt-4 flex items-center justify-center gap-3 text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
                    <span className="font-semibold text-yartz-main-30-1 dark:text-white">25,000+ reviews from</span>
                    <span className="font-bold text-yartz-accent-1 dark:text-yartz-accent-3">Trustpilot ★★★★★</span>
                    <span>·</span>
                    <span className="font-semibold text-yartz-main-30-1 dark:text-white">G2 High Performer</span>
                  </div>
                </div>

                {/* Live Interactive Analytics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                  <div className="p-6 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-yartz-neutral-50">Sprint Velocity</span>
                      <span className="text-xs font-bold text-yartz-success bg-yartz-success/15 px-2 py-0.5 rounded-full">+34%</span>
                    </div>
                    <div className="text-3xl font-display font-bold text-yartz-main-30-1 dark:text-white">
                      84 pts
                    </div>
                    <div className="w-full h-2 rounded-full bg-yartz-neutral-95 dark:bg-yartz-neutral-20 overflow-hidden">
                      <div className="h-full bg-yartz-accent-1 rounded-full w-[84%]" />
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-yartz-neutral-50">Project Health</span>
                      <span className="text-xs font-bold text-yartz-accent-1 dark:text-yartz-accent-3 bg-yartz-accent-1/15 px-2 py-0.5 rounded-full">Optimo</span>
                    </div>
                    <div className="text-3xl font-display font-bold text-yartz-main-30-1 dark:text-white">
                      98.2%
                    </div>
                    <div className="w-full h-2 rounded-full bg-yartz-neutral-95 dark:bg-yartz-neutral-20 overflow-hidden">
                      <div className="h-full bg-yartz-accent-3 rounded-full w-[98%]" />
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-yartz-neutral-50">Active Dashboards</span>
                      <span className="text-xs font-bold text-yartz-info bg-yartz-info/15 px-2 py-0.5 rounded-full">Live</span>
                    </div>
                    <div className="text-3xl font-display font-bold text-yartz-main-30-1 dark:text-white">
                      12 Equipos
                    </div>
                    <div className="w-full h-2 rounded-full bg-yartz-neutral-95 dark:bg-yartz-neutral-20 overflow-hidden">
                      <div className="h-full bg-yartz-info rounded-full w-[70%]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Vertical Sidebar (Frame 404 / 96px Menu de Figma) */}
              <div className="hidden lg:flex flex-col items-center justify-between p-3 w-20 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet min-h-[460px]">
                <div className="flex flex-col items-center gap-4 w-full">
                  <div className="w-12 h-12 rounded-xl bg-yartz-accent-1 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                    Y
                  </div>
                  <div className="h-px w-8 bg-yartz-neutral-90/80 dark:border-white/10" />
                  <button
                    onClick={() => onNotify('Menú Lateral', 'Navegación Rápida 1')}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-yartz-main-30-1 dark:text-white hover:bg-yartz-neutral-95 dark:hover:bg-yartz-neutral-20 emil-press"
                  >
                    <DashboardIcon size={18} />
                  </button>
                  <button
                    onClick={() => onNotify('Menú Lateral', 'Navegación Rápida 2')}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-yartz-neutral-50 hover:bg-yartz-neutral-95 dark:hover:bg-yartz-neutral-20 emil-press"
                  >
                    <CommentIcon size={18} />
                  </button>
                  <button
                    onClick={() => onNotify('Menú Lateral', 'Búsqueda Global')}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-yartz-neutral-50 hover:bg-yartz-neutral-95 dark:hover:bg-yartz-neutral-20 emil-press"
                  >
                    <SearchIcon size={18} />
                  </button>
                </div>
                <div className="w-10 h-10 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 flex items-center justify-center text-yartz-neutral-50">
                  <span className="text-xs font-mono font-bold">V2</span>
                </div>
              </div>
            </div>

            {/* Bottom Floating Island Dock (Menu - Floating - Desktop 393x76px Figma) */}
            <div className="sticky bottom-6 z-30 flex justify-center w-full pointer-events-none pt-6">
              <div className="pointer-events-auto flex items-center gap-2 p-2 rounded-3xl bg-yartz-main-30-1/95 dark:bg-black/90 text-white border border-white/15 shadow-sheet-dark backdrop-blur-xl">
                {/* Home Active Pill (125px pill) */}
                <button
                  onClick={() => {
                    setActiveDockTab('home');
                    onNotify('Navegación Dock', 'Inicio');
                  }}
                  className={`h-11 px-5 rounded-2xl flex items-center gap-2.5 font-sans font-bold text-xs transition-all emil-press ${
                    activeDockTab === 'home'
                      ? 'bg-yartz-accent-1 text-white shadow-md'
                      : 'hover:bg-white/10 text-yartz-neutral-80'
                  }`}
                >
                  <HomeIcon size={18} />
                  <span>Home</span>
                </button>

                {/* Dashboard Pill */}
                <button
                  onClick={() => {
                    setActiveDockTab('dashboard');
                    onNotify('Navegación Dock', 'Dashboard');
                  }}
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all emil-press ${
                    activeDockTab === 'dashboard'
                      ? 'bg-yartz-accent-1 text-white shadow-md'
                      : 'hover:bg-white/10 text-yartz-neutral-80'
                  }`}
                  title="Dashboard"
                >
                  <DashboardIcon size={18} />
                </button>

                {/* Comments Pill */}
                <button
                  onClick={() => {
                    setActiveDockTab('comments');
                    onNotify('Navegación Dock', 'Mensajes y Comentarios');
                  }}
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all emil-press ${
                    activeDockTab === 'comments'
                      ? 'bg-yartz-accent-1 text-white shadow-md'
                      : 'hover:bg-white/10 text-yartz-neutral-80'
                  }`}
                  title="Comentarios"
                >
                  <CommentIcon size={18} />
                </button>

                {/* Search Pill */}
                <button
                  onClick={() => {
                    setActiveDockTab('search');
                    onNotify('Navegación Dock', 'Buscador');
                  }}
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all emil-press ${
                    activeDockTab === 'search'
                      ? 'bg-yartz-accent-1 text-white shadow-md'
                      : 'hover:bg-white/10 text-yartz-neutral-80'
                  }`}
                  title="Buscar"
                >
                  <SearchIcon size={18} />
                </button>

                {/* Profile Pill */}
                <button
                  onClick={() => {
                    setActiveDockTab('profile');
                    onNotify('Navegación Dock', 'Perfil');
                  }}
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all emil-press ${
                    activeDockTab === 'profile'
                      ? 'bg-yartz-accent-1 text-white shadow-md'
                      : 'hover:bg-white/10 text-yartz-neutral-80'
                  }`}
                  title="Usuario"
                >
                  <PersonIcon size={18} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* V1: NOTARY SERVICES & LEGAL TECH (Desktop - 1 & 2)         */}
        {/* ========================================================= */}
        {version === 'v1' && (
          <div className="p-6 lg:p-12 space-y-16">
            {/* Top Navbar */}
            <header className="flex items-center justify-between px-6 py-3.5 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-yartz-accent-1 text-white flex items-center justify-center font-display font-bold text-lg shadow-sm">
                  Y
                </div>
                <span className="font-display font-bold text-base text-yartz-main-30-1 dark:text-white tracking-tight">
                  Notary Services
                </span>
              </div>

              <div className="hidden sm:flex items-center gap-6 text-xs font-semibold text-yartz-neutral-50 dark:text-yartz-neutral-70">
                <span className="text-yartz-accent-1 dark:text-yartz-accent-3">Cómo Funciona</span>
                <span className="hover:text-yartz-main-30-1 dark:hover:text-white transition-colors cursor-pointer">Notarios</span>
                <span className="hover:text-yartz-main-30-1 dark:hover:text-white transition-colors cursor-pointer">Tarifas</span>
                <span className="hover:text-yartz-main-30-1 dark:hover:text-white transition-colors cursor-pointer">Preguntas Frecuentes</span>
              </div>

              <button
                onClick={() => onNotify('Inicio de Registro', 'Paso 1 activado')}
                className="px-4 py-2 rounded-xl bg-yartz-accent-1 hover:bg-yartz-accent-2 text-white font-bold text-xs transition-all emil-press shadow-sm"
              >
                Iniciar Trámite
              </button>
            </header>

            {/* Hero Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Content */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90 dark:border-white/10 text-yartz-accent-1 dark:text-yartz-accent-3 shadow-pill">
                  <CheckIcon size={14} className="text-yartz-success" />
                  <span>Trámite 100% Válido y Reconocido por Autoridades</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold text-yartz-main-30-1 dark:text-white tracking-tight leading-[1.12]">
                  ¿Buscando cambiar legalmente su nombre?
                </h1>

                <p className="text-lg sm:text-xl text-yartz-neutral-50 dark:text-yartz-neutral-70 font-normal leading-relaxed">
                  Nuestra plataforma simplifica todo el proceso notarial. Conéctese por videollamada con un notario certificado y reciba su documentación timbrada en su correo electrónico.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => {
                      setStep(2);
                      onNotify('Paso 2 Seleccionado', 'Selección de fecha y hora activada');
                    }}
                    className="h-14 px-8 rounded-2xl bg-yartz-accent-1 hover:bg-yartz-accent-2 text-white font-bold text-base flex items-center gap-3 transition-all emil-press shadow-lg shadow-yartz-accent-1/25"
                  >
                    <span>Agendar Reunión Virtual</span>
                    <ArrowForwardIcon size={18} />
                  </button>
                  <div className="flex items-center gap-2 text-xs font-medium text-yartz-neutral-50 dark:text-yartz-neutral-70">
                    <span className="font-bold text-yartz-main-30-1 dark:text-white">★ 4.9/5</span> de más de 25,000 trámites completados
                  </div>
                </div>
              </div>

              {/* Right Interactive Scheduler Widget */}
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-yartz-neutral-90/60 dark:border-white/10">
                  <div>
                    <h3 className="font-display font-bold text-lg text-yartz-main-30-1 dark:text-white">
                      Agendador Express
                    </h3>
                    <span className="text-xs text-yartz-neutral-50">Paso {step} de 3</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${step >= 1 ? 'bg-yartz-accent-1' : 'bg-yartz-neutral-90'}`} />
                    <span className={`w-2.5 h-2.5 rounded-full ${step >= 2 ? 'bg-yartz-accent-1' : 'bg-yartz-neutral-90'}`} />
                    <span className={`w-2.5 h-2.5 rounded-full ${step >= 3 ? 'bg-yartz-accent-1' : 'bg-yartz-neutral-90'}`} />
                  </div>
                </div>

                {step === 1 && (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-yartz-main-30-1 dark:text-white">
                        Nombre Actual Completo:
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 h-12 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10 text-sm font-semibold text-yartz-main-30-1 dark:text-white focus:outline-none focus:border-yartz-accent-1"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-yartz-main-30-1 dark:text-white">
                        Nuevo Nombre Deseado:
                      </label>
                      <input
                        type="text"
                        defaultValue="Mariana Amaya Fernández"
                        className="w-full px-4 h-12 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10 text-sm font-semibold text-yartz-main-30-1 dark:text-white focus:outline-none focus:border-yartz-accent-1"
                      />
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="w-full h-12 rounded-xl bg-yartz-accent-1 text-white font-bold text-sm flex items-center justify-center gap-2 emil-press"
                    >
                      <span>Siguiente: Elegir Fecha</span>
                      <ArrowForwardIcon size={16} />
                    </button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <span className="text-xs font-semibold text-yartz-main-30-1 dark:text-white block">
                      Horarios Disponibles para Mañana:
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {['09:00', '11:15', '14:30', '16:00', '17:30', '19:00'].map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`py-2 rounded-lg text-xs font-bold transition-all ${
                            selectedTime === time
                              ? 'bg-yartz-accent-1 text-white shadow-sm'
                              : 'bg-yartz-neutral-95 dark:bg-yartz-neutral-20 text-yartz-main-30-1 dark:text-white hover:bg-yartz-neutral-90'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                    <div className="pt-2 flex gap-2">
                      <button
                        onClick={() => setStep(1)}
                        className="w-1/3 h-12 rounded-xl border border-yartz-neutral-90 text-xs font-semibold text-yartz-main-30-1 dark:text-white emil-press"
                      >
                        Atrás
                      </button>
                      <button
                        onClick={() => {
                          setStep(3);
                          onNotify('Cita Agendada', `Horario confirmado: ${selectedTime}`);
                        }}
                        className="w-2/3 h-12 rounded-xl bg-yartz-accent-1 text-white font-bold text-xs flex items-center justify-center gap-2 emil-press"
                      >
                        <span>Confirmar Cita</span>
                        <CheckIcon size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4 text-center py-4">
                    <div className="w-12 h-12 rounded-full bg-yartz-success/15 text-yartz-success flex items-center justify-center mx-auto">
                      <DownloadDoneIcon size={24} />
                    </div>
                    <h4 className="font-display font-bold text-lg text-yartz-main-30-1 dark:text-white">
                      ¡Cita Agendada con Éxito!
                    </h4>
                    <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
                      Se ha reservado la reunión para las <strong className="text-yartz-main-30-1 dark:text-white">{selectedTime} hrs</strong>. Recibirá el enlace cifrado en su correo.
                    </p>
                    <button
                      onClick={() => setStep(1)}
                      className="px-4 py-2 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 text-xs font-semibold text-yartz-main-30-1 dark:text-white emil-press"
                    >
                      Volver al Inicio
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 3 Steps Section */}
            <div className="p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-8">
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="text-xs font-mono font-bold text-yartz-accent-1 dark:text-yartz-accent-3 uppercase tracking-wider">
                  Proceso Simple de 3 Pasos
                </span>
                <h2 className="text-3xl font-display font-bold text-yartz-main-30-1 dark:text-white">
                  Cómo Funciona el Trámite
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { num: '01', title: 'Proporcione sus Datos', desc: 'Llene el formulario seguro con su información personal y su nuevo nombre deseado.' },
                  { num: '02', title: 'Reunión con el Notario', desc: 'Conéctese mediante videollamada cifrada para validar su identidad oficial en minutos.' },
                  { num: '03', title: 'Reciba su Documento', desc: 'Obtenga su certificación oficial timbrada lista para cualquier registro gubernamental.' },
                ].map((st) => (
                  <div key={st.num} className="p-6 rounded-2xl bg-yartz-neutral-95/60 dark:bg-yartz-neutral-20/40 border border-yartz-neutral-90/50 space-y-3">
                    <span className="font-display font-bold text-3xl text-yartz-accent-1 dark:text-yartz-accent-3">
                      {st.num}
                    </span>
                    <h3 className="font-display font-bold text-base text-yartz-main-30-1 dark:text-white">
                      {st.title}
                    </h3>
                    <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
