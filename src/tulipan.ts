import type { Color } from "./flores";
import { baseDesdeNormal, enBase, mezclar, type Punto, type V3 } from "./geometria";

const BLANCO: Color = [255, 255, 255];

// copa de seis pétalos que se cierra hacia la punta, con nervaduras marcadas
export function tulipan(centro: V3, normal: V3, radio: number, color: Color, puntos: Punto[]): void {
  const [u, v] = baseDesdeNormal(normal);
  for (let t = 0; t <= 1; t += 0.06) {
    const r = radio * Math.sin(Math.PI * (0.35 + 0.55 * t));
    for (let k = 0; k < 48; k++) {
      const ang = (k / 48) * Math.PI * 2;
      const lobulo = 1 + 0.1 * t * Math.cos(ang * 3);
      const [x, y, z] = enBase(centro, u, v, normal, Math.cos(ang) * r * lobulo, Math.sin(ang) * r * lobulo, t * radio * 1.6);
      puntos.push({
        x,
        y,
        z,
        color: mezclar(color, BLANCO, t * 0.3),
        luz: 0.5 + 0.5 * Math.abs(Math.sin(ang * 3)),
      });
    }
  }
}
