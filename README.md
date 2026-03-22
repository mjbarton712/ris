# RIS Website Maintenance Guide

This site now has a lightweight Tailwind-powered CSS build flow with centralized theme tokens.

## Quick Start

```bash
npm install
npm run build:css
```

For active styling work:

```bash
npm run dev:css
```

## File Structure

- `index.html` → homepage (root)
- `pages/` → all non-home pages (`about`, `services`, `offices`, `employment`)
- `css/style.css` → existing main site styles
- `css/tailwind.src.css` → centralized theme tokens + reusable expansion classes
- `css/tailwind.css` → generated output (linked by all pages)
- `package.json` scripts:
  - `build:css` → production CSS build
  - `dev:css` → watch mode

### Routing Convention

- From `index.html`, link inner pages as `pages/<page>.html`
- From files in `pages/`, link home as `../index.html`
- From files in `pages/`, reference assets as `../css/...`, `../js/...`, `../images/...`

## Theme Control (Single Source)

Edit tokens in `css/tailwind.src.css`:

- `:root` = default RIS theme
- `[data-theme="slate"]` = optional alternate theme preset

Every page currently uses:

```html
<body data-theme="ris">
```

To switch to alternate preset on a page:

```html
<body data-theme="slate">
```

## Expansion Pattern

Use these reusable classes for new sections/components:

- `.tw-shell` → shared responsive container
- `.tw-card` / `.tw-card-hover` → card styles

All pages are now migrated to the primitive pattern (`.tw-shell`, `.tw-card`, etc.) for consistency and easier future updates.

## CSS Organization

- Shared/global styles live in `css/style.css`
- Theme tokens and Tailwind build entry live in `css/tailwind.src.css`
- Page files in `pages/` no longer include inline `<style>` blocks

This keeps styling changes centralized and easier to maintain over time.
