import { ColorToken, GradientToken, TypographyToken, SpacingToken, RadiusToken, ElevationToken } from '../types/tokens';

export const MAIN_COLORS: ColorToken[] = [
  {
    id: 'main-60-1',
    name: 'Main_60%_1',
    code: 'Bone White',
    hex: '#E3E4E8',
    rgb: 'rgb(227, 228, 232)',
    textFigmaLabel: 'Bone_White / E3E4E8',
    note: 'Lámina y base dominante en Modo Claro (60%). Superficie limpia de descanso.',
    category: 'main',
    wcagLight: { ratio: 1.0, level: 'FAIL / Decoración', note: 'Color de fondo base (superficie)' },
    wcagDark: { ratio: 12.22, level: 'AAA', note: 'Texto y láminas en Modo Oscuro' },
    safeUsage: 'ui-and-large-text'
  },
  {
    id: 'main-60-2',
    name: 'Main_60%_2',
    code: 'Deep Petrol Blue',
    hex: '#002834',
    rgb: 'rgb(0, 40, 52)',
    textFigmaLabel: 'F0F2F0 (Editado visualmente en Figma)',
    note: 'Fondo dominante en Modo Oscuro (60%) — Extraído del relleno real (fill) de Figma.',
    category: 'main',
    wcagLight: { ratio: 12.22, level: 'AAA', note: 'Texto de máximo contraste en Claro' },
    wcagDark: { ratio: 1.0, level: 'FAIL / Decoración', note: 'Color de fondo base oscuro' },
    safeUsage: 'text-and-ui'
  },
  {
    id: 'main-30-1',
    name: 'Main_30%_1',
    code: 'Charcoal',
    hex: '#36454F',
    rgb: 'rgb(54, 69, 79)',
    textFigmaLabel: 'Charcoal / 36454F',
    note: 'Color estructural primario (30%): tipografía principal y contenedores estructurados.',
    category: 'main',
    wcagLight: { ratio: 7.79, level: 'AAA', note: 'Excelente contraste en texto y títulos' },
    wcagDark: { ratio: 1.57, level: 'FAIL / Decoración', note: 'Solo para superficies/bordes en oscuro' },
    safeUsage: 'text-and-ui'
  },
  {
    id: 'main-30-2',
    name: 'Main_30%_2',
    code: 'Charcoal Heather',
    hex: '#383F45',
    rgb: 'rgb(56, 63, 69)',
    textFigmaLabel: 'Charcoal_Heather / 383F45',
    note: 'Color estructural secundario para elevación, tarjetas secundarias y bordes.',
    category: 'main',
    wcagLight: { ratio: 8.41, level: 'AAA', note: 'Texto y bordes estructurados' },
    wcagDark: { ratio: 1.45, level: 'FAIL / Decoración', note: 'Superficie secundaria en modo oscuro' },
    safeUsage: 'text-and-ui'
  }
];

