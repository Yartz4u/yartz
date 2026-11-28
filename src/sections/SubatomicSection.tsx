import React, { useState } from 'react';
import {
  MAIN_COLORS,
  ACCENT_COLORS,
  NEUTRAL_COLORS,
  ACTION_COLORS,
  GRADIENTS,
  TYPOGRAPHY_COLUMNS,
  PROPOSED_TYPOGRAPHY_WEIGHTS,
  SPACING_TOKENS,
  RADIUS_TOKENS,
  ELEVATION_TOKENS
} from '../data/tokensData';
import { ColorToken } from '../types/tokens';
import { CheckIcon, CloseIcon } from '../components/Icons';

interface SubatomicProps {
  onCopyColor: (hex: string, name: string) => void;
  isDark: boolean;
}

// Relative luminance and contrast calculation functions
function getLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const rgb = clean.match(/.{2}/g)?.map(x => parseInt(x, 16) / 255) || [0, 0, 0];
  const a = rgb.map(v => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
}

function calculateContrast(hex1: string, hex2: string): number {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  return Number(ratio.toFixed(2));
}

export const SubatomicSection: React.FC<SubatomicProps> = ({ onCopyColor, isDark }) => {
  // Contrast Matrix background selector state
  const [matrixBg, setMatrixBg] = useState<'#E3E4E8' | '#FFFFFF' | '#002834' | '#152328' | '#1D1D1F'>(
    isDark ? '#002834' : '#E3E4E8'
  );

  // Typography test bench state
  const [customText, setCustomText] = useState('YARTZ · Certeza Jurídica & Diseño');
  const [selectedFont, setSelectedFont] = useState<'Roboto' | 'Poppins'>('Roboto');
  const [activeTypoTab, setActiveTypoTab] = useState<'columns' | 'weights'>('columns');

  // Accessible variant preview modal or inline toggle
  const [showAdjustedTones, setShowAdjustedTones] = useState(false);

  const allColors = [...MAIN_COLORS, ...ACCENT_COLORS, ...NEUTRAL_COLORS, ...ACTION_COLORS];

  const renderBadge = (ratio: number) => {
    if (ratio >= 7.0) {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
          AAA ({ratio}:1)
        </span>
      );
    }
    if (ratio >= 4.5) {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/15 text-blue-700 dark:text-blue-400 border border-blue-500/20">
          AA ({ratio}:1)
        </span>
      );
    }
    if (ratio >= 3.0) {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/20">
          AA Large / UI ({ratio}:1)
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/20">
        Borde / Dec. ({ratio}:1)
      </span>
    );
  };

  const renderColorCard = (color: ColorToken) => {
    const currentCompliance = isDark ? color.wcagDark : color.wcagLight;
    const targetBgHex = isDark ? '#002834' : '#E3E4E8';
    const realRatio = calculateContrast(color.hex, targetBgHex);

    return (
      <div
        key={color.id}
        onClick={() => onCopyColor(color.hex, color.name)}
        className="group relative flex flex-col p-3 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 hover:border-yartz-accent-1 dark:hover:border-yartz-accent-3 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer emil-press"
      >
        <div
          className="w-full h-20 rounded-xl mb-3 shadow-inner border border-black/5 dark:border-white/10 relative overflow-hidden transition-transform group-hover:scale-[1.02] duration-200"
          style={{ backgroundColor: color.hex }}
        >
          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-black/50 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
            Copiar HEX
          </span>
          {color.accessibleVariant && (
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-mono font-semibold bg-white/90 text-yartz-main-30-1 shadow-sm backdrop-blur-sm">
              AA Fix
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm text-yartz-main-30-1 dark:text-white group-hover:text-yartz-accent-1 dark:group-hover:text-yartz-accent-3 transition-colors">
              {color.name}
            </span>
            <span className="font-mono text-xs font-bold text-yartz-neutral-50 dark:text-yartz-neutral-70">
              {color.hex}
            </span>
          </div>

          <div className="flex items-center justify-between gap-1">
            <span className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-80 truncate">
              {color.code}
            </span>
            {renderBadge(realRatio)}
          </div>

          {color.textFigmaLabel && (
            <div className="mt-1 text-[10px] text-yartz-accent-1 dark:text-yartz-accent-3 font-medium bg-yartz-accent-1/10 dark:bg-yartz-accent-3/15 px-1.5 py-0.5 rounded truncate">
              Fill real extraído de Figma
            </div>
          )}

          {color.accessibleVariant && showAdjustedTones && (
            <div
              onClick={(e) => {
                e.stopPropagation();
                onCopyColor(color.accessibleVariant!.hex, color.accessibleVariant!.name);
              }}
              className="mt-2 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-800 dark:text-emerald-300"
            >
              <div className="flex items-center justify-between font-mono font-bold">
                <span>{color.accessibleVariant.name}</span>
                <span>{color.accessibleVariant.hex}</span>
              </div>
              <div className="text-[10px] opacity-80 mt-0.5">
                {color.accessibleVariant.reason}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-14">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-yartz-accent-1/10 text-yartz-accent-1 dark:bg-yartz-accent-3/20 dark:text-yartz-accent-3 w-fit">
          01 · Subatomic Tokens
        </div>
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-yartz-main-30-1 dark:text-white tracking-tight">
          Design Tokens, Color Architecture & WCAG 2.1 Audit
        </h2>
        <p className="text-base text-yartz-neutral-50 dark:text-yartz-neutral-80 max-w-3xl leading-relaxed">
          Tokens fundamentales extraídos de los rellenos reales (<code className="font-mono bg-yartz-neutral-90/50 dark:bg-white/10 px-1.5 py-0.5 rounded text-xs">fills</code>) de Figma (nodo <code className="font-mono text-xs">482:3942</code>), auditados bajo WCAG 2.1 y organizados en láminas suspendidas redondeadas.
        </p>
      </div>

      {/* Control Bar: Ajustes WCAG & Modos */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span className="text-xs font-semibold text-yartz-main-30-1 dark:text-white">
            Auditoría WCAG 2.1 Activa:
          </span>
          <span className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
            {isDark ? 'Evaluando contra Fondo Oscuro (#002834)' : 'Evaluando contra Lámina Clara (#E3E4E8)'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAdjustedTones(!showAdjustedTones)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all emil-press border ${
              showAdjustedTones
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-yartz-neutral-95 dark:bg-yartz-neutral-20 text-yartz-neutral-50 dark:text-yartz-neutral-80 border-transparent hover:text-yartz-main-30-1'
            }`}
          >
            {showAdjustedTones ? '✓ Variantes AA Visibles' : 'Mostrar Ajustes AA de Luminosidad'}
          </button>
        </div>
      </div>

      {/* Regla 60 - 30 - 10 Visual Section */}
      <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-2xl font-display font-bold text-yartz-main-30-1 dark:text-white">
              Rule 60 - 30 - 10 (Figma Specimen)
            </h3>
            <p className="text-sm text-yartz-neutral-50 dark:text-yartz-neutral-70">
              Estructura cromática de Figma (nodo 475:1716) para equilibrar dominancia, estructura y énfasis visual.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-yartz-neutral-95 dark:bg-yartz-neutral-20 text-yartz-main-30-1 dark:text-white">
              60% Dominante
            </span>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-yartz-neutral-95 dark:bg-yartz-neutral-20 text-yartz-main-30-1 dark:text-white">
              30% Estructural
            </span>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-yartz-accent-1 text-white">
              10% Acento
            </span>
          </div>
        </div>

        {/* 2 Bloques Replicando Figma */}
        <div className="grid grid-cols-1 gap-6">
          {/* Bloque 1: Modo Claro */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-yartz-neutral-50 dark:text-yartz-neutral-70">
              <span>Lámina Modo Claro (Light Mode)</span>
              <span>60% #E3E4E8 · 30% #36454F · 10% #0C586D</span>
            </div>
            <div className="h-28 rounded-2xl overflow-hidden flex shadow-inner border border-yartz-neutral-90 dark:border-white/10">
              <div
                onClick={() => onCopyColor('#E3E4E8', 'Main_60%_1')}
                className="w-[60%] h-full flex flex-col justify-center items-center bg-[#E3E4E8] text-[#36454F] font-bold text-2xl lg:text-3xl cursor-pointer hover:opacity-95 transition-opacity"
              >
                <span>60</span>
                <span className="text-xs font-mono font-medium opacity-70">#E3E4E8 (Main 60-1)</span>
              </div>
              <div
                onClick={() => onCopyColor('#36454F', 'Main_30%_1')}
                className="w-[30%] h-full flex flex-col justify-center items-center bg-[#36454F] text-[#E3E4E8] font-bold text-2xl lg:text-3xl cursor-pointer hover:opacity-95 transition-opacity"
              >
                <span>30</span>
                <span className="text-xs font-mono font-medium opacity-70">#36454F (Main 30-1)</span>
              </div>
              <div
                onClick={() => onCopyColor('#0C586D', 'Accent_1')}
                className="w-[10%] h-full flex flex-col justify-center items-center bg-[#0C586D] text-white font-bold text-xl lg:text-2xl cursor-pointer hover:opacity-95 transition-opacity"
              >
                <span>10</span>
                <span className="text-[10px] font-mono font-medium opacity-80">#0C586D</span>
              </div>
            </div>
          </div>

          {/* Bloque 2: Modo Oscuro */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-yartz-neutral-50 dark:text-yartz-neutral-70">
              <span>Lámina Modo Oscuro (Dark Mode)</span>
              <span>60% #002834 · 30% #F6F4F1 / #36454F · 10% #0C586D / #0087A1</span>
            </div>
            <div className="h-28 rounded-2xl overflow-hidden flex shadow-inner border border-yartz-neutral-90 dark:border-white/10">
              <div
                onClick={() => onCopyColor('#002834', 'Main_60%_2')}
                className="w-[60%] h-full flex flex-col justify-center items-center bg-[#002834] text-[#F8F9FA] font-bold text-2xl lg:text-3xl cursor-pointer hover:opacity-95 transition-opacity"
              >
                <span>60</span>
                <span className="text-xs font-mono font-medium opacity-70">#002834 (Main 60-2 Petrol)</span>
              </div>
              <div
                onClick={() => onCopyColor('#F6F4F1', 'Card Surface Light')}
                className="w-[30%] h-full flex flex-col justify-center items-center bg-[#F6F4F1] text-[#152328] font-bold text-2xl lg:text-3xl cursor-pointer hover:opacity-95 transition-opacity"
              >
                <span>30</span>
                <span className="text-xs font-mono font-medium opacity-70">#F6F4F1 / #36454F</span>
              </div>
              <div
                onClick={() => onCopyColor('#0087A1', 'Accent_3')}
                className="w-[10%] h-full flex flex-col justify-center items-center bg-[#0087A1] text-white font-bold text-xl lg:text-2xl cursor-pointer hover:opacity-95 transition-opacity"
              >
                <span>10</span>
                <span className="text-[10px] font-mono font-medium opacity-80">#0087A1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Colors Palette Group Cards */}
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
            01. Main Palette (`Color/Main`)
          </h3>
          <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 mb-4">
            Los 4 colores rectores del sistema.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MAIN_COLORS.map(renderColorCard)}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
            02. Accent Palette (`Color/Accent`)
          </h3>
          <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 mb-4">
            Colores interactivos y jerarquía de botones. Rellenos reales de Figma.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ACCENT_COLORS.map(renderColorCard)}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
            03. Neutral Scale (`Color/Neutral`)
          </h3>
          <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 mb-4">
            Escala completa de 9 niveles desde 95% hasta 05%.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {NEUTRAL_COLORS.map(renderColorCard)}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
            04. Action & Feedback Palette (`Color/Action`)
          </h3>
          <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 mb-4">
            Estados de validación en bases vivas y variantes -2 de contraste.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {ACTION_COLORS.map(renderColorCard)}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
            05. Gradients (`Color/Gradients`)
          </h3>
          <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 mb-4">
            Gradientes lineales de Figma (135 grados) con paradas reales extraídas.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GRADIENTS.map((g) => (
              <div
                key={g.id}
                onClick={() => onCopyColor(g.css, g.name)}
                className="group p-4 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sm hover:shadow-md transition-all cursor-pointer emil-press"
              >
                <div
                  className="w-full h-24 rounded-xl mb-3 shadow-inner border border-black/5 dark:border-white/10"
                  style={{ background: g.css }}
                />
                <div className="font-semibold text-sm text-yartz-main-30-1 dark:text-white group-hover:text-yartz-accent-1 dark:group-hover:text-yartz-accent-3">
                  {g.name}
                </div>
                <div className="text-[11px] text-yartz-neutral-50 dark:text-yartz-neutral-70 mt-1">
                  {g.fromText} → {g.toText}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Matriz Interactiva de Contraste WCAG 2.1 */}
      <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-yartz-neutral-90/60 dark:border-white/10 pb-4">
          <div>
            <h3 className="text-2xl font-display font-bold text-yartz-main-30-1 dark:text-white">
              Matriz Interactiva de Contraste WCAG 2.1
            </h3>
            <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              Cálculo matemático en tiempo real. Texto normal exige ≥ 4.5:1 (AA) o ≥ 7:1 (AAA). Componentes UI y texto grande exigen ≥ 3:1.
            </p>
          </div>

          {/* Background Selector Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20">
            <span className="text-[11px] font-bold px-2 text-yartz-neutral-50 dark:text-yartz-neutral-70">
              Fondo:
            </span>
            {[
              { label: 'Lámina Claro (#E3E4E8)', hex: '#E3E4E8' as const },
              { label: 'Blanco (#FFFFFF)', hex: '#FFFFFF' as const },
              { label: 'Fondo Petrol (#002834)', hex: '#002834' as const },
              { label: 'Charcoal (#152328)', hex: '#152328' as const },
            ].map((bg) => (
              <button
                key={bg.hex}
                onClick={() => setMatrixBg(bg.hex)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                  matrixBg === bg.hex
                    ? 'bg-white dark:bg-yartz-neutral-10 text-yartz-accent-1 dark:text-yartz-accent-3 shadow-sm font-bold'
                    : 'text-yartz-neutral-50 dark:text-yartz-neutral-70 hover:text-yartz-main-30-1'
                }`}
              >
                {bg.hex}
              </button>
            ))}
          </div>
        </div>

        {/* Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-yartz-neutral-90/80 dark:border-white/10 text-yartz-neutral-50 dark:text-yartz-neutral-70 font-semibold uppercase tracking-wider">
                <th className="py-2.5 px-3">Muestra / Token</th>
                <th className="py-2.5 px-3">HEX</th>
                <th className="py-2.5 px-3">Vista Previa sobre Fondo</th>
                <th className="py-2.5 px-3">Ratio Calculado</th>
                <th className="py-2.5 px-3">Nivel WCAG</th>
                <th className="py-2.5 px-3">Uso Seguro Aprobado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-yartz-neutral-90/40 dark:divide-white/5">
              {allColors.map((col) => {
                const ratio = calculateContrast(col.hex, matrixBg);
                const isNormalTextSafe = ratio >= 4.5;
                const isLargeTextSafe = ratio >= 3.0;

                return (
                  <tr key={col.id} className="hover:bg-yartz-neutral-95/50 dark:hover:bg-white/5 transition-colors">
                    <td className="py-2 px-3 font-semibold text-yartz-main-30-1 dark:text-white flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border border-black/10 shrink-0" style={{ backgroundColor: col.hex }} />
                      <span>{col.name}</span>
                    </td>
                    <td className="py-2 px-3 font-mono text-yartz-neutral-50 dark:text-yartz-neutral-70">
                      {col.hex}
                    </td>
                    <td className="py-2 px-3">
                      <div
                        className="px-3 py-1 rounded-md font-sans text-xs font-semibold inline-block border border-black/10 shadow-inner"
                        style={{ backgroundColor: matrixBg, color: col.hex }}
                      >
                        Texto de prueba ABC 123
                      </div>
                    </td>
                    <td className="py-2 px-3 font-mono font-bold text-yartz-main-30-1 dark:text-white">
                      {ratio}:1
                    </td>
                    <td className="py-2 px-3">
                      {renderBadge(ratio)}
                    </td>
                    <td className="py-2 px-3 text-[11px] text-yartz-neutral-50 dark:text-yartz-neutral-80">
                      {isNormalTextSafe
                        ? '✅ Texto normal y componentes'
                        : isLargeTextSafe
                        ? '⚠️ Solo texto grande (≥18pt) y bordes UI'
                        : '🛑 Solo bordes, fondos o decoración'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Typography Specimen Section (6 Columns from Figma) */}
      <div className="p-6 lg:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-yartz-neutral-90/60 dark:border-white/10 pb-4">
          <div>
            <h3 className="text-2xl font-display font-bold text-yartz-main-30-1 dark:text-white">
              Typography System (Figma Node 711:1993)
            </h3>
            <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              6 columnas originales: Heading, Paragraph, Button, Tag, Input y Message en <code className="font-mono text-xs">Roboto / Poppins</code>.
            </p>
          </div>

          {/* Toggle between Figma Base Columns and Proposed Refinements */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20">
            <button
              onClick={() => setActiveTypoTab('columns')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTypoTab === 'columns'
                  ? 'bg-white dark:bg-yartz-neutral-10 text-yartz-accent-1 dark:text-yartz-accent-3 shadow-sm'
                  : 'text-yartz-neutral-50 dark:text-yartz-neutral-70 hover:text-yartz-main-30-1'
              }`}
            >
              6 Columnas Base de Figma
            </button>
            <button
              onClick={() => setActiveTypoTab('weights')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTypoTab === 'weights'
                  ? 'bg-white dark:bg-yartz-neutral-10 text-yartz-accent-1 dark:text-yartz-accent-3 shadow-sm'
                  : 'text-yartz-neutral-50 dark:text-yartz-neutral-70 hover:text-yartz-main-30-1'
              }`}
            >
              ✨ Pesos Propuestos (Light 300, Med 500, Black 900)
            </button>
          </div>
        </div>

        {activeTypoTab === 'columns' ? (
          /* 6 Columns Visual Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {TYPOGRAPHY_COLUMNS.map((col) => (
              <div
                key={col.name}
                className="p-4 rounded-2xl bg-yartz-neutral-95/60 dark:bg-yartz-neutral-20/40 border border-yartz-neutral-90/80 dark:border-white/10 flex flex-col gap-4"
              >
                <div className="border-b border-yartz-neutral-90/60 dark:border-white/10 pb-2">
                  <h4 className="font-display font-bold text-lg text-yartz-main-30-1 dark:text-white">
                    {col.name}
                  </h4>
                  <span className="text-[10px] font-mono text-yartz-neutral-50 dark:text-yartz-neutral-70 uppercase tracking-widest">
                    Escala Oficial
                  </span>
                </div>

                <div className="flex flex-col gap-4">
                  {col.items.map((item) => (
                    <div
                      key={item.level}
                      className="p-3 rounded-xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/60 dark:border-white/5 shadow-sm space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-yartz-accent-1 dark:text-yartz-accent-3">
                          {item.level}
                        </span>
                        <span className="text-[10px] text-yartz-neutral-50 dark:text-yartz-neutral-70 font-mono">
                          {item.size} / {item.lineHeight}
                        </span>
                      </div>
                      <div className="text-[11px] text-yartz-neutral-50 dark:text-yartz-neutral-70">
                        {item.weight}
                      </div>
                      <div
                        className="text-yartz-main-30-1 dark:text-white truncate font-sans"
                        style={{
                          fontSize: parseInt(item.size) > 28 ? '24px' : item.size,
                          fontWeight: item.numericWeight,
                        }}
                      >
                        {item.sample}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Proposed Typography Weights Specimen */
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-yartz-accent-1/5 dark:bg-yartz-accent-3/10 border border-yartz-accent-1/20 text-xs text-yartz-main-30-1 dark:text-white space-y-1">
              <div className="font-bold text-sm text-yartz-accent-1 dark:text-yartz-accent-3">
                Propuesta de Refinamiento Tipográfico — YARTZ Editorial
              </div>
              <p className="text-yartz-neutral-50 dark:text-yartz-neutral-70">
                La escala base de Figma utiliza principalmente Regular (400), SemiBold (600) y Bold (700). Para enriquecer la jerarquía editorial, resolver saltos de peso muy abruptos y dar versatilidad en productos legales y de marca, se proponen e incorporan 3 pesos calibrados:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROPOSED_TYPOGRAPHY_WEIGHTS.map((prop) => (
                <div
                  key={prop.level}
                  className="p-6 rounded-2xl bg-white dark:bg-yartz-neutral-10 border-2 border-yartz-accent-1/30 dark:border-yartz-accent-3/30 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-yartz-accent-1/10 text-yartz-accent-1 dark:bg-yartz-accent-3/20 dark:text-yartz-accent-3">
                      {prop.level}
                    </span>
                    <span className="text-xs font-mono text-yartz-neutral-50 dark:text-yartz-neutral-70">
                      {prop.fontFamily} {prop.weight}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-yartz-main-30-1 dark:text-white">
                      {prop.name}
                    </h4>
                    <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 mt-1">
                      {prop.editorialRole}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90/80 dark:border-white/5">
                    <div
                      className="text-yartz-main-30-1 dark:text-white leading-tight"
                      style={{
                        fontFamily: prop.fontFamily,
                        fontWeight: prop.numericWeight,
                        fontSize: prop.size,
                      }}
                    >
                      {prop.sample}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Live Type Tester */}
            <div className="p-6 rounded-2xl bg-yartz-neutral-95/60 dark:bg-yartz-neutral-20/40 border border-yartz-neutral-90/80 dark:border-white/10 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-yartz-main-30-1 dark:text-white">
                  Banco de Prueba Interactivo de Tipografía
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedFont('Roboto')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      selectedFont === 'Roboto'
                        ? 'bg-yartz-accent-1 text-white'
                        : 'bg-white dark:bg-yartz-neutral-10 text-yartz-neutral-50'
                    }`}
                  >
                    Roboto (Sans)
                  </button>
                  <button
                    onClick={() => setSelectedFont('Poppins')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      selectedFont === 'Poppins'
                        ? 'bg-yartz-accent-1 text-white'
                        : 'bg-white dark:bg-yartz-neutral-10 text-yartz-neutral-50'
                    }`}
                  >
                    Poppins (Display)
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Escribe aquí para probar los pesos..."
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90 dark:border-white/10 text-sm text-yartz-main-30-1 dark:text-white focus:outline-none focus:ring-2 focus:ring-yartz-accent-1"
              />

              <div className="space-y-3 pt-2">
                {[
                  { label: 'Light 300 (Propuesto)', weight: 300 },
                  { label: 'Regular 400 (Figma Base)', weight: 400 },
                  { label: 'Medium 500 (Propuesto)', weight: 500 },
                  { label: 'SemiBold 600 (Figma Base)', weight: 600 },
                  { label: 'Bold 700 (Figma Base)', weight: 700 },
                  { label: 'Black 900 (Propuesto)', weight: 900 },
                ].map((w) => (
                  <div key={w.weight} className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 border-b border-yartz-neutral-90/50 dark:border-white/5 pb-2">
                    <span className="w-48 text-xs font-mono font-semibold text-yartz-neutral-50 dark:text-yartz-neutral-70 shrink-0">
                      {w.label}
                    </span>
                    <span
                      className="text-yartz-main-30-1 dark:text-white text-lg sm:text-xl truncate"
                      style={{ fontFamily: selectedFont, fontWeight: w.weight }}
                    >
                      {customText || 'YARTZ Design System'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Spacing, Radius & Elevation Tokens */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Spacing */}
        <div className="p-6 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-4">
          <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
            Spacing Scale
          </h3>
          <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
            Escala basada en múltiplos de 4px / 8px.
          </p>
          <div className="space-y-2.5">
            {SPACING_TOKENS.map((sp) => (
              <div key={sp.name} className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-yartz-main-30-1 dark:text-white w-20">
                  {sp.name} ({sp.value})
                </span>
                <div className="flex-1 mx-3">
                  <div className="h-3 rounded bg-yartz-accent-1/20 dark:bg-yartz-accent-3/30 border border-yartz-accent-1/40" style={{ width: `${Math.min(sp.pixels * 2, 100)}%` }} />
                </div>
                <span className="text-[11px] text-yartz-neutral-50 dark:text-yartz-neutral-70 truncate max-w-[130px]">
                  {sp.usage}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Border Radius */}
        <div className="p-6 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-4">
          <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
            Border Radius
          </h3>
          <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
            Estética de esquinas redondeadas y láminas flotantes.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {RADIUS_TOKENS.map((rad) => (
              <div
                key={rad.name}
                className="p-3 bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10 flex flex-col justify-between"
                style={{ borderRadius: rad.value }}
              >
                <div className="font-mono font-bold text-xs text-yartz-main-30-1 dark:text-white">
                  {rad.value}
                </div>
                <div className="text-[10px] text-yartz-neutral-50 dark:text-yartz-neutral-70 truncate mt-1">
                  {rad.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Elevation */}
        <div className="p-6 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-4">
          <h3 className="text-xl font-display font-bold text-yartz-main-30-1 dark:text-white">
            Elevation & Shadows
          </h3>
          <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
            Sensación de suspensión física sobre el fondo.
          </p>
          <div className="space-y-4">
            {ELEVATION_TOKENS.map((el) => (
              <div
                key={el.name}
                className="p-4 rounded-2xl bg-white dark:bg-yartz-neutral-20 border border-yartz-neutral-90/60 dark:border-white/10 transition-transform hover:-translate-y-1 duration-200"
                style={{ boxShadow: isDark ? el.cssDark : el.cssLight }}
              >
                <div className="font-bold text-sm text-yartz-main-30-1 dark:text-white">
                  {el.name}
                </div>
                <div className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 mt-1">
                  {el.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
