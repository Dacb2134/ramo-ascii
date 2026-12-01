# Ramo ASCII

Ramo de rosas que gira en 3D, dibujado solo con caracteres ASCII de colores sobre un `<canvas>`. Sin librerías 3D: la geometría, la rotación, la perspectiva y el z-buffer están escritos a mano.

## Cómo funciona

1. **Geometría** (`flores.ts`, `envoltorio.ts`): cada rosa es un disco en espiral de puntos; el papel es un cono ondulado; la cinta y el moño son aros de puntos.
2. **Rotación y perspectiva** (`render.ts`): cada frame se rota la nube de puntos sobre el eje Y, se inclina un poco y se proyecta a 2D.
3. **Z-buffer por celda**: en cada celda de la cuadrícula gana el punto más cercano a la cámara.
4. **Carácter según luz y profundidad**: más cerca y más brillante usa caracteres más densos (`@#%`), más lejos usa `.:-`.

## Uso

```bash
npm install
npm run dev
```

Los textos y la velocidad de giro se cambian al inicio de `src/main.ts`.

## Stack

TypeScript, Vite, Canvas 2D. Despliegue en GitHub Pages con GitHub Actions.
