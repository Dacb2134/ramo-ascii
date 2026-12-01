import type { Punto } from "./geometria";

const RAMPA = " .:-=+*#%@";
const DISTANCIA_CAMARA = 8;
const ALTO_RAMO = 4.0;
const ANCHO_RAMO = 4.2;
const CENTRO_Y = -0.3;

// cada celda guarda el índice del punto más cercano a la cámara (z-buffer)
let celdas = new Int32Array(0);
let profundidades = new Float32Array(0);

function reservar(total: number): void {
  if (celdas.length === total) return;
  celdas = new Int32Array(total);
  profundidades = new Float32Array(total);
}

export function dibujarRamo(
  ctx: CanvasRenderingContext2D,
  puntos: Punto[],
  angulo: number,
  inclinacion: number,
  w: number,
  h: number,
): void {
  const fuente = Math.min(11, Math.max(6, h / 130));
  const anchoCelda = fuente * 0.6;
  const cols = Math.floor(w / anchoCelda);
  const filas = Math.floor(h / fuente);
  reservar(cols * filas);
  celdas.fill(-1);
  profundidades.fill(-Infinity);

  const foco = (Math.min((h * 0.78) / ALTO_RAMO, (w * 0.9) / ANCHO_RAMO) * DISTANCIA_CAMARA);
  const cosA = Math.cos(angulo);
  const sinA = Math.sin(angulo);
  const cosT = Math.cos(inclinacion);
  const sinT = Math.sin(inclinacion);
  const rotados = new Float32Array(puntos.length * 3);

  for (let i = 0; i < puntos.length; i++) {
    const p = puntos[i];
    const y0 = p.y - CENTRO_Y;
    const x1 = p.x * cosA + p.z * sinA;
    const z1 = -p.x * sinA + p.z * cosA;
    const y2 = y0 * cosT - z1 * sinT;
    const z2 = y0 * sinT + z1 * cosT;
    rotados[i * 3] = x1;
    rotados[i * 3 + 1] = y2;
    rotados[i * 3 + 2] = z2;

    const escala = foco / (DISTANCIA_CAMARA - z2);
    const col = Math.floor((w / 2 + x1 * escala) / anchoCelda);
    const fila = Math.floor((h / 2 - y2 * escala) / fuente);
    if (col < 0 || col >= cols || fila < 0 || fila >= filas) continue;

    const celda = fila * cols + col;
    if (z2 > profundidades[celda]) {
      profundidades[celda] = z2;
      celdas[celda] = i;
    }
  }

  ctx.font = `${fuente}px monospace`;
  ctx.textBaseline = "top";
  for (let celda = 0; celda < celdas.length; celda++) {
    const i = celdas[celda];
    if (i < 0) continue;
    const p = puntos[i];
    const cercania = Math.min(1, Math.max(0, (rotados[i * 3 + 2] + 1.6) / 3.2));
    const brillo = p.luz * (0.55 + 0.45 * cercania);
    // curva que reserva los caracteres densos para lo más claro y deja ver los pétalos
    const caracter = RAMPA[Math.max(1, Math.round(Math.pow(brillo, 1.3) * (RAMPA.length - 1)))];
    const k = 0.92 + 0.08 * brillo;
    ctx.fillStyle = `rgb(${p.color[0] * k | 0}, ${p.color[1] * k | 0}, ${p.color[2] * k | 0})`;
    ctx.fillText(caracter, (celda % cols) * anchoCelda, Math.floor(celda / cols) * fuente);
  }
}
