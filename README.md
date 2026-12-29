# lgjt-ui

Designgrund för mina projekt, i samma stil som lgjt.xyz. Ren CSS, Tailwind är frivilligt.

## Så ser det ut

### Mörkt, grön (standard)

![Mörkt, grön (standard)](docs/dark.png)

### Ljust, grön

![Ljust, grön](docs/light.png)

### Mörkt, neutral

![Mörkt, neutral](docs/dark-neutral.png)

### Ljust, neutral

![Ljust, neutral](docs/light-neutral.png)

### Komponenter

![Komponenter](docs/komponenter.png)

### Komponenter, neutral

![Komponenter, neutral](docs/komponenter-neutral.png)

### Formulär

![Formulär](docs/formular.png)

### Formulär, neutral

![Formulär, neutral](docs/formular-neutral.png)

### Dialog

![Dialog](docs/dialog.png)

## En enda fil

`dist/<version>/lgjt.min.css` innehåller allt. Lägg upp mappen på din CDN och länka in den:

```html
<link rel="stylesheet" href="https://cdn.lgjt.xyz/lgjt-ui/0.3.0/lgjt.min.css">
```

Bygg om med `npm run build` och höj versionen i `package.json` vid ändringar.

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

Grön palett är standard. Helt gråskalig: `<html data-accent="neutral">`. Går att
kombinera med temat.

Komponenter: `btn` (`btn-primary`, `btn-danger`), `input`, `label`, `card`,
`badge` (`badge-ok`, `-info`, `-warn`, `-danger`), `table`, `nav`, `section-title`,
`section-head`, `btn-sm`, `btn-ghost`, `input-lg`, `kbd`, `card-link`, `brand`, `dialog`.

## Komponenter

### Knappar

```html
<button class="btn btn-primary">Spara</button>
<button class="btn">Avbryt</button>
<button class="btn btn-danger">Ta bort</button>
```

### Statusmärken

Para alltid färgen med text eller ikon.

```html
<span class="badge badge-ok">✓ ok</span>
<span class="badge badge-info">↻ uppdaterar</span>
<span class="badge badge-warn">▲ varning</span>
<span class="badge badge-danger">✕ fel</span>
```

### Kort

```html
<div class="card">
  <div class="label">cpu</div>
  <div class="font-mono text-2xl">23 %</div>
  <span class="badge badge-ok">✓ ok</span>
</div>
```

### Formulär

```html
<label class="label" for="namn">servernamn</label>
<input class="input" id="namn" placeholder="t.ex. tellus">
```

### Tabell

```html
<table class="table">
  <thead><tr><th>tjänst</th><th>status</th></tr></thead>
  <tbody>
    <tr><td>nginx</td><td><span class="badge badge-ok">✓ ok</span></td></tr>
  </tbody>
</table>
```

### Navigation och rubrik

```html
<nav class="nav">
  <a href="#" aria-current="page">/översikt</a>
  <a href="#">/loggar</a>
</nav>
<h2 class="section-title">tjänster</h2>
```

### Dialog

```html
<dialog class="dialog">
  <form method="dialog">
    <h2 class="section-title">ta bort</h2>
    <div class="dialog-actions">
      <button class="btn">Avbryt</button>
      <button class="btn btn-danger" value="ja">Ta bort</button>
    </div>
  </form>
</dialog>
```

## Exempel

Öppna `examples/index.html` i en webbläsare. Inget byggsteg behövs.

## Licens

Copyright (c) 2026 Johannes Thorén. All rights reserved.

Licensed under the [LGJT License v1.1](LICENSE). Free for non-commercial use by
individuals, schools and non-profits. Anything else requires written permission: johannes@lgjt.xyz