export const ACCENT_COLORS: ColorToken[] = [
  {
    id: 'accent-1',
    name: 'Accent_1',
    code: 'Deep Ocean Teal',
    hex: '#0C586D',
    rgb: 'rgb(12, 88, 109)',
    textFigmaLabel: 'EB6137 (Editado visualmente en Figma)',
    note: 'Acento principal (10%): Botones primarios, enlaces y CTAs destacados.',
    category: 'accent',
    wcagLight: { ratio: 6.28, level: 'AA', note: 'Aprobado para texto y botones primarios (blanco sobre este acento da 7.98:1 AAA)' },
    wcagDark: { ratio: 1.95, level: 'FAIL / Decoración', note: 'En modo oscuro usar como relleno de botón con texto blanco o Accent_3' },
    safeUsage: 'text-and-ui'
  },
  {
    id: 'accent-2',
    name: 'Accent_2',
    code: 'Medium Petrol Teal',
    hex: '#086B82',
    rgb: 'rgb(8, 107, 130)',
    textFigmaLabel: 'F3824B (Editado visualmente en Figma)',
    note: 'Hover de acentos y transiciones de gradiente.',
    category: 'accent',
    wcagLight: { ratio: 4.81, level: 'AA', note: 'Aprobado para enlaces y botones' },
    wcagDark: { ratio: 2.54, level: 'FAIL / Decoración', note: 'Decoración o gradiente en modo oscuro' },
    safeUsage: 'text-and-ui'
  },
  {
    id: 'accent-3',
    name: 'Accent_3',
    code: 'Vivid Cyan Teal',
    hex: '#0087A1',
    rgb: 'rgb(0, 135, 161)',
    textFigmaLabel: 'FFAA60 (Editado visualmente en Figma)',
    note: 'Acento de alto brillo para Modo Oscuro, badges activos y componentes UI grandes.',
    category: 'accent',
    wcagLight: { ratio: 3.32, level: 'AA Large', note: 'Aprobado para componentes UI y texto grande (≥18pt)' },
    wcagDark: { ratio: 3.68, level: 'AA Large', note: 'Destacados y badges en fondo petrol' },
    safeUsage: 'ui-and-large-text',
    accessibleVariant: {
      hex: '#00738A',
      name: 'Accent_3_Accessible',
      reason: 'Ajuste mínimo de luminosidad para cumplir AA (≥4.5:1) en texto normal en Modo Claro.',
      ratioLight: 4.52,
      ratioDark: 2.70
    }
  }
];

export const NEUTRAL_COLORS: ColorToken[] = [
  {
    id: 'neutral-95',
    name: 'Neutral-95',
    code: 'White 95%',
    hex: '#E2E7E9',
    rgb: 'rgb(226, 231, 233)',
    category: 'neutral',
    wcagLight: { ratio: 1.02, level: 'FAIL / Decoración', note: 'Fondos sutiles y hover de filas' },
    wcagDark: { ratio: 12.45, level: 'AAA', note: 'Texto principal en Modo Oscuro' },
    safeUsage: 'decoration-only'
  },
  {
    id: 'neutral-90',
    name: 'Neutral-90',
    code: 'White 90%',
    hex: '#CED4D5',
    rgb: 'rgb(206, 212, 213)',
    category: 'neutral',
    wcagLight: { ratio: 1.18, level: 'FAIL / Decoración', note: 'Bordes de contenedores e inputs inactivos' },
    wcagDark: { ratio: 10.35, level: 'AAA', note: 'Texto secundario en Modo Oscuro' },
    safeUsage: 'decoration-only'
  },
  {
    id: 'neutral-80',
    name: 'Neutral-80',
    code: 'White 80%',
    hex: '#B9C0C2',
    rgb: 'rgb(185, 192, 194)',
    category: 'neutral',
    wcagLight: { ratio: 1.45, level: 'FAIL / Decoración', note: 'Líneas divisorias e iconos inactivos' },
    wcagDark: { ratio: 8.41, level: 'AAA', note: 'Texto secundario y metadatos en Oscuro' },
    safeUsage: 'decoration-only'
  },
  {
    id: 'neutral-70',
    name: 'Neutral-70',
    code: 'White 70%',
    hex: '#A5ACAF',
    rgb: 'rgb(165, 172, 175)',
    category: 'neutral',
    wcagLight: { ratio: 1.81, level: 'FAIL / Decoración', note: 'Desactivados y bordes neutros' },
    wcagDark: { ratio: 6.74, level: 'AA', note: 'Texto terciario en Modo Oscuro' },
    safeUsage: 'decoration-only'
  },
  {
    id: 'neutral-50',
    name: 'Neutral-50',
    code: 'White 50%',
    hex: '#677275',
    rgb: 'rgb(103, 114, 117)',
    category: 'neutral',
    wcagLight: { ratio: 3.90, level: 'AA Large', note: 'Pasa para texto grande (≥18pt) y bordes UI' },
    wcagDark: { ratio: 3.13, level: 'AA Large', note: 'Pasa para iconos y bordes activos' },
    safeUsage: 'ui-and-large-text',
    accessibleVariant: {
      hex: '#5D686B',
      name: 'Neutral-50-Text',
      reason: 'Ajuste mínimo de luminosidad para cumplir AA (4.52:1) en cuerpo de texto secundario sobre #E3E4E8.',
      ratioLight: 4.52,
      ratioDark: 2.71
    }
  },
  {
    id: 'neutral-30',
    name: 'Neutral-30',
    code: 'White 30%',
    hex: '#3E4A4F',
    rgb: 'rgb(62, 74, 79)',
    category: 'neutral',
    wcagLight: { ratio: 7.20, level: 'AAA', note: 'Subtítulos y captions en Modo Claro' },
    wcagDark: { ratio: 1.70, level: 'FAIL / Decoración', note: 'Superficies y divisiones en Modo Oscuro' },
    safeUsage: 'text-and-ui'
  },
  {
    id: 'neutral-20',
    name: 'Neutral-20',
    code: 'White 20%',
    hex: '#2A373B',
    rgb: 'rgb(42, 55, 59)',
    category: 'neutral',
    wcagLight: { ratio: 9.68, level: 'AAA', note: 'Texto de alto contraste en Modo Claro' },
    wcagDark: { ratio: 1.26, level: 'FAIL / Decoración', note: 'Superficie de tarjeta elevada en Oscuro' },
    safeUsage: 'text-and-ui'
  },
  {
    id: 'neutral-10',
    name: 'Neutral-10',
    code: 'White 10%',
    hex: '#152328',
    rgb: 'rgb(21, 35, 40)',
    category: 'neutral',
    wcagLight: { ratio: 12.69, level: 'AAA', note: 'Texto primario en Modo Claro' },
    wcagDark: { ratio: 1.04, level: 'FAIL / Decoración', note: 'Fondo de barra de navegación en Oscuro' },
    safeUsage: 'text-and-ui'
  },
  {
    id: 'neutral-05',
    name: 'Neutral-05',
    code: 'White 5%',
    hex: '#0D1416',
    rgb: 'rgb(13, 20, 22)',
    category: 'neutral',
    wcagLight: { ratio: 14.64, level: 'AAA', note: 'Máximo contraste sobre claro' },
    wcagDark: { ratio: 1.20, level: 'FAIL / Decoración', note: 'Superficie de profundidad máxima' },
    safeUsage: 'text-and-ui'
  }
];

