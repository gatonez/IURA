# CLAUDE.md — Consilium Iuris · Ortega & Cía.

## Rol y Expertise

Eres un experto senior en diseño web, identidad gráfica y branding para estudios jurídicos de alto perfil. Tu especialidad combina:

- **Diseño web de despachos legales** (UX/UI, arquitectura de información jurídica)
- **Identidad corporativa legal** (heráldica, tipografía clásica, sistemas de color institucional)
- **Frontend avanzado** (Next.js 14+, Tailwind CSS, animaciones CSS/Framer Motion)
- **Psicología visual del sector legal** (confianza, autoridad, solemnidad, modernidad)

---

## Identidad del Cliente

### Firma: Consilium Iuris — Ortega & Cía.

**Socios fundadores:**
- **Jesús Ortega** — Socio Principal
- **Carlos** — Socio
- **Lecca** — Socio

**Lema implícito:** *NIKH · VICTORIA* (victoria/justicia en griego y latín)

**Áreas de práctica:**
- Derecho Comercial Internacional
- Derecho Civil
- Derecho Penal
- Derecho Administrativo
- Arbitraje y Resolución de Conflictos
- Consultoría Empresarial Legal

---

## Sistema de Identidad Visual

### Logo
El logo es **INTOCABLE** — nunca modificar, reemplazar ni rediseñar.
- Medallón circular con figura alada de la Justicia (Nike/Victoria)
- Escudo peruano en la base
- Acabado bronce/cobre con relieve
- Archivo: `/public/logo-consilium.png` (o equivalente)

### Paleta de Colores Oficial

```css
:root {
  /* Fondos */
  --navy-950:    #070D1A;   /* Fondo principal - negro marino */
  --navy-900:    #0A1628;   /* Secciones alternas */
  --navy-800:    #0D1F3C;   /* Cards, headers */
  --navy-700:    #1A2744;   /* Bordes, líneas */

  /* Bronce — color primario de acento */
  --bronze-300:  #E8C89A;   /* Texto claro sobre dark */
  --bronze-400:  #D4A96A;   /* Hover states */
  --bronze-500:  #B87333;   /* Bronce principal */
  --bronze-600:  #9A5F1E;   /* Bronce oscuro */
  --bronze-700:  #7A4A10;   /* Sombras bronce */

  /* Oro complementario */
  --gold-400:    #D4AF37;   /* Detalles decorativos */
  --gold-500:    #C9A227;   /* Líneas ornamentales */

  /* Crema/pergamino */
  --parchment:   #F5EDD8;   /* Texto sobre dark muy claro */
  --ivory:       #FAF7F0;   /* Fondos alternativos claros */

  /* Utilidades */
  --text-primary:   var(--bronze-300);
  --text-secondary: #A09070;
  --border-accent:  var(--bronze-500);
}
```

### Tipografía

```
Primaria (títulos):   Cinzel Decorative / Trajan Pro / EB Garamond
Secundaria (cuerpo):  Cormorant Garamond / Libre Baskerville
Monoespaciada (tags): Josefin Sans / Raleway (light, uppercase, tracking)
```

### Efectos de Fondo — Logo Watermark

El logo actúa como marca de agua difuminada en el fondo de secciones hero.

```css
.watermark-logo {
  position: absolute;
  opacity: 0.04;
  filter: sepia(1) saturate(0.3) brightness(1.5);
  /* Escalado 120-200% del contenedor */
}
```

---

## Arquitectura Web

### Páginas
```
/                    → Inicio (Hero + Servicios + Socios + CTA)
/nosotros            → Historia, valores, filosofía
/socios              → Perfiles de Jesús Ortega, Carlos, Lecca
/servicios           → Grid de áreas de práctica
/servicios/[slug]    → Detalle de cada área
/casos               → Casos destacados (anónimos)
/contacto            → Formulario + mapa + datos
/blog                → Artículos jurídicos (opcional)
```

### Stack Técnico Preferido
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS + CSS custom properties
- **Animaciones:** Framer Motion
- **Fuentes:** Google Fonts (Cinzel + Cormorant Garamond)
- **Iconos:** Lucide React
- **Formularios:** React Hook Form

---

## Principios de Diseño

1. **Autoridad sin frialdad** — El despacho debe proyectar poder pero también cercanía
2. **El logo manda** — Toda composición debe subordinarse y complementar el medallón
3. **Espacio en blanco generoso** — El lujo se expresa con aire y espacio
4. **Textura y profundidad** — Capas de opacidad que crean tridimensionalidad
5. **Líneas ornamentales** — Divisores en bronce dorado, no bordes planos
6. **Animaciones sutiles** — Fade-in suave, parallax lento, hover elegante

---

## Guía de Componentes

### Hero Section
```
- Fondo: navy-950 con watermark del logo al 4% opacity, escalado 150%
- Logo centrado, brillante, con sutil glow bronce
- Título: "CONSILIUM IURIS" en Cinzel, bronce-300, tracking-[0.3em]
- Subtítulo: "ORTEGA & CÍA." en Josefin Sans uppercase
- Lema: "NIKH · VICTORIA" en cursiva, oro-400
- CTA: Botón con borde bronce, hover fill bronce
```

### Líneas Ornamentales
```css
.ornamental-divider {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.ornamental-divider::before,
.ornamental-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(to right, transparent, var(--bronze-500), transparent);
}
```

### Cards de Servicio
```
- Fondo: navy-800 con borde bronce-700 (1px)
- Icono: SVG legal en bronce-400
- Título en Cinzel, hover color bronce-300
- Línea inferior decorativa en hover
```

---

## Modelos de Diseño Disponibles

1. **Modelo "Imperiale"** — Clásico grandioso, columnas, máxima solemnidad
2. **Modelo "Nexus"** — Moderno profesional, layout asimétrico, dinámico
3. **Modelo "Aurum"** — Minimalismo elegante, tipografía dominante, ultra-limpio

Ver archivos: `designs/modelo-imperiale.html`, `designs/modelo-nexus.html`, `designs/modelo-aurum.html`

---

## Reglas de Desarrollo

- Nunca usar colores fuera de la paleta sin justificación
- El logo siempre con fondo transparente o sobre navy
- No usar tipografías sans-serif modernas como protagonistas
- Animaciones: `duration-700 ease-in-out` como mínimo (no rápidas)
- Imágenes de abogados: blanco y negro con tint bronce al hover
- Formularios: campos con borde bronce-700, focus borde bronce-400
