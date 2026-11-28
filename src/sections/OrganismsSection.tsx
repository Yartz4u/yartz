import React from 'react';
import { ArrowForwardIcon, CheckIcon } from '../components/Icons';

interface OrganismsProps {
  onNotify: (msg: string, sub?: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const OrganismsSection: React.FC<OrganismsProps> = ({ onNotify, isDark, onToggleTheme }) => {
  return (
    <div className="space-y-12">
      {/* Section Header */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-yartz-accent-1/10 text-yartz-accent-1 dark:bg-yartz-accent-3/20 dark:text-yartz-accent-3 w-fit">
          04 · Organism Level
        </div>
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-yartz-main-30-1 dark:text-white tracking-tight">
          Complex Interface Organisms
        </h2>
        <p className="text-base text-yartz-neutral-50 dark:text-yartz-neutral-80 max-w-3xl leading-relaxed">
          Bloques completos de interfaz construidos con la regla 60-30-10 y la escala tipográfica de Figma: Navbar flotante, Hero editorial, Grid de servicios y Footer institucional.
        </p>
      </div>

      {/* Organism 1: Navbar */}
      <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-4">
        <div className="flex items-center justify-between border-b border-yartz-neutral-90/60 dark:border-white/10 pb-3">
          <h3 className="text-lg font-display font-bold text-yartz-main-30-1 dark:text-white">
            01 · Navbar de YARTZ con Selector Light/Dark
          </h3>
          <span className="text-xs font-mono text-yartz-neutral-50 dark:text-yartz-neutral-70">
            Figma Component (310:3577)
          </span>
        </div>

        {/* Live Navbar Container */}
        <div className="p-3 rounded-2xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90/60 dark:border-white/10">
          <nav className="flex items-center justify-between px-5 py-3 rounded-xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sm">
            {/* Brand Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-yartz-accent-1 text-white flex items-center justify-center font-display font-bold text-xl shadow-sm">
                Y
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base text-yartz-main-30-1 dark:text-white tracking-tight leading-tight">
                  YARTZ
                </span>
                <span className="text-[10px] font-mono font-medium text-yartz-neutral-50 dark:text-yartz-neutral-70 uppercase tracking-widest">
                  Design Studio
                </span>
              </div>
            </div>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-yartz-neutral-50 dark:text-yartz-neutral-70">
              <span className="text-yartz-accent-1 dark:text-yartz-accent-3 font-semibold cursor-pointer">Inicio</span>
              <span className="hover:text-yartz-main-30-1 dark:hover:text-white transition-colors cursor-pointer">Servicios</span>
              <span className="hover:text-yartz-main-30-1 dark:hover:text-white transition-colors cursor-pointer">Proyectos</span>
              <span className="hover:text-yartz-main-30-1 dark:hover:text-white transition-colors cursor-pointer">Metodología</span>
            </div>

            {/* Right Action & Theme Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={onToggleTheme}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-yartz-neutral-95 dark:bg-yartz-neutral-20 text-yartz-main-30-1 dark:text-white hover:bg-yartz-neutral-90 dark:hover:bg-yartz-neutral-30 transition-all emil-press"
              >
                {isDark ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
              </button>
              <button
                onClick={() => onNotify('Solicitud Iniciada', 'Abriendo agendador de citas.')}
                className="px-4 py-2 rounded-xl bg-yartz-accent-1 hover:bg-yartz-accent-2 text-white font-semibold text-xs transition-all emil-press shadow-sm"
              >
                Agendar Cita
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Organism 2: Editorial Hero Section */}
      <div className="p-8 lg:p-12 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6 relative overflow-hidden">
        {/* Subtle Ambient Light */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-yartz-accent-1/5 dark:bg-yartz-accent-3/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-yartz-neutral-90/60 dark:border-white/10 pb-3">
          <h3 className="text-lg font-display font-bold text-yartz-main-30-1 dark:text-white">
            02 · Hero Editorial (Desktop Comp 104:359)
          </h3>
          <span className="text-xs font-mono text-yartz-neutral-50 dark:text-yartz-neutral-70">
            Regla 60-30-10 en Acción
          </span>
        </div>

        <div className="max-w-2xl space-y-6 py-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10 text-yartz-main-30-1 dark:text-white shadow-pill">
            <span className="w-2 h-2 rounded-full bg-yartz-accent-1 animate-pulse" />
            <span>Servicios Notariales Digitales & Legal Tech</span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-sans font-bold text-yartz-main-30-1 dark:text-white tracking-tight leading-[1.15]">
            Cambio de Nombre Legal fácil, rápido y seguro.
          </h1>

          <p className="text-xl text-yartz-neutral-50 dark:text-yartz-neutral-70 font-normal leading-relaxed">
            Nuestra plataforma conecta a usuarios con notarios certificados por videollamada para tramitar su documentación oficial sin filas ni complicaciones.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onNotify('Inicio de Trámite', 'Redirigiendo a selección de fecha.')}
              className="h-14 px-8 rounded-2xl bg-yartz-accent-1 hover:bg-yartz-accent-2 text-white font-bold text-base flex items-center gap-3 transition-all emil-press shadow-md"
            >
              <span>Comenzar Ahora</span>
              <ArrowForwardIcon size={18} />
            </button>
            <button
              onClick={() => onNotify('Guía Descargada', 'Verificando requisitos notariales.')}
              className="h-14 px-6 rounded-2xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 hover:bg-yartz-neutral-90 text-yartz-main-30-1 dark:text-white font-semibold text-base transition-all emil-press border border-yartz-neutral-90 dark:border-white/10"
            >
              Cómo Funciona
            </button>
          </div>

          <div className="flex items-center gap-6 pt-4 text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 border-t border-yartz-neutral-90/60 dark:border-white/10">
            <div className="flex items-center gap-2">
              <CheckIcon size={16} className="text-yartz-success" />
              <span>Notarios Oficiales Certificados</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckIcon size={16} className="text-yartz-success" />
              <span>Validez Legal Garantizada</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckIcon size={16} className="text-yartz-success" />
              <span>Cifrado de Extremo a Extremo</span>
            </div>
          </div>
        </div>
      </div>

      {/* Organism 3: Grid de Tarjetas de Proyectos / Servicios */}
      <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-yartz-neutral-90/60 dark:border-white/10 pb-4">
          <div>
            <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
              03 · Grid de Servicios & Tarjetas de Proyecto
            </h3>
            <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              Tarjetas modulares con jerarquía visual, tags de categoría y botón de interacción.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-yartz-accent-1 dark:text-yartz-accent-3">
            3 Módulos Principales
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-2xl bg-yartz-neutral-95/60 dark:bg-yartz-neutral-20/40 border border-yartz-neutral-90/60 dark:border-white/10 flex flex-col justify-between gap-6 hover:border-yartz-accent-1 dark:hover:border-yartz-accent-3 transition-all emil-press group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-yartz-accent-1 text-white">
                  Paso 1
                </span>
                <span className="text-xs font-mono text-yartz-neutral-50">10 min</span>
              </div>
              <h4 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white group-hover:text-yartz-accent-1 dark:group-hover:text-yartz-accent-3 transition-colors">
                Recopilación de Datos
              </h4>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 leading-relaxed">
                Formulario seguro para capturar información personal, nombre actual y datos requeridos para el expediente legal.
              </p>
            </div>
            <button
              onClick={() => onNotify('Módulo 1 Seleccionado', 'Abriendo formulario de datos.')}
              className="w-full py-2.5 rounded-xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90 dark:border-white/10 text-xs font-semibold text-yartz-main-30-1 dark:text-white group-hover:bg-yartz-accent-1 group-hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <span>Completar Formulario</span>
              <ArrowForwardIcon size={14} />
            </button>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl bg-yartz-neutral-95/60 dark:bg-yartz-neutral-20/40 border border-yartz-neutral-90/60 dark:border-white/10 flex flex-col justify-between gap-6 hover:border-yartz-accent-1 dark:hover:border-yartz-accent-3 transition-all emil-press group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-yartz-info text-white">
                  Paso 2
                </span>
                <span className="text-xs font-mono text-yartz-neutral-50">En Vivo</span>
              </div>
              <h4 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white group-hover:text-yartz-accent-1 dark:group-hover:text-yartz-accent-3 transition-colors">
                Cita con el Notario
              </h4>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 leading-relaxed">
                Selección de fecha y hora para la videollamada oficial. El notario verificará su identidad y formalizará el acto.
              </p>
            </div>
            <button
              onClick={() => onNotify('Módulo 2 Seleccionado', 'Abriendo calendario de citas.')}
              className="w-full py-2.5 rounded-xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90 dark:border-white/10 text-xs font-semibold text-yartz-main-30-1 dark:text-white group-hover:bg-yartz-accent-1 group-hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <span>Elegir Horario</span>
              <ArrowForwardIcon size={14} />
            </button>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl bg-yartz-neutral-95/60 dark:bg-yartz-neutral-20/40 border border-yartz-neutral-90/60 dark:border-white/10 flex flex-col justify-between gap-6 hover:border-yartz-accent-1 dark:hover:border-yartz-accent-3 transition-all emil-press group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-yartz-success text-white">
                  Paso 3
                </span>
                <span className="text-xs font-mono text-yartz-neutral-50">Inmediato</span>
              </div>
              <h4 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white group-hover:text-yartz-accent-1 dark:group-hover:text-yartz-accent-3 transition-colors">
                Documentación Oficial
              </h4>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 leading-relaxed">
                Recepción del documento legal timbrado y firmado digitalmente, listo para su inscripción en registros oficiales.
              </p>
            </div>
            <button
              onClick={() => onNotify('Módulo 3 Seleccionado', 'Descarga de muestra oficial.')}
              className="w-full py-2.5 rounded-xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90 dark:border-white/10 text-xs font-semibold text-yartz-main-30-1 dark:text-white group-hover:bg-yartz-accent-1 group-hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <span>Ver Ejemplo</span>
              <ArrowForwardIcon size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Organism 4: Footer */}
      <div className="p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-yartz-neutral-90/60 dark:border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-yartz-accent-1 text-white flex items-center justify-center font-display font-bold text-xl shadow-sm">
              Y
            </div>
            <div>
              <span className="font-display font-bold text-base text-yartz-main-30-1 dark:text-white">
                YARTZ Design System
              </span>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
                Arquitectura Atómica basada en la Regla 60-30-10 de Figma.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 font-medium">
            <span className="hover:text-yartz-main-30-1 dark:hover:text-white cursor-pointer">Términos de Servicio</span>
            <span className="hover:text-yartz-main-30-1 dark:hover:text-white cursor-pointer">Política de Privacidad</span>
            <span className="hover:text-yartz-main-30-1 dark:hover:text-white cursor-pointer">Notaría Digital</span>
            <span className="hover:text-yartz-main-30-1 dark:hover:text-white cursor-pointer">Documentación Tokens</span>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
          <span>© 2026 YARTZ Portfolio & Design Engineering. Todos los derechos reservados.</span>
          <span className="font-mono text-[11px]">Tokens reales Figma · Node 3:13</span>
        </div>
      </div>
    </div>
  );
};
