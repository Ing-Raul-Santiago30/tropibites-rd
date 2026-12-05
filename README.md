# TropiBites RD 🥭🍍🍌

**El sabor del trópico en cada bocado.**

Web informativa del proyecto académico *TropiBites RD* (Negocios Internacionales): una empresa que transforma mango, piña y guineo de República Dominicana en snacks deshidratados para exportarlos a importadores y distribuidores de Florida, EE. UU.

## Contenido

- Resumen ejecutivo y ficha de identificación empresarial
- Productos y propuesta de valor
- Modelo Canvas interactivo (9 pilares)
- Proceso productivo y ruta de exportación (Incoterm FOB Caucedo)
- Mercado objetivo en Florida
- Estructura de costos e ingresos, con simulador de punto de equilibrio
- Viabilidad legal, calidad, riesgos y cronograma 2027

## Ejecutar en local

Requiere [Node.js](https://nodejs.org) 20 o superior.

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Editar textos y cifras

Todo el contenido está en [`src/data.js`](src/data.js). Las fotos están en `public/img/`.

## Publicación

Cada vez que se sube un cambio a la rama `main`, GitHub Actions compila la web y la publica en GitHub Pages (ver `.github/workflows/deploy.yml`).

Hecho con [Vite](https://vite.dev) + [React](https://react.dev).