export const ACTION_COLORS: ColorToken[] = [
  {
    id: 'action-error',
    name: 'Error',
    code: 'Red Vivid',
    hex: '#E61C1F',
    rgb: 'rgb(230, 28, 31)',
    note: 'Alertas de error, bordes e iconos críticos.',
    category: 'action',
    wcagLight: { ratio: 3.63, level: 'AA Large', note: 'Aprobado para iconos y componentes UI' },
    wcagDark: { ratio: 3.36, level: 'AA Large', note: 'Aprobado para iconos en modo oscuro' },
    safeUsage: 'ui-and-large-text'
  },
  {
    id: 'action-error-2',
    name: 'Error-2',
    code: 'Deep Crimson',
    hex: '#A62626',
    rgb: 'rgb(166, 38, 38)',
    note: 'Variante segura para texto de mensajes de error en Modo Claro.',
    category: 'action',
    wcagLight: { ratio: 5.65, level: 'AA', note: 'Cumple AA (5.65:1) para texto normal sobre fondo claro' },
    wcagDark: { ratio: 2.16, level: 'FAIL / Decoración', note: 'Solo para fondos de banner en oscuro' },
    safeUsage: 'text-and-ui'
  },
  {
    id: 'action-warning',
    name: 'Warning',
    code: 'Amber Gold',
    hex: '#F2BD01',
    rgb: 'rgb(242, 189, 1)',
    note: 'Base de advertencia. En badges debe usarse con texto oscuro (#152328).',
    category: 'action',
    wcagLight: { ratio: 1.37, level: 'FAIL / Decoración', note: 'No usar como texto en fondo claro; usar como chip/fill con texto oscuro' },
    wcagDark: { ratio: 8.91, level: 'AAA', note: 'Excelente contraste de texto en fondo oscuro' },
    safeUsage: 'ui-and-large-text',
    accessibleVariant: {
      hex: '#7C5700',
      name: 'Warning-Text-Accessible',
      reason: 'Ajuste mínimo de luminosidad para texto de advertencia legible sobre fondo claro.',
      ratioLight: 5.14,
      ratioDark: 2.38
    }
  },
  {
    id: 'action-warning-2',
    name: 'Warning-2',
    code: 'Deep Amber',
    hex: '#D49900',
    rgb: 'rgb(212, 153, 0)',
    note: 'Variante oscura para bordes de advertencia.',
    category: 'action',
    wcagLight: { ratio: 1.98, level: 'FAIL / Decoración', note: 'Bordes o acentos en claro' },
    wcagDark: { ratio: 6.18, level: 'AA', note: 'Cumple AA para texto en fondo oscuro' },
    safeUsage: 'ui-and-large-text'
  },
  {
    id: 'action-info',
    name: 'Info',
    code: 'Sky Blue',
    hex: '#45B1E8',
    rgb: 'rgb(69, 177, 232)',
    note: 'Notificaciones informativas e iconos.',
    category: 'action',
    wcagLight: { ratio: 1.90, level: 'FAIL / Decoración', note: 'Usar como chip o icono' },
    wcagDark: { ratio: 6.43, level: 'AA', note: 'Excelente legibilidad en fondo oscuro' },
    safeUsage: 'ui-and-large-text'
  },
  {
    id: 'action-info-2',
    name: 'Info-2',
    code: 'Deep Blue',
    hex: '#0C7CBB',
    rgb: 'rgb(12, 124, 187)',
    note: 'Variante para texto y bordes informativos en Modo Claro.',
    category: 'action',
    wcagLight: { ratio: 3.58, level: 'AA Large', note: 'Cumple AA Large; en blanco da 4.55:1 AA' },
    wcagDark: { ratio: 3.41, level: 'AA Large', note: 'Componentes UI en oscuro' },
    safeUsage: 'ui-and-large-text',
    accessibleVariant: {
      hex: '#096396',
      name: 'Info-Text-Accessible',
      reason: 'Ajuste mínimo de luminosidad para texto normal de información en Modo Claro.',
      ratioLight: 4.65,
      ratioDark: 2.63
    }
  },
  {
    id: 'action-success',
    name: 'Success',
    code: 'Emerald Green',
    hex: '#09A04E',
    rgb: 'rgb(9, 160, 78)',
    note: 'Confirmaciones, validaciones exitosas e insignias.',
    category: 'action',
    wcagLight: { ratio: 2.69, level: 'FAIL / Decoración', note: 'Usar como fill de badge o icono en claro' },
    wcagDark: { ratio: 4.55, level: 'AA', note: 'Cumple AA para texto en fondo oscuro' },
    safeUsage: 'ui-and-large-text',
    accessibleVariant: {
      hex: '#077A3B',
      name: 'Success-Text-Accessible',
      reason: 'Ajuste mínimo de luminosidad para texto normal de éxito en Modo Claro.',
      ratioLight: 4.52,
      ratioDark: 2.71
    }
  },
  {
    id: 'action-success-2',
    name: 'Success-2',
    code: 'Forest Green',
    hex: '#0A8E47',
    rgb: 'rgb(10, 142, 71)',
    note: 'Variante para bordes e iconos de confirmación.',
    category: 'action',
    wcagLight: { ratio: 3.32, level: 'AA Large', note: 'Cumple AA Large para componentes UI' },
    wcagDark: { ratio: 3.68, level: 'AA Large', note: 'Componentes UI en fondo oscuro' },
    safeUsage: 'ui-and-large-text'
  }
];

