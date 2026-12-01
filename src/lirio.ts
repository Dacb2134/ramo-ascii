import type { Color } from "./flores";
import { baseDesdeNormal, enBase, mezclar, type Punto, type V3 } from "./geometria";

const FUCSIA: Color = [225, 65, 125];
const ROSA: Color = [252, 215, 225];
const MANCHA: Color = [190, 85, 115];
const BLANCO: Color = [255, 255, 255];
const ANTERA: Color = [150, 70, 30];

// lirio de seis pétalos con punta, manchas oscuras y estambres
export function lirio(centro: V3, normal: V3, radio: number, azar: () => number, puntos: Punto[]): void {
  const [u, v] = baseDesdeNormal(normal);
  for (let k = 0; k < 6; k++) {
    const ang = (k * Math.PI) / 3 + 0.2;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    for (let t = 0.05; t <= 1; t += 0.035) {
      const ancho = radio * 0.24 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)), 0.7);
      const alto = radio * 0.45 * t * (1 - 0.9 * t);
      for (let w = -1; w <= 1; w += 0.22) {
        const a = c * t * radio - s * w * ancho;
        const b = s * t * radio + c * w * ancho;
        const [x, y, z] = enBase(centro, u, v, normal, a, b, alto);
        const borde = Math.abs(w) > 0.9;
        let color = mezclar(FUCSIA, ROSA, t);
        if (borde) color = mezclar(color, BLANCO, 0.6);
        if (t < 0.65 && azar() < 0.1) color = MANCHA;
        puntos.push({ x, y, z, color, luz: 0.7 + 0.3 * (1 - Math.abs(w)) });
      }
    }
  }
  for (let k = 0; k < 6; k++) {
    const ang = (k * Math.PI) / 3 + Math.PI / 6;
    for (let t = 0.1; t <= 0.7; t += 0.1) {
      const [x, y, z] = enBase(centro, u, v, normal, Math.cos(ang) * t * radio, Math.sin(ang) * t * radio, radio * 0.25 * t + radio * 0.05);
      puntos.push({ x, y, z, color: t > 0.6 ? ANTERA : [190, 120, 70], luz: 1 });
    }
  }
}
