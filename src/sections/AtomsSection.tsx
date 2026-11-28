import React, { useState } from 'react';
import { ALL_FIGMA_ICONS, CheckIcon, CloseIcon, DownloadDoneIcon, QuestionMarkIcon, ArrowForwardIcon, AndroidIcon } from '../components/Icons';

interface AtomsProps {
  onCopyText: (text: string, label: string) => void;
}

export const AtomsSection: React.FC<AtomsProps> = ({ onCopyText }) => {
  const [buttonState, setButtonState] = useState<'default' | 'hover' | 'active' | 'focus' | 'disabled'>('default');
  const [inputValue, setInputValue] = useState('user@mail.com');
  const [inputHasError, setInputHasError] = useState(false);
  const [notificationDismissed, setNotificationDismissed] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-12">
      {/* Section Header */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-yartz-accent-1/10 text-yartz-accent-1 dark:bg-yartz-accent-3/20 dark:text-yartz-accent-3 w-fit">
          02 · Atomic Level
        </div>
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-yartz-main-30-1 dark:text-white tracking-tight">
          Interactive Atoms & Primitive Components
        </h2>
        <p className="text-base text-yartz-neutral-50 dark:text-yartz-neutral-80 max-w-3xl leading-relaxed">
          Componentes base puros e interactivos. Incluyen botones con retroalimentación física (<code className="font-mono text-xs bg-black/5 dark:bg-white/10 px-1 py-0.5 rounded">scale(0.97)</code>), campos de entrada con validación, etiquetas y catálogo iconográfico de Figma.
        </p>
      </div>

      {/* Buttons System */}
      <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-yartz-neutral-90/60 dark:border-white/10 pb-4">
          <div>
            <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
              Buttons Hierarchy (B1 & B2)
            </h3>
            <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              Implementados con curva <code className="font-mono text-yartz-accent-1 dark:text-yartz-accent-3">--ease-out</code> y respuesta física Emil Kowalski.
            </p>
          </div>
          {/* State Simulator Filter */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20">
            {(['default', 'hover', 'active', 'focus', 'disabled'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setButtonState(st)}
                className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all ${
                  buttonState === st
                    ? 'bg-white dark:bg-yartz-neutral-10 text-yartz-accent-1 dark:text-yartz-accent-3 shadow-sm font-semibold'
                    : 'text-yartz-neutral-50 dark:text-yartz-neutral-70 hover:text-yartz-main-30-1'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Buttons Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Primary Filled B1 */}
          <div className="p-5 rounded-2xl bg-yartz-neutral-95/50 dark:bg-yartz-neutral-20/30 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-yartz-accent-1 dark:text-yartz-accent-3 mb-1">
                <span>Primary Filled (B1)</span>
                <span>24px / 60px H</span>
              </div>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
                Llamado a la acción dominante (10% Acento). Relleno #0C586D.
              </p>
            </div>
            <div className="py-2">
              <button
                disabled={buttonState === 'disabled'}
                className={`w-full h-[60px] px-6 rounded-3xl font-sans font-bold text-lg flex items-center justify-center gap-3 transition-all emil-press ${
                  buttonState === 'disabled'
                    ? 'bg-yartz-neutral-70 text-yartz-neutral-50 cursor-not-allowed opacity-60'
                    : buttonState === 'hover'
                    ? 'bg-yartz-accent-2 text-white shadow-md'
                    : buttonState === 'active'
                    ? 'scale-[0.97] bg-yartz-accent-1 text-white'
                    : buttonState === 'focus'
                    ? 'bg-yartz-accent-1 text-white ring-4 ring-yartz-accent-1/30'
                    : 'bg-yartz-accent-1 hover:bg-yartz-accent-2 text-white shadow-sm'
                }`}
              >
                <CheckIcon size={20} />
                <span>Primary Button</span>
                <CloseIcon size={18} className="opacity-70" />
              </button>
            </div>
          </div>

          {/* Secondary B1 */}
          <div className="p-5 rounded-2xl bg-yartz-neutral-95/50 dark:bg-yartz-neutral-20/30 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-yartz-main-30-1 dark:text-yartz-neutral-90 mb-1">
                <span>Secondary Surface (B2)</span>
                <span>16px / 46px H</span>
              </div>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
                Acción complementaria con borde sutil y fondo neutro claro.
              </p>
            </div>
            <div className="py-2">
              <button
                disabled={buttonState === 'disabled'}
                className={`w-full h-[46px] px-5 rounded-2xl font-sans font-semibold text-sm flex items-center justify-center gap-2.5 transition-all emil-press border ${
                  buttonState === 'disabled'
                    ? 'border-yartz-neutral-70 text-yartz-neutral-70 bg-transparent cursor-not-allowed opacity-60'
                    : buttonState === 'hover'
                    ? 'bg-white dark:bg-yartz-neutral-10 border-yartz-accent-1 text-yartz-accent-1 dark:text-yartz-accent-3 shadow-sm'
                    : buttonState === 'active'
                    ? 'scale-[0.97] bg-yartz-neutral-90/60 dark:bg-yartz-neutral-10'
                    : 'bg-white/80 dark:bg-yartz-neutral-10 border-yartz-neutral-90 dark:border-white/10 text-yartz-main-30-1 dark:text-white'
                }`}
              >
                <CheckIcon size={16} />
                <span>Secondary Button</span>
                <ArrowForwardIcon size={16} />
              </button>
            </div>
          </div>

          {/* Primary Border B1 */}
          <div className="p-5 rounded-2xl bg-yartz-neutral-95/50 dark:bg-yartz-neutral-20/30 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-yartz-accent-1 dark:text-yartz-accent-3 mb-1">
                <span>Primary Border (Outline)</span>
                <span>24px / 60px H</span>
              </div>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
                Botón delineado con trazo de 2px en #0C586D.
              </p>
            </div>
            <div className="py-2">
              <button
                disabled={buttonState === 'disabled'}
                className={`w-full h-[60px] px-6 rounded-3xl font-sans font-bold text-lg flex items-center justify-center gap-3 transition-all emil-press border-2 ${
                  buttonState === 'disabled'
                    ? 'border-yartz-neutral-70 text-yartz-neutral-70 cursor-not-allowed opacity-60'
                    : buttonState === 'hover'
                    ? 'border-yartz-accent-1 bg-yartz-accent-1/10 text-yartz-accent-1 dark:text-yartz-accent-3'
                    : buttonState === 'active'
                    ? 'scale-[0.97] border-yartz-accent-1 bg-yartz-accent-1/20'
                    : 'border-yartz-accent-1 text-yartz-accent-1 dark:text-yartz-accent-3 bg-transparent'
                }`}
              >
                <CheckIcon size={20} />
                <span>Outline Button</span>
                <CloseIcon size={18} className="opacity-70" />
              </button>
            </div>
          </div>
        </div>

        {/* Icon Buttons Group */}
        <div className="pt-4 border-t border-yartz-neutral-90/60 dark:border-white/10 flex flex-wrap items-center gap-4">
          <span className="text-xs font-semibold text-yartz-main-30-1 dark:text-white">
            Variantes de Icon Button (Figma):
          </span>
          <div className="flex items-center gap-3">
            <button className="w-12 h-12 rounded-2xl bg-yartz-accent-1 text-white flex items-center justify-center hover:bg-yartz-accent-2 transition-all emil-press shadow-sm" title="Icon Filled">
              <CheckIcon size={20} />
            </button>
            <button className="w-12 h-12 rounded-2xl border border-yartz-accent-1 text-yartz-accent-1 dark:text-yartz-accent-3 bg-transparent flex items-center justify-center hover:bg-yartz-accent-1/10 transition-all emil-press" title="Icon Border">
              <CloseIcon size={20} />
            </button>
            <button className="w-12 h-12 rounded-2xl bg-white dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10 text-yartz-main-30-1 dark:text-white flex items-center justify-center hover:bg-yartz-neutral-95 transition-all emil-press" title="Icon Secondary">
              <ArrowForwardIcon size={20} />
            </button>
            <button className="w-10 h-10 rounded-xl bg-yartz-neutral-90/50 dark:bg-yartz-neutral-20 text-yartz-main-30-1 dark:text-white flex items-center justify-center hover:bg-yartz-accent-1 hover:text-white transition-all emil-press" title="Mobile Small">
              <DownloadDoneIcon size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Inputs & Form Primitives */}
      <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-yartz-neutral-90/60 dark:border-white/10 pb-4">
          <div>
            <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
              Inputs & Validation State
            </h3>
            <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              Estructura Figma: Title (14px), Input Container (52px con iconografía) e Info / Error feedback (12px).
            </p>
          </div>
          <button
            onClick={() => setInputHasError(!inputHasError)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all emil-press ${
              inputHasError
                ? 'bg-yartz-error/10 text-yartz-error border border-yartz-error/30'
                : 'bg-yartz-success/10 text-yartz-success border border-yartz-success/30'
            }`}
          >
            {inputHasError ? 'Modo Error Activo' : 'Simular Estado Error'}
          </button>
        </div>

        <div className="max-w-md space-y-2">
          {/* Label Title */}
          <div className="flex items-center justify-between px-1">
            <label className="text-sm font-semibold text-yartz-neutral-30 dark:text-yartz-neutral-95">
              Correo Electrónico:
            </label>
            <span className="text-[11px] font-mono text-yartz-neutral-50 dark:text-yartz-neutral-70">
              Input - Title (14px)
            </span>
          </div>

          {/* Input Box */}
          <div
            className={`relative flex items-center gap-3 px-4 h-[52px] rounded-lg transition-all ${
              inputHasError
                ? 'bg-yartz-error/5 border-2 border-yartz-error ring-2 ring-yartz-error/20'
                : 'bg-yartz-neutral-90/40 dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10 focus-within:border-yartz-accent-1 dark:focus-within:border-yartz-accent-3 focus-within:bg-white dark:focus-within:bg-yartz-neutral-10'
            }`}
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="user@mail.com"
              className="w-full bg-transparent text-base font-semibold text-yartz-main-30-1 dark:text-white placeholder:text-yartz-neutral-50 focus:outline-none"
            />
            {inputValue && (
              <button
                onClick={() => setInputValue('')}
                className="text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white transition-colors"
                title="Limpiar campo"
              >
                <CloseIcon size={16} />
              </button>
            )}
            <div className="shrink-0 text-yartz-success">
              <DownloadDoneIcon size={18} />
            </div>
          </div>

          {/* Feedback Info / Error */}
          <div className="flex items-center gap-2 px-1 pt-1">
            {inputHasError ? (
              <>
                <div className="w-4 h-4 rounded-full bg-yartz-error flex items-center justify-center text-white shrink-0">
                  <CloseIcon size={10} />
                </div>
                <span className="text-xs font-medium text-yartz-error">
                  Mail invalided · Formato de correo no reconocido
                </span>
              </>
            ) : (
              <>
                <div className="w-4 h-4 rounded-full bg-yartz-warning flex items-center justify-center text-yartz-main-30-1 shrink-0">
                  <QuestionMarkIcon size={10} />
                </div>
                <span className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
                  Input - Info (12px): Ingrese su correo corporativo para recibir el documento legal.
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Tags & Badges */}
      <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
        <div className="border-b border-yartz-neutral-90/60 dark:border-white/10 pb-4">
          <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
            Tags & Badges (T1 & T2)
          </h3>
          <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
            Pastillas identificadoras de estado, categoría y filtros con botón de cierre interactivo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Tag Primary Large */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10 text-yartz-main-30-1 dark:text-white shadow-pill">
            <span className="w-2 h-2 rounded-full bg-yartz-accent-1"></span>
            <span className="text-sm font-semibold">Tag-Primary (T1)</span>
            <button className="w-4 h-4 rounded bg-yartz-neutral-90/80 dark:bg-white/10 flex items-center justify-center text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white transition-colors">
              <CloseIcon size={10} />
            </button>
          </div>

          {/* Tag Secondary Standard */}
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 text-yartz-main-30-1 dark:text-white shadow-pill">
            <span className="w-1.5 h-1.5 rounded-full bg-yartz-success"></span>
            <span className="text-xs font-semibold">Tag-Secondary (T2)</span>
            <button className="w-3.5 h-3.5 rounded bg-yartz-neutral-95 dark:bg-white/10 flex items-center justify-center text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white transition-colors">
              <CloseIcon size={9} />
            </button>
          </div>

          {/* Tag Accent */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-yartz-accent-1 text-white shadow-sm">
            <span className="text-xs font-bold tracking-wide">Legal Tech</span>
            <button className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <CloseIcon size={10} />
            </button>
          </div>

          {/* Badge Counter */}
          <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-yartz-error text-white">
            12 Nuevos
          </span>
        </div>
      </div>

      {/* Messages / Notifications (Figma 493:1697) */}
      <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
        <div className="border-b border-yartz-neutral-90/60 dark:border-white/10 pb-4">
          <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
            Messages & Notification Banners
          </h3>
          <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
            Replicando la estructura Figma <code className="font-mono text-xs text-yartz-accent-1 dark:text-yartz-accent-3">Notifications (493:1697)</code>: icono de estado, contenedor de título/descripción y botón Close.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Success Notification */}
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-yartz-neutral-95/80 dark:bg-yartz-neutral-20/60 border border-yartz-success/30 shadow-sm relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-yartz-success/15 text-yartz-success flex items-center justify-center shrink-0 mt-0.5">
              <CheckIcon size={18} />
            </div>
            <div className="flex-1 space-y-0.5">
              <h4 className="font-semibold text-sm text-yartz-main-30-1 dark:text-white">
                Trámite Notarial Iniciado
              </h4>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 leading-relaxed">
                Su cita para el cambio de nombre legal ha sido registrada satisfactoriamente en el calendario.
              </p>
            </div>
            <button className="w-8 h-8 rounded-xl bg-white/60 dark:bg-white/10 flex items-center justify-center text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white transition-colors shrink-0">
              <CloseIcon size={14} />
            </button>
          </div>

          {/* Info Notification */}
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-yartz-neutral-95/80 dark:bg-yartz-neutral-20/60 border border-yartz-info/30 shadow-sm relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-yartz-info/15 text-yartz-info flex items-center justify-center shrink-0 mt-0.5">
              <AndroidIcon size={18} />
            </div>
            <div className="flex-1 space-y-0.5">
              <h4 className="font-semibold text-sm text-yartz-main-30-1 dark:text-white">
                Verificación de Identidad Requerida
              </h4>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 leading-relaxed">
                Tenga a mano su documento de identidad vigente al momento de ingresar a la videollamada.
              </p>
            </div>
            <button className="w-8 h-8 rounded-xl bg-white/60 dark:bg-white/10 flex items-center justify-center text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white transition-colors shrink-0">
              <CloseIcon size={14} />
            </button>
          </div>

          {/* Warning Notification */}
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-yartz-neutral-95/80 dark:bg-yartz-neutral-20/60 border border-yartz-warning/30 shadow-sm relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-yartz-warning/15 text-yartz-warning flex items-center justify-center shrink-0 mt-0.5">
              <QuestionMarkIcon size={18} />
            </div>
            <div className="flex-1 space-y-0.5">
              <h4 className="font-semibold text-sm text-yartz-main-30-1 dark:text-white">
                Cupos de Notario Limitados
              </h4>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 leading-relaxed">
                Solo quedan 2 horarios disponibles para esta semana. Confirme su reserva hoy mismo.
              </p>
            </div>
            <button className="w-8 h-8 rounded-xl bg-white/60 dark:bg-white/10 flex items-center justify-center text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white transition-colors shrink-0">
              <CloseIcon size={14} />
            </button>
          </div>

          {/* Error Notification */}
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-yartz-neutral-95/80 dark:bg-yartz-neutral-20/60 border border-yartz-error/30 shadow-sm relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-yartz-error/15 text-yartz-error flex items-center justify-center shrink-0 mt-0.5">
              <CloseIcon size={18} />
            </div>
            <div className="flex-1 space-y-0.5">
              <h4 className="font-semibold text-sm text-yartz-main-30-1 dark:text-white">
                Fallo en la Pasarela de Pago
              </h4>
              <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 leading-relaxed">
                No fue posible procesar la tarjeta bancaria. Intente con otro método o contacte a soporte.
              </p>
            </div>
            <button className="w-8 h-8 rounded-xl bg-white/60 dark:bg-white/10 flex items-center justify-center text-yartz-neutral-50 hover:text-yartz-main-30-1 dark:hover:text-white transition-colors shrink-0">
              <CloseIcon size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Iconography Catalog */}
      <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
        <div className="flex items-baseline justify-between border-b border-yartz-neutral-90/60 dark:border-white/10 pb-4">
          <div>
            <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
              Figma Iconography Set
            </h3>
            <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              18 iconos SVG limpios extraídos de la sección <code className="font-mono text-xs">Icons (54:1203)</code> de Figma. Clic para copiar nombre.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-yartz-accent-1 dark:text-yartz-accent-3">
            {ALL_FIGMA_ICONS.length} iconos
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {ALL_FIGMA_ICONS.map((icon) => {
            const IconComponent = icon.component;
            return (
              <div
                key={icon.name}
                onClick={() => onCopyText(`<${icon.name}Icon />`, `Icono ${icon.name}`)}
                className="group flex flex-col items-center justify-center p-4 rounded-2xl bg-yartz-neutral-95/60 dark:bg-yartz-neutral-20/40 hover:bg-yartz-accent-1/10 dark:hover:bg-yartz-accent-3/15 border border-transparent hover:border-yartz-accent-1/30 transition-all cursor-pointer emil-press"
              >
                <div className="w-10 h-10 flex items-center justify-center text-yartz-main-30-1 dark:text-white group-hover:text-yartz-accent-1 dark:group-hover:text-yartz-accent-3 group-hover:scale-110 transition-transform">
                  <IconComponent size={22} />
                </div>
                <span className="text-xs font-mono text-yartz-neutral-50 dark:text-yartz-neutral-70 group-hover:text-yartz-main-30-1 dark:group-hover:text-white mt-2 truncate max-w-full">
                  {icon.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