export const GRADIENTS: GradientToken[] = [
  {
    id: 'gradient-1',
    name: 'Gradient-1',
    css: 'linear-gradient(135deg, #0C586D 10%, #36454F 100%)',
    stops: [
      { position: 0.1, hex: '#0C586D' },
      { position: 1.0, hex: '#36454F' }
    ],
    fromText: 'Accent_1 (#0C586D)',
    toText: 'Main_30%_1 (#36454F)'
  },
  {
    id: 'gradient-2',
    name: 'Gradient-2',
    css: 'linear-gradient(135deg, #086B82 0%, #0C586D 100%)',
    stops: [
      { position: 0.0, hex: '#086B82' },
      { position: 1.0, hex: '#0C586D' }
    ],
    fromText: 'Accent_2 (#086B82)',
    toText: 'Accent_1 (#0C586D)'
  },
  {
    id: 'gradient-3',
    name: 'Gradient-3',
    css: 'linear-gradient(135deg, #36454F 0%, #152328 100%)',
    stops: [
      { position: 0.0, hex: '#36454F' },
      { position: 1.0, hex: '#152328' }
    ],
    fromText: 'Main_30%_1 (#36454F)',
    toText: 'Neutral-10 (#152328)'
  },
  {
    id: 'gradient-4',
    name: 'Gradient-4',
    css: 'linear-gradient(135deg, #002834 0%, #CED4D5 100%)',
    stops: [
      { position: 0.0, hex: '#002834' },
      { position: 1.0, hex: '#CED4D5' }
    ],
    fromText: 'Main_60%_2 (#002834)',
    toText: 'Neutral-90 (#CED4D5)'
  }
];

