# YARTZ Design System — Source of Truth & WCAG 2.1 Specification

> **Documento Oficial de Especificación de Diseño de YARTZ**  
> **Fuente de Verdad Figma:** Archivo `YARTZ - Portfolio` (Páginas: `Cover` Node `3:13`, `Components` Node `15:3`, `Color Palette` Node `482:3942`, `Typography` Node `711:1993`, `UI Color Rules` Node `475:1716`, `Icons` Node `54:1203`).  
> **Nota crítica sobre colores:** Esta especificación documenta los valores reales de relleno (`fill`) extraídos directamente de los objetos del lienzo de Figma mediante la Figma Plugin API, sustituyendo los rótulos de texto visuales desactualizados o editados manualmente.

---

## 1. Arquitectura Cromática: Regla 60 - 30 - 10

La arquitectura visual de YARTZ se rige por la regla armónica `60 - 30 - 10`, garantizando contraste, jerarquía y descanso visual:

```
┌─────────────────────────────────┬──────────────────────┬──────────┐
│      60% Color Dominante        │  30% Color Estruct.  │ 10% Acent│
│   Superficies y Fondos Base     │  Tarjetas / Contenido│  Acciones│
└─────────────────────────────────┴──────────────────────┴──────────┘
```

### 1.1 Modo Claro (Light Mode)
- **60% Dominante:** `#E3E4E8` (`Main_60%_1` - Bone White / Lámina base limpia)
- **30% Estructural:** `#36454F` (`Main_30%_1` - Charcoal / Tipografía principal y contenedores estructurados)
- **10% Acento:** `#0C586D` (`Accent_1` - Deep Ocean Teal / Botones primarios, enlaces y estados destacados)
- **Lienzo de Presentación:** `#F0EFEF` (Fondo general con estética de láminas suspendidas)

### 1.2 Modo Oscuro (Dark Mode)
- **60% Dominante:** `#002834` (`Main_60%_2` - Deep Petrol Blue / Fondo profundo inmersivo)
- **30% Estructural:** `#F6F4F1` / `#CED4D5` / `#36454F` (Superficies de tarjeta contrastantes y legibilidad)
- **10% Acento:** `#0C586D` (`Accent_1` con texto blanco) / `#0087A1` (`Accent_3` - Vivid Cyan Teal para brillo en fondos oscuros)
- **Lienzo de Presentación:** `#1D1D1F` (Apple Dark Charcoal)

---

## 2. Paleta de Colores Extraída de Figma & Auditoría WCAG 2.1

A continuación se listan todos los tokens reales extraídos de Figma con su evaluación matemática de ratio de contraste WCAG 2.1 sobre la superficie dominante de **Modo Claro (`#E3E4E8`)** y de **Modo Oscuro (`#002834`)**.

> **Criterios WCAG 2.1:**
> - **Nivel AAA:** Ratio $\ge 7.0:1$ (Obligatorio para texto normal de alta prioridad).
> - **Nivel AA:** Ratio $\ge 4.5:1$ (Obligatorio para texto normal de cuerpo y controles).
> - **Nivel AA Large / UI:** Ratio $\ge 3.0:1$ (Válido para texto grande $\ge 18\text{pt}$ o $\ge 14\text{pt}$ bold, iconos y componentes UI interactivos).
> - **Bordes / Decoración:** Ratio $< 3.0:1$ (No apto para texto ni componentes interactivos esenciales; seguro únicamente para fondos sutiles, hover o divisores decorativos).

### 2.1 Colores Principales (`Color/Main`)

