# lgjt-ui

Designgrund för mina projekt, i samma stil som lgjt.xyz. Ren CSS, Tailwind är frivilligt.

## Utan Tailwind

Lägg `lgjt.css`, `core.css` och `utilities.css` i samma mapp:

```html
<link rel="stylesheet" href="lgjt.css">
```

## Med Tailwind v4

```css
@import "tailwindcss";
@import "lgjt-ui/tailwind";
```

Mörkt läge är standard. Ljust läge: `<html data-theme="light">`.

Komponenter: `btn` (`btn-primary`, `btn-danger`), `input`, `label`, `card`,
`badge` (`badge-ok`, `-info`, `-warn`, `-danger`), `table`, `nav`, `section-title`.

## Exempel

Öppna `examples/index.html` i en webbläsare. Inget byggsteg behövs.