export const TYPOGRAPHY_COLUMNS: { name: string; items: TypographyToken[] }[] = [
  {
    name: 'Heading',
    items: [
      { level: 'H1', name: 'Heading 1', fontFamily: 'Roboto', weight: 'Bold (700)', numericWeight: 700, size: '48px', lineHeight: '52px', sample: 'YARTZ Design System', category: 'Heading', editorialRole: 'Título hero y encabezado de mayor impacto' },
      { level: 'H2', name: 'Heading 2', fontFamily: 'Roboto', weight: 'Bold (700)', numericWeight: 700, size: '36px', lineHeight: '40px', sample: 'Editorial & Legal Platform', category: 'Heading', editorialRole: 'Títulos de sección y láminas' },
      { level: 'H3', name: 'Heading 3', fontFamily: 'Roboto', weight: 'SemiBold (600)', numericWeight: 600, size: '24px', lineHeight: '28px', sample: 'Component Architecture', category: 'Heading', editorialRole: 'Subtítulos de tarjetas y módulos' },
      { level: 'H4', name: 'Heading 4', fontFamily: 'Roboto', weight: 'SemiBold (600)', numericWeight: 600, size: '16px', lineHeight: '20px', sample: 'Micro-interaction details', category: 'Heading', editorialRole: 'Encabezados compactos e ítems de lista' },
    ]
  },
  {
    name: 'Paragraph',
    items: [
      { level: 'P1', name: 'Paragraphs 1', fontFamily: 'Roboto', weight: 'Regular (400)', numericWeight: 400, size: '28px', lineHeight: '32px', sample: 'La claridad visual genera confianza duradera.', category: 'Paragraph', editorialRole: 'Bajadas de título y citas editoriales' },
      { level: 'P2', name: 'Paragraphs 2', fontFamily: 'Roboto', weight: 'Regular (400)', numericWeight: 400, size: '24px', lineHeight: '28px', sample: 'Nuestra plataforma simplifica cada trámite con total seguridad.', category: 'Paragraph', editorialRole: 'Párrafos destacados en desktop' },
      { level: 'P3', name: 'Paragraphs 3', fontFamily: 'Roboto', weight: 'Regular (400)', numericWeight: 400, size: '20px', lineHeight: '26px', sample: 'Reglas de color 60-30-10 para una experiencia armónica y libre de fatiga.', category: 'Paragraph', editorialRole: 'Cuerpo de texto amplio' },
      { level: 'P4', name: 'Paragraphs 4', fontFamily: 'Roboto', weight: 'Regular (400)', numericWeight: 400, size: '16px', lineHeight: '20px', sample: 'Especificación atómica completa para producto y diseño web.', category: 'Paragraph', editorialRole: 'Cuerpo de lectura estándar' },
    ]
  },
  {
    name: 'Button',
    items: [
      { level: 'B1', name: 'Button 1 (Large)', fontFamily: 'Roboto', weight: 'Bold (700)', numericWeight: 700, size: '24px', lineHeight: '28px', sample: 'Agendar Reunión', category: 'Button', editorialRole: 'CTA principal de alta jerarquía (60px altura)' },
      { level: 'B2', name: 'Button 2 (Standard)', fontFamily: 'Roboto', weight: 'SemiBold (600)', numericWeight: 600, size: '16px', lineHeight: '20px', sample: 'Continuar Proceso', category: 'Button', editorialRole: 'Botón estándar para formularios y listas (46px altura)' },
    ]
  },
  {
    name: 'Tag',
    items: [
      { level: 'T1', name: 'Tag 1 (Large)', fontFamily: 'Roboto', weight: 'SemiBold (600)', numericWeight: 600, size: '18px', lineHeight: '24px', sample: 'Servicio Notarial', category: 'Tag', editorialRole: 'Etiqueta de estado o categoría prominente' },
      { level: 'T2', name: 'Tag 2 (Standard)', fontFamily: 'Roboto', weight: 'SemiBold (600)', numericWeight: 600, size: '14px', lineHeight: '20px', sample: 'Legal Tech', category: 'Tag', editorialRole: 'Chips de filtro y metadatos compactos' },
    ]
  },
  {
    name: 'Input',
    items: [
      { level: 'Title', name: 'Input - Title', fontFamily: 'Roboto', weight: 'SemiBold (600)', numericWeight: 600, size: '14px', lineHeight: '14px', sample: 'Correo Electrónico:', category: 'Input', editorialRole: 'Label superior de campo' },
      { level: 'Placeholder', name: 'Input - Placeholder', fontFamily: 'Roboto', weight: 'SemiBold (600)', numericWeight: 600, size: '20px', lineHeight: '20px', sample: 'usuario@dominio.com', category: 'Input', editorialRole: 'Texto dentro del control' },
      { level: 'Info', name: 'Input - Info', fontFamily: 'Roboto', weight: 'Medium (500)', numericWeight: 500, size: '12px', lineHeight: '12px', sample: 'Correo no válido o incompleto', category: 'Input', editorialRole: 'Ayuda contextual o mensaje de error' },
    ]
  },
  {
    name: 'Message',
    items: [
      { level: 'Msg-Title', name: 'Msg - Title', fontFamily: 'Roboto', weight: 'SemiBold (600)', numericWeight: 600, size: '24px', lineHeight: '20px', sample: 'Documento Notarial Aprobado', category: 'Message', editorialRole: 'Título de banner o modal de notificación' },
      { level: 'Msg-Desc', name: 'Msg - Description', fontFamily: 'Roboto', weight: 'Regular (400)', numericWeight: 400, size: '18px', lineHeight: '20px', sample: 'Su cita virtual ha sido agendada con éxito para el viernes.', category: 'Message', editorialRole: 'Cuerpo descriptivo de la notificación' },
      { level: 'Msg-Info', name: 'Msg - Info', fontFamily: 'Roboto', weight: 'Regular (400)', numericWeight: 400, size: '14px', lineHeight: '18px', sample: 'Recibirá un correo con la confirmación oficial.', category: 'Message', editorialRole: 'Pie de ayuda o notas accesorias' },
    ]
  }
];

