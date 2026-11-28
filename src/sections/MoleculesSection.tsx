import React, { useState } from 'react';
import { CloseIcon, CheckIcon, ArrowForwardIcon, VisibilityIcon } from '../components/Icons';

interface MoleculesProps {
  onNotify: (msg: string, sub?: string) => void;
}

export const MoleculesSection: React.FC<MoleculesProps> = ({ onNotify }) => {
  // Form Field state
  const [formData, setFormData] = useState({ name: 'Pedro Amaya', email: 'pedro@yartz.design', service: 'notary' });
  const [submitted, setSubmitted] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  // Tag filter state
  const [activeTags, setActiveTags] = useState<string[]>(['Legal Tech', 'UI/UX']);
  const availableTags = [
    { name: 'Legal Tech', count: 18 },
    { name: 'UI/UX', count: 24 },
    { name: 'Design System', count: 12 },
    { name: 'Mobile App', count: 15 },
    { name: 'Branding', count: 9 },
    { name: 'Web Dev', count: 21 },
  ];

  const toggleTag = (name: string) => {
    setActiveTags(prev =>
      prev.includes(name) ? prev.filter(t => t !== name) : [...prev, name]
    );
  };

  // Banner dismissed state
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <div className="space-y-12">
      {/* Section Header */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-yartz-accent-1/10 text-yartz-accent-1 dark:bg-yartz-accent-3/20 dark:text-yartz-accent-3 w-fit">
          03 · Molecular Level
        </div>
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-yartz-main-30-1 dark:text-white tracking-tight">
          Functional Molecules & Combinations
        </h2>
        <p className="text-base text-yartz-neutral-50 dark:text-yartz-neutral-80 max-w-3xl leading-relaxed">
          Uniones funcionales de átomos y tokens que resuelven flujos específicos: campos de formulario con retroalimentación, barra de búsqueda con atajos de teclado, píldoras métricas y agrupaciones de etiquetas interactivas.
        </p>
      </div>

      {/* Grid of Molecules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Molecule 1: Form Field Completo */}
        <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
                01 · Form Field Integrado
              </h3>
              <span className="text-xs font-mono font-medium text-yartz-accent-1 dark:text-yartz-accent-3">
                Atomic Combination
              </span>
            </div>
            <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              Campo completo con label superior, validación interactiva, botón de borrado rápido y mensaje contextual.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
              onNotify('Formulario Enviado con Éxito', 'Los datos fueron validados bajo el estándar YARTZ.');
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-yartz-main-30-1 dark:text-white flex items-center justify-between">
                <span>Nombre Completo del Solicitante:</span>
                <span className="text-[11px] font-normal text-yartz-neutral-50">Obligatorio</span>
              </label>
              <div className="relative flex items-center px-4 h-12 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10 focus-within:border-yartz-accent-1 focus-within:bg-white dark:focus-within:bg-yartz-neutral-10 transition-all">
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ej. Pedro Amaya"
                  className="w-full bg-transparent text-sm font-semibold text-yartz-main-30-1 dark:text-white focus:outline-none"
                />
                {formData.name && (
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, name: '' })}
                    className="text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white"
                  >
                    <CloseIcon size={14} />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-yartz-main-30-1 dark:text-white flex items-center justify-between">
                <span>Correo de Notificación:</span>
                <span className="text-[11px] text-yartz-accent-1 dark:text-yartz-accent-3 font-medium">Validado</span>
              </label>
              <div className="relative flex items-center px-4 h-12 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10 focus-within:border-yartz-accent-1 focus-within:bg-white dark:focus-within:bg-yartz-neutral-10 transition-all">
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="correo@ejemplo.com"
                  className="w-full bg-transparent text-sm font-semibold text-yartz-main-30-1 dark:text-white focus:outline-none"
                />
                <span className="text-yartz-success shrink-0">
                  <CheckIcon size={16} />
                </span>
              </div>
              <p className="text-[11px] text-yartz-neutral-50 dark:text-yartz-neutral-70 px-1">
                Recibirá la confirmación de la cita y el enlace cifrado del notario.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full h-12 rounded-2xl bg-yartz-accent-1 hover:bg-yartz-accent-2 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all emil-press shadow-sm"
              >
                <span>Confirmar y Enviar Solicitud</span>
                <ArrowForwardIcon size={16} />
              </button>
            </div>
          </form>
        </div>

        {/* Molecule 2: Search Bar with Shortcuts */}
        <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
                02 · Search Bar con Atajos
              </h3>
              <span className="text-xs font-mono font-medium text-yartz-accent-1 dark:text-yartz-accent-3">
                Predictive Molecule
              </span>
            </div>
            <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              Barra de búsqueda con indicador de foco, píldora de atajo <code className="font-mono text-xs">⌘K</code> y resultados rápidos.
            </p>
          </div>

          <div className="space-y-4">
            <div
              className={`flex items-center gap-3 px-4 h-14 rounded-2xl transition-all ${
                searchFocused
                  ? 'bg-white dark:bg-yartz-neutral-20 border-2 border-yartz-accent-1 shadow-md ring-4 ring-yartz-accent-1/20'
                  : 'bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10'
              }`}
            >
              <div className="text-yartz-neutral-50">
                <VisibilityIcon size={18} />
              </div>
              <input
                type="text"
                placeholder="Buscar componentes, tokens, servicios..."
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm font-medium text-yartz-main-30-1 dark:text-white placeholder:text-yartz-neutral-50 focus:outline-none"
              />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white"
                >
                  <CloseIcon size={16} />
                </button>
              ) : (
                <kbd className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-yartz-neutral-90/80 dark:bg-white/10 text-yartz-neutral-50 dark:text-yartz-neutral-70 border border-yartz-neutral-80/40">
                  ⌘K
                </kbd>
              )}
            </div>

            {/* Quick Suggestions */}
            <div className="p-4 rounded-2xl bg-yartz-neutral-95/50 dark:bg-yartz-neutral-20/30 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-yartz-neutral-50 dark:text-yartz-neutral-70">
                Búsquedas Frecuentes
              </span>
              <div className="flex flex-wrap gap-2">
                {['Rule 60-30-10', 'Primary Button B1', 'Color Error-2', 'Heading H1', 'Mobile Viewport'].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setSearchQuery(item);
                      onNotify(`Buscando "${item}"`, 'Filtro aplicado en el sistema.');
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/60 dark:border-white/10 hover:border-yartz-accent-1 text-yartz-main-30-1 dark:text-white transition-all emil-press"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
            Responde instantáneamente a eventos de teclado y toques táctiles.
          </div>
        </div>

        {/* Molecule 3: Metric / Stat Pills */}
        <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
                03 · Metric & Stat Pills
              </h3>
              <span className="text-xs font-mono font-medium text-yartz-accent-1 dark:text-yartz-accent-3">
                Telemetry Indicator
              </span>
            </div>
            <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              Píldoras de métricas de alto impacto para dashboards y resúmenes ejecutivos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Stat Pill 1 */}
            <div className="p-4 rounded-2xl bg-yartz-neutral-95/60 dark:bg-yartz-neutral-20/40 border border-yartz-neutral-90/50 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-yartz-neutral-50 dark:text-yartz-neutral-70">Citas Completadas</span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-yartz-success/15 text-yartz-success">
                  +28.4%
                </span>
              </div>
              <div className="text-2xl font-display font-bold text-yartz-main-30-1 dark:text-white">
                1,420
              </div>
              <div className="text-[11px] text-yartz-neutral-50 dark:text-yartz-neutral-70">
                Promedio 99.8% satisfacción
              </div>
            </div>

            {/* Stat Pill 2 */}
            <div className="p-4 rounded-2xl bg-yartz-neutral-95/60 dark:bg-yartz-neutral-20/40 border border-yartz-neutral-90/50 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-yartz-neutral-50 dark:text-yartz-neutral-70">Tiempo Promedio</span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-yartz-accent-1/15 text-yartz-accent-1 dark:text-yartz-accent-3">
                  -14 min
                </span>
              </div>
              <div className="text-2xl font-display font-bold text-yartz-main-30-1 dark:text-white">
                18 min
              </div>
              <div className="text-[11px] text-yartz-neutral-50 dark:text-yartz-neutral-70">
                Videollamada con notario
              </div>
            </div>
          </div>
        </div>

        {/* Molecule 4: Project Tag Filter Group */}
        <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
                04 · Project Tag Filter Group
              </h3>
              <span className="text-xs font-mono font-medium text-yartz-accent-1 dark:text-yartz-accent-3">
                Multi-Filter Molecule
              </span>
            </div>
            <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              Grupo interactivo de filtros de proyectos con conteo de elementos y selección múltiple.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {availableTags.map((tag) => {
              const isSelected = activeTags.includes(tag.name);
              return (
                <button
                  key={tag.name}
                  onClick={() => toggleTag(tag.name)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all emil-press ${
                    isSelected
                      ? 'bg-yartz-accent-1 text-white shadow-sm ring-2 ring-yartz-accent-1/30'
                      : 'bg-yartz-neutral-95 dark:bg-yartz-neutral-20 text-yartz-main-30-1 dark:text-white hover:bg-yartz-neutral-90/80 dark:hover:bg-yartz-neutral-30'
                  }`}
                >
                  {isSelected && <CheckIcon size={14} />}
                  <span>{tag.name}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-black/5 dark:bg-white/10 text-yartz-neutral-50 dark:text-yartz-neutral-70'
                    }`}
                  >
                    {tag.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
            Filtros activos actualmente: <strong className="text-yartz-accent-1 dark:text-yartz-accent-3">{activeTags.join(', ') || 'Ninguno'}</strong>
          </div>
        </div>
      </div>

      {/* Molecule 5: Dismissible Alert Banner */}
      {bannerVisible && (
        <div className="p-5 rounded-sheet bg-yartz-accent-1/10 dark:bg-yartz-accent-1/20 border border-yartz-accent-1/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-yartz-accent-1 text-white flex items-center justify-center shrink-0 shadow-sm">
              <CheckIcon size={20} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-yartz-main-30-1 dark:text-white">
                Actualización de Tokens de Diseño v1.0
              </h4>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
                Los rellenos reales de Figma han sido sincronizados y validados con los 2 bloques de la regla 60-30-10.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onNotify('Documentación abierta', 'Consultando especificaciones.')}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-yartz-accent-1 text-white hover:bg-yartz-accent-2 transition-all emil-press"
            >
              Ver Tokens
            </button>
            <button
              onClick={() => setBannerVisible(false)}
              className="w-8 h-8 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white transition-colors"
              title="Cerrar banner"
            >
              <CloseIcon size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
