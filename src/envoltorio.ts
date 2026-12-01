import { mezclar, type Punto } from "./geometria";

const PAPEL: [number, number, number] = [115, 200, 140];
const PAPEL_CLARO: [number, number, number] = [255, 250, 240];
const CINTA: [number, number, number] = [250, 125, 170];
const BLANCO: [number, number, number] = [255, 255, 255];
const Y_BASE = -1.7;
const Y_TOPE = 0.4;
const Y_CINTA = -1.25;

// cono recto que se abre hacia arriba, como un embudo
export function radioCono(y: number): number {
  const s = (y - Y_BASE) / (Y_TOPE - Y_BASE);
  return 0.06 + 0.8 * Math.max(0, s);
}

// dos hojas de papel: la verde salvia de fondo y la marfil por delante, con bordes ondulados y desparejos
export function crearPapel(): Punto[] {
  const puntos: Punto[] = [];
  const hojas = [
    { color: PAPEL, desde: 0, extra: 1, fase: 0, ondas: 7 },
    { color: PAPEL_CLARO, desde: 0.5, extra: 1.07, fase: 1.3, ondas: 5 },
  ];
  for (const hoja of hojas) {
    for (let y = Y_BASE; y <= Y_TOPE; y += 0.022) {
      const s = (y - Y_BASE) / (Y_TOPE - Y_BASE);
      if (s < hoja.desde) continue;
      const radio = radioCono(y) * hoja.extra;
      const cantidad = Math.max(8, Math.round((Math.PI * 2 * radio) / 0.022));
      for (let k = 0; k < cantidad; k++) {
        const ang = (k / cantidad) * Math.PI * 2;
        if (s > 0.9 + 0.1 * Math.sin(ang * hoja.ondas + hoja.fase)) continue;
        const onda = 1 + 0.1 * s * s * Math.sin(ang * hoja.ondas + hoja.fase);
        puntos.push({
          x: Math.cos(ang) * radio * onda,
          y,
          z: Math.sin(ang) * radio * onda,
          color: mezclar(hoja.color, BLANCO, s > 0.92 ? 0.5 : 0),
          luz: 0.45 + 0.4 * Math.abs(Math.sin(ang * hoja.ondas + y * 2)),
        });
      }
    }
  }
  return puntos;
}

function aro(cx: number, cy: number, cz: number, ax: number, ay: number, puntos: Punto[]): void {
  for (let t = 0; t < Math.PI * 2; t += 0.12) {
    puntos.push({ x: cx + Math.cos(t) * ax, y: cy + Math.sin(t) * ay, z: cz, color: CINTA, luz: 0.95 });
  }
}

// cinta alrededor del cono y moño al frente (eje +z)
export function crearMono(): Punto[] {
  const puntos: Punto[] = [];
  const frente = radioCono(Y_CINTA) * 1.07 + 0.06;
  for (let y = Y_CINTA - 0.06; y <= Y_CINTA + 0.06; y += 0.015) {
    const radio = radioCono(y) * 1.07 + 0.03;
    for (let ang = 0; ang < Math.PI * 2; ang += 0.04) {
      puntos.push({ x: Math.cos(ang) * radio, y, z: Math.sin(ang) * radio, color: CINTA, luz: 0.9 });
    }
  }
  aro(-0.2, Y_CINTA, frente, 0.18, 0.09, puntos);
  aro(0.2, Y_CINTA, frente, 0.18, 0.09, puntos);
  aro(0, Y_CINTA, frente + 0.01, 0.04, 0.04, puntos);
  for (let t = 0; t <= 1; t += 0.05) {
    puntos.push({ x: -0.04 - t * 0.16, y: Y_CINTA - 0.06 - t * 0.4, z: frente, color: CINTA, luz: 0.9 });
    puntos.push({ x: 0.04 + t * 0.16, y: Y_CINTA - 0.06 - t * 0.4, z: frente, color: CINTA, luz: 0.9 });
  }
  return puntos;
}

// tallo verde que sale de la punta del cono
export function crearTallo(): Punto[] {
  const puntos: Punto[] = [];
  for (let y = Y_BASE - 0.5; y <= Y_BASE; y += 0.03) {
    for (let k = 0; k < 8; k++) {
      const ang = (k / 8) * Math.PI * 2;
      puntos.push({ x: Math.cos(ang) * 0.05, y, z: Math.sin(ang) * 0.05, color: [90, 160, 90], luz: 0.5 + 0.5 * (k % 2) });
    }
  }
  return puntos;
}