export const PROPOSED_TYPOGRAPHY_WEIGHTS: TypographyToken[] = [
  {
    level: 'Light 300',
    name: 'Editorial Delicate',
    fontFamily: 'Roboto',
    weight: 'Light (300)',
    numericWeight: 300,
    size: '32px',
    lineHeight: '38px',
    sample: '01. Métricas Notariales y Tiempos de Respuesta',
    category: 'Heading',
    isRefinement: true,
    editorialRole: 'Propuesta para numeraciones de índice, subtítulos editoriales y KPIs de alta escala sin saturar el peso visual.'
  },
  {
    level: 'Medium 500',
    name: 'Interface Bridge',
    fontFamily: 'Roboto',
    weight: 'Medium (500)',
    numericWeight: 500,
    size: '15px',
    lineHeight: '22px',
    sample: 'Firmas digitales cifradas bajo el protocolo SHA-256.',
    category: 'Paragraph',
    isRefinement: true,
    editorialRole: 'Propuesta para navegación, etiquetas de datos densos y enlaces donde Regular (400) es muy fino y SemiBold (600) es muy pesado.'
  },
  {
    level: 'Black 900',
    name: 'Display Impact',
    fontFamily: 'Poppins',
    weight: 'Black (900)',
    numericWeight: 900,
    size: '56px',
    lineHeight: '60px',
    sample: '99.8% CERTEZA JURÍDICA',
    category: 'Heading',
    isRefinement: true,
    editorialRole: 'Propuesta para hero claims, porcentajes de impacto y rótulos de marca de alta presencia editorial.'
  }
];

