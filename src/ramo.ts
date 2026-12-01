import { capullo, florecitas, hojas } from "./follaje";
import { PALETA_PASTEL, clavel, gerbera, rosa } from "./flores";
import { ANGULO_AUREO, crearAleatorio, normalizar, type Punto, type V3 } from "./geometria";
import { lirio } from "./lirio";
import { peonia } from "./peonia";
import { tulipan } from "./tulipan";

const CENTRO: V3 = [0, 0.35, 0];
const ESCALA: V3 = [1.25, 0.85, 1.25];
const RANURAS = 38;
const SALTO_COLOR = 5;
const INCLINACION_ARRIBA = 0.45;
const RADIOS: Record<string, number> = { lirio: 0.4, peonia: 0.36, gerbera: 0.36, clavel: 0.23, tulipan: 0.21, rosa: 0.2 };
const RANURAS_LIRIO = [3, 14, 25, 36];
// peonías y gerberas son las protagonistas; el resto acompaña
const TIPOS = ["peonia", "gerbera", "rosa", "peonia", "gerbera", "clavel", "peonia", "gerbera", "rosa", "peonia", "gerbera", "tulipan"];

function sobreCupula(i: number, total: number, radio = 1): { normal: V3; pos: V3 } {
  const y = 1 - ((i + 0.5) / total) * 1.25;
  const anillo = Math.sqrt(1 - y * y);
  const ang = i * ANGULO_AUREO;
  const normal = normalizar([anillo * Math.cos(ang), y, anillo * Math.sin(ang)]);
  const pos: V3 = [
    CENTRO[0] + normal[0] * ESCALA[0] * radio,
    CENTRO[1] + normal[1] * ESCALA[1] * radio,
    CENTRO[2] + normal[2] * ESCALA[2] * radio,
  ];
  return { normal, pos };
}

// tipo y color siguen un patrón fijo según la ranura: se reparten parejo y no se agrupan
export function crearRamo(): Punto[] {
  const azar = crearAleatorio(7);
  const puntos: Punto[] = [];

  for (let i = 0; i < RANURAS; i++) {
    const esLirio = RANURAS_LIRIO.includes(i);
    const tipo = esLirio ? "lirio" : TIPOS[i % TIPOS.length];
    const { normal, pos } = sobreCupula(i, RANURAS, esLirio ? 1.12 : tipo === "peonia" || tipo === "gerbera" ? 1.06 : 1);
    const mira = normalizar([normal[0], normal[1] + INCLINACION_ARRIBA, normal[2]]);
    const color = PALETA_PASTEL[(i * SALTO_COLOR) % PALETA_PASTEL.length];
    if (tipo === "lirio") {
      lirio(pos, mira, RADIOS.lirio, azar, puntos);
      continue;
    }
    const radio = RADIOS[tipo] + (tipo === "rosa" ? azar() * 0.08 : 0);
    if (tipo === "peonia") peonia(pos, mira, radio, color, puntos);
    else if (tipo === "tulipan") tulipan(pos, mira, radio, color, puntos);
    else if (tipo === "clavel") clavel(pos, mira, radio, color, azar, puntos);
    else if (tipo === "gerbera") gerbera(pos, mira, radio, color, puntos);
    else rosa(pos, mira, radio, color, puntos);
  }

  for (let i = 0; i < 3; i++) {
    const { normal, pos } = sobreCupula(i * 2 + 1, 12, 1.15);
    capullo(pos, normal, 0.4, 0.09, azar, puntos);
  }

  hojas(azar, puntos);
  florecitas(CENTRO, azar, puntos);
  return puntos;
}
