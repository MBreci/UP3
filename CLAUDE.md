# CLAUDE.md — Uptres Legal S.A.S.

## Stack y versiones

- **Astro 6** + **Tailwind CSS v4** (plugin de Vite, sin `tailwind.config.mjs`)
- Tailwind v4: los colores y tokens van en `src/styles/global.css` dentro del bloque `@theme {}`
- Content Collections: config en `src/content.config.ts` (no en `src/content/config.ts`)
- Posts accedidos con `post.id`, no `post.slug` (cambio de Astro 6)

## Estructura clave

```
src/
  components/
    Logo.astro          # SVG logo con soporte de modos de color
    Navbar.astro        # Transparente → navy al scroll, hamburger mobile
    Footer.astro
    WhatsAppButton.astro
  layouts/
    Layout.astro        # Base: Navbar + Footer + WhatsApp flotante
  pages/
    index.astro
    servicios.astro
    nosotros.astro
    contenido/
      index.astro       # Grid del blog
      [slug].astro      # Post individual
    contacto.astro
  content/
    blog/               # Archivos .md para posts del blog
  styles/
    global.css          # @theme con tokens de color + Montserrat import
public/
  logotransparent.png   # Logo PNG con transparencia
```

## Colores (definidos en global.css)

```css
--color-navy:      #0A2D4C   /* fondos oscuros */
--color-gold:      #C8A453   /* acentos, CTAs */
--color-light-blue:#C7CBF2   /* bordes */
--color-dark-text: #3B4A56   /* texto secundario */
```

En el brand el gold real es `#DBA865` (usado en el SVG del logo). En Tailwind se usa `#C8A453`.

## Logo (Logo.astro)

Componente SVG puro con props `size` (escala, default 1) y `mode`:
- `default` — gold + blanco (para fondos oscuros)
- `mono-light` — igual que default (gold + blanco)
- `mono-navy` — todo navy
- `mono-gold` — todo gold

El Navbar usa dos instancias: `mono-light` (fondo oscuro) y `default` (fondo claro). JS detecta el color de fondo del hero para alternar entre ellas.

## Servidor de desarrollo

```sh
npm run dev
```

Acceso por reverse proxy: `brecci.teemoboost.com` (configurado en `astro.config.mjs` → `vite.server.allowedHosts`).

## Contacto y datos reales pendientes

- **WhatsApp**: número placeholder `573000000000` — buscar y reemplazar con el real
- **Email**: footer usa `contacto@uptres.com`, página contacto usa `info@uptreslegal.com` — unificar con el real
- **Team**: fotos y bios de Karen, Julián y Miguel Breci Ramírez en `nosotros.astro` (placeholders)
- **LinkedIn**: link placeholder en `contacto.astro`

## Blog

Para publicar: agregar `.md` en `src/content/blog/` con frontmatter `title`, `date`, `excerpt`, `category`.
