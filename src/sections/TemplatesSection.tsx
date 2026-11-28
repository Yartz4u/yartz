import React, { useState } from 'react';

export const TemplatesSection: React.FC = () => {
  const [selectedDevice, setSelectedDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  return (
    <div className="space-y-12">
      {/* Section Header */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-yartz-accent-1/10 text-yartz-accent-1 dark:bg-yartz-accent-3/20 dark:text-yartz-accent-3 w-fit">
          05 · Template Level
        </div>
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-yartz-main-30-1 dark:text-white tracking-tight">
          Responsive Layout Templates (60 - 30 - 10)
        </h2>
        <p className="text-base text-yartz-neutral-50 dark:text-yartz-neutral-80 max-w-3xl leading-relaxed">
          Esquemas estructurales y wireframes dinámicos que muestran la distribución 60-30-10 en resoluciones Desktop (1440px), Tablet (768px) y Mobile (375px).
        </p>
      </div>

      {/* Device Selector Toolbar */}
      <div className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-yartz-main-30-1 dark:text-white px-2">
            Dispositivo Objetivo:
          </span>
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20">
            <button
              onClick={() => setSelectedDevice('desktop')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedDevice === 'desktop'
                  ? 'bg-white dark:bg-yartz-neutral-10 text-yartz-accent-1 dark:text-yartz-accent-3 shadow-sm'
                  : 'text-yartz-neutral-50 hover:text-yartz-main-30-1'
              }`}
            >
              Desktop (1440px)
            </button>
            <button
              onClick={() => setSelectedDevice('tablet')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedDevice === 'tablet'
                  ? 'bg-white dark:bg-yartz-neutral-10 text-yartz-accent-1 dark:text-yartz-accent-3 shadow-sm'
                  : 'text-yartz-neutral-50 hover:text-yartz-main-30-1'
              }`}
            >
              Tablet (768px)
            </button>
            <button
              onClick={() => setSelectedDevice('mobile')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedDevice === 'mobile'
                  ? 'bg-white dark:bg-yartz-neutral-10 text-yartz-accent-1 dark:text-yartz-accent-3 shadow-sm'
                  : 'text-yartz-neutral-50 hover:text-yartz-main-30-1'
              }`}
            >
              Mobile (375px)
            </button>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-yartz-neutral-50 dark:text-yartz-neutral-70">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E3E4E8] dark:bg-[#002834] border border-black/20" /> 60% Base
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#36454F]" /> 30% Bloques
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0C586D]" /> 10% Foco
          </span>
        </div>
      </div>

      {/* Live Responsive Frame Simulator */}
      <div className="p-6 lg:p-8 rounded-sheet bg-yartz-neutral-95 dark:bg-yartz-canvas-dark border border-yartz-neutral-90/80 dark:border-white/10 shadow-inner flex justify-center items-start min-h-[500px] overflow-x-auto">
        {selectedDevice === 'desktop' && (
          <div className="w-full max-w-5xl rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90 dark:border-white/10 shadow-sheet p-6 space-y-6 transition-all duration-300">
            {/* Header Wireframe */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-yartz-main-60-1/60 dark:bg-yartz-main-60-2 border border-yartz-neutral-90/50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-yartz-accent-1 text-white font-bold flex items-center justify-center text-sm">Y</div>
                <div className="h-4 w-24 bg-yartz-main-30-1/30 dark:bg-white/20 rounded"></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-3 w-16 bg-yartz-main-30-1/20 dark:bg-white/20 rounded"></div>
                <div className="h-3 w-16 bg-yartz-main-30-1/20 dark:bg-white/20 rounded"></div>
                <div className="h-8 px-4 rounded-xl bg-yartz-accent-1 text-white text-xs font-bold flex items-center">CTA (10%)</div>
              </div>
            </div>

            {/* Hero Wireframe (60% Dominance) */}
            <div className="p-8 rounded-sheet bg-yartz-main-60-1/40 dark:bg-yartz-main-60-2/70 border border-yartz-neutral-90/60 dark:border-white/10 space-y-4">
              <div className="h-4 w-40 bg-yartz-accent-1/20 dark:bg-yartz-accent-3/20 rounded-full"></div>
              <div className="h-10 w-3/4 bg-yartz-main-30-1/80 dark:bg-white/80 rounded-xl"></div>
              <div className="h-4 w-1/2 bg-yartz-neutral-50/60 rounded"></div>
              <div className="flex items-center gap-3 pt-2">
                <div className="h-12 w-40 rounded-2xl bg-yartz-accent-1 text-white font-bold flex items-center justify-center text-xs">Primary 10%</div>
                <div className="h-12 w-36 rounded-2xl bg-white dark:bg-yartz-neutral-20 border border-yartz-neutral-90 text-xs font-semibold flex items-center justify-center">Secondary 30%</div>
              </div>
            </div>

            {/* 3-Column Content Wireframe (30% Structural) */}
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((col) => (
                <div key={col} className="p-5 rounded-2xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20/60 border border-yartz-neutral-90/60 dark:border-white/10 space-y-3">
                  <div className="h-3 w-12 bg-yartz-accent-1 rounded-full"></div>
                  <div className="h-5 w-4/5 bg-yartz-main-30-1 dark:bg-white/90 rounded"></div>
                  <div className="h-3 w-full bg-yartz-neutral-50/40 rounded"></div>
                  <div className="h-3 w-2/3 bg-yartz-neutral-50/40 rounded"></div>
                  <div className="h-9 w-full rounded-xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 flex items-center justify-center text-xs font-semibold text-yartz-main-30-1 dark:text-white">
                    Acción Secundaria
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedDevice === 'tablet' && (
          <div className="w-[600px] rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90 dark:border-white/10 shadow-sheet p-5 space-y-5 transition-all duration-300">
            {/* Tablet Header */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-yartz-main-60-1/60 dark:bg-yartz-main-60-2 border border-yartz-neutral-90/50">
              <div className="w-7 h-7 rounded-lg bg-yartz-accent-1 text-white font-bold flex items-center justify-center text-xs">Y</div>
              <div className="h-7 px-3 rounded-lg bg-yartz-accent-1 text-white text-xs font-bold flex items-center">CTA</div>
            </div>

            {/* Tablet Hero */}
            <div className="p-6 rounded-2xl bg-yartz-main-60-1/40 dark:bg-yartz-main-60-2/70 border border-yartz-neutral-90/60 dark:border-white/10 space-y-3">
              <div className="h-8 w-4/5 bg-yartz-main-30-1/80 dark:bg-white/80 rounded-lg"></div>
              <div className="h-3.5 w-3/4 bg-yartz-neutral-50/60 rounded"></div>
              <div className="flex items-center gap-3 pt-2">
                <div className="h-10 w-36 rounded-xl bg-yartz-accent-1 text-white font-bold flex items-center justify-center text-xs">Primary</div>
              </div>
            </div>

            {/* 2-Column Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[1, 2].map((col) => (
                <div key={col} className="p-4 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20/60 border border-yartz-neutral-90/60 dark:border-white/10 space-y-2.5">
                  <div className="h-4 w-3/4 bg-yartz-main-30-1 dark:bg-white/90 rounded"></div>
                  <div className="h-3 w-full bg-yartz-neutral-50/40 rounded"></div>
                  <div className="h-8 w-full rounded-lg bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 flex items-center justify-center text-xs font-semibold">
                    Acción
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedDevice === 'mobile' && (
          <div className="w-[360px] rounded-[40px] bg-white dark:bg-yartz-neutral-10 border-4 border-yartz-neutral-30 dark:border-yartz-neutral-80 shadow-2xl p-4 space-y-4 transition-all duration-300">
            {/* Mobile Notch & Header */}
            <div className="flex justify-center mb-1">
              <div className="w-24 h-4 bg-yartz-neutral-30 dark:bg-yartz-neutral-80 rounded-full" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-yartz-main-60-1/60 dark:bg-yartz-main-60-2 border border-yartz-neutral-90/50">
              <div className="w-6 h-6 rounded-md bg-yartz-accent-1 text-white font-bold flex items-center justify-center text-xs">Y</div>
              <div className="h-2 w-12 bg-yartz-main-30-1/40 rounded"></div>
              <div className="h-6 px-2.5 rounded-md bg-yartz-accent-1 text-white text-[10px] font-bold flex items-center">CTA</div>
            </div>

            {/* Mobile Hero Stack */}
            <div className="p-5 rounded-2xl bg-yartz-main-60-1/40 dark:bg-yartz-main-60-2/70 border border-yartz-neutral-90/60 dark:border-white/10 space-y-3">
              <div className="h-6 w-full bg-yartz-main-30-1/80 dark:bg-white/80 rounded-md"></div>
              <div className="h-3 w-4/5 bg-yartz-neutral-50/60 rounded"></div>
              <div className="h-11 w-full rounded-xl bg-yartz-accent-1 text-white font-bold flex items-center justify-center text-xs">
                Comenzar Ahora (Focal 10%)
              </div>
            </div>

            {/* Mobile Single Column Cards */}
            <div className="space-y-3">
              {[1, 2].map((card) => (
                <div key={card} className="p-3.5 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20/60 border border-yartz-neutral-90/60 dark:border-white/10 space-y-2">
                  <div className="h-4 w-2/3 bg-yartz-main-30-1 dark:bg-white/90 rounded"></div>
                  <div className="h-2.5 w-full bg-yartz-neutral-50/40 rounded"></div>
                </div>
              ))}
            </div>

            {/* Bottom Floating Bar */}
            <div className="p-2 rounded-2xl bg-yartz-main-30-1 text-white flex items-center justify-around text-xs shadow-lg">
              <span className="font-bold text-yartz-accent-3">Inicio</span>
              <span className="opacity-70">Citas</span>
              <span className="opacity-70">Perfil</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
