import { BLANCO, type Color } from "./flores";
import { baseDesdeNormal, enBase, mezclar, type Punto, type V3 } from "./geometria";

const FONDO: Color = [210, 100, 145];
const CAPAS = 5;

// pétalos grandes en capas: cada uno es oscuro en la base y claro en el borde ondulado, las capas de adentro suben
export function peonia(centro: V3, normal: V3, radio: number, color: Color, puntos: Punto[]): void {
  const [u, v] = baseDesdeNormal(normal);
  for (let capa = 0; capa < CAPAS; capa++) {
    const t = capa / (CAPAS - 1);
    const borde = radio * (1 - 0.17 * capa * 1.1);
    const petalos = 7 - capa;
    for (let p = 0; p < petalos; p++) {
      const centroAng = (p / petalos) * Math.PI * 2 + capa * 0.9;
      const mitad = (Math.PI / petalos) * 1.15;
      for (let s = 0.1; s <= 1; s += 0.1) {
        for (let w = -1; w <= 1; w += 0.3) {
          const rad = borde * (0.4 + 0.6 * s * (1 - 0.18 * w * w));
          const ang = centroAng + w * mitad * (0.6 + 0.4 * s);
          const h = radio * (0.1 + 0.55 * t) + radio * 0.18 * Math.sin(s * Math.PI * 0.8);
          const [x, y, z] = enBase(centro, u, v, normal, Math.cos(ang) * rad, Math.sin(ang) * rad, h);
          const tono = mezclar(mezclar(FONDO, color, s), BLANCO, s > 0.75 ? 0.4 : 0);
          puntos.push({ x, y, z, color: tono, luz: 0.35 + 0.65 * s });
        }
      }
    }
  }
}
