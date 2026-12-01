import type { Color } from "./flores";
import { baseDesdeNormal, enBase, mezclar, normalizar, type Punto, type V3 } from "./geometria";

const BLANCO: Color = [255, 255, 255];
const VERDE_CLARO: Color = [176, 204, 116];

// capullo alargado verde claro, como un tulipán sin abrir
export function capullo(centro: V3, dir: V3, largo: number, radio: number, azar: () => number, puntos: Punto[]): void {
  const [u, v] = baseDesdeNormal(dir);
  for (let i = 0; i < 110; i++) {
    const h = azar() * 2 - 1;
    const ang = azar() * Math.PI * 2;
    const k = Math.sqrt(1 - h * h) * radio;
    const [x, y, z] = enBase(centro, u, v, dir, Math.cos(ang) * k, Math.sin(ang) * k, h * largo);
    puntos.push({ x, y, z, color: mezclar(VERDE_CLARO, BLANCO, (h + 1) * 0.25), luz: 0.55 + 0.45 * azar() });
  }
}

// florecitas blancas y amarillo pálido que sobresalen alrededor del borde
export function florecitas(centro: V3, azar: () => number, puntos: Punto[]): void {
  for (let i = 0; i < 60; i++) {
    const y = 0.05 + azar() * 0.95;
    const anillo = Math.sqrt(1 - y * y);
    const ang = azar() * Math.PI * 2;
    const radio = 1.2 + azar() * 0.2;
    const color: Color = azar() < 0.2 ? [255, 238, 160] : BLANCO;
    for (let k = 0; k < 13; k++) {
      puntos.push({
        x: centro[0] + anillo * Math.cos(ang) * radio + (azar() - 0.5) * 0.1,
        y: centro[1] + y * radio * 0.85 + (azar() - 0.5) * 0.1,
        z: centro[2] + anillo * Math.sin(ang) * radio + (azar() - 0.5) * 0.1,
        color,
        luz: 0.8 + azar() * 0.2,
      });
    }
  }
}

const VERDE_HOJA: Color = [55, 170, 90];

// hojas cortas y curvas que asoman entre las flores del borde
export function hojas(azar: () => number, puntos: Punto[]): void {
  const cantidad = 12;
  for (let k = 0; k < cantidad; k++) {
    const ang = (k / cantidad) * Math.PI * 2 + (azar() - 0.5) * 0.5;
    const dir = normalizar([Math.cos(ang), 0.35 + azar() * 0.4, Math.sin(ang)]);
    const base: V3 = [Math.cos(ang) * 0.85, 0.25, Math.sin(ang) * 0.85];
    const largo = 0.5 + azar() * 0.35;
    const curva = (azar() - 0.5) * 0.5;
    const [u, v] = baseDesdeNormal(dir);
    for (let t = 0.05; t <= 1; t += 0.05) {
      const ancho = 0.14 * Math.sin(Math.PI * t);
      for (let w = -1; w <= 1; w += 0.5) {
        const [x, y, z] = enBase(base, u, v, dir, w * ancho + curva * t * t, -0.1 * t * t, largo * t);
        puntos.push({ x, y, z, color: mezclar(VERDE_HOJA, VERDE_CLARO, t * 0.6), luz: 0.55 + 0.45 * (1 - Math.abs(w)) });
      }
    }
  }
}
