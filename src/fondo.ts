import { crearAleatorio } from "./geometria";

const azar = crearAleatorio(99);

const estrellas = Array.from({ length: 90 }, () => ({
  x: azar(),
  y: azar(),
  fase: azar() * Math.PI * 2,
  tam: azar() < 0.15 ? 2.5 : 1.5,
}));

const COLORES_BOKEH = ["255,170,200", "200,170,255", "255,215,170", "170,220,255", "255,190,230"];
const bokeh = Array.from({ length: 9 }, (_, i) => ({
  x: azar() < 0.5 ? azar() * 0.18 : 0.82 + azar() * 0.18,
  y: azar(),
  radio: 0.05 + azar() * 0.07,
  velocidad: 0.05 + azar() * 0.08,
  fase: azar() * Math.PI * 2,
  color: COLORES_BOKEH[i % COLORES_BOKEH.length],
}));

const SIMBOLOS = ["*", "·", "~", "o", "'"];
const COLORES_PETALOS = ["255,190,210", "255,225,235", "230,200,255", "255,230,180"];
const petalos = Array.from({ length: 22 }, () => ({
  x: azar() < 0.5 ? azar() * 0.2 : 0.8 + azar() * 0.2,
  y0: azar(),
  caida: 0.02 + azar() * 0.03,
  vaiven: 0.02 + azar() * 0.04,
  frecuencia: 0.5 + azar(),
  fase: azar() * Math.PI * 2,
  simbolo: SIMBOLOS[Math.floor(azar() * SIMBOLOS.length)],
  color: COLORES_PETALOS[Math.floor(azar() * COLORES_PETALOS.length)],
  tam: 0.8 + azar() * 0.7,
}));

function degradado(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#0f0a1a");
  g.addColorStop(0.55, "#170d22");
  g.addColorStop(1, "#0a141c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

// zona oscura detrás del ramo para que las flores resalten
function halo(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const r = Math.min(w, h) * 0.75;
  const g = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, r);
  g.addColorStop(0, "rgba(4,2,8,0.6)");
  g.addColorStop(1, "rgba(4,2,8,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

// círculos de luz tenues, solo en los bordes para no competir con el ramo
function luces(ctx: CanvasRenderingContext2D, w: number, h: number, t: number): void {
  const base = Math.min(w, h);
  for (const b of bokeh) {
    const cx = (b.x + Math.sin(t * b.velocidad + b.fase) * 0.05) * w;
    const cy = (b.y + Math.cos(t * b.velocidad + b.fase) * 0.04) * h;
    const r = b.radio * base;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(${b.color},0.07)`);
    g.addColorStop(1, `rgba(${b.color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
}

function brillos(ctx: CanvasRenderingContext2D, w: number, h: number, t: number): void {
  for (const e of estrellas) {
    ctx.fillStyle = `rgba(255,225,235,${0.12 + 0.4 * Math.abs(Math.sin(t * 0.8 + e.fase))})`;
    ctx.fillRect(e.x * w, e.y * h, e.tam, e.tam);
  }
}

// pétalos de caracteres que caen con vaivén
function lluvia(ctx: CanvasRenderingContext2D, w: number, h: number, t: number): void {
  const base = Math.min(w, h) / 45;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const p of petalos) {
    const y = ((p.y0 + t * p.caida) % 1.1) - 0.05;
    const x = p.x + Math.sin(t * p.frecuencia + p.fase) * p.vaiven;
    ctx.font = `${Math.max(9, base * p.tam)}px monospace`;
    ctx.fillStyle = `rgba(${p.color},0.25)`;
    ctx.fillText(p.simbolo, x * w, y * h);
  }
  ctx.textAlign = "left";
}

export function dibujarFondo(ctx: CanvasRenderingContext2D, w: number, h: number, t: number): void {
  degradado(ctx, w, h);
  halo(ctx, w, h);
  luces(ctx, w, h, t);
  brillos(ctx, w, h, t);
  lluvia(ctx, w, h, t);
}