| Token | Nombre Figma | Color HEX Real | RGB Real | Ratio Claro (#E3E4E8) | Ratio Oscuro (#002834) | Nivel WCAG | Uso Aprobado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--color-main-60-1` | `Main_60%_1` | `#E3E4E8` | `rgb(227, 228, 232)` | 1.00:1 (Superficie) | 12.22:1 | **AAA** (en Oscuro) | Fondo dominante claro; texto/tarjetas en modo oscuro |
| `--color-main-60-2` | `Main_60%_2` | `#002834` | `rgb(0, 40, 52)` | 12.22:1 | 1.00:1 (Superficie) | **AAA** (en Claro) | Fondo dominante oscuro; texto de máximo contraste en claro |
| `--color-main-30-1` | `Main_30%_1` | `#36454F` | `rgb(54, 69, 79)` | 7.79:1 | 1.57:1 | **AAA** (en Claro) | Tipografía principal y títulos en claro; superficie en oscuro |
| `--color-main-30-2` | `Main_30%_2` | `#383F45` | `rgb(56, 63, 69)` | 8.41:1 | 1.45:1 | **AAA** (en Claro) | Tipografía secundaria y bordes en claro; superficie secundaria |

### 2.2 Colores de Acento (`Color/Accent`)

| Token | Nombre Figma | Color HEX Real | RGB Real | Ratio Claro | Ratio Oscuro | Nivel WCAG | Uso Aprobado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--color-accent-1` | `Accent_1` | `#0C586D` | `rgb(12, 88, 109)` | 6.28:1 | 1.95:1 | **AA** (en Claro) | Botón primario y enlaces en claro. Texto blanco sobre este botón da **7.98:1 (AAA)**. |
| `--color-accent-2` | `Accent_2` | `#086B82` | `rgb(8, 107, 130)` | 4.81:1 | 2.54:1 | **AA** (en Claro) | Hover en botones primarios y transiciones de gradiente. |
| `--color-accent-3` | `Accent_3` | `#0087A1` | `rgb(0, 135, 161)` | 3.32:1 | 3.68:1 | **AA Large / UI** | Highlights, badges activos y texto grande en fondo oscuro. |

> **Ajuste Mínimo WCAG 2.1 para `Accent_3` en texto:** Si se requiere usar `Accent_3` para cuerpo de texto normal en Modo Claro, se especifica la variante calibrada `--color-accent-3-accessible: #00738A` con ratio **4.52:1 (AA)**.

### 2.3 Escala Neutral (`Color/Neutral`)

| Token | Nombre Figma | HEX Real | RGB Real | Ratio Claro | Ratio Oscuro | Nivel WCAG | Uso Aprobado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--color-neutral-95` | `Neutral-95` | `#E2E7E9` | `rgb(226, 231, 233)` | 1.02:1 | 12.45:1 | **AAA** (en Oscuro) | Fondos sutiles en claro; texto principal en oscuro |
| `--color-neutral-90` | `Neutral-90` | `#CED4D5` | `rgb(206, 212, 213)` | 1.18:1 | 10.35:1 | **AAA** (en Oscuro) | Bordes de tarjetas en claro; texto secundario en oscuro |
| `--color-neutral-80` | `Neutral-80` | `#B9C0C2` | `rgb(185, 192, 194)` | 1.45:1 | 8.41:1 | **AAA** (en Oscuro) | Divisores e iconos inactivos en claro; texto legible en oscuro |
| `--color-neutral-70` | `Neutral-70` | `#A5ACAF` | `rgb(165, 172, 175)` | 1.81:1 | 6.74:1 | **AA** (en Oscuro) | Elementos desactivados en claro; texto terciario en oscuro |
| `--color-neutral-50` | `Neutral-50` | `#677275` | `rgb(103, 114, 117)` | 3.90:1 | 3.13:1 | **AA Large / UI** | Metadatos grandes y bordes activos en ambos modos |
| `--color-neutral-30` | `Neutral-30` | `#3E4A4F` | `rgb(62, 74, 79)` | 7.20:1 | 1.70:1 | **AAA** (en Claro) | Subtítulos y texto en claro; superficies en oscuro |
| `--color-neutral-20` | `Neutral-20` | `#2A373B` | `rgb(42, 55, 59)` | 9.68:1 | 1.26:1 | **AAA** (en Claro) | Texto de alto contraste en claro; tarjeta elevada en oscuro |
| `--color-neutral-10` | `Neutral-10` | `#152328` | `rgb(21, 35, 40)` | 12.69:1 | 1.04:1 | **AAA** (en Claro) | Texto primario en claro; fondo de navbar en oscuro |
| `--color-neutral-05` | `Neutral-05` | `#0D1416` | `rgb(13, 20, 22)` | 14.64:1 | 1.20:1 | **AAA** (en Claro) | Máximo contraste en claro; fondo profundo |

> **Ajuste Mínimo WCAG 2.1 para `Neutral-50`:** Para texto de cuerpo secundario normal sobre `#E3E4E8`, se introduce `--color-neutral-50-text: #5D686B` alcanzando **4.52:1 (AA)**.

### 2.4 Colores de Acción / Feedback (`Color/Action`)

| Token | Estado | Color Base (HEX) | Ratio Claro | Ratio Oscuro | Variante -2 (HEX) | Ratio Claro (-2) | Uso Recomendado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--color-error` | Error | `#E61C1F` | 3.63:1 (UI) | 3.36:1 (UI) | `#A62626` | **5.65:1 (AA)** | Base para bordes/iconos. Variante `-2` para texto de error en modo claro. |
| `--color-warning` | Warning | `#F2BD01` | 1.37:1 (Dec.) | **8.91:1 (AAA)** | `#D49900` | 1.98:1 / **6.18:1 (AA)** | En claro usar como chip/fill con texto oscuro (`#152328`). En oscuro es AAA para texto. |
| `--color-info` | Info | `#45B1E8` | 1.90:1 (Dec.) | **6.43:1 (AA)** | `#0C7CBB` | 3.58:1 (UI) | En claro usar como chip o icono. En oscuro es AA para texto. Texto claro accesible: `#096396` (4.65:1 AA). |
| `--color-success` | Success | `#09A04E` | 2.69:1 (Dec.) | **4.55:1 (AA)** | `#0A8E47` | 3.32:1 (UI) | Base para iconos/chips. En oscuro es AA. Texto claro accesible: `#077A3B` (4.52:1 AA). |

### 2.5 Gradientes Oficiales (`Color/Gradients`)
- **Gradient-1:** `linear-gradient(135deg, #0C586D 10%, #36454F 100%)` (Transición Accent 1 a Main 30-1)
- **Gradient-2:** `linear-gradient(135deg, #086B82 0%, #0C586D 100%)` (Transición Accent 2 a Accent 1)
- **Gradient-3:** `linear-gradient(135deg, #36454F 0%, #152328 100%)` (Transición Main 30-1 a Neutral 10)
- **Gradient-4:** `linear-gradient(135deg, #002834 0%, #CED4D5 100%)` (Transición Main 60-2 a Neutral 90)

---

## 3. Tipografía Oficial & Pesos Calibrados

### 3.1 Familias Tipográficas
- **Familia Primaria:** `Roboto, sans-serif` (Para títulos de interfaz, cuerpo de texto, botones, inputs y mensajes)
- **Familia Display / Brand:** `Poppins, sans-serif` (Para rótulos editoriales de sección y encabezados de alta escala)

### 3.2 Escala Oficial de Figma (6 Columnas)

#### Column 1: Headings (Roboto Bold & SemiBold)
- **H1:** Roboto Bold 48px / Line Height 52px (Tracking 0) — Título Hero y de máximo impacto
- **H2:** Roboto Bold 36px / Line Height 40px (Tracking 0) — Títulos de sección y láminas principales
- **H3:** Roboto SemiBold 24px / Line Height 28px (Tracking 0) — Subtítulos de tarjetas y módulos
- **H4:** Roboto SemiBold 16px / Line Height 20px (Tracking 0) — Encabezados compactos

#### Column 2: Paragraphs (Roboto Regular 400)
- **P1:** Roboto Regular 28px / Line Height 32px — Bajadas de título y citas editoriales
- **P2:** Roboto Regular 24px / Line Height 28px — Párrafos destacados en desktop
- **P3:** Roboto Regular 20px / Line Height 26px — Cuerpo de texto amplio
- **P4:** Roboto Regular 16px / Line Height 20px — Cuerpo de lectura estándar

#### Column 3: Buttons (Roboto Bold & SemiBold)
- **B1 (Primary / Large):** Roboto Bold 24px / Line Height 28px (Contenedor 60px altura)
- **B2 (Standard):** Roboto SemiBold 16px / Line Height 20px (Contenedor 46px altura)

#### Column 4: Tags & Badges (Roboto SemiBold 600)
- **T1:** Roboto SemiBold 18px / Line Height 24px — Etiquetas de estado o categoría prominentes
- **T2:** Roboto SemiBold 14px / Line Height 20px — Chips de filtro y metadatos compactos

#### Column 5: Inputs & Forms
- **Input Title (Label):** Roboto SemiBold 14px / Line Height 14px
- **Input Placeholder / Text:** Roboto SemiBold 20px / Line Height 20px
- **Input Info / Help:** Roboto Medium 12px / Line Height 12px

#### Column 6: Messages & Notifications
- **Msg - Title:** Roboto SemiBold 24px / Line Height 20px
- **Msg - Description:** Roboto Regular 18px / Line Height 20px
- **Msg - Info:** Roboto Regular 14px / Line Height 18px

### 3.3 Pesos Adicionales Incorporados (Libertad de Refinamiento)

Para otorgar mayor versatilidad editorial, contraste jerárquico y legibilidad en productos densos:

1. **Light 300 (`Roboto Light / Poppins Light`):**
   - **Uso:** Numeraciones de sección (`01`, `02`), subtítulos delicados y cifras numéricas de alta escala donde el peso Regular satura la página.
2. **Medium 500 (`Roboto Medium`):**
   - **Uso:** Enlaces de navegación, labels de botones secundarios y metadatos donde Regular (400) resulta excesivamente fino en monitores de alta densidad pero SemiBold (600) añade demasiado peso.
3. **Black 900 (`Poppins Black`):**
   - **Uso:** Rótulos de impacto supremo de marca, métricas porcentuales hero (`99.8%`) y declaraciones editoriales contundentes.

---

## 4. Spacing, Radii y Elevación

### 4.1 Spacing Scale
- `space-1`: 4px (Micro-espaciado, gaps internos de tags)
- `space-2`: 8px (Gap entre icono y texto, padding de chips)
- `space-3`: 12px (Padding vertical en botones estándar e inputs compactos)
- `space-4`: 16px (Padding estándar de tarjetas y márgenes móviles)
- `space-6`: 24px (Separación interna de módulos)
- `space-8`: 32px (Espaciado entre bloques y gutter tablet)
- `space-12`: 48px (Padding de láminas suspendidas y wireframes)
- `space-16`: 64px (Separación de organismos en desktop)
- `space-20`: 80px (Espaciado de secciones de página)

### 4.2 Border Radius
- **Pills / Tags T2:** `6px` / `9999px`
- **Inputs & Fields:** `8px`
- **Cards & Notifications:** `16px`
- **Buttons B1 / B2:** `24px` / `32px`
- **Láminas / Floating Sheets:** `32px` a `48px`

### 4.3 Sombras y Elevación
- **Card Floating:** `0 4px 20px -2px rgba(0, 40, 52, 0.06), 0 2px 6px -1px rgba(0, 40, 52, 0.04)`
- **Modal / Floating Bar:** `0 12px 32px -4px rgba(0, 40, 52, 0.12), 0 4px 12px -2px rgba(0, 40, 52, 0.08)`
- **Lámina Suspendida:** `0 20px 48px -12px rgba(0, 40, 52, 0.08), 0 4px 16px -2px rgba(0, 40, 52, 0.04)`

---

## 5. Principios de Movimiento (Emil Kowalski Design Engineering)

- **Feedback Físico en Botones:** `:active { transform: scale(0.97); }` con `transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1);`
- **Curva Ease-Out Suave:** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);`
- **Entradas Naturales:** Iniciar siempre en `scale(0.95)` con `opacity: 0` (nunca desde `scale(0)`).
- **Tiempos de Respuesta UI:** Transiciones entre `150ms` y `250ms` para sensación de respuesta instantánea.
- **Copy Feedback:** Notificación flotante de copiado HEX no intrusiva con auto-dismiss.
- **Accesibilidad de Foco:** Anillos de foco visibles `ring-2 ring-offset-2 ring-yartz-accent-1 dark:ring-yartz-accent-3` para navegación por teclado.
