# Uptres Legal S.A.S. — Sitio Web

Sitio web de marketing para Uptres Legal S.A.S., firma de asesoría jurídica empresarial en Bogotá, Colombia.

## Stack

- **Astro 6** — generador de sitios estáticos
- **Tailwind CSS v4** — estilos vía plugin de Vite (sin `tailwind.config.mjs`)
- **Google Fonts** — Montserrat 400/500/700/800
- Sin backend — contacto directo por WhatsApp

## Páginas

| Ruta | Descripción |
|---|---|
| `/` | Home |
| `/servicios` | Nuestros Servicios |
| `/nosotros` | Equipo |
| `/contenido` | Blog / Actualidad Jurídica |
| `/contenido/[slug]` | Post individual |
| `/contacto` | Contacto |

## Comandos

```sh
npm install       # instalar dependencias
npm run dev       # servidor local en localhost:4321
npm run build     # build de producción → ./dist/
npm run preview   # previsualizar el build
```

## Colores del sistema de diseño

| Token | Valor | Uso |
|---|---|---|
| `navy` | `#0A2D4C` | Fondos oscuros, navbar |
| `gold` | `#C8A453` | Acentos, CTAs, hover |
| `light-blue` | `#C7CBF2` | Bordes sutiles |
| `dark-text` | `#3B4A56` | Texto secundario |

Los colores están definidos en `src/styles/global.css` dentro del bloque `@theme {}`.

## Publicar un artículo de blog

Crear un archivo `.md` en `src/content/blog/`:

```markdown
---
title: "Título del artículo"
date: 2025-06-01
excerpt: "Resumen breve para la card del blog."
category: "Laboral"
---

Contenido en Markdown aquí...
```

El artículo aparece automáticamente en `/contenido` y en `/contenido/[slug]`.

## Deploy

El proyecto es un sitio estático. Compatible con **Netlify**, **Vercel** o cualquier CDN.

```sh
npm run build   # genera ./dist/
```