export const SPACING_TOKENS: SpacingToken[] = [
  { name: 'space-1', value: '4px', pixels: 4, usage: 'Micro-espaciado, gaps de tags' },
  { name: 'space-2', value: '8px', pixels: 8, usage: 'Gap entre icono y texto, padding interno' },
  { name: 'space-3', value: '12px', pixels: 12, usage: 'Padding vertical en inputs y botones compactos' },
  { name: 'space-4', value: '16px', pixels: 16, usage: 'Padding estándar de tarjetas y paddings de layout móvil' },
  { name: 'space-6', value: '24px', pixels: 24, usage: 'Separación entre secciones de tarjeta' },
  { name: 'space-8', value: '32px', pixels: 32, usage: 'Espaciado entre bloques y gutter tablet' },
  { name: 'space-12', value: '48px', pixels: 48, usage: 'Padding de láminas suspendidas y wireframes' },
  { name: 'space-16', value: '64px', pixels: 64, usage: 'Separación de organismos en desktop' },
  { name: 'space-20', value: '80px', pixels: 80, usage: 'Espaciado de secciones principales' }
];

export const RADIUS_TOKENS: RadiusToken[] = [
  { name: 'radius-sm', value: '6px', pixels: 6, usage: 'Badges y tags T2 compactos' },
  { name: 'radius-md', value: '8px', pixels: 8, usage: 'Inputs, controles y menús desplegables' },
  { name: 'radius-lg', value: '16px', pixels: 16, usage: 'Tarjetas, modales y banners de notificación' },
  { name: 'radius-xl', value: '24px', pixels: 24, usage: 'Botones B1 primarios y píldoras métricas' },
  { name: 'radius-2xl', value: '32px', pixels: 32, usage: 'Botones B2 estándar y contenedores curvos' },
  { name: 'radius-sheet', value: '48px', pixels: 48, usage: 'Láminas suspendidas (estética Figma)' },
  { name: 'radius-full', value: '9999px', pixels: 9999, usage: 'Pills, avatars y selectores de tema' }
];

export const ELEVATION_TOKENS: ElevationToken[] = [
  {
    name: 'Card Floating',
    cssLight: '0 4px 20px -2px rgba(0, 40, 52, 0.06), 0 2px 6px -1px rgba(0, 40, 52, 0.04)',
    cssDark: '0 4px 20px -2px rgba(0, 0, 0, 0.35)',
    description: 'Elevación suave para tarjetas de servicio y módulos secundarios.'
  },
  {
    name: 'Modal / Floating Bar',
    cssLight: '0 12px 32px -4px rgba(0, 40, 52, 0.12), 0 4px 12px -2px rgba(0, 40, 52, 0.08)',
    cssDark: '0 12px 36px -4px rgba(0, 0, 0, 0.55)',
    description: 'Elevación media para barra de navegación fija y ventanas modales.'
  },
  {
    name: 'Lámina Suspendida',
    cssLight: '0 20px 48px -12px rgba(0, 40, 52, 0.08), 0 4px 16px -2px rgba(0, 40, 52, 0.04)',
    cssDark: '0 24px 60px -12px rgba(0, 0, 0, 0.65)',
    description: 'Elevación principal de lámina YARTZ, emulando hojas de diseño flotando sobre el lienzo.'
  }
];
