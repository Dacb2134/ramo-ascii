export interface Punto {
  x: number;
  y: number;
  z: number;
  color: [number, number, number];
  luz: number;
}

export type V3 = [number, number, number];

export const ANGULO_AUREO = Math.PI * (3 - Math.sqrt(5));

// generador pseudoaleatorio con semilla: el ramo se ve igual en cada carga
export function crearAleatorio(semilla: number): () => number {
  let s = semilla;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function normalizar(v: V3): V3 {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}

function cruz(a: V3, b: V3): V3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

// dos ejes perpendiculares a la normal, para dibujar un disco orientado
export function baseDesdeNormal(n: V3): [V3, V3] {
  const ref: V3 = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  const u = normalizar(cruz(ref, n));
  return [u, cruz(n, u)];
}

// punto en coordenadas locales (a, b sobre el disco, h a lo largo de la normal)
export function enBase(c: V3, u: V3, v: V3, n: V3, a: number, b: number, h: number): V3 {
  return [
    c[0] + u[0] * a + v[0] * b + n[0] * h,
    c[1] + u[1] * a + v[1] * b + n[1] * h,
    c[2] + u[2] * a + v[2] * b + n[2] * h,
  ];
}

export function mezclar(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
