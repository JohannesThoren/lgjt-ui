# lgjt-ui

Designgrund för mina projekt: ett tema för Tailwind CSS v4 i samma stil som lgjt.xyz.

## Användning

```css
@import "tailwindcss";
@import "./lgjt.css";
```

Mörkt läge är standard. Ljust läge: `<html data-theme="light">`.

Komponenter: `btn` (`btn-primary`, `btn-danger`), `input`, `label`, `card`,
`badge` (`badge-ok`, `-info`, `-warn`, `-danger`), `table`, `nav`, `section-title`.

## Exempel

Öppna `examples/index.html` i en webbläsare. Bygg om efter ändringar:

```sh
npm install
npm run build
```
