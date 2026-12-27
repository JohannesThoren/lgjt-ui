# lgjt-ui

Designgrund för mina projekt, i samma stil som lgjt.xyz. Ren CSS, Tailwind är frivilligt.

## Så ser det ut

Mörkt (standard):

![Exempeldashboard i mörkt läge](docs/dark.png)

Ljust:

![Exempeldashboard i ljust läge](docs/light.png)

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

## Exempel

Öppna `examples/index.html` i en webbläsare. Inget byggsteg behövs.
