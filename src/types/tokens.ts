export type WCAGLevel = 'AAA' | 'AA' | 'AA Large' | 'FAIL / Decoración';

export interface WCAGCompliance {
  ratio: number;
  level: WCAGLevel;
  note: string;
}

export interface AccessibleVariant {
  hex: string;
  name: string;
  reason: string;
  ratioLight: number;
  ratioDark: number;
}

export interface ColorToken {
  id: string;
  name: string;
  code: string;
  hex: string;
  rgb: string;
  textFigmaLabel?: string; // Lo que decía la etiqueta visual desactualizada en Figma
  note?: string;
  category: 'main' | 'accent' | 'neutral' | 'action' | 'gradient';
  wcagLight: WCAGCompliance; // Contraste contra fondo claro dominante #E3E4E8
  wcagDark: WCAGCompliance;  // Contraste contra fondo oscuro dominante #002834
  safeUsage: 'text-and-ui' | 'ui-and-large-text' | 'decoration-only';
  accessibleVariant?: AccessibleVariant; // Ajuste mínimo de luminosidad para cumplir AA
}

export interface GradientToken {
  id: string;
  name: string;
  css: string;
  stops: { position: number; hex: string }[];
  fromText: string;
  toText: string;
}

export interface TypographyToken {
  level: string;
  name: string;
  fontFamily: string;
  weight: string;
  numericWeight: number;
  size: string;
  lineHeight: string;
  sample: string;
  category: 'Heading' | 'Paragraph' | 'Button' | 'Tag' | 'Input' | 'Message';
  isRefinement?: boolean;
  editorialRole?: string;
}

export interface SpacingToken {
  name: string;
  value: string;
  pixels: number;
  usage: string;
}

export interface RadiusToken {
  name: string;
  value: string;
  pixels: number;
  usage: string;
}

export interface ElevationToken {
  name: string;
  cssLight: string;
  cssDark: string;
  description: string;
}
