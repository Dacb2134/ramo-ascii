import { ANGULO_AUREO, baseDesdeNormal, enBase, mezclar, type Punto, type V3 } from "./geometria";

export type Color = [number, number, number];

export const BLANCO: Color = [255, 255, 255];

// colores pastel que se reparten por turno, para que ningún tono se junte en una zona
export const PALETA_PASTEL: Color[] = [
  [255, 125, 170],
  [255, 232, 190],
  [255, 150, 90],
  [235, 80, 135],
  [255, 205, 60],
  [255, 165, 195],
  [175, 130, 245],
  [255, 255, 255],
];

// disco en espiral con el centro levantado y los pétalos marcados por una onda
export function rosa(centro: V3, normal: V3, radio: number, color: Color, puntos: Punto[]): void {
  const [u, v] = baseDesdeNormal(normal);
  const total = Math.round(8000 * radio * radio);
  for (let i = 0; i < total; i++) {
    const rr = Math.sqrt((i + 0.5) / total);
    const ang = i * ANGULO_AUREO;
    const pliegue = 0.5 + 0.5 * Math.sin((ang % (Math.PI * 2)) * 5 + rr * 16);
    const h = radio * 0.5 * (1 - rr * rr);
    const [x, y, z] = enBase(centro, u, v, normal, Math.cos(ang) * rr * radio, Math.sin(ang) * rr * radio, h);
    puntos.push({
      x,
      y,
      z,
      color: mezclar(color, BLANCO, rr * 0.25),
      luz: 0.5 + 0.5 * pliegue * (0.6 + 0.4 * rr),
    });
  }
}

// bola de pétalos arrugados, con brillo irregular
export function clavel(centro: V3, normal: V3, radio: number, color: Color, azar: () => number, puntos: Punto[]): void {
  const [u, v] = baseDesdeNormal(normal);
  const total = Math.round(11000 * radio * radio);
  for (let i = 0; i < total; i++) {
    const rr = Math.sqrt(azar());
    const ang = azar() * Math.PI * 2;
    const h = Math.sqrt(1 - rr * rr) * radio * 0.9;
    const [x, y, z] = enBase(centro, u, v, normal, Math.cos(ang) * rr * radio, Math.sin(ang) * rr * radio, h);
    puntos.push({ x, y, z, color: mezclar(color, BLANCO, azar() * 0.35), luz: 0.4 + 0.6 * azar() });
  }
}

// margarita grande: pétalos en rayos y centro amarillo
export function gerbera(centro: V3, normal: V3, radio: number, color: Color, puntos: Punto[]): void {
  const [u, v] = baseDesdeNormal(normal);
  const rayos = 34;
  for (let k = 0; k < rayos; k++) {
    const ang = (k / rayos) * Math.PI * 2;
    for (let s = 0.3; s <= 1; s += 0.05) {
      const [x, y, z] = enBase(centro, u, v, normal, Math.cos(ang) * s * radio, Math.sin(ang) * s * radio, radio * 0.15 * (1 - s));
      puntos.push({ x, y, z, color: k % 2 ? color : mezclar(color, BLANCO, 0.3), luz: 0.65 + 0.35 * s });
    }
  }
  for (let i = 0; i < 45; i++) {
    const rr = 0.28 * Math.sqrt(i / 45);
    const ang = i * ANGULO_AUREO;
    const [x, y, z] = enBase(centro, u, v, normal, Math.cos(ang) * rr * radio, Math.sin(ang) * rr * radio, radio * 0.12);
    puntos.push({ x, y, z, color: [196, 176, 44], luz: 0.55 + 0.45 * (i % 2) });
  }
}
